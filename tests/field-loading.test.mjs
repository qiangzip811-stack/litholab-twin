import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {buildSync} from 'esbuild'

const bundle=buildSync({entryPoints:['src/record.js'],platform:'browser',bundle:true,format:'cjs',loader:{'.bin':'binary'},write:false})
function isolated(fetch){
 const module={exports:{}}
 new Function('module','fetch',bundle.outputFiles[0].text)(module,fetch)
 return module.exports
}
const chunk=readFileSync(new URL('../data/e04/surface-077.bin',import.meta.url))

test('A deep link waits only for the fields relevant to its run and reference',async()=>{
 const {builtIn:run,waitingForFields,fetchFrame}=isolated(async()=>new Response(chunk))
 const s={run,i:78,page:'inspect',layer:'temp'}
 assert.deepEqual(waitingForFields(s).map(f=>f.seq),[78])
 assert.deepEqual(waitingForFields({...s,page:'data'}),[])
 assert.deepEqual(waitingForFields({...s,run:{frames:run.frames}}),[])
 assert.deepEqual(waitingForFields({...s,diff:true}).map(f=>f.seq),[78,0])
 assert.deepEqual(waitingForFields({...s,layer:'rays'}).map(f=>f.seq),[78,0])
 assert.deepEqual(waitingForFields({...s,layer:'rays',cold:true}).map(f=>f.seq),[78])
 assert.deepEqual(waitingForFields({...s,page:'control',ctrlView:'image'}).map(f=>f.seq),[78,0])
 await fetchFrame(run.frames[78])
 assert.deepEqual(waitingForFields(s),[])
 assert.deepEqual(waitingForFields({...s,localLight:true}).map(f=>f.seq),[0])
 assert.equal(run.frames[78].time_s,117)
 assert.equal(run.frames[78].mirrors[0].dT_K.length,165)
 assert.equal(run.frames[78].fields[2].wafer.data.length,4096)
})

test('Sibling frames coalesce requests, then recover from HTTP failure at the same clock',async()=>{
 const calls=[]
 const {builtIn,fetchFrame}=isolated(async(url,options)=>{
  calls.push({url,cache:options.cache})
  return calls.length===1?new Response(null,{status:503}):new Response(chunk)
 })
 const a=builtIn.frames[78],b=builtIn.frames[81]
 const first=await Promise.allSettled([fetchFrame(a),fetchFrame(b)])
 assert(first.every(v=>v.status==='rejected'&&v.reason.message.includes('503')))
 assert.equal(calls.length,1)
 assert.equal(a.mirrors[0].dT_K,undefined)
 assert.equal(b.fields[0].wafer,undefined)
 const [f,g]=await Promise.all([fetchFrame(a),fetchFrame(b)])
 assert.equal(calls.length,2)
 assert.equal(calls[0].url,calls[1].url)
 assert.equal(calls[1].cache,'reload')
 assert.equal(f,a);assert.equal(g,b)
 assert.equal(f.time_s,117)
 assert.notEqual(f.mirrors[0].dT_K[90],g.mirrors[0].dT_K[90])
 await fetchFrame(builtIn.frames[87])
 assert.equal(calls.length,2)
})

test('A short or nonfinite chunk cannot poison any frame in the cache',()=>{
 const {builtIn,unpackFields}=isolated()
 const ch=builtIn.chunks.find(c=>c.fromSeq===77)
 const raw=gunzipSync(chunk)
 assert.throws(()=>unpackFields(builtIn,ch,gzipSync(raw.subarray(0,-4))),/长度/)
 raw.writeFloatLE(NaN,raw.length-4)
 assert.throws(()=>unpackFields(builtIn,ch,gzipSync(raw)),/无效数值/)
 for(const f of builtIn.frames.slice(77,88)){
  assert(f.mirrors.every(m=>!m.dT_K&&!m.normal_nm))
  assert(f.fields.every(g=>!g.wafer&&!g.opd_nm))
 }
})

test('A late response never changes another selected time or snapshots',async()=>{
 let release
 const slow=new Promise(resolve=>{release=resolve})
 const {builtIn:run,fetchFrame,waitingForFields}=isolated(async url=>{
   if(url.includes('surface-077'))return slow
   return new Response(readFileSync(new URL('../data/e04/surface-000.bin',import.meta.url)))
 })
 const entry=fetchFrame(run.frames[78]),s={run,i:0,page:'inspect',layer:'temp'}
 await fetchFrame(run.frames[0])
 const frame=run.frames[0],ref=frame.mirrors[0].dT_K
 release(new Response(chunk));await entry
 assert.equal(run.frames[s.i],frame)
 assert.equal(frame.mirrors[0].dT_K,ref)
 assert.deepEqual(waitingForFields(s),[])
 assert.equal(frame.time_s,0)
})
