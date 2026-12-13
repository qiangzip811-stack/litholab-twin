import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {buildSync} from 'esbuild'
import {snapshot,localRequest} from '../tools/bridge.mjs'

const out=buildSync({stdin:{contents:"export * from './src/record.js';export * from './src/io/adapters.js';export * from './src/analysis.js';export * from './src/charts.js'",resolveDir:process.cwd()},bundle:true,loader:{'.bin':'binary'},platform:'browser',format:'cjs',write:false})
const module={exports:{}}
new Function('module','require',out.outputFiles[0].text)(module,()=>{})
const {builtIn,events,diagnose,quality,coords,valuesAt,fieldData,surfaceSpec,arrange,archiveCompare,parseTable,parseFile,sanitize,calcTin,unpackFields}=module.exports
const read=f=>readFileSync(new URL('../'+f,import.meta.url))
const sha=b=>createHash('sha256').update(b).digest('hex')
const raw=gunzipSync(read('data/e04/e04.json.gz'))
const full=JSON.parse(raw)
const fixture=()=>JSON.parse(gunzipSync(read('examples/e04-keyframes.json.gz')))
const close=(x,b,eps=1e-6)=>assert(Math.abs(x-b)<=eps,String(x)+' vs '+b)
test('Published record, all frames and all array entries agree',()=>{
 assert.equal(sha(raw),builtIn.sourceDigest)
 assert.equal(builtIn.frames.length,121)
 let count=0
 for(const c of builtIn.chunks){
  const a=read('data/e04/'+c.file)
  assert.equal(sha(a),c.sha256)
  unpackFields(builtIn,c,a)
 }
 function check(a,b){
  assert.equal(a.length,b.length)
  for(let i=0;i<a.length;i++){
   if(a[i]!==Math.fround(b[i]))throw Error('incorrect Float32 field')
   count++
  }
 }
 for(const [i,f] of builtIn.frames.entries()){
  const g=full.frames[i]
  assert.equal(f.seq,i);assert.equal(f.time_s,1.5*i)
  assert.equal(f.score,g.score);assert.equal(f.passed,g.passed)
  assert.deepEqual(f.actual,g.actual);assert.deepEqual(f.target,g.target)
  f.mirrors.forEach((m,j)=>{check(m.dT_K,g.mirrors[j].dT_K);check(m.normal_nm,g.mirrors[j].normal_nm)})
  f.fields.forEach((v,j)=>{check(v.opd_nm.data,g.fields[j].opd_nm.data);check(v.wafer.data,g.fields[j].wafer.data)})
 }
 assert.equal(count,121*(932*2+1299+1300+1300+3*4096))
})
test('Physical time, event detection, changing target and image quality',()=>{
 const frames=builtIn.frames
 assert.deepEqual(events(builtIn).map(v=>v.t),[9,84,117,180])
 assert.equal(frames[6].actual.power,6)
 assert.equal(frames[6].target.power,12)
 assert.equal(frames[7].actual.power,12)
 assert.equal(quality(frames[56],builtIn)[1],'warn')
 assert.equal(quality(frames[77],builtIn)[1],'warn')
 assert.equal(quality(frames[78],builtIn)[1],'bad')
 const a=diagnose(frames[78])
 assert.equal(a.fi,2)
 assert.equal(a.name,'像心偏移 X')
 close(a.v,-1.201736)
 assert.equal(frames[78].actual.angle,0)
 assert.equal(builtIn.decisions.length,25)
 assert.equal(builtIn.decisions.find(k=>k.seq===56).best,'thermal')
})
test('Spatial extremes, surface signs, pupil coordinates and same-frame differences',()=>{
 const f=builtIn.frames[78]
 const a=surfaceSpec(builtIn,f,0,'temp',null),b=surfaceSpec(builtIn,f,0,'shape',null)
 assert([81,83].includes(a.index))
 assert.equal(b.index,90);assert.notEqual(a.index,b.index)
 close(coords(builtIn,0,90)[0],-145.099,.002)
 close(b.raw[90],.264162)
 assert(valuesAt(f,0,'shape',f).every(n=>n===0))
 assert(fieldData(f,1,'opd',f).data.every(n=>n===0))
 assert(fieldData(f,2,'image',f).data.every(n=>n===0))
 const q=arrange(builtIn,f,1,builtIn.frames[0])
 assert.equal(q.ray.mode,'vector')
 assert.equal(q.delta.segments.length,7)
 const p=archiveCompare(builtIn,1)
 close(p[0].segments[2].delta_nm,-.0425,.0001)
 close(p[0].segments[3].delta_nm,.0470,.0001)
 close(p[0].pathDelta_nm,-.0445,.0001)
})
test('Physical JSON import never trusts solver state from a file',async()=>{
 const a=fixture()
 a.frames[0].checkpoint='not-a-session';a.frames[0]._index=0
 const r=sanitize(a)
 assert.equal(r.frames.length,6);assert.equal(r.native,true);assert.equal(r.allControls,false)
 assert.equal(r.frames[0].checkpoint,undefined);assert.equal(r.frames[0]._index,undefined)
 a.meta.geometry[0].xyz_m[0]+=.0002
 assert.equal(sanitize(a).native,false)
 a.frames[0].mirrors[1].normal_nm[0]=null
 assert.equal(sanitize(a).frames[0].mirrors[1].normal_nm[0],null)
 a.frames[1].fields[1].roots=2
 const m=sanitize(a)
 assert.equal(m.frames[1].score,null);assert.equal(m.frames[1].passed,false)
 a.frames[2].time_s=0
 assert.throws(()=>sanitize(a))
 const sample=await parseFile(new File([read('examples/e04-keyframes.json.gz')],'snap.json.gz'))
 assert.equal(sample.run.frames.length,6)
 await assert.rejects(parseFile(new File([Buffer.from('no')],'bad.json.gz')))
 await assert.rejects(parseFile(new File([Buffer.from('[]')],'bad.json')))
})
test('Partner imports validate units, E04 timing and incomplete records',()=>{
 const p=f=>parseTable(read(f).toString('utf8'))
 assert.equal(p('examples/tin-events.csv').samples.length,25)
 close(calcTin([{t1:0,t2:20}],1,2)[0].hit,60)
 const z=p('examples/particles.csv')
 assert.equal(z.paths.length,36)
 assert.equal(z.paths.filter(a=>a.at(-1).status==='escaped').length,18)
 const m=p('examples/collector.csv')
 close(m.absorbed,m.incoming*.31)
 assert.equal(p('examples/schedule.csv').rows.at(-1).time,120)
 assert.equal(p('examples/if-power.csv').type,'if')
 assert.equal(p('examples/sensor-check.csv').groups.length,3)
 assert.equal(p('data/e04/comparison.csv').runs.length,2)
 for(const invalid of ['t1_us,t2_us\n2,1','time_s,IF_power_W,M1_incident_W\n0,50,5',
 'time_s,M1_incident_W\n0,6\n5,32','time_s,M1_incident_W\n5,6\n10,12',
 'particle_id,time_s,x_mm,y_mm,z_mm,diameter_um,status\na,0,0,0,0,1,wall\na,1,2,2,2,1,moving',
 'cell_id,x_mm,y_mm,area_m2,E_W_m2\na,0,0,-1,1',
 'time_s,sensor_id,observed_dT_K,tolerance_K,reference_K\n0,M1.T1,3,0.1,293',
 'time_s,sensor_id,observed_dT_K,tolerance_K,reference_K\n.7,M1.T1,3,0.1,295.15'])assert.throws(()=>parseTable(invalid))
})
test('Optional local bridge accepts same-origin GET and only reads snapshot endpoints',async()=>{
 const a={method:'GET',headers:{host:'127.0.0.1:4388','x-litholab-local':'read','sec-fetch-site':'same-origin'}}
 assert.equal(localRequest(a,4388),true)
 assert.equal(localRequest({...a,method:'POST'},4388),false)
 assert.equal(localRequest({...a,headers:{...a.headers,origin:'https://example.org'}},4388),false)
 const seen=[]
 const d=fixture(),r=await snapshot(async(url,opts)=>{
  seen.push([url,opts.method])
  return new Response(JSON.stringify(url.endsWith('meta')?d.meta:{runId:d.runId,seq:0,status:'paused',revision:1,inputs:d.frames[0].target,frame:d.frames[0]}))
 })
 assert.deepEqual(seen.map(([v,m])=>[v.split('/').at(-1),m]),[['state','GET'],['meta','GET']])
 assert.equal(sanitize(r).frames.length,1)
})

test('Historical forecasts compare to the exact subsequent archive frame, never the nearest sample or a live trial',()=>{
 const {decisionWindow}=module.exports
 const d=builtIn.decisions.find(x=>x.time===84),w=decisionWindow(builtIn,d)
 close(w.now.score,.8939498503504297,1e-12)
 assert.equal(w.horizon,99)
 assert.equal(w.index,66)
 assert.equal(w.later,builtIn.frames[66])
 assert.equal(d.best,'thermal')
 close(d.candidates.find(c=>c.id==='hold').score,.9292355979855671,1e-12)
 close(d.candidates.find(c=>c.id===d.best).score,.923692051899021,1e-12)
 close(w.later.score,.9230233374581331,1e-12)
 assert.deepEqual(w.changes.map(x=>x.time),[91.5])
 assert.equal(decisionWindow({...builtIn},d),null)
 assert.equal(decisionWindow(builtIn,{...d}),null)
 const tail=builtIn.decisions.filter(x=>x.time+x.horizon>180)
 assert(tail.length>0)
 for(const q of tail){
   const last=decisionWindow(builtIn,q)
   assert.equal(last.later,null);assert.equal(last.index,-1)
 }
})
