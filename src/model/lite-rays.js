// Meridian projection of the same three-dimensional G3 points. Nothing here
// changes the ray solution. Off-plane coordinates collapse along G3 X.
import {geometry,aperture,pointWorld} from '../rays/geometry.js'
import {drawScale,ramp} from '../charts.js'
import {clamp} from '../record.js'
export function drawMeridian(s,opt,cv){
 const {ctx:c,w,h}=drawScale(cv)
 const pack=opt.pack
 if(!pack||w<10||h<20)return
 const k=Math.max(.04,Math.min((h-35)/1650,(w-80)/1010))
 const map=p=>[w*.5-(p[1]-74)*k,h*.5-(p[2]-814)*k]
 const draw=(pts,color,width=1,dash=[],fill)=>{
  c.beginPath();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...map(p)))
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke()
 }
 const dots=[]
 for(const [j,m] of geometry.entries()){
  const {grid:[ny,nx]}=m
  const a=[],b=[]
  let temp=0
  for(let r=0;r<ny;r++){
   const i=r*nx+(nx-1)/2,p=m.xyz_mm[i]
   const d=pack.mirrors[j].xyz_displacement_nm
   const x=p.map((v,key)=>v+(d?d[i*3+key]:m.normals[i][key]*pack.mirrors[j].normal_nm[i])*1e-6)
   a.push(pointWorld(pack.poses[j],x));b.push(pointWorld(pack.poses[j],[p[0],p[1],p[2]+m.thickness_mm]))
   temp=Math.max(temp,pack.mirrors[j].dT_K?.[i]||0)
  }
  const fill=opt.tints?'rgb('+ramp('temp',temp,opt.span).join(',')+')':j===opt.mi?'#548eee':'#abc2d7'
  draw([...a,...b.reverse()],'#3b5570',1,[],fill);draw(a,'#24567c',1.6)
 }
 if(opt.showStop)draw(aperture.polygon.map(([x,y])=>pointWorld(aperture,[x,y,0])),'#008a76',1.1,[3,3])
 if(opt.beam){
  for(const ray of pack.fan.slice(1))if(ray.admitted)draw(ray.points,'#7c52d842',1)
  if(pack.ray.admitted)draw(pack.ray.points,'#6722dd',2.1)
  if(opt.showDelta&&pack.zoom>1&&pack.ray.admitted){
   draw(pack.baseline.points.map((p,i)=>p.map((x,k)=>x+pack.delta.shifts_nm[i][k]*pack.zoom*1e-6)),'#c6721e',1.65,[4,3])
  }
 }
 const labels=pack.ray.points.map((p,i)=>{
  const [x,y]=map(p)
  if(opt.beam&&pack.ray.admitted){c.fillStyle='#eeeaff';c.beginPath();c.arc(x,y,3.8,0,Math.PI*2);c.fill();c.fillStyle='#6529cc';c.beginPath();c.arc(x,y,2.2,0,Math.PI*2);c.fill()}
  return {i,x,y,name:i===0?'物面':i===7?'晶圆':'M'+i}
 })
 c.setLineDash([]);c.textAlign='center';c.textBaseline='middle'
 c.font='600 12px "Segoe UI",sans-serif'
 for(const side of [-1,1]){
  const list=labels.filter(p=>(p.x>w/2?1:-1)===side).sort((a,b)=>a.y-b.y)
  const gap=Math.min(22,(h-12)/list.length)
  let last=-gap
  const x=w/2+Math.min(w/2-23,510*k+29)*side
  for(const [index,p] of list.entries()){
   const y=clamp(p.y,Math.max(10,last+gap),h-10-(list.length-index-1)*gap)
   c.beginPath();c.moveTo(p.x,p.y);c.lineTo(x-side*14,y);c.strokeStyle='#6187b4';c.lineWidth=.8;c.stroke()
   c.fillStyle=p.i===opt.mi+1?'#125fe0':'#1e4169';c.fillText(p.name,x,y)
   dots.push({p,x,y});last=y
  }
 }
 cv.onpointerdown=e=>{
  const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
  const nearest=dots.map(p=>({...p,d:Math.min(Math.hypot(x-p.x,y-p.y),Math.hypot(x-p.p.x,y-p.p.y))})).sort((a,b)=>a.d-b.d)[0]
  if(nearest.d<21&&nearest.p.i>0&&nearest.p.i<7)s.act('mirror:'+(nearest.p.i-1))
 }
}
