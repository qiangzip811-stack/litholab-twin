import * as T from 'three'
import {geometry,poses,stagePose} from '../rays/geometry.js'
import {MM,setTransform,orient,toMachine} from './register.js'
import {buildCarrier} from './carriers.js'
import {opticalBlank} from './substrate.js'

const Y=new T.Vector3(0,1,0)
const V=a=>new T.Vector3(...a)
// All six lugs are tied into the same rear metrology frame. The terminal
// coordinates are assembly design choices in machine units. Optical positions
// only ever come from the prescription. A front and a rear clevis at each
// fork leave the central ray volumes open.
const stations=[
 [[-.986,2.48,-.80],[-.986,2.48,.67],[-.986,2.59,-.12]],
 [[1.245,5.373,.74],[1.245,5.373,-.74],[.608,5.373,-.165]],
 [[1.792,4.017,-.79],[1.792,4.017,.74],[1.792,3.294,-.22]],
 [[1.792,1.89,.71],[1.792,1.89,-.77],[1.792,2.409,-.08]],
 [[.213,1.382,-.79],[.213,1.382,.78],[-.146,1.414,-.12]],
 [[1.059,3.607,.769],[1.059,3.607,-.782],[.239,3.354,-.815]]
]
const arm=[.089,.081,.115,.12,.021,.093]
const baseRadius=[.015,.016,.015,.014,.011,.017]
export function buildProjection(parent,h){
 const {group,mat,box,cyl,pipe}=h
 const steel=mat(0x61788f,.69,.295),shell=mat(0xc6d3dd,.73,.32),inset=mat(0x233648,.51,.39)
 const silver=mat(0xe1e6e8,.76,.19),alloy=mat(0x92a9ba,.66,.26),gold=mat(0xcc9055,.74,.29),blue=mat(0x125aaa,.52,.26)
 const cage=group(parent);cage.name='投影物镜计量框架'
 const rail=(p,m,a,b,r,n=12)=>{
  const A=V(a),B=V(b),v=B.clone().sub(A)
  const rod=cyl(p,m,...A.lerp(B,.5).toArray(),r,v.length(),n)
  rod.quaternion.setFromUnitVectors(Y,v.normalize())
  return rod
 }
 const stud=(p,x,y,z,d=.018)=>{
  rail(p,silver,[x,y,z],[x,y,z+.016],d,12)
  rail(p,inset,[x,y,z+.013],[x,y,z+.018],d*.56,6)
 }
 for(const y of [1.432,2.493,3.621,4.66,5.423]){
  box(cage,steel,.437,y,-1.325,2.90,.111,.14,.009)
  box(cage,alloy,.437,y+.03,-1.243,2.861,.018,.024)
  if(y===3.621||y===5.423)for(const x of [-.298,1.306]){
   box(cage,shell,x,y,-1.355,.153,.13,.116,.012)
   stud(cage,x,y,-1.288,.026)
  }
 }
 for(const [i,y] of [1.96,3.062,4.139,5.037].entries()){
  const height=i===3?.621:.906
  for(const s of [-1,1]){
   const x=.404+s*.689
   box(cage,inset,x,y,-1.36,1.329,height,.048,.011)
   box(cage,steel,x,y,-1.331,1.273,height-.064,.024,.008)
   box(cage,inset,x,y,-1.32,1.182,height-.133,.029,.009)
   for(let r=-4;r<5;r++)box(cage,steel,x+r*.128,y,-1.303,.022,height-.172,.02,.004)
   for(const dx of [-.617,.617])for(const dy of [-1,1])stud(cage,x+dx,y+dy*(height/2-.065),-1.317,.013)
  }
 }
 for(const x of [-.986,1.792]){
  box(cage,alloy,x,3.394,-1.227,.141,4.09,.113,.012)
  box(cage,shell,x-.022,3.394,-1.159,.048,4.037,.03,.007)
  box(cage,inset,x+.037,3.394,-1.167,.032,4.028,.024)
  for(const y of [1.436,2.493,3.62,4.665,5.41]){
   box(cage,steel,x,y,-1.208,.217,.174,.171,.01)
   for(const dx of [-.052,.052])stud(cage,x+dx,y,-1.129)
  }
 }
 // Outboard arc of the service barrel, interrupted at every moving coupling.
 for(const [a,b] of [[1.458,1.782],[1.992,2.273],[2.546,3.175],[3.431,3.89],[4.154,5.308]]){
  const hollow=(m,r,w,y,height)=>{
   const shape=[[r,-height/2],[r,height/2],[r-w,height/2],[r-w,-height/2],[r,-height/2]]
   const skin=new T.LatheGeometry(shape.map(v=>new T.Vector2(...v)),28,1.328,.82)
   h.mesh(cage,m,.671,y,-.04,skin)
  }
  hollow(steel,1.224,.038,(a+b)/2,b-a)
  for(const y of [a,b])hollow(shell,1.264,.098,y,.048)
  for(const th of [1.346,1.609,1.871,2.135]){
   const c=Math.cos(th),s=Math.sin(th)
   const block=box(cage,shell,.671+1.231*s,(a+b)/2,-.04+1.231*c,.071,b-a-.031,.042,.007)
   block.rotation.y=th
  }
 }
 for(const j of [0,1,2]){
  const dz=-1.157+j*.061
  pipe(cage,[inset,gold,steel][j],[[1.77,1.468,dz],[1.918,1.571,dz],[1.925,2.507,dz],[1.925,4.875,dz],[1.859,5.342,dz],[1.707,5.38,dz]],.019)
 }
 // Upper and lower bridges clamp to the frame. The M5 lower bridge is
 // deliberately outside the exposure stage footprint.
 for(const y of [1.405,5.382]){
  const x=y<2?-.042:.465, length=y<2?.608:2.727
  for(const z of [-.79,.776]){
   box(cage,steel,x,y,z,length,.082,.071,.012)
   box(cage,shell,x,y+.036,z+.021,length,.026,.043,.006)
   for(const t of [-.44,0,.44])stud(cage,x+length*t,y,z+.035,.016)
  }
  for(const u of (y<2?[-.304,-.18]:[-.965,1.785])){
   box(cage,alloy,u,y,-.233,.082,.093,2.048,.011)
  }
 }
 // Rear trunnions, transfer forks and fine-pitch rods.
 const cells=geometry.map((g,k)=>{
  const node=group(parent);node.name=g.id;node.userData.mirror=k
  setTransform(node,g)
  const blank=opticalBlank(node,k,h)
  const mount=group(node);mount.name=g.id+':carrier'
  const {anchors}=buildCarrier(mount,k)
  const links=group(parent);links.name=g.id+':links';links.userData.mirror=k
  const pads=group(links);pads.name=g.id+':bearing-rail'
  const fixed=stations[k]
  const r=baseRadius[k]
  if(k===0||k===2||k===3){
   for(const j of [0,2]){
    const [x0,y]=fixed[j],x=x0+(k===2?.041:0),end=j===0?.753:fixed[j][2]+.05
    box(pads,steel,x,y,(end-1.178)/2,.071,.083,end+1.178,.008)
    box(pads,shell,x-.008,y+.034,(end-1.178)/2,.044,.018,end+1.178)
    box(pads,alloy,x,y,-1.187,.148,.157,.121,.008)
    rail(pads,alloy,[x,y+.15,-1.192],[x,y,-.89],.019)
   }
  }else if(k===1){
   box(pads,steel,.608,5.418,-.141,.077,.077,1.844,.008)
   box(pads,steel,1.245,5.418,-.141,.077,.077,1.844,.008)
  }else if(k===5){
   for(const [j,[x,y,z]] of fixed.entries()){
    // Chamber columns support M6 from outside the numerical aperture.
    const end=j===2?.239:1.79
    if(j===2){
     box(pads,steel,x,3.499,-1.242,.083,.34,.166,.009)
     box(pads,alloy,x,3.354,-1.195,.126,.117,.114,.01)
     stud(pads,x,3.61,-1.167,.022)
    }
    box(pads,steel,(x+end)*.5,y,z,Math.abs(x-end)+.043,.066,.062,.008)
    box(pads,shell,(x+end)*.5,y+.033,z,Math.abs(x-end)+.042,.017,.039)
    box(pads,alloy,end,y,(z-1.178)/2,.065,.067,z+1.232,.008)
    box(pads,steel,end,y,-1.187,.121,.121,.105,.008)
   }
  }
  const extension=new T.Vector3(0,0,arm[k]/MM)
  const rods=[]
  for(const [j,anchor] of anchors.entries()){
   const [x,y,z]=fixed[j],s=r/.016
   box(pads,alloy,x,y,z,.097*s,.104*s,.108*s,.009)
   box(pads,inset,x,y,z+.048*s,.082*s,.069*s,.019*s,.005)
   stud(pads,x,y,z+.055*s,.023*s)
   const end=V(anchor).add(extension)
   const start=V(anchor)
   const link=group(links);link.name=g.id+':strut-'+(j+1)
   const shoulder=group(node);shoulder.name=g.id+':stem-'+(j+1)
   const rr=r/MM
   rail(shoulder,steel,anchor,end.toArray(),rr*.91)
   rail(shoulder,silver,start.clone().lerp(end,.28).toArray(),start.clone().lerp(end,.81).toArray(),rr*1.19)
   rail(shoulder,gold,start.clone().lerp(end,.34).toArray(),start.clone().lerp(end,.46).toArray(),rr*1.23)
   h.mesh(shoulder,inset,...end.toArray(),new T.SphereGeometry(rr*1.46,12,8))
   // Part geometry is in unit rod length; only the moving end ever changes.
   cyl(link,steel,0,.50,0,r*.73,1,10)
   const section=(m,a,b,rad,n=12)=>cyl(link,m,0,(a+b)*.5,0,r*rad,b-a,n)
   section(silver,.025,.298,.84);section(alloy,.309,.865,1.24)
   section(inset,.279,.363,1.35);section(gold,.299,.327,1.4)
   section(steel,.855,.952,1.32);section(silver,.727,.80,1.27)
   section(k===1?blue:inset,.416,.458,1.26)
   h.bake(link)
   rods.push({link,end,to:V(fixed[j]),socket:start,pin:shoulder})
  }
  h.bake(pads)
  function sync(){
   for(const {link,end,to} of rods){
    const p=end.clone().applyMatrix4(node.matrix),d=to.clone().sub(p)
    link.position.copy(p);link.scale.y=d.length()
    link.quaternion.setFromUnitVectors(Y,d.normalize())
   }
  }
  sync()
  return {node,blank,mount,links,rods,sync,anchors}
 })
 h.bake(cage)
 let wafer=null
 function attachWafer(target){wafer=target}
 // Resolve the physical wafer frame from the same stage trim used by rays.
 // Map the local X/Y/Z of the wafer mesh to -Y/Z/-X of G3.
 function seatWafer(frame){
  if(!wafer)return
  const p=stagePose(frame),R=p.rotation
  const basis=[1,2,0].map((i,j)=>V(orient(R.map(row=>row[i]))).multiplyScalar(j===1?1:-1))
  wafer.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(...basis))
  const [x,y,z]=toMachine(p.center_mm)
  wafer.position.set(x-.58,y,z)
 }
 function update(frame=null,opt={}){
  const frames=poses(frame,opt.tiltScale||1)
  for(const [k,c] of cells.entries()){
   setTransform(c.node,frames[k]);c.sync()
   c.blank.update(frame?.mirrors?.[k],opt.surfaces?.[k])
  }
  seatWafer(frame)
  parent.updateWorldMatrix(true,true)
 }
 return {cells,cage,update,attachWafer,stations}
}
