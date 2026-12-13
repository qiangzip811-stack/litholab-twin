// A local detail layer and a second view of the selected physical assembly.
// No second instrument, no GPU context per mode and no image warp.
import * as T from 'three'
import * as h from '../../tour/src/geo.js'
import {buildImported} from './imported.js'
import {buildJet,buildMeasuredJet} from '../../tour/src/jet.js'
import {buildPulse} from '../../tour/src/pulse.js'
import {buildDebris} from '../../tour/src/debris.js'
import {buildProcess} from '../../tour/src/process.js'
import {buildScan} from '../../tour/src/scan.js'
import {buildFab} from '../../tour/src/fab.js'
import {parts} from '../../tour/src/data.js'
import {$} from '../ui/kit.js'
const modules={jet:buildJet,pulse:buildPulse,debris:buildDebris,process:buildProcess,scan:buildScan,fab:buildFab}
export function microscope(scene,camera,renderer){
 const programs=new Map()
 const inset=new T.OrthographicCamera(-1,1,1,-1,.03,110)
 const anchor=$('lensArea'),glass=$('lensScreen')
 let current=null,parentPart=null,slot=null
 for(const object of scene.children)if(object.isLight)object.layers.enable(1)
 function configure(opt){
  const macro=opt?.lesson?.micro
  const [which,step]=macro||[]
  const source=opt?.lesson?.source
  const prev=programs.get('input')
  if(prev&&prev.source!==source){
   if(prev.program.dispose)prev.program.dispose()
   else prev.group.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()})
   prev.group.removeFromParent();programs.delete('input')
  }
  for(const rec of programs.values())rec.group.visible=false
  anchor.hidden=true;camera.layers.set(0)
  current=null
  slot=null
  if(!which)return null
  if(!programs.has(which)){
   const group=h.group(scene)
   group.name='原理局部 · '+which
   group.userData.annotation=true
   const program=which==='input'?(source.type==='tin'?buildMeasuredJet:buildImported)(group,h,source):modules[which](group,h)
   programs.set(which,{group,program,source})
   h.releaseCache()
  }
  const rec=programs.get(which)
  rec.group.visible=true
  const detail=which!=='fab'
  rec.program.setStep?.(step)
  rec.group.traverse(o=>o.layers.set(detail?1:0))
  current=rec
  if(detail){
   camera.layers.set(1)
   parentPart=parts.find(p=>p.id===opt.part)
   anchor.hidden=false
   anchor.dataset.action='part:'+opt.part
   anchor.setAttribute('aria-label','收起特写，查看'+parentPart.title)
   $('lensTag').textContent=parentPart.title+'  ↗'
   layout()
  }
  function seek(f){
   const meta=rec.program.update(which==='process'?f*3:f)
   if(source)opt.lesson.update?.(meta||rec.program.meta(f))
  }
  const points=rec.program.layers?.(step)||[]
  const start=source?rec.program.progress(source.i):0
  if(source)opt.lesson.camera=rec.program.camera
  seek(start)
  return {seek,points,detail,start,camera:rec.program.camera,grid:rec.program.root?.getObjectByName('import:cells')}
 }
 function layout(){
  if(anchor.hidden){slot=null;return}
  const canvas=renderer.domElement.getBoundingClientRect(),r=glass.getBoundingClientRect()
  const width=r.width,height=r.height
  if(!width||!height){slot=null;return}
  slot=[r.left-canvas.left,canvas.bottom-r.bottom,width,height]
  const p=parentPart,t=new T.Vector3(...p.focus)
  inset.position.copy(t).addScaledVector(new T.Vector3(...(p.dir||[.43,.29,1])).normalize(),26)
  inset.lookAt(t)
  const size=Math.max(p.size,(p.width||p.size*1.2)*height/width)*.55
  inset.top=size;inset.bottom=-size;inset.right=size*width/height;inset.left=-inset.right
  inset.updateProjectionMatrix()
 }
 function draw(){
  if(!current||!slot||anchor.hidden)return
  const size=renderer.getSize(new T.Vector2())
  renderer.setScissorTest(true)
  renderer.setScissor(...slot);renderer.setViewport(...slot)
  renderer.render(scene,inset)
  renderer.setScissorTest(false)
  renderer.setViewport(0,0,size.x,size.y)
 }
 return {configure,draw,layout}
}
