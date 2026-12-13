import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { loadSolver } from '../../src/solver/index.js'

export const file = path => readFileSync(new URL(path, import.meta.url))
export const bytes = () => file('../../data/solver/g3.bin')
export const create = () => loadSolver({bytes:bytes()})
export const readArchive = () => JSON.parse(gunzipSync(file('../../data/e04/e04.json.gz')))
export const footprints = () => JSON.parse(file('../../data/solver/footprints.json'))

export function buildCases(s) {
  const first = s.initial()
  const cases = {initial:first}
  for (const f of [7,10,13]) cases['flow_'+f+'g_s'] = s.step(first, {power:12, flow:f/1e3}, 180)
  for (const a of [0,.005,-.005,.09,-.09]) {
    cases['Ry_'+(a < 0 ? '' : '+')+a.toFixed(3)+'urad'] = s.step(first, {angle:a}, 6)
  }
  const ir = [.05,.10,.15,.03]
  cases.mixed_forward = s.step(first,{power:12,flow:.013,angle:.005,tin:-.15,ir},30)
  cases.mixed_reverse = s.step(cases.mixed_forward,{power:6,flow:.007,angle:-.005,tin:.15,ir},17.7)
  const inlet = {tin:.3,tin2:-.23,flow:.007,power:9,
    ir:[.015,.045,.075,.105],ir2:[.15,.13,.11,.09]}
  cases.inlet_steady = s.initial(inlet)
  cases.inlet_ramp = s.step(first,inlet,45)
  return cases
}

export function compare() {
  const errors = {}
  function eq(key, x, y) {
    if (y === null || typeof y === 'boolean' || typeof y === 'string' || key === 'roots') {
      assert.equal(x, y, key)
      return
    }
    assert(Number.isFinite(x) && Number.isFinite(y), key)
    const d = Math.abs(x-y)
    errors[key] = Math.max(errors[key] || 0, d)
  }
  function all(key, x, y) {
    if (!y || !x) throw new Error('Missing '+key)
    assert.equal(x.length,y.length,key+' count')
    let max = 0
    for (let k = 0; k < x.length; k++) {
      if (x[k] === null || y[k] === null) assert.equal(x[k],y[k],key+' missing')
      else max = Math.max(max,Math.abs(x[k]-y[k]))
    }
    assert(Number.isFinite(max),key)
    errors[key] = Math.max(errors[key] || 0, max)
  }
  function frame(a,b,full=false) {
    eq('time_s',a.time_s,b.time_s)
    eq('J',a.score,b.score)
    eq('pass',a.passed,b.passed)
    assert.equal(a.mirrors.length,6)
    assert.equal(a.fields.length,3)
    for (const [i,r] of b.mirrors.entries()) {
      const v=a.mirrors[i]
      for (const k of ['id','peak_dT_K','surface_peak_dT_K','normal_pv_nm','fluid_dT_K','absorbed_W','liquid_removal_W']) eq(k,v[k],r[k])
      if (full) {
        assert.deepEqual(v.grid,r.grid)
        all('dT_K',v.dT_K,r.dT_K)
        all('normal_nm',v.normal_nm,r.normal_nm)
      }
    }
    for (const [i,r] of b.fields.entries()) {
      const v = a.fields[i]
      for (const k of ['field_mm','rms_nm','roots','contrast_loss','score','passed']) eq(k,v[k],r[k])
      for (const k of ['centroid_nm','cd_nm']) all(k,v[k],r[k])
      if (full) {
        all('opd_nm',v.opd_nm.data,r.opd_nm.data)
        all('pupil_xy',v.opd_nm.pupil_xy,r.opd_nm.pupil_xy)
        all('wafer',v.wafer.data,r.wafer.data)
        all('axis_nm',v.wafer.axis_nm,r.wafer.axis_nm)
      }
    }
  }
  function validate() {
    for (const [k,e] of Object.entries(errors)) {
      const bound = /(_K|_W|^time_s|axis_nm|pupil_xy|field_mm)$/.test(k) ? 1e-10 : 1e-6
      assert(e < bound, k+' error '+e+' exceeds '+bound)
    }
  }
  return {errors, eq, all, frame, validate}
}

export function auditCases(s) {
  const reference = JSON.parse(file('./checkpoints.json'))
  const cases = buildCases(s)
  const report = compare()
  assert.equal(Object.keys(cases).length,13)
  for (const [name,r] of Object.entries(reference)) {
    const state = cases[name]
    report.frame(s.read(state), r)
    report.frame(s.read(state, {detail:false}), r)
  }
  report.validate()
  return report.errors
}

export function auditArchive(s, run) {
  const report = compare(), derived = [], durations = []
  let state = null, commanded = null
  assert.equal(run.frames.length,121)
  for (const [i,f] of run.frames.entries()) {
    const dt = i ? f.time_s-run.frames[i-1].time_s : 0
    const start = performance.now()
    state = i ? s.stepApplied(state,f.actual,dt,f.target) : s.initial(f.actual)
    const a = s.read(state)
    durations.push(performance.now()-start)
    report.frame(a,f,true)
    // Independent recovery from preceding target commands. Archive target
    // is the setpoint for the next interval, not the just-finished interval.
    commanded = i ? s.step(commanded,run.frames[i-1].target,dt) : s.initial(f.actual)
    for (const k of ['power','flow','angle','tin']) report.eq('target_'+k,commanded.actual[k],f.actual[k])
    report.all('target_ir',commanded.actual.ir,f.actual.ir)
    report.frame(s.read(commanded,{detail:false}),f)
    derived.push(state)
  }
  report.validate()
  return {errors:report.errors,derived,durations}
}


export function auditDecisions(s,run,states) {
  const report = compare(), durations = []
  let count = 0
  for (const row of run.decisions) {
    // The recorded target on a frame may already include a newly adopted
    // action. Use the preceding decision's "hold" candidate as the target.
    const target = row.candidates[0].inputs
    const rows = row.time < 9 ? [{time:9,power:12,flow:.010,angle:0,tin:0}] : []
    const t = performance.now()
    const p = s.predict(states[row.seq],{target,rows})
    durations.push(performance.now()-t)
    assert.equal(p.horizon,row.horizon)
    assert.equal(p.best,row.best)
    assert.equal(p.risk,row.risk)
    assert.equal(p.candidates.length,4)
    for (const [i,c] of p.candidates.entries()) {
      const r = row.candidates[i]
      assert.equal(c.id, r.id)
      assert.equal(c.variant,r.variant)
      assert.equal(c.passed,r.passed)
      report.eq('predicted_J',c.score,r.score)
      for (const kind of ['inputs','actual']) {
        for (const k of ['power','flow','angle','tin']) report.eq(kind+'_'+k,c[kind][k],r[kind][k])
        report.all(kind+'_ir',c[kind].ir,r[kind].ir)
      }
      for (const [j,f] of c.fields.entries()) {
        for (const k of ['field_mm','rms_nm','contrast_loss','score','roots','passed']) report.eq(k,f[k],r.fields[j][k])
        for (const k of ['centroid_nm','cd_nm']) report.all(k,f[k],r.fields[j][k])
      }
      count++
    }
  }
  assert.equal(count,100)
  report.validate()
  assert(report.errors.inputs_angle < 1e-11)
  return {errors:report.errors,count,durations}
}


// Independent bilinear interpolation on the published front grids.
function probeValue(table,xy,values) {
  const [x,y] = xy, [ny,nx] = table.grid, ys = table.y_mm, ws = table.width_mm
  let j = 0
  while (j < ny-2 && y >= ys[j+1]) j++
  const b = (y-ys[j])/(ys[j+1]-ys[j])
  const xi = x / (ws[j]*(1-b)+ws[j+1]*b)
  const u = (xi+1)*(nx-1)/2, i = Math.min(nx-2,Math.floor(u)), a = u-i
  assert(a >= 0 && b >= 0 && a <= 1 && b <= 1)
  const k=j*nx+i
  return (values[k]*(1-a)+values[k+1]*a)*(1-b)+(values[k+nx]*(1-a)+values[k+nx+1]*a)*b
}

export function auditDiagnostics(s,run,states) {
  const report = compare(), tables = footprints().mirrors
  let largest = 0, maxLiquid = 0, count = 0, checked = 0
  for (const [i,state] of states.entries()) {
    const current = s.diagnostics(state)
    assert.equal(current.mirrors.length,6)
    assert.equal(current.dt_s,i ? 1.5 : 0)
    for (const [j,b] of current.mirrors.entries()) {
      const ref = run.frames[i].mirrors[j]
      assert.equal(b.id,ref.id)
      for (const k of ['absorbed_W','inlet_dT_K','fluid_dT_K','liquid_removal_W']) report.eq(k,b[k],ref[k])
      report.eq('ir_W',b.ir_W,ref.activeControls.slice(0,4).reduce((a,v)=>a+v,0))
      assert.equal(b.sensors.length,6)
      for (const p of b.sensors) {
        assert(p.xyz_mm.length === 3 && p.xyz_mm.every(Number.isFinite) && Number.isFinite(p.dT_K))
        count++
        if (p.side === 'front') {
          checked++
          report.eq('frontProbe_K',p.dT_K,probeValue(tables[j],p.xyz_mm,ref.dT_K))
        }
      }
      const total = b.absorbed_W+b.ir_W-b.radiation_W-b.support_W-b.solid_storage_W-
        b.liquid_storage_W-b.liquid_removal_W
      assert(Math.abs(total-b.imbalance_W) < 1e-12)
      if (!i) assert(Math.abs(b.imbalance_W)<1e-11)
      largest=Math.max(largest,Math.abs(b.imbalance_W))
      maxLiquid=Math.max(maxLiquid,Math.abs(b.liquid_imbalance_W))
    }
  }
  assert.equal(count,121*36)
  assert.equal(checked,121*12)
  report.validate()
  return {probeReadings:count,frontProbeChecks:checked,errors:report.errors,
    maxAbsHeatLedgerResidual_W:largest,maxAbsLiquidLedgerResidual_W:maxLiquid}
}
