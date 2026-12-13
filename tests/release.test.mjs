import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {buildSync} from 'esbuild'
import {gunzipSync} from 'node:zlib'
import {parts,flow} from '../tour/src/data.js'
import {processSteps,jetSteps,pulseSteps,scanSteps,debrisSteps} from '../tour/src/chapters.js'
import * as THREE from 'three'
import {buildMeasuredJet} from '../tour/src/jet.js'
import * as h from '../tour/src/geo.js'
const root=new URL('../',import.meta.url)
const path=f=>new URL(f,root)
const read=f=>readFileSync(path(f))
const str=f=>read(f).toString('utf8')
const obj=f=>JSON.parse(str(f))
const exists=f=>existsSync(path(f))
const getAPI=()=>{
 const module={exports:{}}
 const result=buildSync({stdin:{contents:[
  'export * from "./src/signals.js"','export * from "./src/io/adapters.js"','export * from "./src/record.js"',
  'export * from "./src/analysis.js"','export * from "./src/model/interface.js"'
 ].join('\n'),resolveDir:fileURLToPath(root)},bundle:true,loader:{'.bin':'binary'},format:'cjs',platform:'browser',write:false})
 new Function('module',result.outputFiles[0].text)(module)
 return module.exports
}
const api=getAPI()
test('Only one public instrument, physical clock and self-hosted entry under a subpath',()=>{
 assert(exists('.nojekyll'));assert(!exists('tour/index.html'))
 for(const f of ['src/layout.html','index.html']){
  const html=str(f)
  for(const id of ['visual','stage','scrub','labels','localRail','lensArea','guide','backAssembly','modal']){
   assert.equal(html.split('id="'+id+'"').length,2,f+': '+id)
  }
  assert.doesNotMatch(html,/\bhref=["']\.\/tour\/|<iframe|<script[^>]*src=["'](?:\/|https?:)/i)
 }
 const html=str('index.html')
 assert(html.includes('id="firstModel" src="./assets/bare.webp"'))
 const preload=[...html.matchAll(/<link rel="modulepreload" href="\.\/(app\/[^"]+)"/g)]
 assert(preload.length>1)
 for(const match of preload)assert(exists(match[1]),match[1])
 const generations=obj('app/entries.json')
 assert(generations.length===1||generations.length===2)
 assert(html.includes('src="./app/'+generations[0].main+'"'))
 for(const gen of generations)for(const file of gen.resources)assert(exists('app/'+file),file)
 const js=str('src/model/scene.js')
 assert.equal(js.split('buildMachine(').length,2)
 assert(!js.includes('scientific.visible'))
 const entry=str('index.html').match(/<script type="module" src="\.\/(app\/main-[\w-]+\.js)"/)?.[1]
 assert(entry&&exists(entry))
 for(const f of readdirSync(path('app'))){
  if(!f.endsWith('.js'))continue
  for(const m of str('app/'+f).matchAll(/["']\.\/(chunk-[\w-]+\.js)["']/g))assert(exists('app/'+m[1]),m[1])
 }
 for(const m of str(entry).matchAll(/["']\.\/(app\/engine-[\w-]+\.js)["']/g))assert(exists(m[1]),m[1])
 for(const f of ['.nojekyll','THIRD_PARTY_NOTICES.txt','LICENSE','assets/mark.svg','data/e04/e04.json.gz','data/solver/g3.bin'])assert(exists(f),f)
})
test('All low-power equipment and cross-scale stills have a real WebP file',()=>{
 const keys=['machine','bare','exploded',...parts.map(p=>p.id),'fab-0',...Array.from({length:8},(_,i)=>'micro-'+i),...processSteps.map((_,i)=>'wafer-'+i)]
 assert.equal(new Set(keys).size,31)
 for(const key of keys){
  const b=read('assets/'+key+'.webp')
  assert.equal(b.toString('ascii',0,4),'RIFF',key)
  assert.equal(b.toString('ascii',8,12),'WEBP',key)
  assert(b.length>1600,key)
 }
})
test('Bilingual identifiers and both Mandarin audio sets cover 35 topics and seven E04 markers',()=>{
 const script=obj('tour/narration.json'),guide=obj('assets/guide/script.json')
 const n={explore:parts.length,flow:flow.length,micro:jetSteps.length+pulseSteps.length+scanSteps.length+debrisSteps.length+1,wafer:processSteps.length,fab:1}
 const ids=Object.entries(n).flatMap(([k,num])=>{
  assert.equal(script[k].length,num)
  return script[k].map((line,i)=>{assert(line.length>12);return k+'-'+i})
 })
 assert.equal(ids.length,35)
 assert.deepEqual(Object.keys(guide).map(Number),[0,6,40,56,70,78,120])
 for(const voice of ['soft','steady']){
  for(const [dir,manifest,list] of [['tour/voices/',obj('tour/'+voice+'.json'),ids],['assets/guide/',obj('assets/guide/'+voice+'/timing.json'),Object.keys(guide)]]){
   assert.equal(manifest.length,list.length)
   for(const id of list){
    const a=manifest.find(t=>String(t.id)===id)
    assert(a?.seconds>1&&a.seconds<60,id)
    if(a.cues)assert(a.cues.every((t,i)=>t<a.seconds&&t>=(a.cues[i-1]||0)))
    const b=read(dir+voice+'/'+id+'.mp3')
    assert(b.length>a.seconds*2200,id)
   }
  }
 }
})
test('Instrument association uses the correct front or back IDs and exact E04 timestamps',()=>{
 const q=api.parseTable(str('examples/sensor-check.csv'))
 const g=q.groups.find(v=>v[0].id==='M1.T2')
 const rows=api.loadSensors()
 assert.equal(rows.length,121)
 const signals=g.map(r=>api.measuredAt(q,rows[r.index].mirrors[0].sensors[1],r.index))
 assert.equal(g[signals.findIndex(v=>v.alert)].t,108)
 assert.equal(api.measuredAt(q,rows[0].mirrors[5].sensors[0],0),null)
 for(const {mirrors} of rows)for(const m of mirrors){
  assert.equal(m.sensors.filter(p=>p.side==='front').length,2)
  assert.equal(m.sensors.filter(p=>p.side==='back').length,4)
  m.sensors.forEach((p,j)=>assert.equal(p.id,m.id+'.T'+(j+1)))
 }
})
test('A paired timing record drives a single droplet at the measured crossing times and never invents a trigger',()=>{
 const q=api.parseTable('t1_us,t2_us,diameter_um\n0,8,25\n16,25,24')
 q.L=1;q.d=3;q.i=0;q.records=api.calcTin(q.samples,1,3)
 const root=new THREE.Group(),view=buildMeasuredJet(root,h,q)
 const drop=root.getObjectByName('锡靶滴'),a=root.getObjectByName('光幕 A'),b=root.getObjectByName('光幕 B')
 assert.equal(root.getObjectsByProperty('name','锡靶滴').length,1)
 view.update(0);assert.equal(drop.position.x,a.position.x)
 view.update(.25);assert.equal(drop.position.x,b.position.x);assert.equal(view.meta(.25).clock_us,8)
 view.update(1);assert.equal(view.meta(1).clock_us,32)
 assert.equal(root.getObjectByName('激光触发信号').visible,false)
 q.i=1;view.update(.25);assert.equal(view.meta(.25).clock_us,25)
 assert.equal(drop.position.x,b.position.x)
})
test('Unregistered observations with unknown thresholds never inherit a G3 pass or made-up spatial data',()=>{
 const src=JSON.parse(gunzipSync(read('examples/e04-keyframes.json.gz')))
 delete src.meta.scoreLimits
 const run=api.sanitize(src),f=run.frames[0]
 assert.equal(run.native,false)
 assert.equal(api.diagnose(f,run.meta.scoreLimits).fi,null)
 assert.equal(api.arrange(run,f,1,f),null)
 assert.equal(api.valuesAt(f,0,'flux',null,run.native),null)
})
test('At the selected reference, relative launch changes are zero even with a nonzero design-target offset',()=>{
 const run=api.sanitize(JSON.parse(gunzipSync(read('examples/e04-keyframes.json.gz'))))
 const f=run.frames[0],pack=api.arrange(run,f,1,f,true)
 assert.equal(pack.delta.pathDelta_nm,0)
 assert(pack.delta.shifts_nm.flat().every(x=>x===0))
 assert(pack.ray.waferShift_nm.some(x=>Math.abs(x)>1e-5))
 const gain=api.displayGain(run,0,2e8,false)
 assert(gain>0&&gain<2e8)
 assert.equal(api.displayGain(run,0,1,true),1)
})
