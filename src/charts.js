import {clamp,finite,fieldPos,closest} from './record.js'
import {fmt,time} from './ui/kit.js'
import {shades,grad,ramp} from './palettes.js'
export {shades,grad,ramp}
export function drawScale(canvas,px=2){
 const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,px)
 const w=Math.max(1,r.width),h=Math.max(1,r.height)
 const cw=Math.round(w*dpr),ch=Math.round(h*dpr)
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 const ctx=canvas.getContext('2d')
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cw,ch)
 ctx.setTransform(cw/w,0,0,ch/h,0,0)
 return {ctx,w,h}
}
const bounds=a=>{
 const b=a.filter(finite)
 if(!b.length)return [0,1]
 let lo=Math.min(...b),hi=Math.max(...b)
 if(lo===hi){lo-=Math.max(Math.abs(lo)*.12,.1);hi+=Math.max(Math.abs(hi)*.12,.1)}
 return [lo,hi]
}
export function spark(values,frame,key,color){
 const [lo,hi]=bounds(values),max=values.length-1,step=Math.max(1,Math.ceil(values.length/128))
 const a=[],spot=values[frame]
 let connect=false,t=0
 for(let j=0;j<=max;j++){
  if(!finite(values[j])){connect=false;continue}
  if(j%step&&j!==max)continue
  const x=(j/(max||1))*100,y=32-27*(values[j]-lo)/(hi-lo)
  a.push((connect?'L':'M')+x.toFixed(2)+' '+y.toFixed(2));connect=true;t++
 }
 const line=a.join(' '),x=100*frame/(max||1),y=32-27*(spot-lo)/(hi-lo)
 const fill=line&&t>1&&values.every(finite)?`<path d="${line} L100 38L0 38Z" fill="url(#sp${key})"/>`:''
 return `<svg class="spark" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sp${key}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".19" offset="0"/><stop stop-color="${color}" stop-opacity=".01" offset="1"/></linearGradient></defs>${fill}<path d="${line}" fill="none" stroke="${color}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${finite(spot)?`<circle cx="${x}" cy="${y}" r="3" fill="${color}" stroke="white" stroke-width="1.4"/>`:''}</svg>`
}
export function lineChart(canvas,series,{x,ys,unit='',focus=null,limits=[],small=false,events=[],colors=['#175de5','#899db8','#e28827','#079785'],zero=false,decimals=2,xLabel=time}={}){
 const {ctx:c,w,h}=drawScale(canvas)
 const lw=small?6:Math.min(57,w*.18),rw=small?6:14,top=small?6:15,bt=small?6:25
 const sx=Math.max(1,w-lw-rw),sy=Math.max(1,h-top-bt)
 const [xmin,xmax]=bounds(x),xx=v=>lw+sx*(v-xmin)/(xmax-xmin)
 const a=series.flat().filter(finite).concat(limits.map(r=>r.v))
 if(zero)a.push(0)
 let [low,high]=ys||bounds(a)
 const pad=(high-low)*.074;low-=pad;high+=pad
 const yy=v=>h-bt-sy*(v-low)/(high-low)
 c.font='11px "Segoe UI", Arial, sans-serif';c.textBaseline='middle';c.lineWidth=1
 function stroke(x,y,q,t,color,dash=[]){c.strokeStyle=color;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(q,t);c.stroke();c.setLineDash([])}
 const bins=small?2:4
 for(let i=0;i<=bins;i++){
  const val=low+(high-low)*i/bins,y=yy(val)
  stroke(lw,y,w-rw,y,small?'#d9e5f293':'#e6edf5')
  if(!small){c.textAlign='right';c.fillStyle='#657d98';c.fillText(fmt(val,decimals),lw-7,y)}
 }
 for(let i=0;i<=(small?8:4);i++){
  const val=xmin+(xmax-xmin)*i/(small?8:4),u=xx(val)
  stroke(u,top,u,h-bt,'#e4ecf5')
  if(!small){c.textAlign=i===0?'left':i===4?'right':'center';c.fillText(xLabel(val),u,h-8)}
 }
 for(const e of limits){
  const y=yy(e.v);stroke(lw,y,w-rw,y,e.color||'#cd473f',[4,4])
  if(!small){c.fillStyle=e.color||'#cd473f';c.textAlign='right';c.fillText(e.text,w-rw-4,y-7)}
 }
 for(let j=series.length-1;j>=0;j--){
  const v=series[j],color=colors[j%colors.length],fill=j===0&&series.length===1&&v.every(finite)&&v.length>=2
  let started=false
  c.beginPath()
  for(let i=0;i<v.length;i++){
   if(!finite(v[i])){started=false;continue}
   const x0=xx(x[i]),y=yy(v[i])
   if(!started)c.moveTo(x0,y)
   else c.lineTo(x0,y)
   started=true
  }
  c.lineWidth=j===0?1.9:1.6;c.lineJoin='round';c.strokeStyle=color;c.stroke()
  if(fill){
   const grd=c.createLinearGradient(0,top,0,h-bt)
   grd.addColorStop(0,color+'32');grd.addColorStop(1,color+'05')
   c.lineTo(xx(x.at(-1)),h-bt);c.lineTo(xx(x[0]),h-bt);c.closePath();c.fillStyle=grd;c.fill()
  }
 }
 c.lineWidth=1
 for(const e of events){
  const x0=xx(e.t),co=e.kind==='warn'?'#db8e26':e.kind==='bad'?'#dc5246':'#6696db'
  stroke(x0,top,x0,h-bt,co,[2,3]);c.fillStyle=co;c.beginPath();c.arc(x0,top,3,0,2*Math.PI);c.fill()
 }
 if(focus!=null&&x[focus]!=null){
  const x0=xx(x[focus]);c.lineWidth=1.5;stroke(x0,1,x0,h-bt+3,'#144fbe')
  for(let j=series.length-1;j>=0;j--){
   const val=series[j][focus];if(!finite(val))continue
   c.beginPath();c.arc(x0,yy(val),small?4.6:5,0,Math.PI*2);c.lineWidth=1.7;c.strokeStyle='white';c.fillStyle=colors[j%colors.length];c.fill();c.stroke()
  }
 }
 if(!small&&unit){c.textAlign='left';c.fillStyle='#476784';c.fillText(unit,5,6)}
 canvas.pickIndex=client=>closest(x,xmin+(xmax-xmin)*clamp((client-canvas.getBoundingClientRect().left-lw)/sx,0,1),z=>z)
}
export function fieldData(frame,fi,layer,base=null){
 const f=frame?.fields[fi],k=layer==='opd'?'opd_nm':'wafer',cur=f?.[k]
 if(!cur?.data)return null
 if(!base)return cur
 const old=base.fields[fi]?.[k]
 if(!old||old.data.length!==cur.data.length||fieldPos(frame,fi)!==fieldPos(base,fi))return null
 for(const name of ['axis_nm','pupil_xy','shape']){
   const a=old[name],b=cur[name]
   if(!!a!==!!b||a&&(a.length!==b.length||a.some((v,i)=>v!==b[i])))return null
 }
 return {...cur,data:Array.from(cur.data,(v,j)=>finite(v)&&finite(old.data[j])?v-old.data[j]:null)}
}
function paintRaster(image,arr,nx,ny,layer,span){
 const bytes=image.data
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const idx=4*((ny-1-j)*nx+i),v=arr[j*nx+i],color=ramp(layer,v,span)
  bytes[idx]=color[0];bytes[idx+1]=color[1];bytes[idx+2]=color[2];bytes[idx+3]=finite(v)?255:0
 }
}
export function wafer(canvas,data,span=[0,1.1],difference=false){
 if(!data?.data){canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);return}
 const [ny,nx]=data.shape;canvas.width=nx;canvas.height=ny
 const c=canvas.getContext('2d'),image=c.createImageData(nx,ny)
 paintRaster(image,data.data,nx,ny,difference?'diff':'image',span)
 c.putImageData(image,0,0)
}
export function fieldPlot(canvas,grid,layer,span,{difference=false,indices=false,edge=false,level=.26}={}){
 const {ctx:c,w,h}=drawScale(canvas)
 const side=Math.min(w-64,h-58),l=(w-side)*.5,t=18,r=l+side,b=t+side
 if(!(side>0))return
 const palette=difference?'diff':layer
 c.save();c.font='11px "Segoe UI", "Microsoft YaHei", sans-serif'
 c.lineWidth=1;c.textBaseline='middle'
 if(!grid?.data){
   c.fillStyle='#5e7696';c.textAlign='center';c.fillText('此帧没有可用的空间场',w/2,h/2)
   canvas.pickPoint=()=>null;c.restore();return
 }
 const {data,pupil_xy:xy,axis_nm:axis}=grid
 const pupil=layer==='opd'
 const [ny,nx]=grid.shape?.length===2?grid.shape:[0,0]
 const ticks=pupil?[-1,-.5,0,.5,1]:Array.from({length:5},(_,i)=>i*(nx-1)/4)
 const sub=pupil?'归一化瞳坐标':axis&&!indices?'晶圆面坐标 · nm':'网格列 / 行'
 if(pupil){
  c.beginPath();c.arc(w/2,t+side/2,side/2,0,Math.PI*2);c.fillStyle='#e0e9f6';c.fill()
  c.lineWidth=.8
  for(let i=0;i<=4;i++){const z=i*side/4;c.strokeStyle='#cad9eb';c.beginPath();c.moveTo(l+z,t);c.lineTo(l+z,b);c.moveTo(l,t+z);c.lineTo(r,t+z);c.stroke()}
  const r0=clamp(side/Math.sqrt(data.length)*.49,1,20)
  for(let k=0;k<data.length;k++){
   if(!finite(data[k]))continue
   c.fillStyle='rgb('+ramp(palette,data[k],span).join(',')+')'
   c.beginPath();c.arc(l+side*(.5+.5*xy[k*2]),b-side*(.5+.5*xy[k*2+1]),r0,0,Math.PI*2);c.fill()
  }
  c.strokeStyle='#6d8baaaa';c.beginPath();c.arc(w/2,t+side/2,side/2,0,2*Math.PI);c.stroke()
 }else{
  const off=document.createElement('canvas');off.width=nx;off.height=ny
  const ctx=off.getContext('2d'),img=ctx.createImageData(nx,ny)
  paintRaster(img,data,nx,ny,palette,span);ctx.putImageData(img,0,0)
  c.imageSmoothingEnabled=!indices;c.drawImage(off,l,t,side,side)
  if(edge&&!difference&&layer==='image'){
   c.strokeStyle='#ffffffd4';c.lineWidth=1;c.beginPath()
   for(let v=0;v<ny-1;v++)for(let u=0;u<nx-1;u++){
     const p=v*nx+u,vals=[data[p],data[p+1],data[p+nx+1],data[p+nx]]
     if(!vals.every(finite))continue
     const hits=[]
     for(let i=0;i<4;i++){
       const a=vals[i],d=vals[(i+1)%4]
       if((a>=level)===(d>=level))continue
       const q=(level-a)/(d-a)
       hits.push([(u+.5+[q,1,1-q,0][i])/nx,(v+.5+[0,q,1,1-q][i])/ny])
     }
     for(let i=0;i+1<hits.length;i+=2){c.moveTo(l+side*hits[i][0],b-side*hits[i][1]);c.lineTo(l+side*hits[i+1][0],b-side*hits[i+1][1])}
   }
   c.stroke()
  }
 }
 c.fillStyle='#445d7e';c.lineWidth=1;c.textAlign='center'
 ticks.forEach((n,i)=>{
  const x=axis&&!pupil?axis[Math.round(n)]:n,y=axis&&!pupil?axis[Math.round(i*(ny-1)/4)]:pupil?n:i*(ny-1)/4
  c.textAlign='center';c.fillText(fmt(x,pupil||axis?1:0),l+side*i/4,b+13)
  c.textAlign='right';c.fillText(fmt(y,pupil||axis?1:0),l-7,b-side*i/4)
 })
 c.textAlign='center';c.fillText(sub,w*.5,b+33);c.restore()
 canvas.pickPoint=(x,y)=>{
  const box=canvas.getBoundingClientRect(),a=(x-box.left-l)/side,d=(b-y+box.top)/side
  if(a<0||a>1||d<0||d>1)return null
  if(pupil){
   const u=a*2-1,v=d*2-1,j=closest(data,0,(_,idx)=>(xy[2*idx]-u)**2+(xy[2*idx+1]-v)**2)
   if(Math.hypot(xy[j*2]-u,xy[j*2+1]-v)>.12)return null
   return {i:j,pos:`瞳点 (${fmt(xy[j*2],3)}, ${fmt(xy[j*2+1],3)})`,value:data[j]}
  }
  const i=clamp(Math.floor(a*nx),0,nx-1),j=clamp(Math.floor(d*ny),0,ny-1)
  return {i:j*nx+i,pos:axis?`(${fmt(axis[i])}, ${fmt(axis[j])}) nm`:`行 ${j+1} · 列 ${i+1}`,value:data[j*nx+i]}
 }
}
