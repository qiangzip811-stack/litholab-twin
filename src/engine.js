import {binary} from './record.js'
let worker=null,nextId=0,loaded=false,offlineURL
const waits=new Map()
function failAll(error){
 for(const entry of waits.values())entry.reject(error)
 waits.clear();loaded=false;worker?.terminate();worker=null
}
export function cancelCompute(){
 for(const [id,entry] of waits){worker?.postMessage({abort:id});entry.reject(Error('本次计算已取消'))}
 waits.clear()
}
export async function compute(request,onStatus=()=>{}){
 if(!worker){
  if(__OFFLINE__&&!offlineURL)offlineURL=URL.createObjectURL(new Blob([globalThis.__EUV_WORKER],{type:'text/javascript'}))
  worker=new Worker(__OFFLINE__?offlineURL:__ENGINE__)
  worker.onmessage=e=>{
   const {id,status,progress,result,error}=e.data,item=waits.get(id)
   if(!item)return
   if(status){item.onStatus(status,progress);return}
   waits.delete(id)
   if(error)item.reject(Error(error))
   else{if(item.loads)loaded=true;item.resolve(result)}
  }
  worker.onerror=e=>failAll(Error(e.message||'无法启动计算线程，请检查浏览器设置。'))
 }
 return new Promise((resolve,reject)=>{
  const id=++nextId,base=new URL('./data/solver/',document.baseURI).href
  const loads=!['footprint','recheck','landings'].includes(request.job)
  const bytes=__OFFLINE__&&loads&&!loaded?binary('data/solver/g3.bin'):undefined
  waits.set(id,{resolve,reject,onStatus,loads})
  try{worker.postMessage({id,base,...request,bytes},bytes?[bytes.buffer]:[])}
  catch(e){waits.delete(id);reject(e)}
 })
}
export function historyOf(s){
 const r=s.run
 return r.frames.slice(0,s.i+1).map(({time_s,actual,target,checkpoint})=>({time_s,actual,target,checkpoint}))
}
