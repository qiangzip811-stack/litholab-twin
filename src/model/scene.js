import {microscope} from './microscope.js'
import {cinema} from '../../tour/src/cinema.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {buildMachine} from '../../tour/src/machine.js'
import * as h from '../../tour/src/geo.js'
import {parts} from '../../tour/src/data.js'
import {makeLightPath} from '../../tour/src/beams.js'
import {footprint} from '../../tour/src/finish.js'
import {annotate,clearNative} from './precision.js'
import {cutaway} from './reveal.js'
import {toMachine,MM,chief} from './register.js'
import {trace,poses} from '../rays/index.js'
import {clamp} from '../record.js'
import {$} from '../ui/kit.js'

const V=(...args)=>new T.Vector3(...args)
const steady=matchMedia('(prefers-reduced-motion: reduce)').matches
const names={laser:'驱动激光器',source:'EUV 光源',illum:'照明系统',mask:'掩模台',projection:'投影物镜',stage:'晶圆工作台',handler:'传片系统',services:'真空与温控',shell:'外部机罩',frame:'隔振底座'}
const byId=Object.fromEntries(parts.map(p=>[p.id,p]))
export function createScene({act,onLoss,onLight,onLesson}){
 const root=$('visual'),stage=$('stage'),markers=$('markers'),leaders=$('leaders')
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-9,9,5,-5,.05,140)
 const slim=matchMedia('(max-width:950px)').matches||navigator.deviceMemory&&navigator.deviceMemory<=4
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power',stencil:false})
 const canvas=renderer.domElement
 canvas.setAttribute('aria-label','三维模型，拖动旋转，双指或滚轮缩放')
 canvas.setAttribute('tabindex','0');root.append(canvas)
 let disposed=false,active=true,dirty=true,move=true
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!disposed){active=false;onLoss('图形上下文已暂停，切换至轻量视图')}})
 renderer.shadowMap.enabled=!slim
 renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 const gen=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
 const env=gen.fromScene(room,.03);scene.environment=env.texture;scene.environmentIntensity=.72
 gen.dispose();room.dispose()
 const sun=new T.DirectionalLight(0xfff9ef,1.46)
 sun.position.set(4,13,7);sun.castShadow=!slim
 sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.35,far:40})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00019;sun.shadow.normalBias=.013
 const sky=new T.HemisphereLight(0xeaf2ff,0x8b9db3,.42)
 const back=new T.DirectionalLight(0xbad5ff,1.13);back.position.set(-5,6,-6)
 scene.add(sun,sky,back)
 const ground=h.mesh(scene,new T.ShadowMaterial({color:0x486582,opacity:.19}),0,-.016,0,new T.PlaneGeometry(72,72));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true
 const ambient=h.group(scene);footprint(ambient)
 const controls=new OrbitControls(camera,canvas)
 controls.rotateSpeed=.68;controls.enableDamping=!steady;controls.dampingFactor=.11;controls.zoomSpeed=.87
 controls.minZoom=.51;controls.maxZoom=9;controls.minPolarAngle=.06;controls.maxPolarAngle=Math.PI-.04;controls.autoRotateSpeed=.95
 let transition=null,width=0,height=0,mode='',opt=null,first=true
 controls.addEventListener('change',()=>{dirty=move=true})
 controls.addEventListener('start',()=>{transition=null;if(controls.autoRotate)act('spin')})
 const vehicle=h.group(scene),overlay=h.group(scene)
 vehicle.name="LithoLab · G3"
 overlay.name="测量标注"
 const build=buildMachine(vehicle),modules=build.parts
 const beams=makeLightPath(scene,build.points),rig=build.projectionRig,reveal=cutaway(modules,rig)
 const picker=new T.Raycaster(),lens=microscope(scene,camera,renderer)
 let movie=null,recording=false
 let pins=[],exploded=0,goal=0,on=false,age=0,done=false,camDir,aimAt,box,rangeKey="",localExtent=null,previousSetup=null
 const pInfo=()=>opt?.lesson?.camera||(opt?.part&&byId[opt.part])
 function frame(){
  if(!opt||!width||!height)return
  const small=width<=530,compact=height<390
  const isMachine=opt.kind==='machine'
  const flat=height<324&&width>545&&isMachine,wall=width>1430&&height>980
  const top=opt.exportShot?4:flat?8:height<280?26:wall?158:compact?(isMachine?49:opt.kind==='surface'?74:54):small?72:83
  const bottom=opt.exportShot?4:flat?9:height<280?31:!$('stepCue').hidden?(compact?92:122):wall?174:compact?(isMachine?61:opt.kind==='surface'?92:89):isMachine?90:120
  const pad=small?9:25
  const roomX=Math.max(80,width-pad*2)
  const roomY=Math.max(90,height-top-bottom)
  const shift=(top-bottom)/2
  let scale
  if(isMachine&&!pInfo()){
    const gap=!flat&&opt.pin?(compact?32:56):0
    scale=Math.min(roomX/(14+exploded*6.4),Math.max(100,roomY-gap)/(8.15+5.24*exploded))*.984
    if(!opt.pin)scale*=.99
  }else if(isMachine){
    const d=pInfo()
    const pad=program?.points&&opt.pin?(small?38:49):0
    scale=Math.min(roomX/(d.width||d.size*1.2),Math.max(92,roomY-pad)/d.size)*.987
  }else if(opt.kind==='surface'){
    const [a,b]=localExtent||[1,1]
    const free=Math.max(100,roomY-(compact?19:small?12:26))
    scale=Math.min(roomX/(a*1.18),free/(b*1.20))*.987
  }else if(opt.kind==='imaging'){
    scale=Math.min(roomX/2.30,roomY/2.63)
  }else scale=Math.min(Math.max(120,roomX-32)/3.85,roomY/5.39)*.98
  box={top,bottom,left:pad,scale}
  Object.assign(camera,{left:-width/2/scale,right:width/2/scale,top:(height/2+shift)/scale,bottom:(-height/2+shift)/scale})
  camera.updateProjectionMatrix();dirty=move=true
 }
 function resize(){
  width=root.clientWidth;height=root.clientHeight
  if(!width||!height)return
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,slim?1.8:2,Math.sqrt((slim?1350000:3600000)/(width*height))))
  renderer.setSize(width,height,false)
  frame();lens.layout();if(recording)movie.size()
 }
 function aim(now=false,fromScale=box?.scale){
  const to=aimAt.clone(),dest=camDir.clone().normalize().multiplyScalar(24).add(to)
  transition=null
  if(now||steady||first){
   camera.position.copy(dest);controls.target.copy(to);camera.zoom=1;camera.updateProjectionMatrix();controls.update()
  }else{
   const z=clamp((fromScale||box.scale)*camera.zoom/box.scale,.035,24)
   transition={t:performance.now(),pos:camera.position.clone(),from:controls.target.clone(),z,to,dest}
   camera.zoom=z;camera.updateProjectionMatrix()
  }
  dirty=move=true
 }
 function mark(items){
  const prev=pins.map(p=>p.act+'-'+p.slot).join('|'),next=items.map(p=>p.act+'-'+p.slot).join('|')
  if(prev!==next||markers.children.length!==items.length){
   markers.replaceChildren();leaders.innerHTML=items.map(()=>'<g><path/><circle class="halo" r="8"/><circle class="dot" r="4"/></g>').join('')
   for(const p of items){
    const el=document.createElement('button');el.dataset.action=p.act;markers.append(el)
   }
  }
  pins=items.map((p,j)=>{
   const el=markers.children[j],lines=leaders.children[j]
   const text=p.txt
   if(el.textContent!==text)el.textContent=text
   el.classList.toggle('active',!!p.active);el.classList.toggle('reading',!!p.meter);el.dataset.signal=p.signal||''
   return {...p,el,lines,w:el.offsetWidth,h:el.offsetHeight}
  })
  move=true
 }
 function machinePins(){
  if(!opt.pin||opt.exportShot)return []
  if(program?.points){
   const items=program.points,compact=width<=490||height<374
   const sorted=items.slice().sort((p,q)=>q.pos[1]-p.pos[1])
   const show=compact&&sorted.length>4?[...sorted.slice(0,2),...sorted.slice(-2)]:sorted
   return show.map((p,i)=>({pos:V(...p.pos),txt:p.name,slot:i<show.length/2?'top':'bottom',act:opt.lesson?.source?'sourceHelp':'lessonInfo'}))
  }
  if(opt.lesson?.labels)return opt.lesson.labels.map((i,j)=>({pos:i>=11?beams.marks[i].clone():V(...build.points[i]),txt:build.names[i],slot:j<opt.lesson.labels.length/2?'top':'bottom',act:i>=12&&i<=17?'mirror:'+(i-12):'lessonInfo'}))
  if(opt.part==='projection')return rig.cells.map((c,k)=>({pos:beams.marks[k+12].clone(),slot:'optic',act:'mirror:'+k,txt:'M'+(k+1),active:opt.mi===k}))
  if(opt.part)return []
  if(opt.meters){
   const arr=width<530||height<400?[0,1,3,4]:[0,1,2,3,4,5]
   return arr.map((idx,j)=>{
     const p=opt.meters[idx]
     return {pos:V(...(p.idx!=null?build.points[p.idx]:byId[p.id].pin)),object:modules[p.id],txt:p.label+' '+p.value,slot:j<arr.length/2?'top':'bottom',act:p.act,signal:p.signal||'blue',meter:true}
   })
  }
  const ids=opt.shell?['shell','handler']:width<=475||height<370?['source','mask','stage','projection']:['source','illum','mask','stage','projection','handler']
  return ids.map((id,i)=>({pos:V(...byId[id].pin),object:modules[id],txt:names[id],slot:i<ids.length/2?'top':'bottom',act:'part:'+id}))
 }
 const tmp=V()
 function place(){
  if(!pins.length||!width)return
  const compact=height<390,small=width<510
  const rows={top:[],bottom:[],l:[],r:[]}
  const landscape=height<324&&width>545&&opt.kind==='machine'
  const y0=$('stageTitle'),bar=$('toolbar')
  const roof=Math.max(y0.offsetHeight+y0.offsetTop+7,compact?(opt.kind==='machine'?43:56):small?61:84)
  const cue=$('stepCue'),cut=height<280
  const base=Math.min(cue.hidden?height:cue.offsetTop-6,bar.offsetTop>40?bar.offsetTop-9:height,height-(cut?43:compact?(opt.kind==='rays'?84:60):small?72:82))
  for(const p of pins){
   tmp.copy(p.pos);if(p.object)tmp.add(p.object.position)
   tmp.project(camera)
   p.x=(tmp.x+1)*width*.5;p.y=(1-tmp.y)*height*.5
   const visible=p.x>=1&&p.x<=width-1&&p.y>0&&p.y<height
   p.el.style.visibility=visible?'':'hidden';p.lines.style.display=visible?'':'none'
   if(!visible)continue
   if(p.slot==='optic'){rows[p.x<width/2?'l':'r'].push(p)}else rows[opt.kind==='surface'&&!opt.sensors&&(small||compact)?'top':p.slot].push(p)
  }
  if(opt.sensors){
   const list=[...rows.top,...rows.bottom].sort((a,b)=>a.y-b.y)
   rows.top=[];rows.bottom=[]
   list.forEach((p,j)=>{p.slot=j<list.length/2?'top':'bottom';rows[p.slot].push(p)})
  }
  function link(p,x,y,vertical=false){
   if(!p.w||!p.h){p.w=p.el.offsetWidth;p.h=p.el.offsetHeight}
   const topEdge=(p.slot==='top'||opt.kind==='surface'&&!opt.sensors&&(small||compact))
   const t=clamp(y,3,height-p.h-2),l=clamp(x,6,width-p.w-6)
   p.el.style.transform='translate3d('+Math.round(l)+'px,'+Math.round(t)+'px,0)'
   const u=vertical?l+p.w/2:p.x>l+p.w/2?l+p.w:l
   const v=vertical?t+(topEdge?p.h:0):t+p.h/2
   const e=vertical?u:u+Math.sign(p.x-u)*Math.min(29,Math.abs(p.x-u)*.45)
   const f=vertical?v+Math.sign(p.y-v)*Math.min(22,Math.abs(p.y-v)*.52):v
   const [path,...dots]=p.lines.children
   path.setAttribute('d',`M${p.x.toFixed(1)} ${p.y.toFixed(1)} L${e} ${f} ${u} ${v}`)
   for(const c of dots){c.setAttribute('cx',p.x);c.setAttribute('cy',p.y)}
  }
  if(landscape){
   const left=[...rows.top,...rows.bottom].sort((a,b)=>a.x-b.x)
   const half=Math.ceil(left.length/2)
   for(const [j,p] of left.entries()){
    const right=j>=half
    link(p,right?width-p.w-20:18,(right?37:Math.max(38,roof))+(j%half)*Math.min(37,(height-142)/half))
   }
   return
  }
  for(const [key,row] of Object.entries(rows)){
   if(key==='top'||key==='bottom'){
    row.sort((a,b)=>a.x-b.x)
    const topRow=key==='top'
    const y=topRow?roof:base
    const region=width-(topRow&&program?.detail?Math.min(175,width*.2):topRow&&!small?Math.max(42,width*.073):0)
    row.forEach((p,j)=>{
     const u=opt.kind==='surface'&&row.length===1?clamp(p.x,region*.28,region*.72):region*(j+.5)/row.length+(topRow?6:0)
     const h=opt.kind==='surface'&&opt.showLegend&&!$('legend').hidden&&!topRow?Math.max(32,y-$('legend').offsetTop+9):0
     link(p,u-p.w/2,topRow?y:y-p.h-h,true)
    })
   }else{
    row.sort((a,b)=>a.y-b.y)
    const gap=Math.max(22,Math.min(36,(base-roof)/Math.max(row.length,1)))
    let lastY=roof-gap
    row.forEach((p,i)=>{
     const y=clamp(p.y-p.h/2,lastY+gap,base-gap*(row.length-i))
     const right=key==='r',reserve=right&&!small&&y<(compact?115:181)?47:0
     const reach=clamp(box.scale*1.74,width*.22,width*.4)
     const near=right?width*.5+reach:width*.5-reach-p.w
     link(p,clamp(near,8,width-p.w-12-reserve),y);lastY=y
    })
   }
  }
 }
 function separate(k){
  exploded=k
  for(const p of parts)modules[p.id].position.fromArray(p.shift).multiplyScalar(k)
  frame();renderer.shadowMap.needsUpdate=true
 }
 let seconds=9,paused=false,program=null
 function replay(){
  age=steady?seconds:0;done=steady;paused=false;dirty=true
  if(on)beams.update(0,done?1:0)
  onLight(done)
 }
 function seekLight(f){
  age=clamp(f,0,1)*seconds;done=age===seconds;paused=true
  if(on)beams.update(age,age/seconds)
  if(program)program.seek(age/seconds)
  onLight(done);dirty=true;onLesson?.(age/seconds,false)
 }
 function playLight(){
  if(done){replay();program?.seek(0)}else paused=!paused
  dirty=true
 }
 function aimCell(c,opt){
  const {node,blank}=c
  const mid=blank.center.clone()
  const dir=opt.backside?V(.44,-.33,1):opt.poseExperiment?V(.73,-.44,-1):V(.19,-.29,-1)
  camDir=dir.normalize().applyQuaternion(node.quaternion)
  aimAt=mid.clone().applyMatrix4(node.matrix)
  const right=V().crossVectors(camera.up,camDir).normalize(),up=V().crossVectors(camDir,right).normalize()
  let a=0,b=0
  // Fit only the real plate and its perimeter. Long struts reach the crop.
  const verts=blank.base
  for(let i=0;i<verts.length;i+=3){
   const v=V(verts[i],verts[i+1],verts[i+2]).sub(mid).applyQuaternion(node.quaternion)
   a=Math.max(a,Math.abs(v.dot(right)));b=Math.max(b,Math.abs(v.dot(up)))
  }
  const w=Math.max(a,b)
  localExtent=[2*MM*(Math.max(a,w*.47)+13),2*MM*(Math.max(b,w*.47)+13)]
  if(opt.backside)localExtent=localExtent.map(x=>x*1.13)
 }
 function updateInstrument(){
  const current=opt.frame||null,k=opt.mi
  const surface=opt.kind==='surface',m=surface&&opt.spec?.m
  const setup=[current,!!opt.backside,surface?k:-1,m,opt.gain,opt.angleGain,opt.mesh,opt.ghost,opt.tints,opt.spec?.ref,opt.spec?.layer]
  if(!previousSetup||setup.some((v,i)=>v!==previousSetup[i])){
   const surfaces=rig.cells.map((_,i)=>{
    if(surface&&k===i)return {spec:opt.spec,wireframe:opt.mesh&&!opt.backside,reference:opt.ghost&&!opt.backside,amplify:opt.gain||1}
    if(opt.tints&&current)return {spec:{values:current.mirrors[i].dT_K,layerColor:'temp',span:opt.span}}
    return {}
   })
   rig.update(current,{surfaces,tiltScale:surface&&opt.poseExperiment?opt.angleGain:1})
   previousSetup=setup;renderer.shadowMap.needsUpdate=true
  }
  opt.physicalPoses=poses(current)
  const ray=opt.pack?.ray||(current?trace(current,1):null)
  beams.register(ray?ray.points.map(toMachine):chief)
  const pins=annotate(overlay,rig,opt)
  overlay.visible=opt.kind==='surface'&&(!opt.backside||!!opt.sensors)||opt.kind==='rays'
  return overlay.visible?pins:[]
 }
 function show(settings){
  const old=opt,base=box?.scale
  opt=settings;active=true
  if(recording)return
  const local=opt.kind==='surface',machine=opt.kind==='machine',rays=opt.kind==='rays',image=opt.kind==='imaging'
  const id=[opt.kind,opt.part||'',local?opt.mi:'',local&&opt.backside?'back':'',opt.lesson?.id||'',opt.poseExperiment?'pose':''].join(':')
  const newCam=id!==mode
  mode=id
  if(newCam)program=lens.configure(opt)
  else if(opt.lesson?.source&&program?.camera)opt.lesson.camera=program.camera
  const opticalPins=updateInstrument()
  ground.visible=ambient.visible=!!(machine&&!opt.part&&!opt.explode&&!opt.lesson?.ids)
  if(newCam||old?.shell!==opt.shell||old?.open!==opt.open||old?.explode!==opt.explode){
   reveal.apply(opt,!!(first||steady||opt.exportShot))
   goal=machine&&opt.explode&&!opt.part?1:0
   if(newCam||steady)separate(goal)
   renderer.shadowMap.needsUpdate=true
  }
  const focus=pInfo()
  if(machine){
   aimAt=focus?V(...focus.focus):V(-.15,3.15,.05)
   camDir=focus?V(...(focus.dir||[.51,.37,1])):V(.455,.348,1)
   if(newCam||opt.meters||old?.meters||old?.pin!==opt.pin||old?.shell!==opt.shell||old?.exportShot!==opt.exportShot||opt.lesson)mark(machinePins())
  }else if(local){
   if(newCam)aimCell(rig.cells[opt.mi],opt)
   mark(opt.pin===false?[]:opticalPins)
  }else if(image){
   aimAt=V(.56,1.389,.015);camDir=V(.33,.53,1);mark([])
  }else{
   aimAt=V(.33,3.437,0);camDir=V(.205,.08,1)
   mark(opt.pin===false?[]:opticalPins)
  }
  const allowed=!opt.part||['laser','source','illum','projection','mask','stage'].includes(opt.part)
  const range=opt.lesson?.range||(image?[17,17]:rays?[11,17]:({source:[4,6],laser:[0,4],projection:[11,17],stage:[17,17],illum:[7,10],mask:[10,11]})[opt.part]||[0,17])
  const canShow=(image||opt.beam)&&allowed&&!opt.shell&&!opt.explode&&!local&&(!opt.pack||opt.pack.ray.admitted)
  build.cutLaser(!!canShow&&range[0]<5)
  const key=range.join(':')+':'+(opt.lesson?.id||'')
  const different=key!==rangeKey
  if(different||on!==!!canShow){
   seconds=opt.lesson?.seconds||(rays?6.4:image?1.1:opt.part==='source'?7.5:opt.part?4.5:9)
   beams.show(!!canShow,...range);on=!!canShow
   if(different){
    rangeKey=key
    if((rays||image||!opt.part&&old)&&!opt.lesson||opt.exportShot){age=seconds;done=true;paused=false;onLight(true)}
    else replay()
   }
  }
  if(different&&opt.lesson?.source){
   paused=!!opt.lesson.paused||steady
   age=seconds*(program?.start||0);done=age>=seconds
  }
  if(opt.exportShot||opt.part==='stage'&&!opt.lesson){age=seconds;done=true;onLight(true)}
  if(on)beams.update(age,age/seconds)
  if(newCam||old?.exportShot!==opt.exportShot||old?.pin!==opt.pin){
   frame()
   if(newCam||old?.exportShot!==opt.exportShot)aim(first||!old||!!opt.exportShot,base)
  }
  first=false;dirty=move=true
  canvas.dataset.focus=local?'M'+(opt.mi+1):rays?'projection':image?'stage':opt.part||'machine'
  canvas.dataset.frame=String(opt.i??0)
  canvas.dataset.mirrorId=rig.cells[opt.mi||0].node.uuid
 }
 function step(now,force=false){
  if(!active||!opt||disposed||document.hidden&&!force||stage.hidden||!root.clientWidth)return
  if(recording){movie.draw(now);last=now;return}
  const dt=clamp((now-last)/1000,0,.12)
  if(!force&&!dirty&&dt<1/34)return
  last=now
  if(transition){
   const {from,pos,z,to,dest,t}=transition
   let f=clamp((now-t)/735,0,1);f=f*f*(3-2*f)
   controls.target.lerpVectors(from,to,f);camera.position.lerpVectors(pos,dest,f)
   camera.zoom=z**(1-f);camera.updateProjectionMatrix()
   if(f>=1)transition=null
   dirty=move=true
  }
  if(reveal.tick(dt)){dirty=true;renderer.shadowMap.needsUpdate=true}
  if(goal!==exploded){
   const diff=goal-exploded
   separate(Math.abs(diff)<.002?goal:exploded+diff*Math.min(1,dt*8))
  }
  controls.update(dt)
  const soundtrack=opt.lesson?.mediaTime?.()
  if((on||program)&&(!done&&!paused||dirty||soundtrack!=null)){
   if(soundtrack!=null){age=seconds*soundtrack;paused=false;done=false}
   else if(!paused&&!done)age=Math.min(age+dt,seconds)
   if(age>=seconds&&!done){done=true;onLight(true)}
   if(on)beams.update(age,age/seconds)
   if(program)program.seek(age/seconds)
   if(opt.lesson||opt.part==='source')onLesson?.(age/seconds,!paused&&!done)
   dirty=true
  }
  if(dirty||force){
   renderer.render(scene,camera);lens.draw()
   if(move){place();move=false}
   dirty=false
  }
 }
 let last=performance.now(),handle,drag=null
 function loop(t){handle=requestAnimationFrame(loop);step(t)}
 const ro=new ResizeObserver(()=>{if(!disposed){resize();if(opt?.kind==='machine')mark(machinePins());else if(pins.length)mark(pins)}})
 ro.observe(root)
 resize()
 function pick(e){
  if(!opt||recording||program&&!program.grid)return
  const rect=canvas.getBoundingClientRect()
  picker.setFromCamera({x:(e.clientX-rect.left)/rect.width*2-1,y:1-(e.clientY-rect.top)/rect.height*2},camera)
  if(program?.grid){
   picker.layers.set(1)
   const hit=picker.intersectObject(program.grid,false)[0]
   picker.layers.set(0)
   if(hit&&hit.instanceId!=null){
    const q=opt.lesson.source
    q.i=q.selectedCell=hit.instanceId
    seekLight(q.i/Math.max(1,q.cells.length-1))
   }
   return
  }
  const mesh=[]
  vehicle.traverseVisible(o=>{if(o.isMesh)mesh.push(o)})
  const it=picker.intersectObjects(mesh,false)[0]
  if(!it)return
  const u=it.object.userData
  if(opt.kind==='surface'&&u.optic===opt.mi&&it.object===rig.cells[opt.mi].blank.face){
   const c=rig.cells[opt.mi],v=c.node.worldToLocal(it.point.clone())
   const k=Array.from(new Set([it.face.a,it.face.b,it.face.c].map(j=>u.nodeMap[j]))).sort((a,b)=>v.distanceToSquared(c.blank.vertex(a))-v.distanceToSquared(c.blank.vertex(b)))[0]
   act('point:'+k);return
  }
  if(opt.kind==='surface')return
  let p=it.object
  while(p&&p.parent!==vehicle){
   if(Number.isInteger(p.userData.mirror)){act('mirror:'+p.userData.mirror);return}
   p=p.parent
  }
  if(p&&p.name in byId&&p.name!==opt.part)act('part:'+p.name)
 }
 canvas.addEventListener('pointerdown',e=>{drag=e.isPrimary?[e.clientX,e.clientY,e.button]:null})
 canvas.addEventListener('pointercancel',()=>drag=null)
 canvas.addEventListener('pointerup',e=>{if(drag&&drag[2]===0&&e.isPrimary&&Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<5)pick(e);drag=null})
 canvas.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault();e.stopPropagation();transition=null
  const d=camera.position.clone().sub(controls.target)
  const s=new T.Spherical().setFromVector3(d)
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')s.theta+=e.key==='ArrowLeft'?-.12:.12
  else s.phi=clamp(s.phi+(e.key==='ArrowUp'?-.1:.1),.06,Math.PI-.06)
  camera.position.setFromSpherical(s).add(controls.target);controls.update();dirty=true
 })
 handle=requestAnimationFrame(loop)
 function film(on){
  if(on===recording)return
  if(on){
   reveal.apply({kind:'machine',shell:true},true)
   build.cutLaser(false)
   separate(0)
   rig.update(opt.frame||null);previousSetup=null
   if(!movie)movie=cinema(renderer,vehicle,modules,{exit:()=>act('endCinema')})
   controls.enabled=false;movie.show()
  }else{
   movie.hide();controls.enabled=true;mode='';first=true;dirty=move=true
  }
  stage.classList.toggle('film',on)
  $('filmBar').hidden=!on;recording=on
  resize()
 }
 return {show,resize,replay,seekLight,playLight,film,filmStep:v=>movie?.step(v),fit:()=>aim(),spin(v){controls.autoRotate=v;dirty=true},
  zoom(k){transition=null;camera.zoom=clamp(camera.zoom*k,.51,9);camera.updateProjectionMatrix();dirty=move=true},
  suspend(flag){active=!flag;if(active)dirty=move=true},
  exportShot(){dirty=true;step(performance.now(),true);return canvas.toDataURL('image/webp',.94)},
  stats(){return {...renderer.info.render,...renderer.info.memory,components:build.components,assembly:vehicle.uuid,parts:rig.cells.map(c=>c.node.uuid),mirrors:rig.cells.length,beam:age/seconds}},
  dispose(){disposed=true;cancelAnimationFrame(handle);controls.dispose();ro.disconnect();env.dispose();reveal.dispose();clearNative(scene);renderer.dispose();canvas.remove();markers.replaceChildren();leaders.replaceChildren()}
 }
}
