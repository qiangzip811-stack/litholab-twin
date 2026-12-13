// Reproduce numerical consistency and sensitivity evidence from the public files.
// No external service, physical equipment or engineering application is needed.
import { createHash } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { asset } from '../../src/solver/index.js'
import { thermalFootprints } from '../../src/rays/footprints.js'
import { create, readArchive, file, footprints, auditArchive, auditCases, auditDecisions, auditDiagnostics } from './checks.mjs'

const sha = name => createHash('sha256').update(file(name)).digest('hex')
const start = performance.now()
const solver = await create()
const loadMs = performance.now()-start
const run = readArchive()
const scalar = auditCases(solver)
const archive = auditArchive(solver,run)
const predictions = auditDecisions(solver,run,archive.derived)
const measurements = auditDiagnostics(solver,run,archive.derived)
const attribution = solver.attribute(archive.derived[78],archive.derived[0])
const nominal = thermalFootprints(null)
const fixed = footprints()
const maxWeightError = Math.max(...nominal.weights.map((row,j) =>
  Math.max(...row.map((v,k)=>Math.abs(v-fixed.mirrors[j].node_W_per_W[k])))))
assert(maxWeightError < 1e-12)
const q = (values,percent) => [...values].sort((a,b)=>a-b)[Math.floor(percent*(values.length-1))]
const timed = process.argv.includes('--timing')
const projectionSweep = process.argv.includes('--feedback') || process.argv.includes('--record')
const report = {
  protocol:'litholab-solver-checks/1',
  model:asset.model,
  precision:{frontLiftBits:asset.liftPrecision,arithmeticBits:64},
  assets:{bundleBytes:asset.bytes,bundleSHA256:asset.sha256,
    auditSHA256:sha('./checkpoints.json'),runSHA256:sha('../../data/e04/e04.json.gz'),
    probesSHA256:sha('../../data/solver/probes.json'),nominalHeatSHA256:sha('../../data/solver/footprints.json')},
  checkpoints:{cases:13,maxAbsDifferences:scalar},
  archivedRun:{frames:run.frames.length,mirrors:6,fields:3,
    allFields:true,allDecisions:true,maxAbsDifferences:archive.errors,
    firstFail_s:archive.derived.find(st=>!solver.read(st,{detail:false}).passed).time_s},
  forecasts:{decisions:run.decisions.length,candidates:predictions.count,allChoicesMatch:true,
    allWarningsMatch:true,maxAbsDifferences:predictions.errors},
  diagnostics:measurements,
  conditionalReplay:{reference_s:attribution.reference_s,time_s:attribution.time_s,worst:attribution.worst,
    trials:attribution.tests.map(({id,value,relief,deltaJ})=>({id,value,relief,deltaJ}))},
  opticalLedger:{launched:nominal.launched,admitted:nominal.admitted,stopped:nominal.stopped,
    blankLost:nominal.blankLost,closure:nominal.closure,maxAbsNodeDifference_W_per_W:maxWeightError}
}

if (projectionSweep) {
  let reference=solver.initial(), evolving=reference
  const times = []
  const series = {samples:[],iterations:{},maxResidual:0,maxAbsLedgerResidual:0,
    maxFootprintRelativeL1:0,maxAbsThermalLedgerResidual_W:0,
    checkedNodeLoads:0,maxAppliedNodeError_W:0,maxIntegratedFluxError_W:0,
    interpretation:'Same E04 target sequence for both branches. Each 1.5 s step iterates forward optical absorption and projected heating. Imaging uses the fixed linear model in both branches. No new sensor or full-order verification.'}
  for (let i=1; i<run.frames.length; i++) {
    const commands=run.frames[i-1].target
    reference=solver.step(reference,commands)
    const t=performance.now()
    const result=solver.coupledStep(evolving,commands,{thermalFootprints})
    times.push(performance.now()-t)
    assert(result.converged,'No fixed point at step '+i)
    evolving=result.state
    assert.deepEqual(evolving.actual,reference.actual)
    series.iterations[result.iterations]=(series.iterations[result.iterations] || 0)+1
    series.maxResidual = Math.max(series.maxResidual,result.residual)
    series.maxAbsLedgerResidual = Math.max(series.maxAbsLedgerResidual,Math.abs(result.footprints.closure))
    series.maxFootprintRelativeL1 = Math.max(series.maxFootprintRelativeL1,result.footprints.max_relative_L1)
    const ledger=solver.diagnostics(evolving)
    series.maxAbsThermalLedgerResidual_W = Math.max(series.maxAbsThermalLedgerResidual_W,
      ...ledger.mirrors.map(m=>Math.abs(m.imbalance_W)))
    const loaded=solver.readMechanical(evolving)
    assert.equal(loaded.fluxMode,'applied')
    for (const [j,m] of loaded.mirrors.entries()) {
      let integrated=0
      for (const [k,node] of m.euv_node_W.entries()) {
        const expected=result.appliedWeights[j][k]*evolving.actual.power
        series.maxAppliedNodeError_W=Math.max(series.maxAppliedNodeError_W,Math.abs(node-expected))
        integrated+=m.euv_flux_W_m2[k]*fixed.mirrors[j].area_m2[k]
        series.checkedNodeLoads++
      }
      series.maxIntegratedFluxError_W=Math.max(series.maxIntegratedFluxError_W,
        Math.abs(integrated-ledger.mirrors[j].absorbed_W))
    }
    if ([1,7,56,78,120].includes(i)) {
      const a=solver.read(reference),b=solver.read(evolving)
      const max = key => Math.max(...a.mirrors.map((m,j)=>
        Math.max(...m[key].map((v,k)=>Math.abs(b.mirrors[j][key][k]-v)))))
      series.samples.push({time_s:a.time_s,maxAbsSurfaceTemperatureChange_K:max('dT_K'),
        maxAbsNormalChange_nm:max('normal_nm'),maxAbsFluxChange_W_m2:max('euv_flux_W_m2'),scoreChange:b.score-a.score,
        xCentroidChangeAtPlus13mm_nm:b.fields[2].centroid_nm[0]-a.fields[2].centroid_nm[0]})
    }
  }
  assert.equal(series.checkedNodeLoads,120*932)
  assert.equal(series.maxAppliedNodeError_W,0)
  assert(series.maxIntegratedFluxError_W<1e-12)
  if (timed) series.nodeMedianMs=q(times,.5)
  report.feedback120Steps=series
}
if (timed) report.nodeTimings_ms={parseAndCheckModel:loadMs,
  fullStepMedian:q(archive.durations,.5),fullStepP95:q(archive.durations,.95),
  fourWayMedian:q(predictions.durations,.5),fourWayP95:q(predictions.durations,.95)}
const formatted = JSON.stringify(report,null,2)+'\n'
if (process.argv.includes('--record')) {
  if (timed) throw new Error('Timings are local observations. Use --record without --timing.')
  writeFileSync(new URL('./verification.json',import.meta.url),formatted)
}
process.stdout.write(formatted)
