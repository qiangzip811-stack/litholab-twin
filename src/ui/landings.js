import {compute} from '../engine.js'
import {asModel} from '../analysis.js'
import {esc,fmt,mini,tag,icon,fieldName,toggle,reading} from './kit.js'
const recent=new Map()
let inFlight=null
const wants=s=>s.page==='inspect'&&s.localLight&&s.run.native&&!s.lite&&!s.backside&&['flux','temp','shape'].includes(s.layer)
// One job at a time: never queue an entire movie on a slower device.
// A late answer is cached under its own physical frame, never the current clock.
export function prepareSpots(s){
 const f=s.run.frames[s.i]
 if(!wants(s)){s.spots=null;return}
 const value=recent.get(f)
 s.spots=value||null
 if(value||inFlight)return
 const frame=asModel(s.run,f)
 if(!frame)return
 inFlight=f
 compute({job:'landings',frame}).then(result=>{
   if(!result?.landings?.length)throw Error('本帧未返回光斑样本。')
   recent.set(f,result)
 }).catch(error=>{
   if(!String(error.message).includes('取消'))recent.set(f,{error:error.message})
 }).finally(()=>{
   inFlight=null
   while(recent.size>6)recent.delete(recent.keys().next().value)
   if(!wants(s))return
   if(s.run.frames[s.i]===f&&recent.has(f))s.refresh()
   else if(s.run.frames[s.i]!==f)prepareSpots(s)
 })
}
export function spotCard(s){
 if(!wants(s))return ''
 const f=s.run.frames[s.i],data=s.spots,mi=s.mi,z=data?.landings?.[mi]
 if(!z)return `<section class="card"><h3>入射光斑</h3><p class="subtle">${data?.error?esc(data.error):f.mirrors.every(m=>m.normal_nm)?'正在追迹三场带权光束…':s.fieldWait?(s.fieldError?'六镜位移暂时无法读取。':'正在读取六镜位移…'):'缺少本帧六镜位移。'}</p></section>`
 const power=Number.isFinite(f.actual?.power)?f.actual.power:NaN
 let count=0,fraction=0
 for(let k=0;k<z.count;k++)if(z.fieldIndex[k]===s.fi){count++;fraction+=z.incident_W_per_W[k]}
 const controls=f.fields.map((v,k)=>toggle('pickField:'+k,fieldName(v.field_mm),s.fi===k)).join('')
 return `<section class="card spotCard">
 <div class="row-title"><h2>${icon('Target',17)}M${mi+1} 入射光斑</h2>${tag('正向重追')}</div>
 <div class="seg field-bar">${controls}</div>
 ${mini('本场 / 三场落点',count+' / '+z.count,'条')}
 ${mini('本场入射功率',reading(fraction*power,5),'W')}
 ${mini('三场总入射',fmt(data.mirrors[mi].incident_fraction*power,5),'W')}
 <p class="subtle">紫点为所选场，浅色点为其余两场。点越大，入射权重越高。紫线表示代表性的入射和反射方向。点径只用于辨认。</p>
 <button class="softbtn fill" data-action="footprint">核对六镜能量</button></section>`
}
