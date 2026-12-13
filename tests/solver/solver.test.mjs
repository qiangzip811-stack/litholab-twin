import { test } from 'node:test'
import assert from 'node:assert/strict'
import { create, bytes, auditArchive, auditCases, auditDecisions, auditDiagnostics, footprints, readArchive } from './checks.mjs'
import { asset, defaults, loadSolver } from '../../src/solver/index.js'
import { thermalFootprints } from '../../src/rays/footprints.js'

const s = await create()
const baseline = s.initial()
const archive = readArchive()
let restored

test('scalar checkpoints reproduce all 13 archived cases, including reversed slew and missing roots', () => {
  const errors = auditCases(s)
  assert(errors.J < 1e-6)
  assert(errors.normal_pv_nm < 1e-6)
  const lost = s.read(s.step(baseline,{angle:.09},6))
  assert.equal(lost.score,null)
  assert.equal(lost.passed,false)
  assert(lost.fields.some(f => f.roots < 4 && f.cd_nm.includes(null)))
})

test('E04: 121 applied states, target-driven actuators, all surfaces, all pupils and every aerial-image pixel', () => {
  restored = auditArchive(s,archive)
  assert.equal(restored.derived.length,121)
  assert(restored.errors.J < 1e-6 && restored.errors.opd_nm < 1e-6)
  assert(restored.errors.wafer < 1e-7)
  assert.equal(s.read(restored.derived[77]).passed,true)
  assert.equal(s.read(restored.derived[78]).passed,false)
})

test('all 25 archived predictions, 100 terminal scores, poses, actuator estimates and branch choices', () => {
  const {derived} = restored ?? auditArchive(s,archive)
  const r = auditDecisions(s,archive,derived)
  assert.equal(r.count,100)
  assert(r.errors.predicted_J < 1e-6)
  const q = s.predict(derived[56],{target:archive.decisions.find(d=>d.seq===56).candidates[0].inputs})
  assert.equal(q.best,'thermal')
  assert(q.risk)
  assert(q.candidates[0].score > q.candidates[2].score)
  assert(q.candidates[2].score > .90)
  assert(!q.applied)
})

test('the front surface preserves canonical local geometry and signed normal displacement', () => {
  const geometry = s.geometry()
  const result = s.readMechanical(baseline)
  for (let i = 0; i < 6; i++) {
    const a = geometry[i], b = archive.meta.geometry[i], m = result.mirrors[i]
    assert.deepEqual(a.grid,b.grid)
    assert.equal(a.id,b.id)
    assert.equal(a.xyz_m.length,3*m.normal_nm.length)
    for (let j = 0; j < a.xyz_m.length; j++) {
      assert(Math.abs(a.xyz_m[j]-b.xyz_m[j]) < 5.1e-11)
      assert(Math.abs(a.normals[j]-b.normals[j]) < 5.1e-9)
    }
    for (let k = 0; k < m.normal_nm.length; k++) {
      let h = 0
      for (let q = 3*k; q < 3*k+3; q++) h += m.xyz_displacement_nm[q]*a.normals[q]
      assert(Math.abs(h-m.normal_nm[k]) < 1e-14)
    }
  }
})

test('state snapshots are independent, and control rates and thermal history survive branching', () => {
  const branches = [s.step(baseline,{angle:.09,tin:-1,ir:[0,.3,.5,.65]}),s.step(baseline,{angle:-.09})]
  assert.deepEqual(baseline.actual,defaults)
  assert(Object.isFrozen(baseline) && Object.isFrozen(baseline.actual) && Object.isFrozen(baseline.target.ir))
  assert.equal(branches[0].actual.angle,.045)
  assert.equal(branches[1].actual.angle,-.045)
  assert(Math.abs(branches[0].actual.ir[0]-.0855) < 1e-14)
  assert(Math.abs(branches[0].actual.tin+.009) < 1e-14)
  assert.equal(s.step(branches[0]).actual.angle,.09)
  const output = s.read(baseline)
  output.mirrors[0].dT_K.fill(0)
  output.fields[0].opd_nm.pupil_xy.fill(5)
  assert(s.read(baseline).mirrors[0].dT_K.some(v=>v>0))
  assert.notEqual(s.read(baseline).fields[0].opd_nm.pupil_xy[0],5)
  assert.deepEqual(s.readMechanical(s.step(baseline,{angle:.001})).mirrors,
    s.readMechanical(s.step(baseline,{angle:-.001})).mirrors)
  const pulse = s.step(baseline,{power:12},9)
  assert(s.read(pulse).mirrors[0].peak_dT_K < s.read(s.initial({power:12})).mirrors[0].peak_dT_K)
})

test('equilibrium is stationary and irregular steps split into matched substeps', () => {
  const start = s.initial({tin:.1,flow:.007})
  const frozen = s.read(start)
  const next = s.read(s.step(start,{},9))
  for (let i=0; i<6; i++) assert(Math.abs(next.mirrors[i].fluid_dT_K-frozen.mirrors[i].fluid_dT_K)<1e-12)
  const end = s.step(start,{tin:-.4,flow:.011},2.4)
  const mid = s.step(s.step(start,{tin:-.4,flow:.011},1.2),{},1.2)
  assert.deepEqual(s.read(end),s.read(mid))
})

test('real nominal and forward-traced absorption weights close the ledger before thermal projection', () => {
  const tables = footprints().mirrors
  const weights = tables.map(m=>m.node_W_per_W)
  const cold = thermalFootprints(null)
  assert.equal(cold.launched,1392)
  assert.equal(cold.admitted,1192)
  assert.equal(cold.stopped,200)
  assert(Math.abs(cold.closure) < 1e-10)
  for (const [i,m] of tables.entries()) {
    const load = weights[i]
    assert.equal(load.length,m.grid[0]*m.grid[1])
    assert(m.area_m2.every(x=>x>0))
    assert(Math.abs(load.reduce((a,b)=>a+b,0)-m.absorption_fraction)<1e-12)
    assert(Math.abs(m.absorption_fraction+m.reflected_fraction+m.parasitic_fraction-m.incident_fraction)<1e-12)
    assert(Math.max(...load.map((x,k)=>Math.abs(x-cold.weights[i][k])))<1e-12)
    for (const zone of m.ir_node_W_per_W) assert(Math.abs(zone.reduce((a,b)=>a+b,0)-1)<1e-12)
  }
  const base = s.read(s.step(baseline,{power:12}))
  const test = s.read(s.stepWithFootprints(baseline,{power:12},1.5,weights))
  assert.equal(test.score,base.score)
  assert(test.experimental)
  assert(!base.experimental)
  const moved = thermalFootprints(s.readMechanical(baseline))
  assert(Math.abs(moved.closure) < 1e-10)
  const applied = s.stepWithFootprints(baseline,{power:12},1.5,moved.weights)
  const actual = s.read(applied)
  assert(actual.experimental)
  assert(actual.mirrors.some((m,j)=>m.dT_K.some((v,k)=>Math.abs(v-base.mirrors[j].dT_K[k])>1e-12)))
  assert(s.read(s.step(applied)).experimental)
  for (let j=0;j<6;j++) assert(Math.abs(actual.mirrors[j].absorbed_W-12*moved.mirrors[j].absorption_fraction)<1e-12)
})

test('invalid coefficients, unknown controls, corrupt heat maps, time reversal and unsupported state reuse are rejected', async () => {
  assert.equal(bytes().length,asset.bytes)
  const data = bytes().subarray(0, -3)
  await assert.rejects(loadSolver({bytes:data}),/版本/)
  const broken = bytes()
  broken[0] ^= 1
  await assert.rejects(loadSolver({bytes:broken}))
  for (const v of [{power:31},{flow:0},{angle:NaN},{ir:[1,2,3]}, {tin:Infinity}, {IF_power:5}, {ir:[0,0,0,-1]}, {flow:'0.01'}]) {
    assert.throws(()=>s.step(baseline,v))
  }
  for (const dt of [-1,0,Infinity,NaN]) assert.throws(()=>s.step(baseline,{},dt))
  assert.throws(()=>s.stepApplied(baseline,defaults,3))
  assert.throws(()=>s.predict(baseline,{rows:[{time:1,power:4},{time:1,power:9}]}))
  assert.throws(()=>s.predict(baseline,{rows:[{time:1,unknown:4}]}))
  assert.throws(()=>s.read({ ...baseline }))
  assert.throws(()=>s.stepWithFootprints(baseline,{},1.5,[]))
  const a = footprints().mirrors.map(m=>m.node_W_per_W)
  a[0][1] = 1.2
  assert.throws(()=>s.stepWithFootprints(baseline,{},1.5,a))
  a[0][1] = -1
  assert.throws(()=>s.stepWithFootprints(baseline,{},1.5,a))
})


test('conditional restoration identifies the same metric in all seven trials without assigning a unique cause', () => {
  const {derived} = restored ?? auditArchive(s,archive)
  const reference = derived[0]
  assert.equal(s.attribute(reference,reference).best,null)
  const switched = s.attribute(derived[56],reference)
  assert.equal(switched.worst.key,'rms')
  assert.equal(switched.worst.field_mm,-13)
  const diagnostic = s.attribute(derived[78],reference)
  assert.equal(diagnostic.best,'M1')
  assert.equal(diagnostic.worst.key,'centroid')
  assert.equal(diagnostic.worst.field_mm,13)
  assert.equal(diagnostic.worst.axis,'x')
  assert(Math.abs(diagnostic.worst.value+1.2017364)<1e-6)
  assert(Math.abs(diagnostic.tests[0].value+.4714251)<1e-6)
  assert(Math.abs(diagnostic.tests[0].relief-.7303113)<1e-6)
  assert.equal(diagnostic.tests[6].deltaJ,0)
  for (const trial of diagnostic.tests) {
    assert.equal(trial.value,trial.fields[2].centroid_nm[0])
    assert(Math.abs(trial.deltaJ-(diagnostic.current.score-trial.score))<1e-12)
  }
  const trim = s.attribute(s.step(reference,{angle:.005},6),reference)
  assert.equal(trim.best,'M2.Ry')
  assert(Math.abs(trim.tests[6].score-trim.reference.score)<1e-10)
  const invalid = s.attribute(s.step(reference,{angle:.09},6),reference)
  assert.equal(invalid.worst.key,'roots')
  assert.equal(invalid.worst.ratio,null)
  assert.equal(invalid.tests[6].ratioRelief,null)
  assert.equal(invalid.tests[6].deltaJ,null)
  assert.equal(invalid.tests[6].value,4)
  assert.equal(invalid.best,'M2.Ry')
})

test('an implicit load update advances only once, converges through forward footprints and rolls back failures', () => {
  const command = {power:12,flow:.013,tin:.2,angle:.005}
  const fixed = s.step(baseline,command)
  const result = s.coupledStep(baseline,command,{thermalFootprints})
  assert.equal(result.converged,true)
  assert(result.iterations >= 2)
  assert(result.residual <= result.tolerance)
  assert(result.history.every(item=>Math.abs(item.closure)<1e-10))
  assert(result.history[0].residual > result.residual)
  assert.deepEqual(result.state.actual,fixed.actual)
  assert.equal(result.state.time_s,1.5)
  const same = s.stepWithFootprints(baseline,command,1.5,result.appliedWeights)
  assert.deepEqual(s.read(same),s.read(result.state))
  const rollback = s.coupledStep(baseline,command,{thermalFootprints,maxIterations:1})
  assert.equal(rollback.converged,false)
  assert.equal(rollback.state,baseline)
  assert.equal(rollback.appliedWeights,null)
  assert.equal(rollback.footprints,null)
  assert.equal(baseline.time_s,0)
  assert.throws(()=>s.coupledStep(baseline,command,{thermalFootprints,dt:3}))
  assert.throws(()=>s.coupledStep(baseline,command,{thermalFootprints:()=>({mode:'normal'})}))
  const bad = thermalFootprints(s.readMechanical(baseline))
  bad.weights[0][0] += .002
  assert.throws(()=>s.coupledStep(baseline,command,{thermalFootprints:()=>bad}))
})

test('browser download reports progress, rejects truncated bytes and stays independent of any network server', async () => {
  const originalFetch = globalThis.fetch
  const values = []
  let hit = 0
  try {
    globalThis.fetch = async url => {
      assert.equal(url,'./data/solver/g3.bin')
      hit++
      const data = bytes()
      return new Response(new ReadableStream({start(c) {
        c.enqueue(data.subarray(0,data.length/2))
        c.enqueue(data.subarray(data.length/2))
        c.close()
      }}))
    }
    const reader = await loadSolver({onProgress:x=>values.push(x)})
    assert.equal(hit,1)
    assert.equal(values[0],0)
    assert.equal(values.at(-1),1)
    assert(values.length >= 4 && values.every((v,i)=>!i || values[i-1] <= v))
    assert.equal(reader.read(reader.initial()).score,s.read(baseline).score)
    assert.throws(()=>reader.read(baseline))
    globalThis.fetch = async () => new Response(new Uint8Array(8))
    await assert.rejects(loadSolver())
    globalThis.fetch = async () => new Response('',{status:404})
    await assert.rejects(loadSolver(),/404/)
    const ctl = new AbortController()
    ctl.abort()
    await assert.rejects(loadSolver({signal:ctl.signal,bytes:bytes()}))
  } finally {
    globalThis.fetch = originalFetch
  }
})


test('virtual front probes match independent interpolation of 121 archived fields and energy storage uses the final substep', () => {
  const {derived} = restored ?? auditArchive(s,archive)
  const report = auditDiagnostics(s,archive,derived)
  assert(report.maxAbsHeatLedgerResidual_W < 5e-4)
  const a = s.step(baseline,{power:12},3)
  const b = s.step(s.step(baseline,{power:12}),{})
  assert.deepEqual(s.diagnostics(a),s.diagnostics(b))
  const d = s.diagnostics(b)
  d.mirrors[0].sensors[0].xyz_mm[0] = Infinity
  assert(Number.isFinite(s.diagnostics(b).mirrors[0].sensors[0].xyz_mm[0]))
})


test('timestamp round-off does not insert an extra thermal step and partial readings cannot reconstruct state', () => {
  const applied = {...defaults,power:12}
  const a=s.read(s.stepApplied(baseline,applied,1.5))
  const b=s.read(s.stepApplied(baseline,applied,1.5000000000000002))
  assert(Math.abs(a.mirrors[0].peak_dT_K-b.mirrors[0].peak_dT_K)<1e-12)
  assert.throws(()=>s.stepApplied(baseline,{power:12},1.5))
})


test('Worker-local handles preserve both thermal states and distinguish nominal and feedback histories', async () => {
  const a=s.coupledStep(baseline,{power:12,tin:.4},{thermalFootprints})
  const key=s.checkpoint(a.state)
  assert.equal(typeof key,'string')
  assert.equal(s.checkpoint(a.state),key)
  const one=s.restore(structuredClone(key))
  assert(one.experimental)
  assert.deepEqual(s.read(one),s.read(a.state))
  assert.deepEqual(s.diagnostics(one),s.diagnostics(a.state))
  assert.deepEqual(s.read(s.step(one,{angle:.002})),s.read(s.step(a.state,{angle:.002})))
  const continued=s.coupledStep(one,{flow:.013},{thermalFootprints})
  assert(continued.converged && continued.state.experimental)
  assert.equal(continued.state.time_s,3)
  assert(one.time_s===1.5 && one.target.tin===.4)
  assert.throws(()=>s.restore({...one}))
  assert.throws(()=>s.checkpoint({...one}))
  const different = await create()
  assert.throws(()=>different.restore(key))
  assert.equal(s.forget(key),true)
  assert.equal(s.forget(key),false)
  assert.throws(()=>s.restore(key))
  const other=s.checkpoint(baseline)
  s.clearCheckpoints()
  assert.throws(()=>s.restore(other))
  assert.notEqual(s.checkpoint(baseline),other)
})
