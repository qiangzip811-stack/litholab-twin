import {liveColumn} from './chain.js'
import {$,all,icon,esc,fmt,fieldName,time,tool,toggle,tag,rowTitle,swap,changeText} from './kit.js'
import {metricInfo,quality,diagnose,finite,sample,clamp} from '../record.js'
import {spark,lineChart,wafer} from '../charts.js'
import {parts} from '../../tour/src/data.js'
const labels={power:'M1 镜前入射',temp:'M1 峰值温升',shape:'M1 法向位移 PV',image:'最大像心偏移',rms:'最大波前 RMS',score:'综合评分 J'}
const icons={power:'Zap',temp:'Thermometer',shape:'Waves',image:'ScanEye',rms:'Waves',score:'Gauge'}
export function getEventInfo(s,e){
 const r=s.run,f=r.frames[e.i],end=f.actual?.power,ver=r.verifications?.find(v=>v.seq===f.seq)
 const diag=diagnose(f,r.meta?.scoreLimits)
 const name=diag.fi!=null?fieldName(f.fields[diag.fi].field_mm):''
 switch(e.key){
 case 'power':return [e.name,`${fmt(r.frames[0].actual?.power,1)} → ${fmt(f.target?.power??end,1)} W`,'Zap']
 case 'predict':return [e.name,r.decisions?.find(d=>d.seq===f.seq)?.applied?'采纳调控建议':'查看主导指标','Activity']
 case 'alarm':return [e.name,name+' '+diag.name,'TriangleAlert']
 case 'end':return [ver?'末帧复核':'末帧结果',finite(f.score)?'J = '+fmt(f.score,4):'查看结果','CircleCheck']
 default:return [e.name,'查看读数','Flag']
 }
}
export function timeline(s){
 const run=s.run,r=run.frames,f=r[s.i],done=s.i===r.length-1
 const key=s.trend||'score',a=r[0].time_s,end=r.at(-1).time_s
 const btn=$('play')
 swap(btn,icon(s.playing?'Pause':done?'RotateCcw':'Play',19,s.playing||!done?'none':'none'))
 const action=s.playing?'暂停':done?'重播':'播放'
 btn.setAttribute('aria-label',action+'物理过程');btn.title=action+'物理过程';btn.disabled=r.length<=1
 const next=document.querySelector('[data-action="next"]')
 next.disabled=done
 changeText($('time'),fmt(f.time_s,Number.isInteger(f.time_s*10)?1:3))
 changeText($('total'),'/ '+time(end))
 changeText($('arrival'),'第 '+f.seq+' 帧 · '+r.length+' 帧')
 const input=$('scrub')
 input.disabled=r.length<=1;input.max=String(Math.max(1,r.length-1));input.min=0
 // The player scrubs in physical seconds even when imported frames are uneven.
 input.max='10000';input.value=Math.round((f.time_s-a)/(end-a||1)*10000)
 input.setAttribute('aria-valuetext',time(f.time_s))
 const head=$('eventList')
 swap(head,`<button class="chart-select" data-action="metric" title="切换时间轴指标">${icon('ChartSpline',17)}${metricInfo[key][0]}${key==='score'?' J':' · '+metricInfo[key][1]}${icon('ChevronDown',14)}</button><span class="seriesKey"><i class="bullet" style="color:${metricInfo[key][3]}"></i>${run.packaged?'自动调控':esc(run.kind)}</span>${run.comparison&&key==='score'?'<span class="seriesKey"><i class="bullet" style="color:#91a5be"></i>手动保持</span>':''}<span class="chart-label">${key==='score'&&run.native?'成像限值 1.00':'物理时间'}</span>`)
 const n=$('history').clientWidth<450?4:6
 swap($('ticks'),r.length===1?'<span>'+time(a)+'</span>':Array.from({length:n+1},(_,i)=>`<span>${time(a+i*(end-a)/n)}</span>`).join(''))
 const series=[r.map(p=>sample(p,key,s.mi))]
 if(run.comparison&&key==='score')series.push(r.map(x=>run.comparison.find(q=>Math.abs(q.t-x.time_s)<1e-6)?.score))
 const limits=key==='score'&&run.native?[{v:1,color:'#d99886'}]:[]
 lineChart($('track'),series,{x:r.map(a=>a.time_s),focus:s.i,small:true,events:s.events,limits,colors:[metricInfo[key][3],'#8d9eb5']})
 $('guide').setAttribute('aria-pressed',!!s.guiding)
 $('guide').disabled=r.length<2
 swap($('guide'),icon(s.guiding?'Pause':'MonitorPlay')+(s.guiding?'结束演示':'自动演示'))
}
export function alertLine(f,run){
 const w=diagnose(f,run.meta?.scoreLimits)
 if(w.fi==null)return '当前记录'
 return (fieldName(f.fields[w.fi]?.field_mm))+' · '+w.name
}
export function dashboard(s){
 const run=s.run,r=run.frames,f=r[s.i]
 const header=rowTitle('关键读数','Activity','<button class="text-link" data-action="chainInfo">数据流 '+icon('Workflow',15)+'</button>')
 const rows=['power','temp','shape','image'].map(key=>{
  const [,unit,dec,color]=metricInfo[key]
  const n=sample(f,key,0)
  const txt=fmt(n,dec)
  return `<button class="indicator" data-action="trend:${key}" aria-label="${labels[key]} ${txt} ${unit}，查看完整时序"><span>${labels[key]}</span><b class="indicator-value">${txt}<small>${unit}</small></b>${spark(r.map(v=>sample(v,key)),s.i,key,color)}</button>`
 }).join('')
 const ms=f.mirrors||[],temps=ms.map(v=>v.surface_peak_dT_K??v.peak_dT_K)
 const high=Math.max(1,...temps.filter(finite).map(Math.abs),run.limits?.dt||0)
 const mirrorStrip=ms.map((mirror,j)=>{
  const n=temps[j],size=finite(n)?Math.abs(n)*100/high:0
  return `<button class="mirror-row" data-action="mirror:${j}" title="检查 ${mirror.id} 镜面温度与变形"><em>${mirror.id}</em><span class="bar"><i style="width:${size}%"></i></span><strong>${fmt(n,3)} K</strong></button>`
 }).join('')
 const monitoring=s.meters&&s.pin&&!s.part&&!s.shell&&!s.explode
 swap($('left'),`${monitoring?liveColumn(s):`<div class="card signals">${header}<div class="keyset">${rows}</div></div>`}<div class="card mirrors">${rowTitle('六镜温升','Layers',run.packaged?'<button class="text-link" data-action="sense:0">虚拟测点 '+icon('ChevronRight',14)+'</button>':'<small>峰值 · K</small>')}<div class="mirror-list">${mirrorStrip}</div></div>`)
 const [status,kind]=quality(f,run),diag=diagnose(f,run.meta?.scoreLimits)
 const hadReason=finite(diag.v)&&diag.fi!=null
 const cause=hadReason?alertLine(f,run):'未提供分项数据'
 const stamp=f.fields?.map((v,j)=>`<button data-action="field:${j}" class="${v.passed===false?'alarm':''}" title="查看 ${fieldName(v.field_mm)} 的波前与晶圆像"><canvas class="preview" aria-label="${fieldName(v.field_mm)} 空中像" width="64" height="64"></canvas><span>${fieldName(v.field_mm)}</span></button>`).join('')
 const bar=finite(f.score)?`<div class="gauge ${kind}"><i style="width:${clamp(f.score/1.5*100,0,100)}%"></i></div>`:''
 const items=s.events.map((e,j)=>{
   const [title,sub,ico]=getEventInfo(s,e)
   return `<button class="alarm-item ${e.i===s.i?'chosen':''}" data-action="event:${j}"><span class="event-icon ${e.kind}">${icon(ico,17)}</span><span><b>${title}</b><small>${esc(sub)}</small></span><time>${time(e.t)}</time></button>`
 }).join('')
 const front=rowTitle('成像质量','ScanEye',`<button data-action="diagnose">${tag(status,kind)}</button>`)
 swap($('right'),`<div class="card quality">${front}
  <button class="scorebox" data-action="diagnose" title="查看成像判据"><strong>${fmt(f.score,Math.abs(f.score-1)<.001?6:3)}</strong><small>${run.native?'/ 1.000  ·  J':'J'}</small>${icon('ChevronRight',15)}</button>${bar}
  <div class="condition"><span>${cause}</span><strong>${hadReason?fmt(diag.v,3)+' '+diag.unit:''}</strong></div>
  <div class="wafer-block"><div class="wafer-caption">晶圆空中像${s.fieldError?'<button class="text-link" data-action="retryFields">重试加载</button>':'<button class="text-link" data-action="inspectImage">对照 '+icon('ArrowRight',14)+'</button>'}</div>
  <div class="thumbs" style="grid-template-columns:repeat(${Math.min(3,f.fields.length)},1fr)">${stamp}</div></div></div>
  <div class="card alarms">${rowTitle('运行事件','History','<button class="text-link" data-action="events">全部 '+icon('ChevronRight',14)+'</button>')}<div class="alarm-list">${items}</div></div>`)
 all('canvas.preview',$('right')).forEach((cv,j)=>{
   const w=f.fields[j]?.wafer
   if(w)wafer(cv,w,[0,run.limits?.max||1.1])
   else{cv.width=cv.height=90;const c=cv.getContext('2d');c.fillStyle='#57728e';c.font='12px sans-serif';c.textAlign='center';c.fillText(s.fieldError?'未载入':run.packaged?'读取中…':'无此场',45,49)}
 })
 const p=parts.find(v=>v.id===s.part)
 swap($('stageText'),`<h1>${p?p.title:'EUV 光刻机'}</h1><p>${p?esc(p.key):'13.5 nm　/　0.33 NA　/　六镜投影'}</p>`)
 swap($('sourceTag'),run.syncing?'<button class="tag ok" data-action="disconnect">断开同步</button>':`<button data-action="runInfo">${tag(s.part==='source'?'单滴慢放 · 原理示意':s.part&&['laser','illum','handler','shell','frame','services','mask'].includes(s.part)?'部件示意':run.packaged?'E04 仿真':run.kind,'blue')}</button>`)
 const barItems=`${!p||['source','projection','laser','illum','stage','mask'].includes(s.part)?toggle('beam','光路',s.beam,'Waypoints')+tool('lightReplay','RotateCcw','重新演示光路'):''}
  ${!p?toggle('meters','监测',monitoring,'Radar')+(monitoring?tool('chainInfo','Workflow','同帧数据流'):'')+tool('pin',s.pin?'Eye':'EyeOff',s.pin?'隐藏标注':'显示标注')+toggle('explode','拆解',s.explode,'Box')+toggle('shell','机罩',s.shell,'Layers'):`<button data-action="partInfo">${icon('BookOpen',16)}原理</button>${s.part==='projection'?'<button data-action="page:inspect" class="run">六镜分析</button>':'<button class="run" data-action="tourPart">原理特写</button>'}`}`
 swap($('toolbar'),barItems)
 $('corner').textContent=''
 $('legend').hidden=true
 $('viewTools').hidden=false
 $('floating').hidden=true
}
export function trendDialog(s,key){
 const {run,i}=s
 const rows=run.frames,m=key==='shape'||key==='temp'?s.mi:0
 return `<div class="metric-pills">${Object.keys(metricInfo).map(k=>toggle('trend:'+k,metricInfo[k][0],k===key,icons[k])).join('')}</div>
  <div class="bigline"><span>${key==='shape'||key==='temp'?'M'+(m+1)+' ':''}${metricInfo[key][0]}</span><strong>${fmt(sample(rows[i],key,m),key==='power'?2:5)} <small>${metricInfo[key][1]}</small></strong><em>${time(rows[i].time_s)}</em></div>
  <canvas class="lineplot" id="trendPlot" aria-label="物理量随时间变化"></canvas>
  <div class="spread"><small>点按曲线可定位时刻</small><button class="text-link" data-action="csvExport">${icon('Download',15)}导出指标</button></div>
  ${['shape','temp'].includes(key)?`<div class="seg gap-top">${rows[i].mirrors.map((m,j)=>toggle('trendMirror:'+j,m.id,s.mi===j)).join('')}</div>`:''}
  <div class="modal-foot"><button class="outline" data-action="setMetric:${key}">在时间轴上显示</button><button class="primary" data-action="goMetric:${key}">${key==='score'?'查看判据':'查看对应物理场'} ${icon('ArrowRight',16)}</button></div>`
}
export function drawTrend(s,key){
 const r=s.run.frames,[,unit,dec,color]=metricInfo[key]
 const limits=key==='score'&&s.run.native?[{v:1,text:'限值 1.00'},{v:.9,text:'关注 0.90',color:'#b97c06'}]:[]
 lineChart($('trendPlot'),[r.map(f=>sample(f,key,s.mi))],{x:r.map(f=>f.time_s),focus:s.i,unit,decimals:dec,colors:[color],limits,events:s.events})
}
