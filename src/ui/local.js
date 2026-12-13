import {$,esc,fmt,reading,signed,icon,mini,tag,swap,toggle,rowTitle,changeText,time} from './kit.js'
import {colorbar} from './inspect.js'
import {finite} from '../record.js'
const btn=(key,name,ico)=>`<button class="outline fill" data-action="${key}">${icon(ico,16)}${name}</button>`
const types={particles:['碎屑迁移','轨迹文件 · 独立坐标系'],cells:['集光镜面元','辐照度 · 原生面积'],tin:['单滴到靶','双光幕 · 匀速外推']}
const number=n=>reading(n,3)
export function localView(s){
 const q=s.imported
 const tin=q.type==='tin',cloud=q.type==='particles',cells=q.type==='cells'
 const [name,subtitle]=types[q.type],r=tin?q.records[q.i]:null
 const details=tin?`<div class="spread"><button data-action="dropStep:-1" class="tool" aria-label="上一滴" ${q.i===0?'disabled':''}>${icon('ChevronLeft')}</button>
  <strong>第 ${q.i+1} / ${q.records.length} 滴</strong><button class="tool" data-action="dropStep:1" aria-label="下一滴" ${q.i>=q.records.length-1?'disabled':''}>${icon('ChevronRight')}</button></div>
  <label class="fine-note">选择同一批中的一颗锡滴<input id="whichDrop" type="range" min="0" max="${q.records.length-1}" step="1" value="${q.i}" aria-label="选择锡滴"></label>
  ${mini('两光幕距离',number(q.L),'mm')}${mini('B 至靶点',number(q.d),'mm')}${mini('直径',number(r.diam),'μm')}
  ${mini('过幕间隔',number(r.t2-r.t1),'μs')}
  <div class="sep"></div><div class="equation">v = L / (t₂ − t₁)<br>t靶 = t₂ + d / v</div>`:
  cloud?`${mini('颗粒数',q.paths.length,'颗')}${mini('记录时刻',q.times.length,'个')}${mini('第一帧',number(q.times[0]),'s')}${mini('最后一帧',number(q.times.at(-1)),'s')}`:
  `${mini('面元数',q.cells.length,'个')}${mini('总面积',reading(q.totalArea,6),'m²')}${mini('总入射功率',number(q.incoming),'W')}${mini('总吸收功率',number(q.absorbed),'W')}
  <div class="equation">P = Σ Eᵢ Aᵢ</div>`
 const note=tin?'时间与滴速由本条过幕记录计算。两段距离分别缩放，滴径为观察需要放大。未从滴速推断激光触发或光源功率。':
  cloud?'每条路径只连接文件中的三维采样点。播放时取不晚于当前时刻的最近一条记录。样本按颗数等权计数。':
  '点选面元可查看数值。入射和吸收共用色标，功率按实际面积积分。只有完成空间配准后，才能将这些点贴到集光镜曲面。'
 swap($('stageText'),`<h1>${name}</h1><p>${subtitle}</p>`)
 swap($('sourceTag'),tag(q.example?'合成示例':'文件记录'))
 swap($('left'),`<section class="card local-card">${rowTitle('本次输入','FileInput')}
  <b class="filename">${esc(q.name)}</b><div class="sep"></div>${details}<div class="stack gap-top">${btn('page:data','返回文件与参数','ArrowLeft') }${btn('import','导入另一组','Upload')}</div></section>`)
 swap($('right'),`<section class="card local-card">${rowTitle('局部读数','Activity')}<div id="localReadings"></div><div id="extentReadings"></div>
 ${tin?`<div class="sep"></div>${mini('独立到靶观测',number(q.samples[q.i].observed),'μs')}${mini('预测 − 观测',finite(q.samples[q.i].observed)?signed(r.hit-q.samples[q.i].observed,4):'—','μs')}`:''}
 <p class="subtle gap-top">${note}</p></section><section class="card local-card">${rowTitle('与整机的关系','Link')}<p class="subtle">本图使用光源组文件的单独时钟和坐标。六镜工况保留在 ${time(s.run.frames[s.i].time_s)}。连接到 M1 时需要经过标定的传递效率。</p>
 <div class="stack gap-top">${btn('part:source','返回光源腔','Box')}${btn('lesson:micro:'+(tin?2:cloud?4:6),'比较原理特写','BookOpen')}</div></section>`)
 swap($('toolbar'),btn('page:data','文件','ArrowLeft')+(cells?toggle('sourceField','显示吸收',!!q.absorb,null,q.absorbed==null?'disabled title="文件未含吸收率"':''):tin?toggle('localPins','测点',s.localPins,'Target'):btn('lesson:micro:4','对照论文','BookOpen'))+btn('part:source','光源腔','Box'))
 $('scienceView').hidden=$('stepCue').hidden=$('floating').hidden=true
 $('viewTools').hidden=s.lite
 $('legend').hidden=!cells&&!cloud
 if(cloud)swap($('legend'),'<span class="sourceKeys"><i></i>运动中 <i></i>逸出 <i></i>撞壁 <i></i>留存</span>')
 const header=cells?'面元编号':tin?'光幕 A 至到靶':'轨迹记录时间'
 swap($('localRail'),`<div class="localClock">${!cells?`<button id="filePlay" class="round" data-action="lightPause" aria-label="播放或暂停光源记录">${icon('Play')}</button>`:''}
 <div><strong id="localStamp">${header}</strong><span>${header}</span></div></div>
 <div class="localTrack"><input type="range" id="sourceScrub" aria-label="${header}" min="0" max="${cells?q.cells.length-1:10000}" step="1" value="0" ${cloud&&q.times.length===1?'disabled':''}>
 <div class="spread"><small>${cells?'1':tin?number(r.t1)+' μs':number(q.times[0])+' s'}</small><b id="localPhase">${name}</b><small>${cells?q.cells.length:tin?number(r.hit)+' μs':number(q.times.at(-1))+' s'}</small></div></div>
 <div class="localBadge">${tag('光源文件','blue')}<small>独立时基</small></div>`)
 const lesson={id:'local-'+q.type+'-'+s.importStamp+'-'+(tin?q.i:0)+'-'+!!q.absorb,
  seconds:tin?6.8:8.2,micro:['input',0],source:q,ids:['source'],paused:!tin,static:cells||cloud&&q.times.length===1,
  camera:{focus:[0,0,0],dir:[.2,.25,1],size:7,width:10},
  update:meta=>localReadings(s,q,meta)}
 return {kind:'machine',part:'source',beam:false,pin:!!(s.localPins&&tin),lesson}
}
function localReadings(s,q,meta){
 if(!meta||s.page!=='local'||s.imported!==q||!$('localReadings'))return
 const cells=q.type==='cells',tin=q.type==='tin'
 const data=meta.values.map(m=>mini(esc(m.name),esc(m.value),esc(m.unit??''))).join('')
 swap($('localReadings'),data)
 changeText($('localPhase'),meta.title)
 if(meta.bounds){
  const numbers=Object.entries(meta.bounds).filter(([a,p])=>p&&meta.axes.includes(a.toUpperCase())).map(([k,p])=>mini(k.toUpperCase(),number(p[0])+' … '+number(p[1]),'mm')).join('')
  swap($('extentReadings'),'<div class="sep"></div>'+numbers)
 }
 if(cells){
  const qid=meta.selected?.id??String((meta.index??q.i)+1)
  if(Number.isInteger(meta.index)){q.i=q.selectedCell=meta.index;$('sourceScrub').value=String(q.i)}
  changeText($('localStamp'),String(qid))
  swap($('legend'),colorbar(meta.range,meta.valueUnit,'flux'))
 }else if(tin)changeText($('localStamp'),fmt(meta.clock_us,3)+' μs')
 else{
  if(Number.isInteger(meta.index))q.i=meta.index
  changeText($('localStamp'),reading(meta.time_s,5)+' s')
 }
}
export function localProgress(s,f,playing){
 if(s.page!=='local'||!$('filePlay'))return
 $('sourceScrub').value=String(Math.round(f*10000))
 swap($('filePlay'),icon(playing?'Pause':f>=1?'RotateCcw':'Play'))
}
