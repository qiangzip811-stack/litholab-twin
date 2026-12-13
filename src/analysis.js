import {geometry,poses,trace,traceFan,compareRays} from './rays/index.js'
import * as rays from './rays/index.js'
import {decodeVectors} from './rays/vectors.js'
import bytes from '../data/rays/e04-vectors.bin'
import {builtIn,finite,largest,coords,valuesAt,spanFor,extrema} from './record.js'
const enrich=decodeVectors(bytes),cache=new WeakMap()
export function vectorFrame(f){
 if(!f||f._index==null||builtIn.frames[f._index]!==f||!f.mirrors[0].normal_nm)return f
 if(!cache.has(f))cache.set(f,enrich(f))
 return cache.get(f)
}
export function asModel(run,f){
 if(!run.native||!f||!finite(f.actual?.angle)||!f.mirrors?.every(m=>m.normal_nm?.every(finite)))return null
 return vectorFrame(f)
}
export const uvOptions=[[0,0],[.55,0],[-.55,0],[0,.55],[0,-.55],[.05,0]]
export const cellNames=['物面','M1','M2','M3','M4','M5','M6','晶圆']
export function arrange(run,f,fi,ref,forward=false,uvIndex=0){
 const current=asModel(run,f)
 if(!current)return null
 const flow=forward&&!!rays.traceForward
 const fn=flow?rays.traceForward:trace,bundle=flow?rays.traceForwardFan:traceFan
 const launch=uvOptions[uvIndex]
 const m=run.frames[0].fields[fi].field_mm,index=[-13,0,13].indexOf(m)
 if(index<0)return null
 const reference=ref?asModel(run,ref):null
 if(ref&&!reference)return null
 const uv=[launch,...Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*.708,Math.sin(i*Math.PI/4)*.708])]
 const fan=bundle(current,index,uv)
 const ray=fan[0],baseline=fn(reference,index,{uv:launch})
 const delta=compareRays(ray,baseline)
 const a=run.verifications?.find(v=>v.seq===f.seq)?.result?.retrace?.fields?.find(z=>z.field_mm===m)?.chiefRay
 const b=ref&&run.verifications?.find(v=>v.seq===ref.seq)?.result?.retrace?.fields?.find(z=>z.field_mm===m)?.chiefRay
 const archived=!flow&&!uvIndex&&a&&b?compareRays(a,b):null
 const source=ray.mode==='vector'?'三分量重追':'法向位移近似'
 const maxShift=Math.max(...delta.shifts_nm.map(p=>Math.hypot(...p)))
 const target=85e6/Math.max(maxShift,1e-9),decade=10**Math.floor(Math.log10(target))
 const zoom=maxShift>1e-7?Math.max(1,Math.floor(target/decade)*decade):1
 return {mirrors:current.mirrors,ray,fan,delta,baseline,archive:a,archived,source,ref,forward:flow,poses:poses(current),zoom}
}
export function surfaceSpec(run,f,mi,layer,reference,point=-1){
 const m=f?.mirrors?.[mi],values=valuesAt(f,mi,layer,reference,run.native)
 if(!values?.length)return null
 const g=run.native?geometry[mi]:null, geo=run.meta?.geometry?.[mi]
 const [ny,nx]=m.grid
 const span=spanFor(run,layer,mi,!!reference)
 const xyz=g?.xyz_mm||(geo?.xyz_m?Array.from({length:nx*ny},(_,j)=>coords(run,mi,j)):null)
 const normals=g?.normals||(geo?.normals?Array.from({length:nx*ny},(_,j)=>geo.normals.slice(3*j,3*j+3)):null)
 const raw=valuesAt(f,mi,'shape',reference,run.native)
 const e=extrema(m)
 const index=point>=0&&point<values.length?point:largest(values,v=>finite(v)?layer==='shape'||reference?Math.abs(v):v:null)
 const unit=layer==='temp'?'K':layer==='shape'?'nm':'W/m²'
 const factor=g?1:0
 return {mi,g,xyz,normals,nx,ny,m,span,values,index,raw,e,layer,ref:reference,unit,valid:!!xyz,layerColor:reference?'diff':layer,factor}
}
export function archiveCompare(run,fi){
 const field=run.frames[0].fields[fi]?.field_mm
 const list=(run.verifications||[]).map(v=>({t:v.time,seq:v.seq,ray:v.result?.retrace?.fields?.find(f=>f.field_mm===field)?.chiefRay})).filter(v=>v.ray)
 return list.slice(1).map((b,i)=>({t1:list[i].t,t2:b.t,...compareRays(b.ray,list[i].ray)}))
}
