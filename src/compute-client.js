import {compute,historyOf,cancelCompute} from './engine.js'
import {spatialRanges,builtIn,fetchFrame,physicalGates} from './record.js'
import {modalProgress,errorBox,close} from './ui/modals.js'
import {showResult} from './ui/results.js'
import {readControls} from './ui/control.js'
import {asModel} from './analysis.js'
import {toast} from './ui/kit.js'
let ticket=0,active=false
export function cancel(){
 if(active){ticket++;active=false;cancelCompute()}
 close()
}
export async function job(s,type,extra={}){
 const f=s.run.frames[s.i],run=s.run
 const titles={branch:'计算新的调控分支',recheck:'逐面重追全部瞳点和衍射级次',energy:'还原六个虚拟测点',predict:'预测未来 15 秒的四种方案',attribute:'逐项回退热弹位移和姿态',footprint:'追踪光能和热态落点',schedule:'计算导入工况'}
 const id=++ticket
 try{
  s.stop()
  const req={job:type}
  if(!['recheck','footprint','schedule'].includes(type)){
   if(!run.allControls)throw Error('本记录不能重建热历史。请改用 E04 或导入工况排程。')
   req.history=historyOf(s)
   if(s.page==='control'&&['branch','predict'].includes(type))req.controls=readControls()
   if(type==='branch'){
     req.feedback=s.feedback
     if(s.referenceTargets)req.referenceTargets=s.referenceTargets
     req.horizon=s.horizon
     if(run.experimental&&!req.feedback)throw Error('移动光斑的连续试算请保持开启反馈，或返回母工况。')
   }
  }else if(type==='schedule'){
    req.rows=extra.rows
    req.history=[{actual:{},time_s:0}]
  }else{
    await fetchFrame(f)
    req.frame=asModel(run,f)
    if(!req.frame)throw Error('缺少 G3 原生镜面、法向位移或有效的姿态增量。')
  }
  if(id!==ticket)return
  active=true
  const status=modalProgress(titles[type])
  status(s.loaded?'载入计算':'在本机初始化计算',.02)
  const result=await compute(req,status)
  if(id!==ticket)return
  active=false
  if(!['recheck','footprint'].includes(type))s.loaded=true
  if(type==='branch'||type==='schedule'){
    const list=result.frames
    const scheduled=type==='schedule'
    const experimental=!!(result.feedback||run.experimental&&!scheduled)
    const r={name:scheduled?'外部排程联算':experimental?'移动光斑试算':'目标调控试算',frames:list,runId:'branch',kind:scheduled?'排程仿真':experimental?'反馈试算':'浏览器试算',allControls:true,native:true,
      branch:!scheduled,experimental,meta:{...result.meta,geometry:builtIn.meta.geometry,scoreLimits:physicalGates},
      hold:result.comparison,controls:req.controls}
    list.forEach((frame,i)=>{frame.seq=i;frame.runId=r.runId})
    const selection={mi:s.mi,field:f.fields[s.fi].field_mm,ctrlView:s.ctrlView}
    if(!scheduled)s.parentRecord??={run,index:s.i,selection}
    else s.parentRecord=null
    close()
    s.setRun(spatialRanges(r),scheduled?0:list.length-1,scheduled?'home':'control',scheduled?null:selection)
    toast(scheduled?'已生成 '+list.length+' 帧六镜联算记录':'已生成独立试算分支，可回看调节过程')
    return
  }
  showResult(s,type,result)
 }catch(error){
  if(ticket!==id)return
  active=false;errorBox(error.message,titles[type]+'未完成')
 }
}
