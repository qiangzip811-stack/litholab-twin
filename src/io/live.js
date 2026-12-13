import {sanitize} from './adapters.js'
import {spatialRanges,events} from '../record.js'
import {$,toast} from '../ui/kit.js'
import {modal,close,errorBox} from '../ui/modals.js'
let stream=null
function disconnect(s,message=''){
 if(!stream)return
 const t=stream;stream=null
 clearTimeout(t.timer);t.control?.abort()
 if(s.run===t.run){
   t.run.syncing=false;t.run.kind='已断开 · 保留记录'
   s.refresh()
 }
 if(message)toast(message,5000)
}
export function detach(s){disconnect(s)}
export const allowed=()=>location.protocol==='http:'&&['localhost','127.0.0.1'].includes(location.hostname)
export async function connect(s){
 if(!allowed())return
 disconnect(s)
 const token=stream={lastRev:-1,timer:null,inFlight:false}
 async function poll(){
   if(token!==stream)return
   if(s.run!==token.run&&token.run){disconnect(s);return}
   if(token.run&&(document.hidden||s.page==='data'||$('modal').open)){
     token.timer=setTimeout(poll,1000);return
   }
   const ctrl=token.control=new AbortController()
   const cancel=setTimeout(()=>ctrl.abort(),7500)
   try{
    const res=await fetch('/local/snapshot',{headers:{'X-Litholab-Local':'read'},signal:ctrl.signal,cache:'no-store',credentials:'omit'})
    if(!res.ok)throw Error(res.status===503?'本机工作台没有返回完整的 euv-live/1 帧。':'请使用 npm run serve:live 启动本站的只读连接模式。')
    const data=await res.json()
    if(stream!==token)return
    const snap=sanitize(data,'本机联算 · 最近采样'),f=snap.frames[0]
    if(!token.run){
      token.run=snap;token.id=data.runId
      snap.kind='本机只读';snap.syncing=true
      s.setRun(snap,0,'home');toast('已连接本机仿真。只读采样，切到历史帧将停止同步。')
    }else{
      if(token.id!==data.runId)throw Error('检测到新的运行号，当前记录已冻结，请重新连接。')
      const r=token.run,a=r.frames,prev=a.at(-1)
      if(data.revision<token.lastRev||prev.seq>f.seq)throw Error('状态版本倒退，已保留最后一次有效读数。')
      if(snap.meta.engineVersion!==r.meta.engineVersion||f.fields.length!==prev.fields.length||f.fields.some((g,j)=>g.field_mm!==prev.fields[j].field_mm))throw Error('模型或视场定义变化，请重新连接。')
      if(data.revision!==token.lastRev||prev.seq!==f.seq){
        if(prev.seq===f.seq)a[a.length-1]=f
        else {
          if(!(f.time_s>prev.time_s))throw Error('物理时刻未递增。')
          if(f.seq-prev.seq>1)r.skipped=(r.skipped||0)+f.seq-prev.seq-1
          a.push(f)
        }
        if(a.length>120)a.shift()
        spatialRanges(r);s.i=a.length-1;s.playTime=f.time_s;s.events=events(r);s.refresh()
      }
    }
    token.lastRev=data.revision
   }catch(e){
    if(token!==stream)return
    disconnect(s)
    errorBox(e.message,'本机同步已停止')
    return
   }finally{clearTimeout(cancel)}
   if(stream===token)token.timer=setTimeout(poll,1200)
 }
 await poll()
}
export async function liveAction(s,key){
 if(key==='disconnect'){disconnect(s,'停在最新一帧，数据保留在浏览器内。');return true}
 if(key==='bridge'){
  if(!allowed())return false
  modal('连接本机联算工作台',`<p class="explain">仅连接当前电脑上已运行的 euv-live/1 本地研究程序，经本机预览服务读取最新结果。不会启动求解器、写入参数或发送控制指令。</p><div class="callout"><h3>只读快照</h3><p>约每 1.2 秒拉取一次，保留最近 120 个样本。可能跳过中间帧。状态变化时以原始帧号和物理时间为准。完整复现请导入历史运行包。</p></div><div class="modal-foot"><button data-action="connectLocal" class="primary">开始只读同步</button></div>`)
  return true
 }
 if(key==='connectLocal'){close();await connect(s);return true}
 return false
}
