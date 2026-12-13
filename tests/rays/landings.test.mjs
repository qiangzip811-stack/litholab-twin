import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {geometry,poses,pointWorld,surfaceAt,traceForwardFan} from '../../src/rays/index.js'
import {decodeVectors} from '../../src/rays/vectors.js'
import {modes} from '../../src/rays/diffraction.js'
import {thermalFootprints} from '../../src/rays/footprints.js'

const read=file=>readFileSync(new URL('../../'+file,import.meta.url))
const snapshots=JSON.parse(read('tests/rays/e04-chief.json'))
const enrich=decodeVectors(read('data/rays/e04-vectors.bin'))
const vectors=snapshots.map(f=>enrich({...f,seq:f.time_s/1.5,runId:'E04'}))
const hot=vectors.find(f=>f.time_s===117)
const tilted={...hot,actual:{...hot.actual,angle:.005}}
const fixed=JSON.parse(read('data/solver/footprints.json')).mirrors
const launches=modes()
const fields=['world_mm','local_mm','incident_W_per_W','fieldIndex']
const run=f=>thermalFootprints(f,{landings:true})
const sum=a=>a.reduce((s,v)=>s+v,0)
const close=(a,b,eps)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=eps,a+' vs '+b)
const diff=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])))

// Independently invert x=s*w(y) and evaluate the native bilinear shape
// functions. The reported (x,y) are material coordinates BEFORE adding u.
function material(i,frame,x,y){
 const g=geometry[i],[ny,nx]=g.grid
 let row=0
 while(row<ny-2&&g.y_mm[row+1]<=y)row++
 const dy=g.y_mm[row+1]-g.y_mm[row],v=(y-g.y_mm[row])/dy
 const width=(1-v)*g.width_mm[row]+v*g.width_mm[row+1]
 const s=(x/width+1)*(nx-1)/2,col=Math.min(nx-2,Math.max(0,Math.floor(s)))
 const u=s-col,k=nx*row+col
 assert.ok(u>=-1e-9&&u<=1+1e-9&&v>=-1e-9&&v<=1+1e-9)
 const map=[[k,(1-u)*(1-v)],[k+1,u*(1-v)],[k+nx,(1-u)*v],[k+nx+1,u*v]]
 const p=[x,y,surfaceAt(i,x,y)[0]]
 const m=frame?.mirrors[i]
 if(m)for(const [j,w] of map)for(let d=0;d<3;d++){
  const value=m.xyz_displacement_nm?.[3*j+d]??m.normal_nm[j]*g.normals[j][d]
  p[d]+=w*value*1e-6
 }
 return {p,map}
}

test('Opt-in landing arrays leave the default thermal results and shape unchanged',()=>{
 for(const f of [null,...vectors,tilted,snapshots[1]]){
  const plain=thermalFootprints(f)
  assert.equal(Object.hasOwn(plain,'landings'),false)
  assert.deepEqual(thermalFootprints(f,{landings:false}),plain)
  const {landings,...opt}=run(f)
  assert.deepEqual(opt,plain)
  assert.equal(landings.length,6)
  assert.equal(plain.launched,1392)
  assert.equal(plain.stopped,200)
  assert.equal(plain.admitted,1192)
  assert.equal(plain.blankLost,0)
  for(const [j,a] of landings.entries()){
   assert.equal(a.id,'M'+(j+1))
   assert.equal(a.count,j===5?1192:1392)
   for(const [i,name] of fields.entries()){
    const array=a[name]
    assert.ok(array instanceof (i===3?Uint8Array:Float64Array))
    assert.equal(array.length,a.count*[3,2,1,1][i])
    assert.equal(array.buffer.byteLength,array.byteLength)
    assert.ok(array.every(Number.isFinite))
   }
   assert.deepEqual([0,1,2].map(k=>a.fieldIndex.filter(v=>v===k).length),
     j===5?[397,398,397]:[464,464,464])
   assert.equal(sum(a.incident_W_per_W),plain.mirrors[j].incident_fraction)
   close(sum(a.incident_W_per_W),fixed[j].incident_fraction,5e-14)
  }
 }
})

test('All material coordinates reconstruct the actual surface and Q1 absorbed nodal powers',()=>{
 for(const f of [null,...vectors,tilted,snapshots[1]]){
  const out=run(f),pose=poses(f)
  for(const [m,row] of out.landings.entries()){
   const expected=new Float64Array(geometry[m].xyz_mm.length)
   const absorptance=fixed[m].absorption_fraction/fixed[m].incident_fraction
   for(let i=0;i<row.count;i++){
    const x=row.local_mm[2*i],y=row.local_mm[2*i+1]
    const {p,map}=material(m,f,x,y)
    const xyz=pointWorld(pose[m],p)
    for(let j=0;j<3;j++)close(xyz[j],row.world_mm[3*i+j],1e-10)
    for(const [node,w] of map)expected[node]+=w*row.incident_W_per_W[i]*absorptance
   }
   assert.ok(diff(expected,out.weights[m])<1e-14)
  }
 }
})

test('Fixed object launches propagate the incoming power through M5 and the correct subset to M6',()=>{
 for(const f of [null,hot,tilted]){
  const out=run(f),next=new Array(6).fill(0)
  let stopped=0,stopLoss=0
  for(let field=0;field<3;field++)for(let offset=0;offset<launches.length;offset+=64){
   const part=launches.slice(offset,offset+64)
   const rays=traceForwardFan(f,field,part.map(x=>x.uv))
   for(let i=0;i<rays.length;i++){
    const ray=rays[i]
    let power=part[i].power
    for(let j=0;j<6;j++){
     const k=next[j]++,row=out.landings[j],ref=ray.hits[j]
     assert.equal(row.fieldIndex[k],field)
     close(row.incident_W_per_W[k],power,1e-16)
     for(let l=0;l<3;l++)close(row.world_mm[3*k+l],ray.points[j+1][l],1e-10)
     for(let l=0;l<2;l++)close(row.local_mm[2*k+l],ref.local_mm[l],1e-10)
     power*=fixed[j].reflected_fraction/fixed[j].incident_fraction
     if(j===4&&!ray.stop.open){stopped++;stopLoss+=power;break}
    }
   }
  }
  assert.deepEqual(next,out.landings.map(r=>r.count))
  assert.equal(stopped,out.stopped)
  close(stopLoss,out.mirrors[4].stop_loss_fraction,1e-14)
  close(sum(out.landings[5].incident_W_per_W)+stopLoss,out.mirrors[4].reflected_fraction,5e-14)
 }
 const a=run(hot).landings,b=run(tilted).landings
 assert.deepEqual(a[0],b[0])
 assert.ok(diff(a[1].local_mm,b[1].local_mm)>1e-8)
 assert.ok(diff(a[5].world_mm,b[5].world_mm)>1e-5)
})

test('Landing buffers can be mutated and transferred without detaching cache or input data',()=>{
 const first=run(hot),reference=run(hot)
 const transfer=first.landings.flatMap(row=>fields.map(k=>row[k].buffer))
 assert.equal(new Set(transfer).size,24)
 first.landings[0].world_mm[0]=9999
 first.landings[1].local_mm[1]=9999
 first.landings[2].fieldIndex[1]=19
 first.landings[3].incident_W_per_W[0]=9999
 const delivered=structuredClone(first.landings,{transfer})
 assert.equal(delivered[0].world_mm[0],9999)
 assert.ok(transfer.every(b=>b.byteLength===0))
 assert.deepEqual(first.weights,reference.weights)
 assert.deepEqual(run(hot),reference)
})
