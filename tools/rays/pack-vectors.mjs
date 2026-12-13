// Rebuild the optional E04 displacement sidecar with the public ROM.
import { readFileSync,writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { gunzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
import { loadSolver } from '../../src/solver/index.js'

const repo=new URL('../../',import.meta.url)
const load=k=>readFileSync(new URL(k,repo))
const save=(k,v)=>writeFileSync(new URL(k,repo),v)
const frames=JSON.parse(gunzipSync(load('data/e04/e04.json.gz'))).frames
const solver=await loadSolver({bytes:load('data/solver/g3.bin')})
assert.equal(frames.length,121)
let state
const rows=frames.map((frame,i)=>{
  assert.equal(frame.seq,i);assert.equal(frame.time_s,i*1.5)
  state=i?solver.stepApplied(state,frame.actual):solver.initial(frame.actual)
  const front=solver.readMechanical(state,{displacementsOnly:true}).mirrors
  return Float64Array.from(front.flatMap(m=>Array.from(m.xyz_displacement_nm)))
})
// Complete pivoting on the frame × displacement matrix. The rank is chosen
// by scanning the true residual of all stored values, not an SVD estimate.
const n=rows[0].length,modes=[]
let remainder
for(;;){
  let peak=0,pivotRow=-1,pivotCol=-1
  for(let i=0;i<rows.length;i++)for(let j=0;j<n;j++){
    const z=Math.abs(rows[i][j])
    if(z>peak){peak=z;pivotRow=i;pivotCol=j}
  }
  if(peak<=1e-9){remainder=peak;break}
  const row=rows[pivotRow],pivot=row[pivotCol]
  const amplitude=rows.map(r=>r[pivotCol])
  const basis=row.map(x=>x/pivot)
  const scale=Math.ceil(peak/2e-10)
  assert(scale<=2147483647)
  modes.push({basis,amplitude,scale})
  for(let i=0;i<rows.length;i++)for(let j=0;j<n;j++)rows[i][j]-=amplitude[i]*basis[j]
}
const buf=Buffer.alloc(1000000)
let at=0
at+=buf.write('E04XYZ01')
for(const k of [rows.length,n,modes.length,15])at=buf.writeUInt16LE(k,at)
at+=4
for(const frame of frames)at=buf.writeDoubleLE(frame.actual.angle,at)
for(const mode of modes){
  at=buf.writeUInt32LE(mode.scale,at)
  for(const v of mode.amplitude)at=buf.writeDoubleLE(v,at)
  for(const v of mode.basis){
    const code=Math.round(v*mode.scale)
    let x=code<0?-2*code-1:2*code
    while(x>=128){
      buf[at++]=(x&127)|128
      x=Math.floor(x/128)
    }
    buf[at++]=x
  }
}
const out=buf.subarray(0,at)
let hash=2166136261
for(const b of out.subarray(20))hash=Math.imul(hash^b,16777619)
out.writeUInt32LE(hash>>>0,16)
const sha=createHash('sha256').update(out).digest('hex')
save('data/rays/e04-vectors.bin',out)
save('data/rays/vector-hash.js',"export const vectorSHA256='"+sha+"'\nexport const vectorBytes="+out.length+"\n")
console.log({frames:rows.length, dimension:n, rank:modes.length, bytes:out.length,
  remainder_nm:remainder, upperBound_nm:remainder+1e-10*modes.length,sha})
