import {$,icon,tag,swap,rowTitle,toggle,tool,time,toast} from './kit.js'
import {modal,close} from './modals.js'
import {parts,flow,references} from '../../tour/src/data.js'
import {jetSteps,scanSteps,fabInfo,debrisSteps,pulseSteps,processSteps} from '../../tour/src/chapters.js'
import {docs} from '../../tour/src/science.js'
import text from '../../tour/narration.json'
import {stopLesson,readLesson,changeTone,lessonClock,tone} from './lessonVoice.js'
import {surfaceSpec} from '../analysis.js'
import {colorbar} from './inspect.js'
import {displayGain} from '../model/interface.js'
import {mountLab} from '../../tour/src/lab.js'
const heat={title:'热变形与波前',key:'反射光程差',body:'镜面吸收部分入射能量，温升分布不均时，镜面各处会发生不同的位移。下方物理时间轴控制这片镜子的面形。',note:'颜色取当前帧的法向位移。蓝色和红色表示符号相反，灰蓝网格给出冷态参考。光学重追始终采用实际位移。'}
const catalog={explore:parts,flow,micro:[...jetSteps,pulseSteps[0],...debrisSteps,pulseSteps[1],...scanSteps,heat],wafer:processSteps,fab:[fabInfo]}
const labels={explore:'部件探索',flow:'光路追踪',micro:'原理特写',wafer:'晶圆工艺',fab:'洁净室'}
const types=Object.keys(catalog)
const smallNames={explore:parts.map(s=>s.title),flow:['锡滴激发','集光镜会聚','塑造照明','掩模衍射','六镜投影','晶圆曝光'],micro:['熔锡射流','断裂成滴','单滴到靶','双脉冲打靶','低速输运','高速撞壁','多层膜反射','同步扫描','热变形与波前'],wafer:['沉积介质层','旋涂光刻胶','前烘','曝光潜像','曝光后烘烤','显影','刻蚀','去胶','填铜与抛光'],fab:['晶圆盒传送']}
const programs=[['jet',0],['jet',1],['jet',2],['pulse',0],['debris',0],['debris',1],['pulse',1],['scan',0]]
const detailHost=['source','source','source','source','source','source','projection','stage','projection']
const pad=n=>String(n).padStart(2,'0')
const action=(key,label,ico='ChevronRight',type='outline')=>`<button class="${type} fill" data-action="${key}">${icon(ico,16)}${label}</button>`
const go=(group,i,label,ico)=>action('lesson:'+group+':'+i,label,ico)
const getInfo=s=>catalog[s.chapter][s.chapterIndex]
function makeDirectory(s,all=false){
 const chapter=s.chapter,k=s.chapterIndex
 return types.map(key=>`<section class="lesson-section"><button class="category" aria-expanded="${key===chapter||all}" data-action="lesson:${key}:0"><b>${labels[key]}</b><small>${catalog[key].length} ${icon(key===chapter||all?'ChevronDown':'ChevronRight',14)}</small></button>
 ${key!==chapter&&!all?'':smallNames[key].map((label,i)=>`<button class="chapter-step" data-action="lesson:${key}:${i}" aria-pressed="${key===chapter&&k===i}"><span>${pad(i+1)}</span>${label}</button>`).join('')}</section>`).join('')
}
function inspectAction(s,i=0,layer='temp',label='查看同帧温升'){
 return action('fromLesson:'+layer+':'+i,label,'Activity','softbtn')
}
function links(s){
 const {chapter:c,chapterIndex:k}=s
 const id=c==='explore'?parts[k].id:c==='flow'?['laser','source','illum','mask','projection','stage'][k]:''
 const thermal=inspectAction(s,s.mi,'shape','检查 M'+(s.mi+1)+' 面形')
 const wafer=inspectAction(s,s.mi,'image','查看当前视场成像')
 const rays=inspectAction(s,s.mi,'rays','追迹六面镜')
 const lab=action('openLab','一维成像实验','FlaskConical')
 if(c==='micro')return [
  go('micro',1,'观察液颈夹断','Droplet'),
  go('micro',2,'看一颗锡滴到靶','Target'),
  action('example:3','用过幕时刻测滴速','ChartSpline'),
  go('explore',1,'回到光源腔看发光','Zap'),
  go('micro',5,'对照 50 m/s 撞壁','GitCompareArrows')+action('example:4','载入颗粒轨迹示例','Route'),
  go('micro',4,'对照 1 m/s 输运','GitCompareArrows')+action('example:4','载入颗粒轨迹示例','Route'),
  rays,wafer,thermal+rays+inspectAction(s,s.mi,'opd','查看当前视场波前')+wafer
 ][k]
 if(c==='wafer')return (k===3?wafer:'')+lab+go('fab',0,'在洁净室里定位','Box')
 if(c==='fab')return go('explore',6,'查看传片机械臂','Move')+go('wafer',0,'跟随晶圆工艺','Layers')
 return ({
  laser:go('micro',3,'看双脉冲如何打靶','Zap')+go('explore',1,'跟到锡滴靶点','Target'),
  source:go('micro',0,'从连续射流看成滴','Droplet')+go('micro',2,'单滴到靶与测量','Target')+go('micro',4,'庄启亮团队 · 碎屑输运','Route'),
  illum:go('micro',6,'多层膜怎样反射','Layers')+action('example:6','载入 IF 功率示例','Database'),
  mask:go('micro',7,'掩模与晶圆同步扫描','Move')+lab,
  projection:rays+thermal+action('focusControl:1','主动调姿与冷却','Settings2'),
  stage:wafer+go('wafer',3,'光刻胶记录曝光','Microscope')+lab,
  services:go('micro',8,'温升与反射波前','Thermometer')+action('focusControl:0','M1 四区热控','Settings2'),
  handler:go('fab',0,'查看洁净室物料传送','Boxes'),
  frame:go('flow',4,'定位六镜安装基准','Route'),shell:go('fab',0,'展开洁净室','Boxes')
 })[id]||''
}
function viewFor(s,info){
 const {chapter:g,chapterIndex:k}=s,lesson={id:g+'-'+k,seconds:8.1,mediaTime:()=>lessonClock(s)}
 const v={kind:'machine',pin:s.lessonPins,beam:true,lesson,part:null}
 if(g==='explore'){
  v.part=info.id;lesson.ids=[v.part];lesson.camera=info
  if(v.part==='source')lesson.seconds=8.6
  if(v.part==='stage'){lesson.ids=['stage','projection'];lesson.range=[17,17];lesson.camera={...info,focus:[.2,1.75,0],size:4.7}}
  if(v.part==='projection'){lesson.ids=['mask','projection','stage'];lesson.camera={...info,focus:[.34,3.45,0],size:5.92,dir:[.28,.115,1]}}
  if(v.part==='shell')lesson.ids=parts.map(p=>p.id)
 }else if(g==='flow'){
  Object.assign(lesson,{camera:info,labels:info.labels,ids:info.ids,range:[info.lo,info.hi]})
  v.part=['laser','source','illum','mask','projection','stage'][k]
  if(k===4){lesson.camera={...info,dir:[.19,.11,1],size:5.9};lesson.labels=null}
 }else if(g==='micro'&&k===8){
  const f=s.run.frames[s.i],spec=surfaceSpec(s.run,f,s.mi,'shape',null,s.point)
  if(spec&&s.run.native&&!s.lite){
   $('legend').hidden=false
   swap($('legend'),colorbar(spec.span,'nm','shape'))
   return {kind:'surface',spec,mi:s.mi,pin:s.lessonPins,pick:s.point,mesh:true,ghost:true,gain:displayGain(s.run,s.mi,s.gain),showLegend:true,angleGain:1,alt:-1,lesson}
  }
  return {...v,part:'projection',beam:false,pin:false}
 }else if(g==='fab'){
  v.beam=false
  Object.assign(lesson,{camera:info,ids:parts.map(p=>p.id),micro:['fab',0],seconds:15})
 }else{
  v.part=g==='micro'?detailHost[k]:'stage';v.beam=false
  Object.assign(lesson,{ids:[v.part],camera:g==='micro'?info:{focus:[0,.07,0],dir:[4.6,5.1,8],size:5.95,width:8.42},
    micro:g==='micro'?programs[k]:['process',k],seconds:g==='wafer'?5.5:9.6})
 }
 return v
}
export function lessonView(s){
 const info=getInfo(s),c=s.chapter,k=s.chapterIndex,doc=c==='micro'?docs[k]:null
 const f=s.run.frames[s.i],isHeat=c==='micro'&&k===8
 const words=doc?`<button data-action="lessonInfo" class="formula-card"><small>${doc[2]}</small><b>${doc[3]}</b><span>公式、变量与出处 ${icon('ChevronRight',13)}</span></button>`:''
 const head=`<div class="row-title"><h2>${icon('BookOpen',17)}部件原理</h2>${tool('lessonReferences','FileText','文献和公开资料')}</div>`
 swap($('left'),`<section class="card lesson-nav">${head}${makeDirectory(s)}<div class="stack gap-top">${action('openLab','成像实验','FlaskConical')}${s.lite?'':action('cinema','实景运镜','MonitorPlay')}</div></section>`)
 swap($('right'),`<section class="card lesson-text">${rowTitle(labels[c],'BookOpen','<small>'+pad(k+1)+' / '+pad(catalog[c].length)+'</small>')}
 <h3>${info.title}</h3><p>${info.body}</p>${words}<p class="fine-note">${isHeat&&(!s.run.native||s.lite)?'当前记录无法映射到 G3 镜面。可在六镜监测中查看可用数据。':info.note||info.caption}</p>
 <div class="stack gap-top">${links(s)}</div></section>
 <section class="card narration">${rowTitle('中文讲解','Volume2',tool('transcript','FileText','文稿'))}
 <div class="speech-tools">${toggle('lessonRead',s.readAll?'停止连播':'连续讲解',s.readAll,s.readAll?'Pause':'Play')}${toggle('tone',tone(s.tone),true,'Volume2')}</div>
 <p class="subtle">${s.reading?text[c][k]:'讲解与局部动画同步。物理时间由下方时间轴单独控制。'}</p></section>`)
 const magnification=isHeat&&s.run.native&&!s.lite?displayGain(s.run,s.mi,s.gain):1
 const sub=isHeat?'法向位移'+(magnification>1?' × '+magnification.toExponential(0).replace('e+','e'):'')+' · '+time(f.time_s):info.key||info.equipment
 const title=isHeat?'M'+(s.mi+1)+' 热变形与波前':info.title
 swap($('stageText'),`<h1>${title}</h1><p>${sub}</p>`)
 swap($('sourceTag'),isHeat?tag('同帧仿真'):tag(c==='explore'||c==='flow'?'整机剖视':'原理示意'))
 $('floating').hidden=true;$('legend').hidden=true;$('scienceView').hidden=true
 $('corner').textContent=''
 $('viewTools').hidden=s.lite
 const animated=!isHeat&&(c!=='explore'||['laser','source','illum','mask','projection','stage'].includes(info.id))
 $('stepCue').hidden=s.lite||!animated
 if(animated&&!s.lite)swap($('stepCue'),`<button id="cuePlay" data-action="lightPause" aria-label="暂停或继续局部演示">${icon('Pause',15)}</button><span id="cueName">${smallNames[c][k]}</span><input id="cueSlider" type="range" min="0" max="1000" value="0" aria-label="当前原理过程"></input>`)
 swap($('toolbar'),`<button data-action="directory">${icon('Layers',15)}目录</button>${tool('lessonStep:-1','ChevronLeft','上一节')}${toggle('lessonSpeak',s.reading?'停止讲解':'听讲解',s.reading,s.reading?'Pause':'Volume2')}${tool('lessonStep:1','ChevronRight','下一节')}${s.lite?'':tool('lessonPins',s.lessonPins?'Eye':'EyeOff','切换标注')}<button data-action="lessonInfo">${doc?'公式':'原理'}</button>`)
 return viewFor(s,info)
}
export function phaseFor(s,f){
 const {chapter:g,chapterIndex:k}=s,info=getInfo(s)
 if(g==='explore'&&k===1||g==='flow'&&k===1)return g==='flow'&&f<.34?'① 锡等离子体发光':null
 if(g==='explore'&&k===0||g==='flow'&&k===0)return f<.46?'激光到达锡滴':f<.73?'预脉冲展靶':'主脉冲使锡电离'
 if(g==='micro'&&k===2)return info.phases[[.15,.25,.34,.5,.62,.78,.875,1.01].findIndex(t=>t>f)]
 if(info.phases)return info.phases[Math.min(info.phases.length-1,Math.floor(f*info.phases.length))]
 return smallNames[g][k]+' · '+Math.round(f*100)+'%'
}
function chapter(s,c,i,narrate=false){
 if(!catalog[c]?.[i])return
 if(s.guiding)s.stop()
 stopLesson(s)
 s.chapter=c;s.chapterIndex=i;s.backside=false;s.localLight=false;s.point=-1
 if(narrate){s.readAll=true;readLesson(s)}
 s.go('learn',true)
}
export function lessonAction(s,key,arg,extra){
 if(key==='openLab'){
  modal('一维光栅成像 · 独立教学算例','<div id="opticsLab"></div>','lab')
  const cleanup=mountLab($('opticsLab'))
  $('modal').addEventListener('close',cleanup,{once:true})
  return true
 }
 if(key==='tourPart'||key==='lesson'){
  if(key==='tourPart')chapter(s,'explore',Math.max(0,parts.findIndex(p=>p.id===s.part)))
  else chapter(s,arg,+extra)
  return true
 }
 if(s.page!=='learn')return false
 const c=s.chapter,k=s.chapterIndex,info=getInfo(s)
 if(key==='lessonStep'){
  const n=+arg,from=types.indexOf(c)
  let group=c,i=k+n
  const all=s.readAll
  if(i<0||i>=catalog[c].length){
    if(from+n===types.length&&extra==='auto'){stopLesson(s);s.refresh();toast('讲解已结束，可继续查看当前工况。');return true}
    group=types[(from+n+types.length)%types.length];i=n>0?0:catalog[group].length-1
  }
  chapter(s,group,i,all);return true
 }
 if(key==='directory'){modal('选择一个观察位置',`<div class="chapter-menu">${makeDirectory(s,true)}</div>`,'chapters');return true}
 if(key==='lessonReferences'){modal('研究与公开资料',references.map(([org,label,url])=>`<p class="explain"><a href="${url}" target="_blank" rel="noreferrer">${org} · ${label} ↗</a></p>`).join('')+action('modelBasis','G3 计算依据','BookOpen'));return true}
 if(key==='fromLesson'){s.layer=arg;s.mi=+extra;s.rayBeam=true;s.point=-1;s.go('inspect');return true}
 if(key==='lessonPins'){s.lessonPins=!s.lessonPins;s.refresh();return true}
 if(key==='tone'){changeTone(s);s.refresh();return true}
 if(key==='lessonSpeak'||key==='lessonRead'){
  close()
  if(s.reading&&(key==='lessonSpeak'||s.readAll)){stopLesson(s);s.refresh();return true}
  s.readAll=key==='lessonRead';readLesson(s);s.refresh();return true
 }
 if(key==='transcript'){modal(info.title+' · 讲解稿','<p class="explain">'+text[c][k]+'</p>'+action('lessonSpeak',s.reading?'停止讲解':'播放本节','Volume2'));return true}
 if(key==='lessonInfo'){
  const d=c==='micro'?docs[k]:null
  modal(info.title,d?`<h3>${d[1]}</h3><p class="explain">${d[2]}</p><div class="equation">${d[3]}</div><p class="explain">${d[4]}</p><p class="explain">${d[5]}</p><p class="explain"><a href="${d[6]}" target="_blank" rel="noreferrer">${d[7]} ↗</a></p>`:`<p class="explain">${info.body}</p><p class="explain">${info.note||info.caption}</p>`+'<div class="stack gap-top">'+links(s)+'</div>')
  return true
 }
 return false
}
