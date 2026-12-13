// Field annotations, measurement glyphs and sampled rays. This module owns
// no optical substrate. All points are attached to buildMachine's cells.
import * as T from 'three'
import {pointWorld,aperture} from '../rays/geometry.js'
import {MM,toMachine} from './register.js'
import {fmt,reading} from '../ui/kit.js'
const V=(...v)=>new T.Vector3(...v)
const w=p=>V(...toMachine(p))
export function clearNative(g){
 const geometry=new Set(),materials=new Set(),maps=new Set()
 g.traverse(o=>{
  if(o.geometry)geometry.add(o.geometry)
  for(const m of Array.isArray(o.material)?o.material:[o.material])if(m){materials.add(m);if(m.map)maps.add(m.map)}
 })
 g.clear()
 for(const v of [...geometry,...materials,...maps])v.dispose()
}
function lines(group,paths,color,alpha=1,dash=false,top=false){
 const v=[]
 for(const pts of paths)for(let n=0;n+1<pts.length;n++)v.push(pts[n],pts[n+1])
 if(!v.length)return
 const geo=new T.BufferGeometry().setFromPoints(v)
 const params={color,transparent:true,opacity:alpha,depthTest:!top,depthWrite:false}
 const mat=dash?new T.LineDashedMaterial({...params,dashSize:.04,gapSize:.023}):new T.LineBasicMaterial(params)
 const obj=new T.LineSegments(geo,mat)
 if(dash)obj.computeLineDistances()
 obj.renderOrder=top?9:4
 group.add(obj)
 return obj
}
function dot(parent,p,r,c,order=10,top=true){
 const m=new T.MeshBasicMaterial({color:c,transparent:true,depthTest:!top,depthWrite:false})
 const o=new T.Mesh(new T.SphereGeometry(r,16,10),m)
 o.position.copy(p);o.renderOrder=order;parent.add(o)
 return o
}
function cellSurface(overlay,rig,opt){
 const {mi,spec:s}=opt,c=rig.cells[mi],b=c.blank
 const {values,unit,index:j}=s
 const world=v=>v.applyMatrix4(c.node.matrix)
 const at=n=>world(b.vertex(n))
 const marker=[]
 const span=b.bounds.getSize(V()),scale=Math.max(span.x,span.y)*MM
 if(opt.sensors){
  const list=opt.sensors.filter(z=>(z.side==='back')===opt.backside)
  for(const [j,t] of list.entries()){
   const p=world(V(...t.xyz_mm)),active=t.j===opt.virtualProbe
   const col=t.measurement?.alert?0xcf412a:active?0x1659ce:0x087b85
   dot(overlay,p,scale*(active?.015:.011),0xffffff,10)
   dot(overlay,p,scale*(active?.010:.007),col,11)
   marker.push({pos:p,txt:t.id.split('.')[1]+'  '+fmt(t.dT_K,3)+' K',act:'placeSensor:'+t.j,
    slot:j<list.length/2?'top':'bottom',active,signal:t.measurement?.alert?'bad':active?'blue':'ok',meter:true})
  }
  return marker
 }
 if(opt.poseExperiment){
  const [a,b]=[s.g.y_mm[0],s.g.y_mm.at(-1)],r=span.x*.52
  const pivot=world(V()),L=world(V(0,Math.min(a,0)-10,0)),R=world(V(0,Math.max(b,0)+12,0))
  const initial=x=>w(pointWorld(opt.physicalPoses[mi],[x,0,0]))
  const x1=world(V(-r,0,0)),x2=world(V(r,0,0))
  lines(overlay,[[L,R],[initial(-r),initial(r)]],0x143552,.93,true,true)
  lines(overlay,[[x1,x2]],0xcc6c11,1,false,true)
  dot(overlay,pivot,scale*.011,0x173967,11)
  dot(overlay,x2,scale*.008,0xf58223,12)
 }
 if(j>=0){
  const target=at(j),p=world(V(...b.g.xyz_mm[j]))
  dot(overlay,target,scale*.0135,0xffffff,11)
  dot(overlay,target,scale*.0083,0x1248bc,12)
  if(opt.ghost&&opt.gain>1){
   lines(overlay,[[p,target]],0x0e376b,.86,false,true)
   dot(overlay,p,scale*.0045,0x0e376b)
  }
  marker.push({pos:target,act:'probe',slot:'top',active:true,
   txt:(opt.pick>=0?'测点':s.ref?'差值极值':s.layer==='shape'?'|uₙ| 最大处':s.layer==='temp'?'最高温升':'峰值吸收热流')+'  '+reading(values[j],s.layer==='flux'?1:3)+' '+unit})
 }
 if(opt.alt>=0&&opt.alt!==j){
  const p=at(opt.alt)
  dot(overlay,p,scale*.009,0x079588)
  marker.push({pos:p,txt:s.layer==='temp'?'位移极值点':'最高温升点',act:'otherNode',slot:'bottom'})
 }
 // Local optical cutaway uses the unscaled mechanical position only.
 if(opt.localLight&&opt.pack&&opt.gain===1&&opt.angleGain===1){
  if(opt.spot)landingPoints(overlay,opt.spot,opt.fi)
  const rays=opt.pack.fan.filter(r=>r.admitted).map(ray=>{
   const a=ray.points.slice(mi,mi+3).map(w)
   for(const k of [0,2])a[k].lerp(a[1],1-Math.min(.95,scale*.76/a[k].distanceTo(a[1])))
   return a
  })
  lines(overlay,rays.slice(1),0x682cdc,.67)
  if(rays.length){
   lines(overlay,[rays[0]],0x4b10cd,.98)
   dot(overlay,rays[0][1],scale*.009,0x8d2eff,6,false)
  }
 }
 return marker
}
function projection(overlay,rig,opt){
 const {pack}=opt
 const main=pack?.ray
 const markers=rig.cells.map((c,k)=>({
   pos:main?w(main.points[k+1]):c.blank.center.clone().applyMatrix4(c.node.matrix),
   txt:'M'+(k+1),act:'mirror:'+k,slot:'optic',active:k===opt.mi
 }))
 if(!pack||!opt.beam)return markers
 const fan=pack.fan.slice(1).filter(q=>q.admitted).map(q=>q.points.map(w))
 lines(overlay,fan,0x5826ce,.60)
 if(opt.showDelta&&pack.zoom>1){
  // This dashed construction is explicitly a magnified displacement diagram.
  const ex=pack.baseline.points.map((v,i)=>w(v.map((q,k)=>q+pack.delta.shifts_nm[i][k]*pack.zoom*1e-6)))
  lines(overlay,[ex],0xc26513,.97,true)
  lines(overlay,ex.map((p,i)=>[w(main.points[i]),p]),0xc26513,.81)
 }
 if(opt.showStop){
  const ring=aperture.polygon.map(([x,y])=>w(pointWorld(aperture,[x,y,0])))
  lines(overlay,[[...ring,ring[0]]],0x039188,.95)
 }
 return markers
}
export function annotate(overlay,rig,opt){
 clearNative(overlay)
 overlay.userData.annotation=true
 if(opt.kind==='surface')return cellSurface(overlay,rig,opt)
 if(opt.kind==='rays')return projection(overlay,rig,opt)
 return []
}


// Plot glyphs at true traced intersections. A small raster-depth bias keeps
// glyphs on the tessellated skin; the CPU hit array is never modified.
function landingPoints(overlay,spot,field){
 const geo=new T.BufferGeometry(),num=spot.count
 if(!num)return
 const x=new Float32Array(num*3),weight=new Float32Array(num),selected=new Float32Array(num)
 const peak=Math.max(...spot.incident_W_per_W)||1
 for(let k=0;k<num;k++){
  x.set(toMachine(spot.world_mm.subarray(k*3,k*3+3)),k*3)
  weight[k]=Math.pow(spot.incident_W_per_W[k]/peak,.28)
  selected[k]=Number(spot.fieldIndex[k]===field)
 }
 geo.setAttribute('position',new T.BufferAttribute(x,3))
 geo.setAttribute('weight',new T.BufferAttribute(weight,1))
 geo.setAttribute('picked',new T.BufferAttribute(selected,1))
 const mat=new T.ShaderMaterial({
  depthTest:true,depthWrite:false,transparent:true,
  uniforms:{dpi:{value:Math.min(2,devicePixelRatio||1)}},
  vertexShader:`attribute float weight,picked;
  uniform float dpi;
  varying float pick,power;
  void main(){
   pick=picked; power=weight;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   gl_Position.z-=0.0000024*gl_Position.w;
   gl_PointSize=dpi*(1.6+weight*5.6+picked*.9);
  }`,
  fragmentShader:`varying float pick,power;
  void main(){
    float r=length(gl_PointCoord-.5);
    if(r>.5)discard;
    vec3 shade=mix(vec3(.68,.87,1.),vec3(.32,.07,.76),pick);
    float a=mix(.40,.88,pick)*(.70+power*.3)*(1.-smoothstep(.39,.5,r));
    gl_FragColor=vec4(mix(shade,vec3(1.),smoothstep(.27,.47,r)),a);
  }`
 })
 const pts=new T.Points(geo,mat)
 pts.name=spot.id+' · 带权入射落点';pts.renderOrder=7
 overlay.add(pts)
}
