// Precompute virtual thermometers using the exact applied E04 history.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {loadSolver} from '../src/solver/index.js'
const dir=new URL('../data/',import.meta.url)
const solver=await loadSolver({bytes:readFileSync(new URL('solver/g3.bin',dir))})
const record=JSON.parse(gunzipSync(readFileSync(new URL('e04/run.bin',dir))))
const csv=['seq,time_s,mirror,sensor,side,x_mm,y_mm,z_mm,dT_K']
let state
const round=v=>Number.isFinite(v)?+v.toPrecision(10):v
const samples=record.frames.map((f,i)=>{
 state=i?solver.stepApplied(state,f.actual,1.5,f.target):solver.initial(f.actual)
 const d=solver.diagnostics(state)
 if(d.time_s!==f.time_s)throw Error('E04 time mismatch')
 for(const z of d.mirrors){
  const src=f.mirrors.find(m=>m.id===z.id)
  if(Math.abs(src.fluid_dT_K-z.fluid_dT_K)>1e-6)throw Error('Outlet disagreement '+i)
  for(const p of z.sensors){
   csv.push([i,f.time_s,z.id,p.id,p.side,...p.xyz_mm.map(round),round(p.dT_K)].join(','))
  }
 }
 return d
})
const text=JSON.stringify(samples,(_,x)=>typeof x==='number'?round(x):x)
writeFileSync(new URL('e04/probes.bin',dir),gzipSync(text,{level:9}))
writeFileSync(new URL('e04/virtual-probes.csv',dir),csv.join('\n')+'\n')
console.log(samples.length,'diagnostic frames,',csv.length-1,'individual temperatures')
