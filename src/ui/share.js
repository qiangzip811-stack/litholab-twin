import {icon,time,esc,toast} from './kit.js'
const site='https://qiangzip811-stack.github.io/litholab-twin/'
const qr='docs/litholab-twin-qr.png'
export function publicView(s){
 const u=new URL(site)
 // No file names, user records, control drafts or device metadata in links.
 if(!s.run.packaged||s.page==='local')return site
 if(s.page==='inspect'){
  u.searchParams.set('view','inspect');u.searchParams.set('layer',s.layer)
  u.searchParams.set('mirror','M'+(s.mi+1))
  const f=s.run.frames[s.i].fields[s.fi]
  u.searchParams.set('field',String(f.field_mm))
  if(s.layer==='rays'&&s.forward)u.searchParams.set('forward','1')
  if(s.diff&&s.layer!=='rays')u.searchParams.set('diff','1')
 }else if(s.page==='learn'){
  u.searchParams.set('view','learn');u.searchParams.set('chapter',s.chapter+'-'+(s.chapterIndex+1))
 }else if(s.page==='control')u.searchParams.set('view','control')
 else if(s.page==='home'&&s.part)u.searchParams.set('part',s.part)
 else if(s.page==='data')u.searchParams.set('view','data')
 if(s.i>0)u.searchParams.set('at',String(s.run.frames[s.i].time_s))
 return u.href
}
export function sharePanel(s){
 const packed=globalThis.__EUV_FILES?.[qr]
 const url=publicView(s),src=packed?'data:image/png;base64,'+packed:__OFFLINE__?site+qr:'./'+qr
 const info=s.run.packaged&&s.page!=='local'?'下方链接打开当前 E04 时刻（'+time(s.run.frames[s.i].time_s)+'）和页面。':'外部记录与本地试算只保留在当前浏览器。下方链接打开公共整机。'
 return `<section class="sharePanel"><img width="188" height="188" alt="扫码打开公共整机" src="${src}"><div>
 <h3>扫码打开整机</h3><p class="explain">二维码始终指向公开首页，适合投屏和发给同事。${info}</p>
 <a class="text-link" href="${src}" download="LithoLab-Twin-QR.png">${icon('Download',15)}下载二维码</a></div></section>
 <label class="shareText">公开链接<input id="shareURL" value="${esc(url)}" readonly></label>
 <div class="modal-foot"><button class="outline" data-action="about">使用说明</button><button class="primary" data-action="copyView">${icon('Link',15)}复制链接</button></div>`
}
export async function copyView(){
 const field=document.getElementById('shareURL')
 if(!field)return
 field.focus();field.select();field.setSelectionRange(0,field.value.length)
 try{await navigator.clipboard.writeText(field.value);toast('已复制公开链接')}
 catch{if(document.execCommand?.('copy'))toast('已复制公开链接');else toast('已选中链接，可长按复制。')}
}
