import test from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { buildSync } from 'esbuild'
import { bytes, create, footprints } from './checks.mjs'
import { thermalFootprints } from '../../src/rays/footprints.js'
import { resolveEUV } from '../../src/solver/flux.js'

const sim = await create(), first = sim.initial(), tables = footprints().mirrors
const absmax = a => Math.max(...a.map(Math.abs))
const sum = a => a.reduce((x,y)=>x+y,0)
const close = (a,b,eps=1e-12) => assert(Math.abs(a-b)<=eps,a+' versus '+b)

// Exercise the actual browser entry points, including the binary loader and
// structured transfer of output buffers. No server or DOM is required.
const root = fileURLToPath(new URL('../../',import.meta.url))
const browser = (entry,format) => buildSync({
  absWorkingDir:root,entryPoints:[entry],bundle:true,format,platform:'browser',
  write:false,loader:{'.bin':'binary'}
}).outputFiles[0].text
const api = {exports:{}}
new Function('module',browser('src/record.js','cjs'))(api)
const {builtIn,valuesAt,spanFor} = api.exports
const heat = (frame,i,ref=null) => valuesAt(frame,i,'flux',ref,true)

function createWorker() {
  let serial=0
  const promises = new Map()
  const self = {postMessage(msg,transfer=[]) {
    if (msg.status) return
    const {resolve,reject} = promises.get(msg.id)
    promises.delete(msg.id)
    if (msg.error) reject(new Error(msg.error))
    else resolve(structuredClone(msg.result,{transfer}))
  }}
  new Function('self',browser('src/compute.worker.js','iife'))(self)
  return data => new Promise((resolve,reject)=>{
    const id = ++serial
    promises.set(id,{resolve,reject})
    self.onmessage({data:{id,...data}})
  })
}

// Independent 2 × 2 Gaussian quadrature on each native 3-D bilinear cell.
// The nodal area is ∫ N_i |∂r/∂ξ × ∂r/∂η| dξ dη, not a uniform projected area.
function q1Areas(g) {
  const [ny,nx]=g.grid, area=new Float64Array(nx*ny), x=g.xyz_m
  const corners=[[-1,-1],[1,-1],[-1,1],[1,1]]
  for(let y=0;y<ny-1;y++) for(let i=0;i<nx-1;i++){
    const k=y*nx+i, nodes=[k,k+1,k+nx,k+nx+1]
    for(const [p,q] of corners){
      const a=p/Math.sqrt(3), b=q/Math.sqrt(3), dx=[0,0,0], dy=[0,0,0]
      for(const [j,[u,v]] of corners.entries()) for(let c=0;c<3;c++){
        dx[c]+=x[3*nodes[j]+c]*u*(1+v*b)/4
        dy[c]+=x[3*nodes[j]+c]*v*(1+u*a)/4
      }
      const jac=Math.hypot(dx[1]*dy[2]-dx[2]*dy[1],dx[2]*dy[0]-dx[0]*dy[2],dx[0]*dy[1]-dx[1]*dy[0])
      for(const [j,[u,v]] of corners.entries())area[nodes[j]]+=jac*(1+u*a)*(1+v*b)/4
    }
  }
  return area
}
const areas = sim.geometry().map(q1Areas)

function checkLoad(frame,weights,ledger=null) {
  let total=0
  for(const [i,m] of frame.mirrors.entries()){
    const q=heat(frame,i), n=m.grid[0]*m.grid[1]
    assert(m.euv_node_W instanceof Float64Array && m.euv_flux_W_m2 instanceof Float64Array)
    assert.equal(m.euv_node_W.length,n)
    assert.equal(q.length,n)
    assert.deepEqual(q,m.euv_flux_W_m2)
    for(let j=0;j<n;j++){
      const watts=weights[i][j]*frame.actual.power
      assert.equal(m.euv_node_W[j],watts)
      assert.equal(q[j],watts/tables[i].area_m2[j])
    }
    close(sum(m.euv_node_W),m.absorbed_W)
    close(sum(q.map((v,j)=>v*areas[i][j])),m.absorbed_W)
    if(ledger)close(m.absorbed_W,ledger.mirrors[i].absorbed_W)
    total+=m.absorbed_W
  }
  assert(total<=frame.actual.power+1e-12)
}
const fixed=tables.map(m=>m.node_W_per_W)

test('all 932 Q1 surface areas match the 3-D geometry and IR is excluded even at zero EUV power',()=>{
  assert.equal(sum(areas.map(a=>a.length)),932)
  for(const [i,a] of areas.entries())for(const [j,v] of a.entries()){
    assert(v>0)
    close(v,tables[i].area_m2[j],3e-18)
  }
  const dark=sim.initial({power:0,ir:[.3,.1,.2,.3]})
  const ledger=sim.diagnostics(dark), f=sim.read(dark)
  assert(ledger.mirrors[0].ir_W>0 && f.mirrors[0].surface_peak_dT_K>0)
  checkLoad(f,fixed,ledger)
  assert(f.mirrors.every(m=>m.euv_flux_W_m2.every(q=>q===0)))
  assert.equal(sim.read(dark,{detail:false}).mirrors[0].euv_node_W,undefined)
})

test('all packaged E04 frames use the effective incident power and fixed nodal footprints before lazy field loading',()=>{
  assert.equal(builtIn.frames.length,121)
  const base=builtIn.frames[0]
  for(const f of builtIn.frames)for(const [i,m] of f.mirrors.entries()){
    const q=heat(f,i), delta=heat(f,i,base)
    close(sum(q.map((v,j)=>v*areas[i][j])),m.absorbed_W)
    for(let j=0;j<q.length;j++){
      const unit=fixed[i][j], dA=tables[i].area_m2[j]
      assert.equal(q[j],f.actual.power*unit/dA)
      assert.equal(delta[j],q[j]-base.actual.power*unit/dA)
    }
  }
  for(let i=0;i<6;i++){
    assert.equal(absmax(heat(builtIn.frames[6],i,base)),0)
    const next=heat(builtIn.frames[7],i,base)
    assert(absmax(next)>0)
    assert.deepEqual(spanFor(builtIn,'flux',i,true),[-absmax(next),absmax(next)])
  }
})

test('an accepted solve uses its exact projected RHS and preserves it across mutations and session restoration',()=>{
  // The loose tolerance intentionally separates this single accepted input
  // from the following endpoint trace. The production default remains 1e-10.
  const r=sim.coupledStep(first,{power:12,angle:.005},{thermalFootprints,tolerance:.01})
  assert(r.converged && r.iterations===1 && r.residual>1e-10)
  const a=sim.read(r.state), key=sim.checkpoint(r.state)
  assert.equal(a.fluxMode,'applied')
  checkLoad(a,r.appliedWeights,sim.diagnostics(r.state))
  assert(a.mirrors.some((m,i)=>m.euv_node_W.some((w,j)=>w!==r.footprints.weights[i][j]*12)))
  const original=structuredClone(a)
  for(const w of r.appliedWeights)w.fill(0)
  a.mirrors[0].euv_node_W.fill(0)
  a.mirrors[2].euv_flux_W_m2.fill(0)
  assert.deepEqual(sim.read(sim.restore(key)),original)
  const again=sim.read(sim.step(r.state))
  assert(again.experimental)
  assert.equal(again.fluxMode,'nominal')
  checkLoad(again,fixed)
})

test('same-power spot motion survives initial-state subtraction and has per-mirror signed scales over the entire run',()=>{
  const start=sim.read(first), cmd={angle:.005}
  const result=sim.coupledStep(first,cmd,{thermalFootprints})
  assert(result.converged && result.residual<=1e-10)
  const next=sim.coupledStep(result.state,{angle:-.005},{thermalFootprints})
  assert(next.converged)
  const frame=sim.read(result.state), end=sim.read(next.state), steady=sim.read(sim.step(first,cmd))
  checkLoad(frame,result.appliedWeights,sim.diagnostics(result.state))
  checkLoad(end,next.appliedWeights,sim.diagnostics(next.state))
  const run={native:true,frames:[start,frame,end]}
  for(let i=0;i<6;i++){
    assert.equal(start.actual.power,frame.actual.power)
    assert.equal(absmax(heat(steady,i,start)),0)
    assert.equal(absmax(heat(frame,i,frame)),0)
    const signed=heat(frame,i,start)
    assert(signed.some(v=>v>0) && signed.some(v=>v<0))
    const diff=heat(end,i,frame)
    assert.deepEqual(diff,heat(end,i).map((v,j)=>v-frame.mirrors[i].euv_flux_W_m2[j]))
    const h=Math.max(...run.frames.map(f=>absmax(heat(f,i,start))))
    assert(h>1e-8 && h<.01)
    assert.deepEqual(spanFor(run,'flux',i,true),[-h,h])
    assert.deepEqual(spanFor(run,'flux',i,false),[0,Math.max(...run.frames.map(f=>absmax(heat(f,i))))])
  }
})

test('unconverged, unregistered, scalar-only or malformed loads cannot silently become nominal fields',()=>{
  const r=sim.coupledStep(first,{power:12,angle:.005},{thermalFootprints,maxIterations:1})
  assert(!r.converged && r.appliedWeights===null && r.footprints===null)
  assert.equal(r.state,first)
  const pool=fixed.map(x=>new Float64Array(x.length)), scratch={}
  function pooled(frame) {
    const result=thermalFootprints(frame)
    result.weights.forEach((row,i)=>pool[i].set(row))
    return Object.assign(scratch,result,{weights:pool})
  }
  const reused=sim.coupledStep(first,{power:12,angle:.005},{thermalFootprints:pooled,maxIterations:1})
  assert.equal(reused.converged,false)
  assert.equal(reused.residual,r.residual)
  const a=sim.read(first), m=a.mirrors[0]
  assert.equal(a.fluxMode,'nominal')
  assert.equal(valuesAt(a,0,'flux',null,false),null)
  assert.equal(heat({...a,scalars:{power:6}},0),null)
  assert.equal(heat(sim.read(first,{detail:false}),0),null)
  assert.equal(heat({...builtIn.frames[0],experimental:true},0),null)
  const bad={...a,fluxMode:'applied',mirrors:[{...m,euv_node_W:undefined}]}
  assert.equal(heat(bad,0),null)
  assert.equal(heat(a,0,bad),null)
  for(const edit of [
    {grid:[15,11]}, {id:'M2'}, {euv_node_W:[0]}, {absorbed_W:0},
    {euv_node_W:m.euv_node_W.map((x,j)=>j?x:-1)},
    {euv_node_W:m.euv_node_W.map((x,j)=>j?x:NaN)},
    {euv_flux_W_m2:m.euv_flux_W_m2.map((x,j)=>j?x:1+x)}
  ])assert.equal(resolveEUV({...m,...edit},0,6,'applied'),null)
  assert.equal(resolveEUV(m,0,6,'unknown'),null)
  assert.equal(resolveEUV(m,0,3,'nominal'),null)
  assert.deepEqual(resolveEUV({...m,euv_flux_W_m2:undefined},0,6,'applied').euv_flux_W_m2,m.euv_flux_W_m2)
})

test('worker transfers applied node fields and restores a feedback origin without inventing a nominal history',async()=>{
  const send=createWorker()
  const request={job:'branch',feedback:true,horizon:1.5,controls:{angle:.005}}
  const history=[{time_s:0,actual:first.actual,target:first.target}]
  const result=await send({...request,history,bytes:bytes()})
  const [start,end]=result.frames
  assert(start.experimental && end.experimental && end.feedback.converged)
  assert.equal(start.fluxMode,'nominal')
  assert.equal(end.fluxMode,'applied')
  const independent=sim.coupledStep(first,request.controls,{thermalFootprints})
  checkLoad(start,fixed)
  checkLoad(end,independent.appliedWeights,sim.diagnostics(independent.state))
  const resumed=await send({...request,history:result.frames,controls:{power:12}})
  const [origin,updated]=resumed.frames
  assert.equal(origin.fluxMode,'applied')
  assert.deepEqual(origin.mirrors,end.mirrors)
  assert.equal(updated.time_s,3)
  for(let i=0;i<6;i++){
    assert.equal(absmax(heat(origin,i,end)),0)
    const delta=heat(updated,i,origin)
    close(sum(delta.map((v,j)=>v*areas[i][j])),updated.mirrors[i].absorbed_W-end.mirrors[i].absorbed_W)
  }
  const external=JSON.parse(JSON.stringify(result.frames,(k,v)=>k==='checkpoint'?undefined:ArrayBuffer.isView(v)?Array.from(v):v))
  await assert.rejects(send({...request,history:external}),/检查点/)
  for(let i=0;i<6;i++)assert.deepEqual(heat(external[1],i),heat(end,i))
  const io={exports:{}}
  new Function('module',browser('src/io/adapters.js','cjs'))(io)
  const saved={runId:'export',meta:{...result.meta,geometry:builtIn.meta.geometry},
    frames:external.map(f=>({...f,runId:'export'}))}
  const restored=io.exports.sanitize(saved)
  assert(restored.native && restored.experimental && !restored.allControls)
  assert(!restored.frames[1].checkpoint)
  assert.equal(restored.frames[1].fluxMode,'applied')
  for(let i=0;i<6;i++){
    assert.deepEqual(heat(restored.frames[1],i,restored.frames[0]),heat(end,i,start))
    assert.deepEqual(restored.frames[1].mirrors[i].xyz_displacement_nm,end.mirrors[i].xyz_displacement_nm)
  }
  const invalid=structuredClone(saved)
  invalid.frames[1].mirrors[1].euv_node_W[30]+=.001
  assert.throws(()=>io.exports.sanitize(invalid))
  for(const m of invalid.frames[1].mirrors){
    delete m.euv_node_W
    delete m.euv_flux_W_m2
  }
  const incomplete=io.exports.sanitize(invalid)
  assert.equal(heat(incomplete.frames[1],0),null)
  assert.equal(heat(incomplete.frames[0],0,incomplete.frames[1]),null)
  const conventional=await send({...request,feedback:false,history})
  assert(conventional.frames.every(f=>f.fluxMode==='nominal'&&!f.experimental))
  checkLoad(conventional.frames[1],fixed)
})
