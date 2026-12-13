import {copyView} from './ui/share.js'
import {prepareSpots} from './ui/landings.js'
import {localView,localProgress} from './ui/local.js'
import {stopLocal} from './ui/partner.js'
import {lessonView,lessonAction,phaseFor} from './ui/learn.js'
import {stopLesson,pauseLesson} from './ui/lessonVoice.js'
import {instrumentView} from './model/interface.js'
import {$,all,fieldName,esc,icon,insertIcons,toast,swap,download} from './ui/kit.js'
import {builtIn,fetchFrame,waitingForFields,closest,largest,clamp,diagnose,finite,quality,events,extrema} from './record.js'
import {dashboard,timeline} from './ui/home.js'
import {analysis} from './ui/inspect.js'
import {control,controlChanged,copyInput,readControls} from './ui/control.js'
import {staticModal,modal,close,errorBox} from './ui/modals.js'
import {showResult} from './ui/results.js'
import {job,cancel} from './compute-client.js'
import {fieldPlot,wafer} from './charts.js'
import {parts} from '../tour/src/data.js'
import {renderImports,initImports,importAction,exportCSV} from './ui/data.js'
import {detach,liveAction} from './io/live.js'
import {showLite} from './model/lite.js'
import {probeAction,meters} from './ui/probes.js'
import {stopGuideAudio,startGuideAudio,audioPending,switchVoice} from './ui/narrate.js'
import {guideCaption} from './ui/guide.js'
const root=$('main')
const s={page:'home',importStamp:0,localPins:true,chapter:'explore',chapterIndex:1,lessonPins:true,tone:'soft',reading:false,readAll:false,run:builtIn,i:0,mi:0,fi:1,part:null,pin:true,meters:false,beam:true,shell:false,explode:false,
  forward:false,backside:false,open:false,showStop:false,rayBeam:true,localLight:false,tints:false,showDelta:false,cold:false,uv:0,edge:true,layer:'temp',point:-1,diff:false,
  mesh:true,ghost:true,gain:1e8,lite:false,playTime:0,playing:false,guiding:false,events:events(builtIn),
  ctrlView:'pose',horizon:15,feedback:false,draftRevision:0,loaded:false,trend:'score',
  act,stop,setRun,go,seek,refresh}
let scene=null,lastTime=0,scenePromise=null,loadId=0,lastOpt=null,latestRender=0,prefetch=-1
const modalEl=$('modal')
function setSpin(v){
 s.spin=!!v;scene?.spin(v);$('spin').setAttribute('aria-pressed',String(s.spin))
}
function loadFailure(msg){
 if(s.lite)return
 s.lite=true;loadId++;setSpin(false)
 if(scene){scene.dispose();scene=null}
 $('load').hidden=true;scenePromise=null
 toast(msg||'已启用轻量视图，仍可回放时间轴和查看原生数据。',6500)
 refresh()
}
function launch(){
 if(s.lite||scenePromise||scene)return
 const ticket=++loadId
 $('load').hidden=false
 swap($('load'),'<span></span>载入三维模型')
 const wait=setTimeout(()=>{
  if(ticket!==loadId||s.lite||scene||lastOpt?.kind==='pending'||lastOpt?.kind==='flat')return
  swap($('load'),'<span></span>三维模型仍在载入 <button data-action="lite" class="text-link">先用轻量视图</button>')
 },5800)
 scenePromise=import('./model/scene.js').then(module=>{
  if(ticket!==loadId||s.lite)return
  scene=module.createScene({act,onLoss:loadFailure,onLesson:updateLessonTime,onLight:done=>{$('stage').dataset.path=done?'held':'playing'}})
  if(lastOpt&&lastOpt.kind!=='flat'&&lastOpt.kind!=='pending')scene.show(lastOpt)
  $('load').hidden=true
  if(s.page==='data')scene.suspend(true)
  else refresh()
 }).catch(e=>{if(ticket===loadId){console.warn('WebGL fallback',e.message);loadFailure()}}).finally(()=>clearTimeout(wait))
}
function updateLessonTime(f,playing){
 if(s.page==='local'){localProgress(s,f,playing);return}
 const cue=$('stepCue')
 if(cue.hidden)return
 const phase=f<.12?'① 锡滴进入靶点':f<.19?'① 预脉冲展靶':f<.34?'① 形成锡等离子体':f<.56?'② EUV 向集光镜发散':f<.86?'③ 反射光向中间焦点会聚':'③ 中间焦点'
 if($('cueName')){const label=s.page==='learn'?(phaseFor(s,f)??phase):phase;if($('cueName').textContent!==label)$('cueName').textContent=label}
 if($('cueSlider'))$('cueSlider').value=String(Math.round(f*1000))
 if($('cuePlay'))swap($('cuePlay'),icon(playing?'Pause':f>=1?'RotateCcw':'Play',15))
}
function updateScene(view){
 const opt=instrumentView(s,view),wasPending=lastOpt?.kind==='pending'
 lastOpt=opt
 $('firstModel').hidden=!!(s.lite||scene||s.page!=='home'||opt.part||opt.explode||opt.shell)
 $('stage').dataset.type=opt.kind
 $('stage').dataset.fields=s.fieldWait?(s.fieldError?'failed':'loading'):'ready'
 $('visual').setAttribute('aria-busy',String(!!s.fieldWait&&!s.fieldError))
 $('stage').dataset.macro=opt.lesson?.micro?.[0]||''
 if(!opt.lesson?.micro||s.lite)$('lensArea').hidden=true
 if(opt.kind==='flat'||opt.kind==='pending'){
  if(opt.waiting&&!scene&&!s.lite)launch()
  scene?.suspend(true)
  $('visual').hidden=$('labels').hidden=$('liteScene').hidden=true
  $('load').hidden=opt.kind==='flat'
  if(opt.waiting){
   $('scienceView').hidden=$('legend').hidden=$('viewTools').hidden=$('floating').hidden=true
   $('corner').textContent=''
   const text=esc(s.run.frames[s.i].time_s)+' s'
   swap($('load'),s.fieldError?
     `<div class="fieldIssue"><strong>${text} 物理场未载入</strong><small>${esc(s.fieldError.message)}</small><button class="softbtn" data-action="retryFields">重新载入此帧</button></div>`:
     '<span></span>正在读取 '+(s.fieldReference?esc(s.run.frames[0].time_s)+' s 起点参考场':text+' 的物理场'))
  }else if(opt.kind==='pending')swap($('load'),opt.error?esc(opt.error):'当前记录缺少完整光学数据')
  return
 }
 $('scienceView').hidden=opt.kind!=='imaging'
 $('liteScene').hidden=!s.lite
 $('visual').hidden=$('labels').hidden=s.lite
 if(s.lite){$('load').hidden=true;showLite(s,opt);return}
 if(!scene){
  if(scenePromise&&wasPending)swap($('load'),'<span></span>载入三维模型')
  $('load').hidden=false;launch();return
 }
 try{
  $('load').hidden=true
  scene.suspend(false)
  if(wasPending)scene.resize()
  scene.show(opt)
 }catch(e){console.warn(e);loadFailure()}
}
function refresh(){
 const serial=++latestRender
 if(s.page!=='learn'&&s.reading)stopLesson(s)
 const r=s.run,f=r.frames[s.i]
 const requests=waitingForFields(s)
 s.fieldWait=requests.length>0
 s.fieldReference=s.fieldWait&&requests[0]!==f
 if(!s.fieldWait||s.fieldError?.frame!==f)s.fieldError=null
 document.body.dataset.page=s.page
 $('rail').hidden=s.page==='local';$('localRail').hidden=s.page!=='local'
 $('workbench').hidden=s.page==='data';$('dataPage').hidden=s.page!=='data'
 for(const t of all('[data-page]',$('tabs'))){
  if(t.dataset.page===(s.page==='local'?'data':s.page))t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')
 }
 if(s.lite&&s.page==='local'){s.page='data';refresh();return}
 if(s.page==='data'){
   $('firstModel').hidden=true
   scene?.suspend(true)
   renderImports(s);return
 }
 $('backAssembly').hidden=s.page==='home'&&!s.part
 const showCue=!s.lite&&s.page==='home'&&s.part==='source'&&s.beam
 $('stepCue').hidden=!showCue
 if(showCue)swap($('stepCue'),`<button id="cuePlay" data-action="lightPause" aria-label="暂停或继续局部演示">${icon('Pause',15)}</button><span id="cueName">① 锡滴进入靶点</span><input id="cueSlider" type="range" min="0" max="1000" value="0" aria-label="锡等离子体辐射阶段"></input>`)
 prepareSpots(s)
 const spec=s.page==='local'?localView(s):s.page==='learn'?lessonView(s):s.page==='home'?{kind:'machine',part:s.part,shell:s.shell,beam:s.beam,explode:s.explode,pin:s.pin,meters:s.meters&&!s.shell&&!s.explode?meters(s):null,xray:false}:s.page==='inspect'?analysis(s):control(s)
 if(s.page==='home')dashboard(s)
 if(s.showSensors&&s.page==='inspect'&&spec.kind==='surface'){
  swap($('stageText'),`<h1>M${spec.mi+1} ${s.backside?'背面':'前表面'}测温</h1><p>虚拟测点投影 · 温升相对 295.15 K</p>`)
  if(s.backside)$('legend').hidden=true
 }else if(s.backside&&spec.kind==='surface'){
  swap($('stageText'),`<h1>M${spec.mi+1} 背部支承</h1><p>镜座 · 冷却回路 · 三点支承</p>`)
  $('legend').hidden=true
 }
 updateScene(spec)
 if(s.page==='local')return
 timeline(s)
 if(s.guiding)guideCaption(s)
 if(s.fieldWait&&!s.fieldError){
   Promise.all(requests.map(fetchFrame)).then(()=>{if(latestRender===serial)refresh()},e=>{
    if(latestRender!==serial)return
    s.fieldError={frame:f,message:e.message}
    stop()
    if(s.page==='home'||s.page==='learn')toast('本帧物理场未载入。可在成像质量或镜面视图中重试。',5500)
    refresh()
   })
 }
 if(s.playing&&r.packaged&&s.i%11>=5&&prefetch!==Math.floor(s.i/11)){
   prefetch=Math.floor(s.i/11);const next=r.frames[(prefetch+1)*11];if(next)fetchFrame(next).catch(()=>{prefetch=-1})
 }
}
function stop(){
 if(s.guiding)stopGuideAudio()
 s.playing=false;s.guiding=false;s.guideLast='';s.holdUntil=0
 $('guideCue').hidden=true
 if(!['data','local'].includes(s.page))timeline(s)
}
function syncTime(i){
 s.i=clamp(Math.round(i),0,s.run.frames.length-1)
 s.playTime=s.run.frames[s.i].time_s
}
function seek(i,keep=false){
 if(s.run.syncing)detach(s)
 if(!finite(i))return
 if(!keep)stop()
 syncTime(i)
 if(s.page==='control'){s.referenceTargets=null;s.dirtyDraft=false;s.draftRevision++}
 refresh()
}
function setRun(run,i=0,page='home',selection=null){
 if(s.run.syncing&&s.run!==run)detach(s)
 stop();setSpin(false)
 s.run=run;s.events=events(run);syncTime(i)
 s.showSensors=s.backside=s.localLight=false;s.virtualProbe=0;s.referenceTargets=null;s.part=null;s.mi=0;s.fi=closest(run.frames[0].fields,0,g=>g.field_mm);s.point=-1
 s.diff=false;s.draft=null;s.dirtyDraft=false;s.draftRevision++;s.check=null;s.layer='temp';s.trend='score';s.page=page
 if(!run.branch){s.feedback=false;s.parentRecord=null}
 if(selection){
  if(finite(selection.field))s.fi=closest(run.frames[0].fields,selection.field,g=>g.field_mm)
  if(selection.mi>=0&&selection.mi<6)s.mi=selection.mi
  if(selection.ctrlView)s.ctrlView=selection.ctrlView
  if(s.page==='control'&&s.ctrlView!=='image')s.mi=s.ctrlView==='heat'?0:1
 }
 if(!run.native)s.ctrlView='heat'
 s.shell=s.explode=s.meters=false;s.beam=true;s.pin=true
 close();homePosition();refresh()
}
function homePosition(){
 root.scrollTop=0
 for(const el of [$('left'),$('right')])el.scrollTop=0
 window.scrollTo({top:0,left:0,behavior:'instant'})
}
function go(page,keep=false){
 close()
 if(!keep&&s.guiding)stop()
 if(page!=='learn'&&s.reading)stopLesson(s)
 if(page==='learn'&&s.page==='home'&&s.part&&!keep){s.chapter='explore';s.chapterIndex=Math.max(0,parts.findIndex(p=>p.id===s.part))}
 if(s.cinema&&page!=='learn')film(false)
 if(s.page!==page){setSpin(false);s.point=-1;if(page!=='inspect')s.showSensors=false}
 if(s.run.syncing&&page==='data')detach(s)
 if(s.page==='data'&&page!=='data')stopLocal(s)
 s.page=page
 if(page==='home'&&!keep){s.part=null;s.pin=true}
 if(page==='control'){s.mi=s.ctrlView==='heat'?0:1;s.backside=false;s.referenceTargets=null;s.dirtyDraft=false;s.draft=null;s.draftRevision++}
 homePosition();refresh()
}
function stepTime(t){
 if(s.playing&&!['data','local'].includes(s.page)&&!(s.fieldWait&&['inspect','control'].includes(s.page))&&!s.cinema&&!modalEl.open&&!document.hidden){
  const dt=Math.min(.3,Math.max(0,(t-lastTime)/1000)),r=s.run.frames
  if(t>(s.holdUntil||0)&&!audioPending(s,t)){
    s.playTime+=dt*(s.guiding?Math.max((r.at(-1).time_s-r[0].time_s)/32,.01):Number($('speed').value))
    let i=s.i
    while(i+1<r.length&&r[i+1].time_s<=s.playTime+1e-9)i++
    if(i!==s.i){
      if(s.guiding){
       const mark=s.guideStops.find(v=>v>s.i&&v<=i)
       if(mark!=null){i=mark;s.playTime=r[i].time_s}
      }
      s.i=i
      if(s.guiding)guideScene(t)
      refresh()
    }else if(i===r.length-1){stop();refresh()}
  }
 }
 lastTime=t
 requestAnimationFrame(stepTime)
}
function guideScene(t){
 const r=s.run.frames,f=r[s.i]
 if(!s.guideStops.includes(s.i))return
 s.holdUntil=t+(s.i===0?8600:4100)
 s.point=-1;s.diff=false;s.part=null
 if(s.i===0){s.page='home';s.meters=false;s.beam=s.pin=true;s.shell=s.explode=false}
 else if(s.i===r.length-1){s.page='home'}
 else if(quality(f,s.run)[1]==='bad'){s.page='inspect';s.fi=diagnose(f).fi??0;s.layer='image';s.diff=true}
 else if(s.run.decisions?.some(d=>d.seq===f.seq&&d.risk)){s.page='inspect';s.mi=0;s.layer='shape'}
 else if(s.i>r.length*.5&&s.run.native){s.page='inspect';s.layer='rays';s.fi=closest(f.fields,0,z=>z.field_mm);s.showDelta=true;s.forward=false}
 else{s.page='inspect';s.mi=0;s.layer='temp'}
 startGuideAudio(s)
}
function film(on){
 if(!scene||s.lite){toast('实景运镜需要三维图形支持。');return}
 if(on&&s.reading){stopLesson(s);refresh()}
 s.cinema=on
 try{scene.film(on)}catch(e){console.warn(e);s.cinema=false;toast('当前设备未能创建摄影视图。')}
 if(!on)refresh()
}
function play(guided=false){
 if(guided&&s.reading)stopLesson(s)
 if(s.cinema)film(false)
 if(s.run.syncing)detach(s)
 if(!guided&&s.playing||guided&&s.guiding){stop();return}
 close()
 if(guided){
  setSpin(false)
  Object.assign(s,{guiding:true,backside:false,showSensors:false,localLight:false,rayBeam:true,cold:false,
   uv:0,forward:false,open:false,showStop:false,tints:false,showDelta:false,ghost:true,mesh:true,
   gain:1e8,mi:0,fi:closest(s.run.frames[0].fields,0,f=>f.field_mm),point:-1,diff:false})
  syncTime(0)
  const n=s.run.frames.length
  s.guideStops=[...new Set([0,...s.events.map(e=>e.i),Math.round((n-1)/3),Math.round((n-1)*7/12),n-1])].sort((a,b)=>a-b)
  guideScene(performance.now());homePosition()
 }else if(s.i===s.run.frames.length-1)syncTime(0)
 s.playing=true;lastTime=performance.now()
 refresh()
 if(guided)scene?.replay()
}
function modalCommand(key,arg){
 if(s.page==='data'&&['about','modelBasis','runInfo','chainInfo'].includes(key)){staticModal(s,key,arg);return}
 const ok=staticModal(s,key,arg)
 if(!ok)return false
 stop()
 return true
}
function openEvent(i,key){
 if(i<0)return
 close();seek(i)
 const r=s.run,f=r.frames[i]
 if(key==='alarm'){s.fi=diagnose(f).fi??0;s.layer='image';s.diff=true;go('inspect');staticModal(s,'diagnose');return}
 if(key==='verify'){staticModal(s,'diagnose');return}
 if(key==='predict'||key==='forecast'){
   const d=r.decisions?.find(d=>d.seq===f.seq)
   if(d){showResult(s,'predict',d,true);return}
   staticModal(s,'diagnose');return
 }
 if(key==='power'){s.layer='temp';s.mi=0;go('inspect')}
 staticModal(s,'eventDetail',key)
}
function readPreset(n){
 const old=s.run
 if(old!==builtIn)setRun(builtIn,0,'control')
 syncTime(0)
 s.referenceTargets=null;s.ctrlView=[1,2,3].includes(n)?'pose':'heat'
 s.horizon=[60,6,6,6,180,6][n];s.feedback=n===5
 s.draft=copyInput(builtIn.frames[0].actual)
 if(n===0||n===4||n===5)s.draft.power=12
 if(n===4)s.draft.flow=.013
 if(n===1||n===2||n===3)s.draft.angle=[0,.005,-.005,.00104023][n]
 s.dirtyDraft=true;s.draftRevision++;s.point=-1;s.page='control';s.mi=s.ctrlView==='heat'?0:1;s.backside=false
 homePosition();refresh();toast('已载入目标。点击「运行推演」计算变化。')
}
function showCheckMaps(){
 const {frame:f,result:r}=s.check
 const fi=s.fi,a=f.fields[fi].wafer,b=r.fields[fi].wafer
 if(!a||!b||a.shape.join()!==b.shape.join()){toast('两幅图的网格无法直接比较。');return}
 const diff=Array.from(a.data,(x,i)=>b.data[i]-x)
 const max=Math.max(1e-12,...diff.map(Math.abs))
 modal('同帧光学复核 · '+fieldName(f.fields[fi].field_mm),`<div class="threeMaps">${['原始像','重追像','重追 − 原始'].map((name,i)=>`<figure><canvas id="check${i}"></canvas><figcaption>${name}</figcaption></figure>`).join('')}</div><p class="explain">前两图共用色标。差值图按 ±${max.toExponential(4)} 显示，蓝为负，暖色为正。归一化空中像，未换算曝光剂量。</p>`)
 const high=Math.max(...a.data,...b.data);wafer($('check0'),a,[0,high]);wafer($('check1'),b,[0,high]);wafer($('check2'),{...a,data:diff},[-max,max],true)
}
async function act(action){
 if(!action)return
 const [key,arg,extra]=action.split(':'),j=Number(arg)
 if(key==='cinema'||key==='endCinema'){film(key==='cinema');return}
 if(key==='copyView'){await copyView();return}
 if(key==='retryFields'){s.fieldError=null;refresh();return}
 if(key==='close'||key==='cancelJob'){cancel();return}
 if(key==='bridge'||key==='connectLocal'||key==='disconnect'){await liveAction(s,key);return}
 if(key==='fullscreen'){
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
   else document.body.classList.toggle('presentation')
  }catch{toast('浏览器未允许全屏，可使用系统全屏功能')}
  return
 }
 if(key==='sourceHelp'){
  const q=s.imported,v=q?.records?.[q.i]
  if(v)modal('光幕测量与匀速外推',`<div class="equation">v = 1000 L / (t₂ − t₁)　[m/s]</div>
   <p class="explain">第 ${q.i+1} 滴在 ${v.t1.toFixed(3)} μs 通过 A，在 ${v.t2.toFixed(3)} μs 通过 B。两幕间距 ${q.L} mm，推算速度 ${v.v.toFixed(4)} m/s，预计在 ${v.hit.toFixed(3)} μs 到靶。</p><p class="explain">图上两段距离分别缩放。播放时钟按文件时刻线性推进。未提供的触发信号不参与计算。</p>`)
  return
 }
 if(key==='openSourceData'){
  if(s.lite){toast('三维坐标检查需要 WebGL。当前可在文件预览上查看同一批读数。');return}
  const q=s.imported
  if(!q||!['particles','cells','tin'].includes(q.type))return
  stopLocal(s);stop();s.importStamp++
  if(q.type==='cells')q.i=q.selectedCell??largest(q.cells,c=>c.e)
  go('local');return
 }
 if(key==='dropStep'){const q=s.imported;q.i=clamp(q.i+j,0,q.records.length-1);refresh();return}
 if(key==='localPins'){s.localPins=!s.localPins;refresh();return}
 if(key==='sourceField'){s.imported.absorb=!s.imported.absorb;refresh();return}
 if(key==='play'){play();return}
 if(key==='guide'){play(true);return}
 if(key==='voice'){switchVoice(s);return}
 if(key==='nextCue'){
  const next=s.guideStops.find(n=>n>s.i)
  if(next==null){stop();refresh();return}
  syncTime(next);guideScene(performance.now());refresh();return
 }
 if(key==='spin'&&!s.lite){setSpin(!s.spin);return}
 if(key==='fit'){scene?.fit();setSpin(false);return}
 if(key==='zoomIn'||key==='zoomOut'){scene?.zoom(key==='zoomIn'?1.23:.813);return}
 if(key==='lightPause'){if(s.reading){stopLesson(s);refresh()}scene?.playLight();return}
 if(key==='lightReplay'&&!s.lite){
  if(!s.beam||s.explode||s.shell){s.explode=s.shell=false;s.beam=true;refresh()}
  scene?.replay();return
 }
 if(lessonAction(s,key,arg,extra))return
 if(probeAction(s,key,arg)||modalCommand(key,arg))return
 if(await importAction(s,key,arg,extra))return
 if(['predict','attribute','energy','footprint','recheck','branch'].includes(key)){await job(s,key);return}
 if(key==='csvExport'){exportCSV(s);return}
 if(key==='chainMirror'){s.mi=j;s.point=-1;refresh();staticModal(s,'chainInfo');return}
 if(key==='trendMirror'){s.mi=j;staticModal(s,'trend',s.trendModal);return}
 if(key==='checkMaps'){showCheckMaps();return}
 if(key==='feedbackMap'){
  const f=s.run.frames[s.i],rows=f.feedback?.delta
  if(!rows)return
  const a=rows[j]
  modal(a.id+' · 移动足迹减固定足迹',`<div class="seg">${rows.map((v,i)=>'<button data-action="feedbackMap:'+i+'" aria-pressed="'+(j===i)+'">'+v.id+'</button>').join('')}</div>
   <div class="delta-grid">${['温升差 ΔT','法向位移差 Δu'].map((label,i)=>`<div><h3>${label}</h3><canvas id="delta${i}"></canvas><small>±${(i?a.maxU:a.maxT).toExponential(4)} ${i?'nm':'K'}</small></div>`).join('')}</div><p class="explain">每图使用自身正负极值显示，暖色为正，蓝色为负。差异可能远小于模型的不确定度，不能当作设备可测信号。横、纵坐标分别是从零开始的列和行。</p><div class="modal-foot"><button data-action="feedbackReport" class="softbtn">收敛记录</button></div>`)
  for(let k=0;k<2;k++){
   const max=(k?a.maxU:a.maxT)||1
   fieldPlot($('delta'+k),{shape:a.grid,data:k?a.dn:a.dt},'shape',[-max,max],{difference:true,indices:true})
  }
  return
 }
 if(key==='exportCheck'){
   download(new Blob([JSON.stringify(s.check.result,(_,v)=>ArrayBuffer.isView(v)?Array.from(v):v)],{type:'application/json'}),'LithoLab-recheck.json');return
 }
 if(key==='event'){const e=s.events[j];openEvent(e.i,e.key);return}
 if(key==='decisionEnd'&&s.run===builtIn&&s.run.frames[j]){
  close();seek(j)
  s.fi=diagnose(s.run.frames[j]).fi??0;s.layer='image';s.diff=false
  go('inspect');return
 }
 if(key==='openEvent'){openEvent(j,extra);return}
 if(key==='seek'){seek(j);return}
 if(key==='start'||key==='next'){seek(key==='start'?0:s.i+1);return}
 close()
 if(key==='page'){go(arg);return}
 if(key==='resetSite'){setRun(builtIn);scene?.fit();scene?.replay();return}
 if(key==='lite'){if(s.lite){s.lite=false;scenePromise=null;refresh()}else loadFailure();return}
 if(s.guiding)stop()
 const f=s.run.frames[s.i]
 switch(key){
  case 'part':
   setSpin(false);s.part=arg;s.explode=s.shell=false;s.beam=true;s.backside=false
   if(arg==='projection'&&s.run.native){s.layer='rays';s.rayBeam=true;s.open=false;go('inspect');return}
   if(s.page!=='home'){s.page='home';homePosition()}
   break
  case 'whole':s.part=null;s.pin=true;s.shell=s.explode=false;s.backside=false;go('home');return
  case 'beam':s.beam=!s.beam;if(s.beam)s.explode=s.shell=false;break
  case 'pin':s.pin=!s.pin;break
  case 'meters':s.meters=!(s.meters&&s.pin&&!s.shell&&!s.explode);s.pin=true;s.shell=s.explode=false;break
  case 'explode':case 'shell':s[key]=!s[key];s.beam=!s[key];s[key==='shell'?'explode':'shell']=false;break
  case 'mirror':if(!s.showSensors)s.backside=false;s.mi=j;s.point=-1;if(!['temp','shape','flux'].includes(s.layer)||s.page!=='inspect')s.layer='temp';go('inspect');return
  case 'point':s.showSensors=false;s.point=j;break
  case 'otherNode':{
   const z=extrema(f.mirrors[s.mi]);s.point=s.layer==='temp'?z.def:z.peak;break
  }
  case 'find':s.backside=s.showSensors=false;s.point=extrema(f.mirrors[s.mi])[arg];s.layer=arg==='peak'?'temp':'shape';s.diff=false;break
  case 'scale':s.backside=s.showSensors=s.localLight=false;s.gain=j;s.layer='shape';s.point=-1;break
  case 'layer':s.showSensors=false;s.layer=arg;s.backside=false;s.localLight=false;s.point=-1;s.rayError='';if(arg==='rays')s.showDelta=true;break
  case 'chain':s.layer=arg;s.point=-1;s.backside=s.localLight=s.showSensors=s.diff=false;s.rayBeam=true;if(extra!=null)s.fi=+extra;go('inspect');return
  case 'focusControl':s.ctrlView=j?'pose':'heat';s.mi=j;go('control');return
  case 'ctrlView':s.ctrlView=arg;if(arg==='rays'){s.showDelta=s.rayBeam=true;s.open=false}s.mi=arg==='heat'?0:1;s.backside=false;s.point=-1;break
  case 'field':case 'inspectImage':s.fi=key==='field'?j:diagnose(f).fi??0;s.layer='image';s.diff=false;go('inspect');return
  case 'pickField':case 'ctrlField':s.fi=j;break
  case 'localLight':s.showSensors=false;s.localLight=!s.localLight;s.backside=false;$('right').scrollTop=0;break
  case 'backside':s.backside=!s.backside;if(s.backside)s.localLight=false;if(s.showSensors)s.virtualProbe=s.backside?2:0;break
  case 'rayBeam':case 'open':case 'showStop':case 'mesh':case 'edge':case 'ghost':case 'tints':case 'cold':s[key]=!s[key];break
  case 'difference':s.showSensors=false;s.diff=!s.diff;s.point=-1;break
  case 'amplifyLight':s.showDelta=!s.showDelta;break
  case 'launch':s.forward=arg==='forward';s.rayError='';break
  case 'uv':s.uv=j;break
  case 'worst':{const w=diagnose(f,s.run.meta?.scoreLimits);s.fi=w.fi??0;s.layer=w.metric==='opd'?'opd':'image';s.diff=false;go('inspect');return}
  case 'setMetric':s.trend=arg;break
  case 'goMetric':s.showSensors=s.backside=false;s.trend=arg
   if(arg==='score'){staticModal(s,'diagnose');return}
   s.layer=({temp:'temp',shape:'shape',power:s.run.native?'flux':'temp',rms:'opd',image:'image'})[arg]
   if(arg==='power')s.mi=0
   if(arg==='rms'||arg==='image'){const vals=f.fields.map(x=>arg==='rms'?x.rms_nm:Math.max(...(x.centroid_nm||[]).map(Math.abs)));s.fi=Math.max(0,vals.indexOf(Math.max(...vals)))}
   go('inspect');return
  case 'resetDraft':s.referenceTargets=null;s.dirtyDraft=false;s.draft=copyInput(f.target||f.actual);s.draftRevision++;break
  case 'equalIR':try{s.draft=readControls();s.draft.ir.fill(s.draft.ir[0]);s.dirtyDraft=true;s.draftRevision++}catch(e){toast(e.message)}break
  case 'proposal':s.referenceTargets=copyInput(s.candidates[0].inputs);s.draft=copyInput(s.candidates[j].inputs);s.page='control';s.draftRevision++;s.dirtyDraft=true;s.horizon=15;s.feedback=false;s.ctrlView=s.candidates[j].id==='mechanical'?'pose':'heat';homePosition();toast('已填入方案，点击「运行推演」核对效果。');break
  case 'preset':readPreset(j);return
  case 'restoreParent':{const p=s.parentRecord;if(p){s.parentRecord=null;setRun(p.run,p.index,'control',p.selection)}else setRun(builtIn,0,'control');return}
  case 'watchBranch':stop();syncTime(0);refresh();play();return
  case 'toDemoControl':setRun(builtIn,0,'control');return
 }
 refresh()
}
function eventsOn(){
 document.addEventListener('click',e=>{
   const key=e.target.closest('[data-action]')?.dataset.action
   if(key){act(key).catch(e=>{console.error(e);errorBox(e.message)})}
 })
 document.addEventListener('keydown',e=>{
  if(modalEl.open||e.target.matches('input,select,textarea,canvas')||s.page==='data'||e.altKey||e.ctrlKey||e.metaKey)return
  if(s.cinema){
   if(e.key==='Escape')film(false)
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft')scene?.filmStep(e.key==='ArrowRight'?1:-1)
   return
  }
  if(s.page==='local'){
    if(e.key==='Escape')go('data')
    else if(e.key===' '&&!e.target.closest('a,button')){e.preventDefault();scene?.playLight()}
    return
  }
  if(e.key===' '&&!e.target.closest('a,button')){e.preventDefault();play()}
  if(e.key==='ArrowRight')seek(s.i+1)
  if(e.key==='ArrowLeft')seek(s.i-1)
  if(e.key.toLowerCase()==='r')scene?.fit()
  if(e.key==='Escape'){stop();if(s.part||s.page!=='home')go('home')}
 })
 $('stepCue').addEventListener('input',e=>{if(e.target.id==='cueSlider'){
  if(s.reading){stopLesson(s);refresh()}
  scene?.seekLight(e.target.valueAsNumber/1000)
 }})
 $('localRail').addEventListener('input',e=>{
  if(e.target.id!=='sourceScrub'||s.page!=='local')return
  const value=e.target.valueAsNumber
  if(s.imported.type==='cells'){s.imported.i=value;s.imported.selectedCell=value;scene?.seekLight(value/Math.max(1,s.imported.cells.length-1))}
  else scene?.seekLight(value/10000)
 })
 $('left').addEventListener('change',e=>{if(s.page==='local'&&e.target.id==='whichDrop'){s.imported.i=e.target.valueAsNumber;refresh()}})
 $('scrub').addEventListener('input',e=>{
  const r=s.run.frames,a=r[0].time_s,b=r.at(-1).time_s
  seek(closest(r,a+(b-a)*(e.target.valueAsNumber/10000)))
 })
 $('speed').onchange=()=>{if(s.guiding)stop()}
 $('left').addEventListener('input',e=>{if(s.page==='control')controlChanged(s,e.target)})
 modalEl.addEventListener('cancel',e=>{e.preventDefault();cancel()})
 modalEl.addEventListener('click',e=>{
   if(e.target!==modalEl)return
   const r=modalEl.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancel()
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&s.playing)stop();if(s.reading)pauseLesson(document.hidden)})
 document.addEventListener('fullscreenchange',()=>{swap($('full'),icon(document.fullscreenElement?'Minimize':'Maximize'));$('full').title=document.fullscreenElement?'退出全屏':'全屏展示'})
 let wait
 window.addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{if(s.page!=='data'){refresh();scene?.resize()}},130)})
}
function boot(){
 insertIcons();eventsOn();initImports(s)
 const q=new URLSearchParams(location.search)
 if(q.get('lite')==='1')s.lite=true
 if(q.get('at')&&finite(+q.get('at')))syncTime(closest(builtIn.frames,+q.get('at')))
 if(q.get('part')&&parts.some(p=>p.id===q.get('part')))s.part=q.get('part')
 if(['inspect','control','data','learn'].includes(q.get('view')))s.page=q.get('view')
 if(s.page==='learn'&&q.get('chapter')){
  const m=/^(explore|flow|micro|wafer|fab)-(\d+)$/.exec(q.get('chapter'))
  if(m&&Number(m[2])>=1&&Number(m[2])<=({explore:10,flow:6,micro:9,wafer:9,fab:1})[m[1]]){s.chapter=m[1];s.chapterIndex=Number(m[2])-1}
 }
 if(s.page==='inspect'){
  s.diff=q.get('diff')==='1';s.forward=q.get('forward')==='1'
  if(['temp','shape','rays','image','opd','flux'].includes(q.get('layer')))s.layer=q.get('layer')
  if(q.has('field'))s.fi=closest(builtIn.frames[0].fields,+q.get('field'),f=>f.field_mm)
  if(/^M[1-6]$/.test(q.get('mirror')||''))s.mi=+q.get('mirror')[1]-1
 }
 refresh();window.twinStarted=true;requestAnimationFrame(stepTime)
}
boot()
