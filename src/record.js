// One clock for all physical fields. No wall-clock samples are inferred.
import {gunzipSync,strFromU8} from 'fflate'
import startup from '../data/e04/run.bin'
import footprints from '../data/solver/footprints.json' with { type: 'json' }
import {fluxAt,fluxSpan} from './solver/flux.js'

export const finite=Number.isFinite
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const closest=(arr,x,fn=a=>a.time_s)=>arr.reduce((idx,y,i)=>Math.abs(fn(y)-x)<Math.abs(fn(arr[idx])-x)?i:idx,0)
export const largest=(arr,fn=v=>v)=>arr.reduce((k,v,j)=>finite(fn(v,j))&&(k<0||fn(v,j)>fn(arr[k],k))?j:k,-1)
export const traceKey=['power','temp','shape','rms','image','score']
export const metricInfo={
 power:['入射功率','W',1,'#2d65dc'],temp:['镜面温升','K',3,'#dd7518'],shape:['面形 PV','nm',3,'#0a907f'],
 rms:['波前 RMS','nm',3,'#8351c7'],image:['像心偏移','nm',3,'#2764dd'],score:['综合评分','',3,'#175be3']
}
export const physicalGates={wavefront_nm:.65,centroidAxis_nm:1.2,criticalDimension_nm:1.5,contrastLoss:.18}
export const conditions=['功率阶跃','预测预警','成像超限','调控结果']
export const options={hold:'保持',mechanical:'机械配平',thermal:'热控',joint:'联合调控'}
export const layers={temp:'温升',shape:'位移',flux:'吸收热流',rays:'光路',opd:'波前',image:'空中像'}
export const builtIn=JSON.parse(strFromU8(gunzipSync(startup)))
export const footprint=footprints.mirrors
builtIn.name='E04 · 功率阶跃'
builtIn.native=true
builtIn.packaged=true
builtIn.kind='仿真存档'
builtIn.allControls=true
builtIn.frames.forEach((f,i)=>{f._index=i})
const inFlight=new Map(),failed=new Set()
export function waitingForFields(s){
 const {run,i,page}=s
 const current=run.frames[i],base=run.frames[0]
 if(run!==builtIn||!current||page==='data'||page==='local')return []
 const frames=current.mirrors[0].dT_K?[]:[current]
 const reference=page==='inspect'&&(s.diff||s.localLight||s.layer==='rays'&&!s.cold||!s.lite&&['opd','image'].includes(s.layer))
   ||page==='control'&&['image','rays'].includes(s.ctrlView)
 if(reference&&current!==base&&!base.mirrors[0].dT_K)frames.push(base)
 return frames
}
export function binary(path){
 const text=globalThis.__EUV_FILES?.[path.replace(/^\.\//,'')]
 if(!text)return null
 const bytes=atob(text),arr=new Uint8Array(bytes.length)
 for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i)
 return arr
}
async function get(path,sha256){
 let data=binary(path)
 if(!data){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000)
   try{
    const req=await fetch('./'+path+'?v='+sha256.slice(0,12),{signal:controller.signal,cache:failed.has(path)?'reload':'default'})
    if(!req.ok)throw Error('数据段请求失败，HTTP '+req.status)
    data=new Uint8Array(await req.arrayBuffer())
   }catch(e){
    if(controller.signal.aborted)throw Error('等待物理场超时')
    if(e instanceof TypeError)throw Error('网络连接中断')
    throw e
   }finally{clearTimeout(timer)}
 }
 if(globalThis.crypto?.subtle){
   const actual=await crypto.subtle.digest('SHA-256',data)
   const s=Array.from(new Uint8Array(actual),v=>v.toString(16).padStart(2,'0')).join('')
   if(s!==sha256)throw Error('物理场文件校验失败')
 }
 return data
}
export function unpackFields(run,ch,raw){
 const buf=gunzipSync(raw)
 if(buf.byteLength%4!==0)throw Error('场数组不是完整的数值')
 const values=new Float32Array(buf.buffer,buf.byteOffset,buf.byteLength/4)
 // Validate the entire chunk before exposing even its first surface.
 const frames=run.frames.slice(ch.fromSeq,ch.fromSeq+ch.count)
 const expected=frames.reduce((sum,f)=>sum+f.mirrors.reduce((n,m)=>n+2*m.grid[0]*m.grid[1],0)+
   f.fields.reduce((n,_,i)=>n+run.layout[i].pupil_xy.length/2+run.layout[i].shape[0]*run.layout[i].shape[1],0),0)
 if(frames.length!==ch.count||values.length!==expected)throw Error('场数组长度与网格不匹配')
 if(!values.every(Number.isFinite))throw Error('物理场含有无效数值')
 let k=0
 const take=count=>{const s=values.subarray(k,k+count);k+=count;return s}
 for(const f of frames){
   for(const m of f.mirrors){
     const n=m.grid[0]*m.grid[1]
     m.dT_K=take(n);m.normal_nm=take(n)
   }
   f.fields.forEach((r,j)=>{
     const {pupil_xy,axis_nm,shape}=run.layout[j]
     r.opd_nm={pupil_xy,data:take(pupil_xy.length/2)}
     r.wafer={shape,axis_nm,data:take(shape[0]*shape[1])}
   })
 }
}
export async function fetchFrame(f){
 if(!f||f._index==null||f.mirrors[0].dT_K)return f
 const ch=builtIn.chunks.find(c=>f._index>=c.fromSeq&&f._index<c.fromSeq+c.count)
 if(!ch)throw Error('超出已存帧范围')
 if(!inFlight.has(ch.file)){
   const path='data/e04/'+ch.file
   const wait=get(path,ch.sha256).then(data=>{
    unpackFields(builtIn,ch,data)
    failed.delete(path)
   }).catch(e=>{failed.add(path);throw e}).finally(()=>inFlight.delete(ch.file))
   inFlight.set(ch.file,wait)
 }
 await inFlight.get(ch.file)
 return f
}
export function sample(f,metric,mi=0,fi=null){
 if(!f)return null
 if(f.scalars)return f.scalars[metric]??null
 const m=f.mirrors[mi]
 const worst=fn=>{
  if(fi!=null)return fn(f.fields[fi])
  const a=f.fields.map(fn).filter(finite)
  return a.length?Math.max(...a):null
 }
 switch(metric){
  case 'power':return f.actual?.power
  case 'temp':return m.surface_peak_dT_K??m.peak_dT_K
  case 'shape':return m.normal_pv_nm
  case 'score':return f.score
  case 'rms':return worst(r=>r?.rms_nm)
  case 'image':return worst(r=>{const a=r?.centroid_nm?.filter(finite).map(Math.abs);return a?.length?Math.max(...a):null})
  case 'flow':return f.actual?.flow
  case 'angle':return f.actual?.angle
  case 'tin':return f.actual?.tin
  case 'flux':return m.absorbed_W
 }
 return null
}
export function diagnose(f,limits=physicalGates){
 if(!limits)return {fi:null,ratio:null,metric:'score',name:'未提供判据',v:null,unit:''}
 if(!f.fields?.length)return {fi:null,ratio:f.score,metric:'score',name:'综合评分',v:f.score,unit:''}
 const rows=[]
 for(const [fi,r] of f.fields.entries()){
   if(finite(r.roots)&&r.roots!==4)return {fi,metric:'image',name:'阈值交点缺失',v:r.roots,unit:'个',ratio:null,missing:true}
   function add(metric,name,v,limit,unit='nm'){
     if(finite(v)&&finite(limit)&&limit>0)rows.push({fi,metric,name,v,limit,unit,ratio:Math.abs(v)/limit})
   }
   add('opd','波前 RMS',r.rms_nm,limits.wavefront_nm)
   for(let j=0;j<2;j++){
     add('image','像心偏移 '+['X','Y'][j],r.centroid_nm?.[j],limits.centroidAxis_nm)
     add('image','线宽偏差 '+(j+1),r.cd_nm?.[j],limits.criticalDimension_nm)
   }
   if(finite(r.contrast_loss))add('image','边缘裕量损失',100*Math.max(0,r.contrast_loss),100*limits.contrastLoss,'%')
 }
 return rows[largest(rows,x=>x.ratio)]||{fi:0,metric:'image',name:'未提供独立判据',v:null,unit:'',ratio:null}
}
// Only compare a recorded decision with an exact endpoint in the same run.
// A branch or an incomplete archive must not silently snap to a nearby frame.
export function decisionWindow(run,decision){
 if(run!==builtIn||!run.decisions.includes(decision))return null
 const now=run.frames.find(f=>f.seq===decision.seq)
 if(!now||now.time_s!==decision.time||!finite(decision.horizon)||decision.horizon<=0)return null
 const horizon=now.time_s+decision.horizon
 const index=run.frames.findIndex(f=>f.time_s===horizon)
 const later=index<0?null:run.frames[index]
 const changes=run.decisions.filter(d=>d.applied&&d.time>now.time_s&&d.time<horizon)
 return {now,horizon,index,later,changes}
}
export function quality(f,run){
 if(!f)return ['未知','muted']
 if(run.experimental){
  if(f.fields?.some(g=>finite(g.roots)&&g.roots!==4))return ['交点缺失','bad']
  if(f.passed===false||finite(f.score)&&f.score>1)return ['试算超限','bad']
  return finite(f.score)?['反馈试算','warn']:['待核验','muted']
 }
 if(f.fields?.some(g=>finite(g.roots)&&g.roots!==4))return ['交点缺失','bad']
 if(f.passed===false)return ['成像超限','bad']
 if(!finite(f.score))return f.passed===true?['文件通过','ok']:['待核验','muted']
 if(!run.native&&!run.meta?.scoreLimits)return f.passed===true?['文件通过','ok']:['文件评分','muted']
 if(f.score>1)return ['成像超限','bad']
 if(f.score>=.9)return ['接近限值','warn']
 if(run.decisions?.find(x=>x.seq===f.seq&&x.risk))return ['预测预警','warn']
 return ['正常','ok']
}
export function events(run){
 const a=run.frames,ev=[]
 function add(i,name,kind,icon,key){if(i>=0)ev.push({i,t:a[i].time_s,name,kind,icon,key})}
 const powerChange=a.findIndex((f,i)=>i>0&&finite(f.target?.power??f.actual?.power)&&(f.target?.power??f.actual.power)!==(a[0].target?.power??a[0].actual?.power))
 add(powerChange,'入射功率变化','blue','Zap','power')
 const watch=run.decisions?.find(d=>d.risk)
 const q=watch?a.findIndex(f=>f.seq===watch.seq):a.findIndex(f=>quality(f,run)[0]==='接近限值')
 add(q,watch?'预测预警':'接近限值','warn','Activity','predict')
 const actions=run.decisions?.find(d=>d.applied)
 if(actions&&actions.seq!==watch?.seq)add(a.findIndex(f=>f.seq===actions.seq),'控制器介入','blue','SlidersHorizontal','predict')
 add(a.findIndex(f=>quality(f,run)[1]==='bad'),'首次成像超限','bad','ScanLine','alarm')
 if(a.length>1)add(a.length-1,run.verifications?.some(v=>v.seq===a.at(-1).seq)?'末帧复核':'末帧结果','blue','Flag','end')
 if(!ev.length)add(0,'查看首帧','blue','Scan','start')
 return ev.sort((a,b)=>a.i-b.i)
}
export const fieldPos=(f,j)=>f?.fields?.[j]?.field_mm
export function extrema(m){
 const peak=m?.dT_K?.length?largest(m.dT_K):-1
 const def=m?.normal_nm?.length?largest(m.normal_nm,n=>finite(n)?Math.abs(n):null):-1
 return {peak,def}
}
export function coords(run,mi,idx){
 const a=run.meta?.geometry?.[mi]?.xyz_m
 return a&&idx>=0&&idx*3+2<a.length?[a[3*idx]*1e3,a[3*idx+1]*1e3,a[3*idx+2]*1e3]:null
}
export function valuesAt(f,mi,layer,ref=null,native=true){
 const m=f?.mirrors?.[mi],r=ref?.mirrors?.[mi]
 if(!m)return null
 if(layer==='flux'){
   const now=fluxAt(f,mi,native)
   if(!ref||!now)return now
   const base=fluxAt(ref,mi,native)
   if(!base)return null
   for(let j=0;j<now.length;j++)now[j]-=base[j]
   return now
 }
 const key=layer==='temp'?'dT_K':'normal_nm',a=m[key]
 if(!ref||!a)return a
 const b=r?.[key]
 return a.length===b?.length&&m.grid.join()==r.grid.join()?Array.from(a,(x,j)=>finite(x)&&finite(b[j])?x-b[j]:null):null
}
export function spanFor(run,layer,mi,difference=false){
 const r=run.limits
 if(layer==='flux')return fluxSpan(run,mi,difference)
 const width=r?.[layer==='image'?(difference?'deltaI':'max'):layer==='shape'?(difference?'deltaU':'nm'):layer==='temp'?(difference?'deltaT':'dt'):'opd']
 const h=(width>0?width:1)*(layer==='opd'&&difference?2:1)
 return [difference||layer==='shape'||layer==='opd'||(layer==='temp'&&run.cool)?-h:0,h]
}
export function spatialRanges(run){
 const k={max:0,dt:0,nm:0,opd:0,deltaI:0,deltaT:0,deltaU:0}
 function absmax(a,key,base,dk){
  if(!a)return
  for(let i=0;i<a.length;i++){
   if(!finite(a[i]))continue
   if(key==='dt'&&a[i]<0)run.cool=true
   k[key]=Math.max(k[key],Math.abs(a[i]))
   if(base&&dk&&finite(base[i]))k[dk]=Math.max(k[dk],Math.abs(a[i]-base[i]))
  }
 }
 for(const f of run.frames){
  f.mirrors.forEach((m,i)=>{
    const orig=run.frames[0].mirrors[i]
    absmax(m.dT_K,'dt',orig.dT_K,'deltaT')
    absmax(m.normal_nm,'nm',orig.normal_nm,'deltaU')
  })
  f.fields.forEach((g,i)=>{
    absmax(g.wafer?.data,'max',run.frames[0].fields[i]?.wafer?.data,'deltaI')
    absmax(g.opd_nm?.data,'opd')
  })
 }
 run.limits=k
 return run
}
