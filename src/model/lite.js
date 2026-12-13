import {$,swap,icon} from '../ui/kit.js'
import {fieldPlot} from '../charts.js'
import {drawMeridian} from './lite-rays.js'
const image=name=>{
 const path='assets/'+name+'.webp'
 return globalThis.__EUV_FILES?.[path]?'data:image/webp;base64,'+globalThis.__EUV_FILES[path]:'./'+path
}
export function showLite(s,opt){
 const panel=$('liteScene')
 $('viewTools').hidden=true
 const action=`<button class="text-link switchGL" data-action="lite">${icon('Box',14)}试用三维</button>`
 if(opt.kind==='machine'){
   const detail=opt.lesson?.micro
   const nm=detail?opt.lesson.id:opt.part|| (opt.shell?'shell':opt.explode?'exploded':opt.beam?'machine':'bare')
   const keys=[['source','EUV 光源'],['projection','投影物镜'],['stage','晶圆工作台']]
   swap(panel,`<img alt="预渲染光刻机模型 · 轻量视图" src="${image(nm)}">${!opt.lesson&&!opt.part&&opt.pin?`<div class="litePins">${keys.map(([id,n])=>`<button data-action="part:${id}">${n}</button>`).join('')}</div>`:''}${action}`)
   const photo=panel.querySelector('img')
   photo.onerror=()=>{photo.onerror=null;photo.src=image('machine');photo.alt='整机预览 · 当前部件图暂不可用'}
   for(const b of $('toolbar').querySelectorAll('[data-action="lightReplay"],[data-action="beam"]'))b.hidden=b.dataset.action==='lightReplay'||!!opt.part
   $('stageText').querySelector('p').textContent='轻量视图 · 预渲染模型'
 }else{
  swap(panel,`<canvas id="liteField"></canvas>${action}`)
  const cv=$('liteField')
  if(opt.kind==='surface'){
   const p=opt.spec
   fieldPlot(cv,{data:p.values,shape:[p.ny,p.nx]},p.layer,p.span,{indices:true})
  }else if(opt.pack){
   drawMeridian(s,opt,cv)
   $('stageText').querySelector('p').textContent='轻量视图 · G3 的 Y–Z 投影'
   for(const b of $('toolbar').querySelectorAll('[data-action="open"]'))b.hidden=true
  }
 }
}
