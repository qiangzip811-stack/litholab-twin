import spec from '../../data/rays/g3.js'

// World and local positions in mm. Rotation columns are the surface's
// local axes expressed in the common Fig. 2 reference frame.
const RAD = Math.PI / 180
export const add = (a,b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]]
export const sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]]
export const mul = (v,k) => [v[0]*k, v[1]*k, v[2]*k]
export const dot = (a,b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2]
export const cross = (a,b) => [
  a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]
]
export const norm = v => Math.sqrt(dot(v,v))
export const unit = v => mul(v,1/norm(v))
const tr = R => [
  [R[0][0], R[1][0], R[2][0]],
  [R[0][1], R[1][1], R[2][1]],
  [R[0][2], R[1][2], R[2][2]]
]
export const mv = (R,v) => [dot(R[0],v), dot(R[1],v), dot(R[2],v)]
const mm = (R,S) => tr(tr(S).map(v=>mv(R,v)))
export const pointWorld = (pose,v) => add(pose.center_mm,mv(pose.rotation,v))
export const pointLocal = (pose,v) => mv(pose.inverse,sub(v,pose.center_mm))
function pose(center_mm,rotation){
  return {center_mm,rotation,inverse:tr(rotation)}
}
function intrinsicXYZ(x,y,z){
  const sx=Math.sin(x),cx=Math.cos(x),sy=Math.sin(y),cy=Math.cos(y),sz=Math.sin(z),cz=Math.cos(z)
  return [[cy*cz,-cy*sz,sy],
    [cx*sz+sx*sy*cz,cx*cz-sx*sy*sz,-sx*cy],
    [sx*sz-cx*sy*cz,sx*cz+cx*sy*sz,cx*cy]]
}
function prescriptionPose(p){
  return pose(p.center_mm,intrinsicXYZ(...p.tilt_deg.map(x=>x*RAD)))
}
export const objectPlane = prescriptionPose(spec.objectPlane)
export const aperture = {...prescriptionPose(spec.aperture),polygon:spec.aperture.polygon}
export const fields_mm = spec.params.field_x_mm.map(x=>{
  const r=spec.params.slit_radius_mm
  return [x,spec.params.slit_center_offset_mm-(r-Math.sqrt(r*r-x*x)),0]
})
export const NA = spec.params.numerical_aperture
export const ORDER = ['Object','M1','M2','M3','M4','M5','M6','Wafer']

// Exact analytic biconic plus even-X freeform terms from the prescription.
// A single non-reentrant scratch area per module avoids allocating two power
// vectors at every Newton iteration. It never escapes this synchronous routine.
const powersX=new Float64Array(13), powersY=new Float64Array(13)
powersX[0]=powersY[0]=1
const surfaces=spec.mirrors.map(m=>{
  const cx=1/m.RDX,cy=1/m.RDY
  return {cx,cy,a:(1+m.CCX)*cx*cx,b:(1+m.CCY)*cy*cy,terms:m.poly}
})
export function surfaceAt(i,x,y){
  const {cx,cy,a,b,terms}=surfaces[i]
  const q=Math.sqrt(1-a*x*x-b*y*y), D=1+q
  if(!(q>0))throw new RangeError('M'+(i+1)+' 超出曲面定义域')
  const N=cx*x*x+cy*y*y
  let z=N/D, dx=2*cx*x/D+N*a*x/(q*D*D), dy=2*cy*y/D+N*b*y/(q*D*D)
  for(let n=1;n<13;n++){
    powersX[n]=x*powersX[n-1]; powersY[n]=y*powersY[n-1]
  }
  for(let k=0;k<terms.length;k++){
    const p=terms[k], u=p[0], v=p[1], c=p[2]
    z+=c*powersX[u]*powersY[v]
    if(u)dx+=u*c*powersX[u-1]*powersY[v]
    if(v)dy+=v*c*powersX[u]*powersY[v-1]
  }
  return [z,dx,dy]
}
export const geometry=spec.mirrors.map((p,m)=>{
  const {id,grid,thickness_mm,y_mm,width_mm}=p
  const nx=grid[1],xyz_mm=[],normals=[]
  const s=Array.from({length:nx},(_,i)=>i*(2/(nx-1))-1)
  for(let j=0;j<grid[0];j++){
    const y=y_mm[j]
    for(let i=0;i<nx;i++){
      const x=s[i]*width_mm[j]
      const [z,dx,dy]=surfaceAt(m,x,y)
      xyz_mm.push([x,y,z]);normals.push(unit([-dx,-dy,1]))
    }
  }
  return {id,grid,thickness_mm,y_mm,width_mm,s,...prescriptionPose(p),xyz_mm,normals}
})

// Frame angle is the *increment* of M2 local Ry in µrad relative to the trim.
// Display-only scale acts only on this increment. Computing rays never scales it.
function angleOf(frame){
  if(frame==null)return 0
  const abs=frame.actualRaw?.['M2.Ry']
  const a=frame.actual?.angle ?? frame.angle ?? (Number.isFinite(abs)?abs-spec.trim[10]:undefined)
  if(!Number.isFinite(a))throw new TypeError('缺少 M2 局部 Ry 实际增量 (µrad)')
  return a
}
export function poses(frame,scale=1){
  if(!Number.isFinite(scale))throw new TypeError('姿态倍率必须有限')
  const a=angleOf(frame)*scale
  return geometry.map((base,j)=>{
    if(frame==null||j>=2)return base
    const k=6*j,t=spec.trim
    const origin=pointWorld(base,mul(t.slice(k,k+3),1e-6))
    const rel=intrinsicXYZ(t[k+3]*1e-6,(t[k+4]+(j===1?a:0))*1e-6,t[k+5]*1e-6)
    return {...base,...pose(origin,mm(base.rotation,rel))}
  })
}
export function stagePose(frame){
  if(frame==null)return pose([0,0,0],intrinsicXYZ(0,0,0))
  const [z,rx,ry]=spec.trim.slice(12).map(v=>v*1e-6)
  // Exponential map for the wafer stage. Stable for nanoradian offsets.
  const w=Math.sqrt(rx*rx+ry*ry)
  const s=w===0?1:Math.sin(w)/w
  const c=w===0 ? .5 : 2*(Math.sin(w/2)/w)**2
  return pose([0,0,z],[
    [1-c*ry*ry, c*rx*ry, s*ry],
    [c*rx*ry, 1-c*rx*rx, -s*rx],
    [-s*ry, s*rx, 1-c*(rx*rx+ry*ry)]
  ])
}

export function localArray(m,frame){
  const source=frame.mirrors?.[m]
  const g=geometry[m]
  if(!source||source.id&&source.id!==g.id)throw new TypeError('镜片须按 M1 到 M6 的顺序提供')
  if(source.grid&&(source.grid[0]!==g.grid[0]||source.grid[1]!==g.grid[1]))throw new RangeError(g.id+' 前表面网格与 G3 不同')
  const n=g.xyz_mm.length
  const raw=source.xyz_displacement_nm
  const d=source.normal_nm
  if(raw!=null){
    if(raw.length!==3*n)throw new RangeError(g.id+' 三分量位移长度不匹配')
    for(let i=0;i<raw.length;i++)if(!Number.isFinite(raw[i]))throw new TypeError(g.id+' 三分量位移无效')
    return {data:raw,mode:'vector'}
  }
  if(!d||d.length!==n)throw new RangeError(g.id+' 缺少 G3 法向位移数组')
  const data=new Float64Array(3*n)
  for(let i=0;i<n;i++){
    const r=d[i]
    if(!Number.isFinite(r))throw new TypeError(g.id+' 法向位移无效')
    const v=g.normals[i]
    for(let k=0;k<3;k++)data[3*i+k]=v[k]*r
  }
  return {data,mode:'normal'}
}
export function prepare(frame){
  if(frame===undefined)throw new TypeError('未提供光学帧。理想冷态须显式传入 null。')
  if(frame===null)return {surfaces:geometry,stage:stagePose(null),motion:null,mode:'cold'}
  const surfaces=poses(frame)
  const active=geometry.map((g,i)=>localArray(i,frame))
  return {
    surfaces,stage:stagePose(frame), motion:active.map(x=>x.data),
    mode:active.every(s=>s.mode==='vector')?'vector':active.every(s=>s.mode==='normal')?'normal':'mixed'
  }
}
