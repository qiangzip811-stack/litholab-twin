import {loadSensors,instruments,measuredAt} from '../signals.js'
export {loadSensors}
import {$,icon,fmt,time,signed,tag,mini,toggle} from './kit.js'
import {finite,extrema,largest,quality,sample,coords} from '../record.js'
import {lineChart} from '../charts.js'
import {modal} from './modals.js'

export function meters(s){
 const f=s.run.frames[s.i],m=f.mirrors[0]
 const fs=f.fields,thermal=m.surface_peak_dT_K??m.peak_dT_K
 const n=largest(fs,x=>x.rms_nm),field=n>=0?fs[n].rms_nm:null
 const text=(v,unit,n=3)=>finite(v)?fmt(v,n)+' '+unit:'未提供'
 const flow=finite(f.actual.flow)?f.actual.flow*1e3:null
 const a=finite(f.actual.angle)?f.actual.angle*1e3:null
 const q=quality(f,s.run)[1]
 return [
  {id:'services',label:'液冷',value:text(flow,'g/s',1),act:s.run.allControls?'sense:0':'trend:temp'},
  {idx:12,id:'projection',label:'M1',value:text(thermal,'K'),act:'mirror:0'},
  {idx:13,id:'projection',label:'M2',value:text(a,'nrad',4),act:s.run.allControls?'actuators':'mirror:1'},
  {idx:12,id:'projection',label:'入射',value:text(f.actual.power,'W',1),act:'goMetric:power'},
  {id:'stage',idx:18,label:'像偏',value:text(sample(f,'image'),'nm'),act:'diagnose',signal:q},
  {id:'projection',idx:17,label:'RMS',value:text(field,'nm'),act:'goMetric:rms'}
 ]
}
function profile(s){
 const f=s.run.frames[s.i],m=f.mirrors[s.mi],ref=s.run.frames[0].mirrors[s.mi]
 const layer=s.profileLayer||'temp',key=layer==='temp'?'dT_K':'normal_nm'
 const part=s.profileIndex
 const [ny,nx]=m.grid
 const y=Math.floor(part/nx),x=part%nx
 const a=s.profileAxis===0
 const ix=Array.from({length:a?nx:ny},(_,i)=>a?y*nx+i:i*nx+x)
 const z=ix.map(i=>m[key]?.[i]),q=ix.map(i=>ref[key]?.[i])
 const local=coords(s.run,s.mi,part)
 const u=ix.map((i,j)=>coords(s.run,s.mi,i)?.[a?0:1]??j+1)
 const dots=local?'局部 '+(a?'x':'y')+' / mm':(a?'列':'行')+'号'
 const unit=layer==='temp'?'K':'nm'
 const v=finite(z[a?x:y])?z[a?x:y]:null
 const html=`<div class="spread wrap"><div class="seg">${toggle('profileLayer:temp','温升',layer==='temp')}${toggle('profileLayer:shape','法向位移',layer==='shape')}</div><div class="seg">${toggle('profileAxis:0','沿行',a)}${toggle('profileAxis:1','沿列',!a)}</div></div>
 <div class="bigline"><span>行 ${y+1} · 列 ${x+1}</span><strong>${fmt(v,5)} <small>${unit}</small></strong><em>${time(f.time_s)}</em></div>
 <div class="hintKeys"><span class="blue">● 当前网格</span><span class="muted">● 起点网格</span><span>横轴　${dots}</span></div>
 <canvas class="lineplot" id="profilePlot" aria-label="测点截面"></canvas>
 <p class="explain">点按曲线换到相邻节点。仅连接原生节点；沿列时横向位置可能随网格宽度变化。截面数值未作视觉放大。</p>
 <div class="modal-foot"><button class="outline" data-action="find:peak">跳至温度峰值</button><button class="primary" data-action="point:${part}">定位此点</button></div>`
 modal(m.id+' · 局部剖面',html,'profile')
 lineChart($('profilePlot'),[z,q],{x:u,focus:a?x:y,unit,decimals:3,xLabel:n=>fmt(n,local?1:0)})
 $('profilePlot').onclick=e=>{s.profileIndex=ix[e.currentTarget.pickIndex(e.clientX)];profile(s)}
}
function sensorView(s){
 const all=loadSensors(),a=all[s.i].mirrors[s.mi]
 const j=s.virtualProbe||0,p=a.sensors[j]
 const d=all.map(f=>f.mirrors[s.mi].sensors[j].dT_K)
 const match=measuredAt(s.imported,p,s.i)
 const sample=match?`<div class="sensorCompare ${match.alert?'breach':''}"><b>${match.example?'合成观测':'文件观测'} · ${match.alert?'残差超出容限':'容限内'}</b>${mini('模型 / 观测',fmt(p.dT_K,5)+' / '+fmt(match.value,5),'K')}${mini('残差 / 容限',signed(match.error,5)+' / ±'+fmt(match.tolerance,5),'K')}</div>`:''

 const buttons=`<div class="sensors-grid">${a.sensors.map((z,k)=>`<button data-action="thermo:${k}" aria-pressed="${k===j}"><span>${z.id} · ${z.side==='front'?'前表面':'背面'}</span><b>${fmt(z.dT_K,4)} K</b></button>`).join('')}</div>`
 modal('六镜检测 · 虚拟测温',`<div class="seg mirror-tabs">${all[0].mirrors.map((m,i)=>toggle('sense:'+i,m.id,i===s.mi)).join('')}</div>
 ${buttons}<div class="spread wrap"><h3>${p.id}　温升变化</h3>${tag(time(s.run.frames[s.i].time_s))}</div>
 <canvas id="sensorsPlot" class="lineplot" aria-label="虚拟测点温升时序"></canvas>
 ${sample}
 ${mini('局部坐标（mm）',p.xyz_mm.map(t=>fmt(t,3)).join('　'))}
 <p class="explain">每面镜保留 2 个前表面和 4 个背面节点。温度相对 295.15 K。读数是对原记录逐步恢复的降阶结果，未接实物传感器。点按曲线定位时刻。</p>
 <div class="modal-foot"><button class="outline" data-action="probeCsv">${icon('FileDown',15)}测点表</button><button class="outline" data-action="placeSensor:${j}">定位此测点</button><button class="primary" data-action="energy">热收支</button></div>`,'sensors')
 lineChart($('sensorsPlot'),[d],{x:s.run.frames.map(f=>f.time_s),unit:'K',decimals:4,focus:s.i,colors:['#d77718']})
 $('sensorsPlot').onclick=e=>{s.seek(e.currentTarget.pickIndex(e.clientX));sensorView(s)}
}
export function probeAction(s,key,arg){
 if((key==='placeSensor'||key==='toggleSensor')&&s.run.packaged){
  if(key==='toggleSensor'&&s.showSensors){
   s.showSensors=s.backside=false;s.refresh();return true
  }
  const pi=key==='placeSensor'?+arg:s.virtualProbe||0
  const point=instruments(s)[pi]
  if(!point)return true
  s.virtualProbe=pi;s.showSensors=true;s.backside=point.side==='back';s.diff=s.localLight=false;s.layer='temp';s.point=-1
  if(s.page==='inspect'){
   if($('modal').open)$('modal').close()
   s.refresh()
  }else s.go('inspect')
  return true
 }
 if(key==='sense'||key==='thermo'){
  if(!s.run.packaged)return false
  s.stop()
  if(key==='sense')s.mi=+arg
  else s.virtualProbe=+arg
  sensorView(s)
  return true
 }
 if(key==='profile'||key==='profileLayer'||key==='profileAxis'){
  s.stop()
  if(key==='profile'){
   const m=s.run.frames[s.i].mirrors[s.mi],e=extrema(m)
   s.profileLayer=s.layer==='shape'?'shape':'temp'
   s.profileIndex=s.point>=0?s.point:s.profileLayer==='temp'?e.peak:e.def
   if(s.profileIndex<0)return false
   s.profileAxis=0
  }
  if(key==='profileLayer')s.profileLayer=arg
  if(key==='profileAxis')s.profileAxis=+arg
  profile(s);return true
 }
 return false
}
