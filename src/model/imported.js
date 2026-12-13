// Independent coordinate frames for measurements that lack a transform into
// the instrument. Unit conversion is identical along every displayed axis.
import * as T from 'three'
import {ramp} from '../palettes.js'

const keys=['x','y','z']
const finite=Number.isFinite
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
const indexOf=(n,i,def=0)=>clamp(finite(i)?Math.round(i):def,0,n-1)
const fmt=x=>!finite(x)?'—':x===0?'0':Math.abs(x)<1e-3||Math.abs(x)>=1e5?
  x.toExponential(3).replace(/\.?0+e/,'e'):String(+x.toPrecision(5))
const reading=(name,x,unit)=>({name,value:fmt(x),unit})
const V=(...p)=>new T.Vector3(...p)
const legend=[
 {status:'moving',name:'运动中',color:'#155ad7',symbol:'●'},
 {status:'escaped',name:'已逸出',color:'#078b61',symbol:'◆'},
 {status:'wall',name:'已撞壁',color:'#d64432',symbol:'■'},
 {status:'remaining',name:'留在腔内',color:'#63748f',symbol:'○'}
]
function attach(parent,name,obj,order=0){
 obj.name=name
 obj.renderOrder=order
 parent.add(obj)
 return obj
}
function positionGeometry(data){
 return new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(data,3))
}
function lines(group,name,pts,color,opacity,order){
 const geom=positionGeometry(pts instanceof Float32Array?pts:Float32Array.from(pts))
 const mat=new T.LineBasicMaterial({color,opacity,transparent:true,depthWrite:false,toneMapped:false})
 return attach(group,name,new T.LineSegments(geom,mat),order)
}
function mesh(group,name,geometry,options,order=0){
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false,...options})
 return attach(group,name,new T.Mesh(geometry,mat),order)
}
function coordinateFrame(q){
 const plane=q.type==='cells',dims=plane?2:3
 const lo=[Infinity,Infinity,plane?0:Infinity],hi=[-Infinity,-Infinity,plane?0:-Infinity]
 let samples=0
 for(const rows of plane?[q.cells]:q.paths)for(const p of rows){
  samples++
  for(let k=0;k<dims;k++){
   const x=p[keys[k]]
   if(!finite(x))throw new RangeError('局部场坐标需要有限数值')
   lo[k]=Math.min(lo[k],x);hi[k]=Math.max(hi[k],x)
  }
 }
 if(!samples||samples>20000)throw new RangeError('请选择 1 至 20,000 条采样')
 const center=lo.map((x,k)=>x===hi[k]?x:x/2+hi[k]/2)
 const extent=hi.map((x,k)=>Math.max(x-center[k],center[k]-lo[k]))
 const radius=Math.max(...extent)
 // Keep the data near the origin before the Float32 upload, even when
 // laboratory coordinates have a large offset. Zero-span axes get padding
 // in the guide only. A single point retains its exact source coordinate.
 const mmPerUnit=Math.max(Number.MIN_VALUE,(radius||.5)/3)
 const half=extent.map((r,k)=>plane&&k===2?0:Math.max(.88,r/mmPerUnit+.29))
 const bounds=Object.fromEntries(keys.map((key,k)=>[key,[lo[k],hi[k]]]))
 const axes=keys.slice(0,dims).map(s=>s.toUpperCase())
 function write(a,i,p){
  a[i]=(p.x-center[0])/mmPerUnit
  a[i+1]=(p.y-center[1])/mmPerUnit
  a[i+2]=plane?0:(p.z-center[2])/mmPerUnit
 }
 const toScene=([x,y,z=0])=>[(x-center[0])/mmPerUnit,(y-center[1])/mmPerUnit,plane?0:(z-center[2])/mmPerUnit]
 const fromScene=([x,y,z=0])=>[center[0]+x*mmPerUnit,center[1]+y*mmPerUnit,plane?0:center[2]+z*mmPerUnit]
 const dir=plane?[.13,-.28,1]:half[2]>half[0]*1.3?[1,.35,.52]:[.49,.38,1]
 const right=V(dir[2],0,-dir[0]).normalize(),up=V(...dir).normalize().cross(right)
 const project=v=>2*(Math.abs(v.x)*half[0]+Math.abs(v.y)*half[1]+Math.abs(v.z)*half[2])+.98
 const camera={focus:[0,0,0],dir,size:project(up),width:project(right)}
 const base={type:q.type,bounds,axes,axisUnit:'mm',center_mm:center,mmPerUnit,samples,registered:false}
 return {half,plane,dims,camera,right,up,base,write,toScene,fromScene}
}

// The box is a ruler, not a chamber. Its tick spacing is uniform in source mm.
function guides(parent,frame){
 const {half:H,dims,plane,base,right,up}=frame
 const [x,y,z]=H,vertices=[],axes=[],letters=[]
 const origin=[-x,-y,-z]
 const mark=(a,i,v)=>{const p=a.slice();p[i]=v;return p}
 const grid=[],ticks={}
 const raw=base.mmPerUnit,decade=10**Math.floor(Math.log10(raw))
 const choices=[1,2,2.5,5,10].map(v=>v*decade).filter(v=>finite(v)&&v>0)
 const step=choices.reduce((a,v)=>Math.abs(Math.log(v/raw))<Math.abs(Math.log(a/raw))?v:a,choices[0]||raw)
 base.tickStep_mm=step
 const side=plane?new T.PlaneGeometry(2*x,2*y):new T.BoxGeometry(2*x,2*y,2*z)
 const shell=mesh(parent,'import:reference',side,{transparent:true,depthWrite:false,
  color:plane?0xadd1e7:0x7ca1bf,opacity:plane?.16:.096,side:plane?T.DoubleSide:T.BackSide},-15)
 if(plane)shell.position.z=-.006
 const labelStrokes=[
  [[0,1,1,0],[0,0,1,1]],
  [[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]],
  [[0,1,1,1],[1,1,0,0],[0,0,1,0]]
 ]
 function letter(j,at){
  const ofs=(u,v)=>V(...at).addScaledVector(right,(u-.5)*.155).addScaledVector(up,(v-.5)*.21)
  for(const [a,b,c,d] of labelStrokes[j]){
   const A=ofs(a,b),B=ofs(c,d),u=(c-a)*.155,v=(d-b)*.21
   const w=right.clone().multiplyScalar(v).addScaledVector(up,-u).normalize().multiplyScalar(.016)
   const p=A.clone().add(w),q=A.clone().sub(w),r=B.clone().add(w),s=B.clone().sub(w)
   for(const v of [p,q,r,q,s,r])letters.push(v.x,v.y,v.z)
  }
 }
 for(let i=0;i<dims;i++){
  const j=(i+1)%dims,k=(i+2)%dims
  for(let n=0;n<(plane?2:4);n++){
   const from=origin.slice()
   if(n&1)from[j]=H[j]
   if(n&2)from[k]=H[k]
   vertices.push(...from,...mark(from,i,H[i]))
  }
  axes.push(...origin,...mark(origin,i,H[i]+.14))
  const axis=keys[i],labels=ticks[axis]=[]
  const mid=base.center_mm[i],offset=-(mid%step)/raw
  // Anchor major ticks to multiples of a common 1/2/2.5/5 decade.
  const space=step/raw,count=Math.ceil(H[i]*2/space)+2
  for(let a=-count;a<=count;a++){
   const u=offset+a*.5*space
   if(Math.abs(u)>H[i])continue
   const p=mark(origin,i,u)
   const h=i===0?1:0
   axes.push(...p,...mark(p,h,p[h]-(a%2?.065:.108)))
   if(a%2===0){
    const mm=mid+u*raw
    if(finite(mm))labels.push({value:Math.abs(mm)<step*1e-13?0:mm,at:p})
    for(let k=0;k<dims;k++)if(k!==i)grid.push(...p,...mark(p,k,H[k]))
   }
  }
  letter(i,mark(origin,i,H[i]+.32))
 }
 base.ticks=ticks
 lines(parent,'import:grid',grid,0x6a92b4,.25,-12)
 lines(parent,'import:edges',vertices,0x547ba2,.53,-10)
 lines(parent,'import:axes',axes,0x12466e,.96,-8)
 mesh(parent,'import:labels',positionGeometry(Float32Array.from(letters)),{color:0x143f6c,transparent:true,depthWrite:false},-6)
}

// Tiny generated textures keep the marker silhouettes legible and entirely
// local. No DOM, images, fonts or external shader patches are required.
function markerMap(shape=0,color='#ffffff',rim=true){
 const width=48,rgba=new Uint8Array(width*width*4)
 const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16))
 for(let y=0;y<width;y++)for(let x=0;x<width;x++){
  const a=Math.abs((x+.5)*2/width-1),b=Math.abs((y+.5)*2/width-1)
  const d=shape===1?a+b:shape===2?Math.max(a,b)/.88:Math.hypot(a,b)
  const edge=shape===3?Math.max(d,1.46-d):d
  const k=(x+width*y)*4
  for(let j=0;j<3;j++)rgba[k+j]=rim&&d>.8?255:rgb[j]
  rgba[k+3]=Math.round(clamp((1-edge)*width*.5,0,1)*255)
 }
 const map=new T.DataTexture(rgba,width,width)
 map.magFilter=map.minFilter=T.LinearFilter;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return map
}

// Index by the time of the SECOND sample of each edge. Changing time only
// changes the visible prefix of a single immutable line buffer. A delayed
// trajectory never acquires an edge to a different particle or a future point.
function particles(group,frame,q){
 const {times,paths}=q,n=times.length
 if(!n||!paths.length||paths.length>1200)throw new RangeError('需要 1 至 1,200 条颗粒轨迹')
 const t0=times[0],t1=times[n-1],timeRange=[t0,t1]
 const clock=Float64Array.from(times,t=>(t-t0)/(t1-t0||1))
 const byTime=new Map(times.map((t,i)=>[t,i]))
 const ends=new Uint32Array(n)
 for(const path of paths)for(let j=1;j<path.length;j++)ends[byTime.get(path[j].t)]++
 const next=new Uint32Array(n)
 for(let j=1;j<n;j++){next[j]=ends[j-1];ends[j]+=ends[j-1]}
 const pos=new Float32Array(6*ends[n-1])
 for(const path of paths)for(let j=1;j<path.length;j++){
  const at=6*next[byTime.get(path[j].t)]++
  frame.write(pos,at,path[j-1]);frame.write(pos,at+3,path[j])
 }
 const trail=pos.length?lines(group,'import:trails',pos,0x33679e,.64,1):null
 const heads=legend.map(({status,color},k)=>{
  const attr=new T.BufferAttribute(new Float32Array(paths.length*3),3).setUsage(T.DynamicDrawUsage)
  const g=new T.BufferGeometry().setAttribute('position',attr)
  const mat=new T.PointsMaterial({map:markerMap(k,color),size:k===1?13:11,sizeAttenuation:false,
    transparent:true,depthWrite:false,toneMapped:false,alphaTest:.08})
  const obj=attach(group,'import:'+status,new T.Points(g,mat),3)
  obj.frustumCulled=false
  return {status,attr,g,obj,count:0}
 })
 const state=Object.fromEntries(heads.map(o=>[o.status,o]))
 const progress=(i=q.i)=>clock[indexOf(n,i)]
 let current=-1,last
 function update(f){
  let id
  if(finite(f)){
   // The host stores progress as elapsed = f * duration. Its inverse can
   // round a sample time down by one ulp. Preserve exact slider selections.
   const t=clamp(f,0,1),v=t+t*Number.EPSILON*2
   let l=0,r=n
   while(l<r){const j=(l+r)>>>1;if(clock[j]<=v)l=j+1;else r=j}
   id=Math.max(0,l-1)
  }else id=indexOf(n,q.i)
  if(current===id)return last
  current=id
  const t=times[id]
  if(trail)trail.geometry.setDrawRange(0,2*ends[id])
  for(const h of heads)h.count=0
  let visible=0,small=Infinity,large=0
  for(const path of paths){
   let l=0,r=path.length
   while(l<r){const j=(l+r)>>>1;if(path[j].t<=t)l=j+1;else r=j}
   if(!l)continue
   const p=path[l-1],h=state[p.status]
   frame.write(h.attr.array,h.count*3,p)
   h.count++;visible++;small=Math.min(small,p.d);large=Math.max(large,p.d)
  }
  const counts={}
  for(const h of heads){
   counts[h.status]=h.count;h.obj.visible=h.count>0;h.g.setDrawRange(0,h.count)
   if(h.count){
    h.attr.clearUpdateRanges()
    h.attr.addUpdateRange(0,h.count*3)
    h.attr.needsUpdate=true
   }
  }
  last={...frame.base,title:'颗粒轨迹 · 文件坐标',layer:'status',legend,index:id,
   length:n,time_s:t,timeRange,range:timeRange,valueUnit:'s',visible,counts,segments:ends[id],
   diameterRange_um:visible?[small,large]:null,
   values:[reading('采样时刻',t,'s'),reading('已出现',visible,'颗'),reading('运动中',counts.moving,'颗'),
    reading('已逸出',counts.escaped,'颗'),reading('已撞壁',counts.wall,'颗'),reading('留在腔内',counts.remaining,'颗')],
   note:'三轴共用毫米比例。标记按记录时刻更新，符号尺寸仅用于辨认。'}
  return last
 }
 return {update,progress,meta:f=>finite(f)?update(f):last}
}

function accumulator(){
 let sum=0,error=0
 return {add(x){const y=x-error,t=sum+y;error=(t-sum)-y;sum=t},get value(){return sum}}
}

function cellLayer(cells,absorbed,commonRange){
 const values=new Float64Array(cells.length),power=accumulator()
 let peak=0
 for(let i=0;i<cells.length;i++){
  const c=cells[i],q=absorbed?c.e*c.a:c.e
  values[i]=q
  if(q>values[peak])peak=i
  power.add(q*c.area)
 }
 // A fixed colour scale preserves a spatially uniform absorption ratio:
 // the supplied collector example has absorptance = 0.31 everywhere.
 const range=commonRange||[0,values[peak]],colors=new Float32Array(cells.length*3)
 const paint=new T.Color(),scale=[0,1]
 for(let i=0;i<cells.length;i++){
  const [r,g,b]=ramp('flux',values[i]/(range[1]||1),scale)
  paint.setRGB(r/255,g/255,b/255,T.SRGBColorSpace).toArray(colors,3*i)
 }
 return {values,colors,peak,range,power:power.value,absorbed}
}

// Recorded coordinates describe sample centres only. Every glyph lies on a
// common plane. Area affects power, never the position or invented mesh shape.
function planeCells(group,frame,q){
 const {cells}=q,n=cells.length,area=accumulator()
 const incoming=cellLayer(cells,false)
 const absorbed=cells.every(c=>finite(c.a))?cellLayer(cells,true,incoming.range):null
 const diameter=clamp(.84*Math.sqrt(4*frame.half[0]*frame.half[1]/n),.033,.46)
 const marker=new T.MeshBasicMaterial({map:markerMap(0,'#ffffff',false),alphaTest:.46,
  side:T.DoubleSide,toneMapped:false})
 const meshGrid=attach(group,'import:cells',new T.InstancedMesh(new T.PlaneGeometry(1,1),marker,n))
 meshGrid.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage)
 const matrix=new T.Matrix4().makeScale(diameter,diameter,1),p=[0,0,0]
 for(let i=0;i<n;i++){
  area.add(cells[i].area);frame.write(p,0,cells[i])
  meshGrid.setMatrixAt(i,matrix.setPosition(...p))
 }
 meshGrid.instanceMatrix.needsUpdate=true
 const cursor=attach(group,'import:selection',new T.Group())
 const radius=Math.max(.113,diameter*.58)
 const opt={transparent:true,depthTest:false,depthWrite:false}
 const disk=mesh(cursor,'import:selected-value',new T.CircleGeometry(diameter/2,32),{...opt},4)
 mesh(cursor,'import:halo',new T.RingGeometry(radius*.83,radius*1.36,44),{...opt,color:0xffffff},5)
 mesh(cursor,'import:target',new T.RingGeometry(radius*.986,radius*1.24,44),{...opt,color:0x102b50},6)
 const active=()=>q.absorb&&absorbed?absorbed:incoming
 const progress=(i=q.i)=>indexOf(n,i,active().peak)/(n-1||1)
 let layer,last
 function update(f){
  const L=active()
  const index=finite(f)?Math.round(clamp(f,0,1)*(n-1)):indexOf(n,q.i,L.peak)
  if(L===layer&&index===last?.index)return last
  if(L!==layer){
   meshGrid.instanceColor.array.set(L.colors)
   meshGrid.instanceColor.needsUpdate=true
   layer=L
  }
  const c=cells[index]
  frame.write(p,0,c);cursor.position.set(...p)
  disk.material.color.fromArray(L.colors,3*index)
  const selected={index,id:c.id,x_mm:c.x,y_mm:c.y,area_m2:c.area,incident_W_m2:c.e,
   absorptance:c.a,absorbed_W_m2:absorbed?.values[index]??null,value:L.values[index],power_W:L.values[index]*c.area}
  last={...frame.base,index,length:n,layer:'flux',valueUnit:'W/m²',range:L.range,peakIndex:L.peak,peakValue:L.values[L.peak],selected,
   totalArea_m2:area.value,canAbsorb:!!absorbed,absorb:L.absorbed,
   incoming_W:incoming.power,absorbed_W:absorbed?.power??null,integral_W:L.power,
   title:L.absorbed?'面元吸收热流密度':'面元入射辐照度',
   values:[reading('X 坐标',c.x,'mm'),reading('Y 坐标',c.y,'mm'),reading('面元面积',c.area,'m²'),
    reading('吸收率',finite(c.a)?100*c.a:null,finite(c.a)?'%':''),
    reading(L.absorbed?'吸收热流密度':'入射辐照度',L.values[index],'W/m²'),
    reading(L.absorbed?'面元吸收功率':'面元入射功率',selected.power_W,'W')],
   note:'点位取自文件的 X–Y 平面，大小只用于辨认。'+(absorbed?'两层共用入射辐照度色标，积分采用原始面积。':'缺少吸收率，仅显示入射辐照度。')}
  return last
 }
 return {update,progress,meta:f=>finite(f)?update(f):last}
}

export function buildImported(parent,h,q){
 if(!parent?.isObject3D||!['cells','particles'].includes(q?.type))throw new TypeError('局部场需要颗粒轨迹或面元表')
 const frame=coordinateFrame(q)
 const root=new T.Group()
 root.name='import:'+q.type+'-frame'
 root.userData.annotation=true
 root.userData.center_mm=frame.base.center_mm
 root.userData.mmPerUnit=frame.base.mmPerUnit
 guides(root,frame)
 const api=frame.plane?planeCells(root,frame,q):particles(root,frame,q)
 api.update()
 parent.add(root)
 function dispose(){
  root.removeFromParent()
  root.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()
  })
  root.clear()
 }
 return {...api,layers:()=>[],camera:frame.camera,root,dispose,toScene:frame.toScene,fromScene:frame.fromScene}
}
