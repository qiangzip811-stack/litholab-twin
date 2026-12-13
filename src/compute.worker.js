// This worker computes virtual branches only. There is no command channel
// from the browser to controllers, measurement equipment or a network solver.
import {loadSolver} from './solver/index.js'
import {thermalFootprints} from './rays/footprints.js'
import {recheck} from './rays/recheck.js'
let solver
const cancelled=new Set()
const yieldTask=id=>new Promise((resolve,reject)=>setTimeout(()=>cancelled.has(id)?reject(Error('已取消')):resolve(),0))
const keys=['time_s','actual','target','mirrors','fields','score','passed','experimental','modelVersion','fluxMode']
const publicRead=(st,detail=true,save=true)=>{
 const d=solver.read(st,{detail})
 const frame=Object.fromEntries(keys.filter(k=>k in d).map(k=>[k,d[k]]))
 if(save&&detail&&solver.checkpoint)frame.checkpoint=solver.checkpoint(st)
 return frame
}
const limited=v=>Object.fromEntries(Object.entries(v).filter(([k])=>['power','flow','angle','tin','ir'].includes(k)))
function observe(history){
 if(history?.at(-1)?.checkpoint){
   const state=solver.restore(history.at(-1).checkpoint)
   const first=solver.restore(history[0].checkpoint)
   return {state,first}
 }
 if(!history?.length||history.length>301)throw Error('缺少可恢复的热历史。')
 if(history.some(f=>f.experimental||f.feedback||f.fluxMode==='applied'))throw Error('移动足迹历史需要原计算会话的检查点。')
 let state=solver.initial(limited(history[0].actual))
 if(history[0].time_s!==0)throw Error('需要从零秒热平衡出发的控制记录。')
 const first=state
 for(let i=1;i<history.length;i++){
  const delta=history[i].time_s-history[i-1].time_s
  if(delta<=0||delta>1.500001)throw Error('有缺失的实际控制步，不能从当前记录重建热历史。')
  state=solver.stepApplied(state,limited(history[i].actual),delta,limited(history[i].target||history[i].actual))
 }
 return {state,first}
}
async function calculate(req,post){
 const {job,frame,history,controls,horizon,base,bytes,rows}=req
 if(job==='recheck')return recheck(frame,{detail:true})
 if(job==='footprint')return thermalFootprints(frame)
 if(job==='landings')return thermalFootprints(frame,{landings:true})
 if(!solver)solver=await loadSolver({base,bytes,onProgress:x=>post('加载六镜算子',x*.44)})
 post('还原热历史',.45)
 const {state,first}=observe(history)
 if(job==='attribute')return solver.attribute(state,first)
 if(job==='predict')return solver.predict(state,{target:controls||state.target,rows:rows||[]})
 if(job==='energy')return solver.diagnostics(state)
 if(job==='schedule'){
   const frames=[]
   if(!Array.isArray(rows)||rows.length<1||rows[0].time!==0)throw Error('排程必须以 0 s 开始')
   let p=solver.initial(rows[0].input)
   const duration=rows.at(-1).time
   if(duration>300||!Number.isFinite(duration))throw Error('浏览器试算最多 300 秒。')
   frames.push(publicRead(p))
   let k=0
   while(p.time_s<duration-1e-7){
    if(frames.length>=300)throw Error('有效积分段超过 300，请分段运行。')
    while(k+1<rows.length&&rows[k+1].time<=p.time_s+1e-7)k++
    const dt=Math.min(1.5,(rows[k+1]?.time??duration)-p.time_s)
    if(!(dt>0))throw Error('排程时刻需严格递增。')
    p=solver.step(p,rows[k].input,dt)
    const f=publicRead(p)
    if(Math.abs(f.time_s-rows[k+1]?.time)<1e-7)f.target={...f.target,...rows[k+1].input}
    frames.push(f)
    if(frames.length%10===0){post('积分与三场成像',.48+.52*p.time_s/duration);await yieldTask(req.id)}
   }
   return {frames,meta:solver.meta}
 }
 if(job!=='branch'||![1.5,6,15,30,60,90,180].includes(horizon))throw Error('请检查推演时长')
 let hot=state,baseState=state,nominal=state,feedback=null
 const comparison=[],frames=[],pending=[],steps=Math.round(horizon/1.5)
 const keep=limited(req.referenceTargets||state.target)
 const stamp=(st,i)=>{
   const r=publicRead(st,true,!req.feedback);r.seq=i
   // Do not evict prior session handles on an aborted or divergent branch.
   if(req.feedback){r.experimental=true;pending.push(st)}
   return r
 }
 frames.push(stamp(hot,0))
 const asStat=st=>{
   const d=publicRead(st,false)
   return {time_s:d.time_s,score:d.score,passed:d.passed,x:d.fields.map(f=>f.centroid_nm[0]),peak:d.mirrors[0].peak_dT_K,pv:d.mirrors[0].normal_pv_nm}
 }
 comparison.push(asStat(state))
 for(let i=1;i<=steps;i++){
   if(req.feedback){
    const result=solver.coupledStep(hot,controls,{dt:1.5,thermalFootprints})
    if(!result.converged)throw Error(`第 ${i} 步足迹反馈未收敛，未提交本次推演。`)
    hot=result.state
    nominal=solver.step(nominal,controls,1.5)
    const {iterations,residual,tolerance,footprints}=result
    // Nodal EUV arrays travel on each mirror, including the inherited
    // branch origin. This summary describes the endpoint re-trace only.
    feedback={converged:true,iterations,residual,tolerance,closure:footprints.closure,admitted:footprints.admitted,launched:footprints.launched,
       max_hit_shift_nm:footprints.max_hit_shift_nm,max_relative_L1:footprints.max_relative_L1,nominal:asStat(nominal)}
   }else hot=solver.step(hot,controls,1.5)
   baseState=solver.step(baseState,keep,1.5)
   comparison.push(asStat(baseState))
   const r=stamp(hot,i)
   if(feedback){
     const nom=solver.readMechanical(nominal)
     const delta=nom.mirrors.map((m,i)=>{
        const live=r.mirrors[i]
        const dt=Float64Array.from(live.dT_K,(a,j)=>a-m.dT_K[j])
        const dn=Float64Array.from(live.normal_nm,(a,j)=>a-m.normal_nm[j])
        const max=a=>Math.max(...a.map(Math.abs))
        return {id:m.id,dt,dn,maxT:max(dt),maxU:max(dn),grid:m.grid}
     })
     r.feedback={...feedback,delta}
   }
   frames.push(r)
   if(req.feedback||i%5===0)await yieldTask(req.id)
   if(req.feedback||i%3===0)post(req.feedback?'迭代落点与热流':'计算温升、位移与三场像',.48+.52*i/steps)
 }
 for(let i=0;i<pending.length;i++)frames[i].checkpoint=solver.checkpoint(pending[i])
 return {frames,comparison,feedback,meta:solver.meta}
}
let queue=Promise.resolve()
self.onmessage=e=>{
 const req=e.data
 if(req.abort){cancelled.add(req.abort);return}
 const post=(status,progress)=>self.postMessage({id:req.id,status,progress})
 queue=queue.then(async()=>{
  try{
   if(cancelled.has(req.id))return
   const result=await calculate(req,post)
   if(cancelled.has(req.id))return
   const transfers=new Set()
   function visit(o){
    if(ArrayBuffer.isView(o)){if(o.buffer instanceof ArrayBuffer)transfers.add(o.buffer);return}
    if(o&&typeof o==='object')for(const el of Object.values(o))visit(el)
   }
   visit(result)
   self.postMessage({id:req.id,result},[...transfers])}
  catch(err){if(!cancelled.has(req.id))self.postMessage({id:req.id,error:err.message||'数值计算失败'})}
  finally{cancelled.delete(req.id)}
 })
}
