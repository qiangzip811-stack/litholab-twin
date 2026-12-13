import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Triangle,Vector3} from 'three'
import {fingerprint,fullCases,validateReference,validateInstrument} from '../../tools/assembly/acceptance.mjs'
import {sourceMesh,probe} from '../../tools/assembly/clearance.mjs'
import {sat} from '../../tools/assembly/contacts.mjs'
import {instrument} from '../../tools/assembly/world.mjs'
import {checkInstrument} from '../../tools/assembly/instrument.mjs'
import {opticalStates} from '../../tools/assembly/sample.mjs'

const report=id=>JSON.parse(readFileSync(new URL('./'+id+'.json',import.meta.url),'utf8'))

test('Triangle gates separate coplanar neighbours and include interior piercings',()=>{
  const tri=(...points)=>new Triangle(...points.map(p=>new Vector3(...p)))
  const sheet=tri([0,0,0],[4,0,0],[0,4,0])
  assert.equal(sat(sheet,tri([3,3,0],[4,2,0],[4,3,0])),false)
  assert.equal(sat(sheet,tri([1,1,0],[3,2,0],[1,3,0])),true)
  assert.equal(sat(sheet,tri([0,0,1.55],[4,0,1.55],[0,4,1.55])),false)
  assert.equal(sat(sheet,tri([1,1,-2],[1,1,3],[1,2,4])),true)
  const mesh=sourceMesh([0,0,0,4,0,0,0,4,0],[0,1,2],'test surface')
  assert.equal(probe([1,1,-2],[1,1,3]).gap(mesh).mm,0)
  assert.equal(probe([1,1,2],[1,1,3]).gap(mesh,1),null)
  assert.equal(probe([1,1,2],[1,1,3]).gap(mesh,3).mm,2)
  assert.ok(probe([1,1,-2],[1,1,0]).hit(mesh))
  assert.equal(probe([1,1,-2],[1,1,0]).hit(mesh,0,.01),null)
})

test('Rebuild the actual cold instrument and validate all admitted ray samples',()=>{
  const out=checkInstrument(instrument(),null,{range:0})
  assert.deepEqual(validateInstrument('cold',out,{quick:true}),[])
})

test('Full assembly audit is current and covers five states or launch directions',()=>{
  const all=report('instrument')
  assert.equal(all.inputSHA256,fingerprint(true),'Recompute with node tools/assembly/instrument.mjs --save')
  assert.deepEqual(Object.keys(all.states),fullCases)
  for(const key of fullCases)assert.deepEqual(validateInstrument(key,all.states[key]),[])
  const peak=row=>Math.max(...row.optics.surfaceCheck.fields.map(f=>f.peakLateral_nm))
  const e04=peak(all.states.e04_117_forward),changed=peak(all.states.m2_plus_005_forward)
  assert.ok(e04>2.70&&e04<2.75&&changed>6.20&&changed<6.30)
})

test('Independent closed blanks include both tessellations and the same time-stamped baseline',()=>{
  const all=report('optical')
  assert.equal(all.inputSHA256,fingerprint(),'Recompute with node tools/assembly/optical.mjs --save')
  assert.deepEqual(Object.keys(all.checks),['coarse_cold',...fullCases])
  assert.deepEqual(validateReference(all),[])
  assert.equal(all.checks.coarse_cold.subdivisions,4)
  const states=opticalStates()
  for(const key of fullCases){
    const v=all.checks[key],f=states[key.replace(/_forward$/,'')]
    assert.equal(v.frames,f?.time_s??null)
    assert.equal(v.angle_urad,f?.actual.angle??null)
    assert.equal(v.subdivisions,8)
  }
})
