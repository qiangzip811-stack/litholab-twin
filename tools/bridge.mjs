// Explicit opt-in, loopback-only, GET-only adapter. There is deliberately
// no remote URL parameter and no route that forwards commands.
export async function snapshot(fetcher = fetch) {
 const source='http://127.0.0.1:18936/api/'
 const get=async name=>{
   const response=await fetcher(source+name,{method:'GET',redirect:'error',signal:AbortSignal.timeout(5000)})
   if(!response.ok)throw Error('设备侧状态不可用')
   const raw=await response.text()
   if(raw.length>6e6)throw Error('快照超过限制')
   return JSON.parse(raw)
 }
 const state=await get('state')
 const meta=state.meta||await get('meta')
 if(meta.protocol!=='euv-live/1'||!Array.isArray(state.frame?.mirrors)||!state.runId||!Number.isSafeInteger(state.seq))throw Error('需要 euv-live/1 的完整帧')
 if(state.frame.runId&&state.runId!==state.frame.runId||state.frame.seq!=null&&state.frame.seq!==state.seq)throw Error('帧与运行上下文不一致')
 const pick=(a,keys)=>Object.fromEntries(keys.split(' ').filter(k=>k in a).map(k=>[k,a[k]]))
 const frame=pick(state.frame,'runId time_s actual inputs seq fields mirrors passed score')
 frame.seq=state.seq
 frame.target=state.inputs
 return {runId:state.runId,seq:state.seq,revision:state.revision,status:state.status,frame,
   meta:pick(meta,'protocol geometry baseTemperature_K scoreLimits engineVersion field_mm')}
}
export function localRequest(req,port){
 const allowed=['127.0.0.1:'+port,'localhost:'+port]
 return req.method==='GET'&&allowed.includes(req.headers.host)&&
    (!req.headers.origin||allowed.some(h=>'http://'+h===req.headers.origin))&&
    (!req.headers['sec-fetch-site']||req.headers['sec-fetch-site']==='same-origin')&&req.headers['x-litholab-local']==='read'
}
