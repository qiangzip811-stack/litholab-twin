import {
  prepare, objectPlane, fields_mm, NA, ORDER,
  pointWorld, add, sub, mul, mv, norm, dot, cross
} from './geometry.js'
import {bounce,onPlane,stopHit} from './kernel.js'

export {
  geometry, objectPlane, aperture, fields_mm, NA, ORDER,
  pointWorld, pointLocal, surfaceAt, poses, stagePose
} from './geometry.js'

const coldContext=prepare(null)
const cached=new Map()
const canonicalTags=['M1','M2','M3','M4','M5','M6']
function checkField(field){
  if(!Number.isInteger(field)||field<0||field>=fields_mm.length)throw new RangeError('视场序号应为 0、1 或 2')
}
function checkUV(uv){
  if(uv?.length!==2||!Number.isFinite(uv[0])||!Number.isFinite(uv[1])||uv[0]**2+uv[1]**2>1.07**2+1e-12)
    throw new RangeError('瞳坐标须在 G3 发射圆内（半径 1.07）')
}
function checkPoints(p){
  if(p?.length!==8||!p.every(v=>v?.length===3&&v.every(Number.isFinite)))throw new TypeError('光线应有物面到晶圆的 8 个三维坐标 (mm)')
}

// Backward sampling starts on the wafer. Points are returned in forward
// order, but reverseD and each hit.direction point toward the object plane.
function backward(ctx,field,uv,cold){
  const f=fields_mm[field]
  const points=new Array(8), hits=new Array(6)
  const dx=NA*uv[0],dy=NA*uv[1]
  let p=points[7]=pointWorld(ctx.stage,f)
  let d=mv(ctx.stage.rotation,[dx,dy,Math.sqrt(1-dx*dx-dy*dy)])
  let stop, minGap=Infinity, maxError=0
  for(let j=5;j>=0;j--){
    if(j===4)stop=stopHit(p,d)
    const h0=cold?.hits[j]
    const seed=h0&&[h0.local_mm[0],h0.local_mm[1],h0.length_mm]
    const h=hits[j]=bounce(j,ctx,p,d,seed)
    p=points[j+1]=h.point;d=h.direction
    minGap=Math.min(minGap,h.gap_mm)
    maxError=Math.max(maxError,h.error_mm)
  }
  const obj=onPlane(objectPlane,p,d)
  if(!(obj.length>0))throw new RangeError('光线未正向抵达物面')
  points[0]=obj.point
  const target=pointWorld(objectPlane,[-4*f[0],4*f[1],0])
  return {fieldIndex:field,field_mm:f[0],uv:Array.from(uv),order:ORDER,mode:ctx.mode,
    points,hits,reverseD:d,target,stop,launch:'wafer',admitted:stop.open&&minGap>=-1e-9,
    minBlankMargin_mm:minGap, maxIntersectionResidual_nm:maxError*1e6}
}

// Hold the object-side cold launch fixed. This is the forward problem for
// the energy footprint. The intercept on the wafer is a single geometric ray.
// The path through a clipped aperture is a support extension only.
function forward(ctx,field,uv,cold){
  const hits=[],points=[cold.points[0]]
  let p=points[0],d=mul(cold.reverseD,-1)
  let stop,minGap=Infinity,maxError=0,blockedAt=null
  for(let j=0;j<6;j++){
    const h0=cold.hits[j]
    const seed=[...h0.local_mm,norm(sub(cold.points[j+1],cold.points[j]))]
    const h=bounce(j,ctx,p,d,seed)
    p=h.point;d=h.direction
    points.push(p);hits.push(h)
    minGap=Math.min(minGap,h.gap_mm)
    maxError=Math.max(maxError,h.error_mm)
    if(h.gap_mm< -1e-9&&!blockedAt)blockedAt=h.id
    if(j===4){
      stop=stopHit(p,d)
      if(!stop.open&&!blockedAt)blockedAt='Stop'
    }
  }
  const wafer=onPlane(ctx.stage,p,d),target=fields_mm[field]
  if(!(wafer.length>0))throw new RangeError('光线未正向抵达晶圆面')
  points.push(ctx.mode==='cold'?cold.points[7]:wafer.point)
  const waferShift_nm=blockedAt?null:ctx.mode==='cold'?[0,0]:[
    (wafer.local[0]-target[0])*1e6,(wafer.local[1]-target[1])*1e6
  ]
  return {fieldIndex:field,field_mm:target[0],uv:Array.from(uv),order:ORDER,mode:ctx.mode,launch:'object',
    points,hits,waferShift_nm,stop,admitted:!blockedAt,blockedAt,minBlankMargin_mm:minGap,
    maxIntersectionResidual_nm:maxError*1e6}
}

function cachedNominal(field,uv){
  const key=field+'|'+uv[0]+'|'+uv[1]
  let r=cached.get(key)
  if(!r){
    r=backward(coldContext,field,uv,null)
    if(cached.size>=160)cached.delete(cached.keys().next().value)
    cached.set(key,r)
  }
  return r
}

function measure(a,b){
  const p=a.points??a.xyz_mm,q=b.points??b.xyz_mm
  checkPoints(p);checkPoints(q)
  if(a.launch&&b.launch&&a.launch!==b.launch)throw new RangeError('物方固定与像方固定的轨迹不可直接作差')
  if(a.fieldIndex!=null&&b.fieldIndex!=null&&a.fieldIndex!==b.fieldIndex)
    throw new RangeError('两条光线的视场不一致')
  if(a.uv&&b.uv&&(a.uv[0]!==b.uv[0]||a.uv[1]!==b.uv[1]))
    throw new RangeError('两条光线的发射瞳坐标不一致')
  const delta=p.map((v,k)=>sub(v,q[k]))
  const segments=[]
  let path_mm=0,pathDelta_nm=0
  for(let j=0;j<7;j++){
    const v=sub(p[j+1],p[j]), v0=sub(q[j+1],q[j]), dv=sub(delta[j+1],delta[j])
    const length_mm=norm(v), ref_mm=norm(v0)
    if(!(length_mm>0&&ref_mm>0))throw new RangeError('无法比较长度为零的光路段')
    // Avoid cancellation between metre-scale paths separated by picometres.
    const delta_nm=1e6*dot(dv,add(v,v0))/(length_mm+ref_mm)
    const angle_urad=1e6*Math.atan2(norm(cross(v0,dv)),dot(v0,v))
    path_mm+=length_mm;pathDelta_nm+=delta_nm
    segments.push({from:ORDER[j],to:ORDER[j+1],length_mm,reference_mm:ref_mm,delta_nm,angle_urad})
  }
  // The optical endpoint correction is defined only for two launches in
  // the same object conjugate. A naked archive polyline has no such data.
  const opdShift_nm=a.reverseD&&b.reverseD&&a.target&&b.target?
    pathDelta_nm-1e6*(dot(delta[0],a.reverseD)+dot(sub(q[0],b.target),sub(a.reverseD,b.reverseD))):null
  const changedCells=a.hits&&b.hits?a.hits.filter((h,j)=>h.cellIndex!==b.hits[j].cellIndex).map(h=>h.id):null
  return {path_mm,pathDelta_nm,opdShift_nm,segments,changedCells,shifts_nm:delta.map(v=>mul(v,1e6))}
}

export function compareRays(current,reference){return measure(current,reference)}

function evaluate(ctx,field,uv,fromObject=false){
  checkUV(uv)
  const cold=cachedNominal(field,uv)
  const hot=fromObject?forward(ctx,field,uv,cold):ctx.mode==='cold'?cold:backward(ctx,field,uv,cold)
  const m=measure(hot,fromObject?{points:cold.points}:cold)
  // Do not expose mutable cached reference coordinates to rendering code.
  const points=hot.points.map(v=>v.slice())
  const hits=hot.hits.map((h,j)=>({
    id:canonicalTags[j],point:points[j+1],normal:h.normal.slice(),direction:h.direction.slice(),
    signedCos:h.signedCos, incidence_deg:Math.acos(Math.min(1,Math.abs(h.signedCos)))*180/Math.PI,
    local_mm:h.local_mm.slice(),surface_mm:h.surface_mm.slice(),shift_nm:m.shifts_nm[j+1],
    cellIndex:h.cell.offset,gap_mm:h.gap_mm,error_mm:h.error_mm
  }))
  const stop={open:hot.stop.open,local:hot.stop.local.slice(),point:hot.stop.point.slice()}
  return {...hot,...m,points,hits,stop,order:[...ORDER],target:hot.target?.slice(),uv:hot.uv.slice(),
    reverseD:hot.reverseD?.slice(),cold:cold.points.map(v=>v.slice()),coldAdmitted:cold.admitted}
}

/** null is ideal and untrimmed. A physical frame needs all six G3 native
 * surface arrays in nm plus actual.angle relative to trim, in microradians. */
export function trace(frame,fieldIndex=1,{uv=[0,0]}={}){
  checkField(fieldIndex)
  return evaluate(frame===null?coldContext:prepare(frame),fieldIndex,uv)
}

/** Prepare once when rendering a small fan for one frame and one field. */
export function traceFan(frame,fieldIndex=1,launches=[[0,0]]){
  checkField(fieldIndex)
  const ctx=frame===null?coldContext:prepare(frame)
  return launches.map(uv=>evaluate(ctx,fieldIndex,uv))
}

/** Fixed mask-side launch for actuator and downstream footprint diagnostics. */
export function traceForward(frame,fieldIndex=1,{uv=[0,0]}={}){
  checkField(fieldIndex)
  return evaluate(frame===null?coldContext:prepare(frame),fieldIndex,uv,true)
}

export function traceForwardFan(frame,fieldIndex=1,launches=[[0,0]]){
  checkField(fieldIndex)
  const ctx=frame===null?coldContext:prepare(frame)
  return launches.map(uv=>evaluate(ctx,fieldIndex,uv,true))
}


// Full-pupil recheck uses a compact fixed launch table. Retaining the
// decorated Three.js display objects for ~6000 rays costs far more memory.
// The arrays here store 45 doubles and one aperture bit per launch.
export function makeTraceChannel(field,launches){
  checkField(field)
  const n=launches.length
  const seeds=new Float64Array(18*n),points=new Float64Array(24*n),dirs=new Float64Array(3*n)
  const mask=new Uint8Array(n),coldPhase=new Float64Array(n)
  let anchor
  for(let i=0;i<n;i++){
    const uv=launches[i]
    checkUV(uv)
    const a=backward(coldContext,field,uv,null)
    let path=0
    for(let j=0;j<8;j++){
      const p=a.points[j]
      points.set(p,i*24+j*3)
      if(j>0)path+=norm(sub(p,a.points[j-1]))
      if(j<6){
        const v=a.hits[j], k=i*18+j*3
        seeds[k]=v.local_mm[0];seeds[k+1]=v.local_mm[1];seeds[k+2]=v.length_mm
      }
    }
    dirs.set(a.reverseD,i*3)
    mask[i]=+a.admitted
    const corrected=path-dot(sub(a.points[0],a.target),a.reverseD)
    if(i===0)anchor=corrected
    // A common channel piston cancels from both detrending and intensity.
    coldPhase[i]=(corrected-anchor)*1e6
  }
  const seed={hits:Array.from({length:6},()=>({local_mm:[0,0],length_mm:0}))}
  const p=Array.from({length:8},()=>[0,0,0]), d=[0,0,0]
  const coldCount=mask.reduce((s,c)=>s+c,0)
  function solve(ctx){
    const admitted=new Uint8Array(n),phase_nm=new Float64Array(n)
    let count=0,lost=0,gained=0,blankClipped=0,minGap=Infinity,maxError=0
    for(let i=0;i<n;i++){
      for(let j=0;j<6;j++){
        const h=seed.hits[j],k=i*18+3*j
        h.local_mm[0]=seeds[k];h.local_mm[1]=seeds[k+1];h.length_mm=seeds[k+2]
      }
      const a=backward(ctx,field,launches[i],seed)
      maxError=Math.max(maxError,a.maxIntersectionResidual_nm)
      if(!a.admitted){
        if(mask[i])lost++
        if(a.stop.open)blankClipped++
        continue
      }
      count++
      if(!mask[i])gained++
      admitted[i]=1
      minGap=Math.min(minGap,a.minBlankMargin_mm)
      for(let j=0;j<8;j++){
        const k=i*24+j*3
        p[j][0]=points[k];p[j][1]=points[k+1];p[j][2]=points[k+2]
      }
      d[0]=dirs[3*i];d[1]=dirs[3*i+1];d[2]=dirs[3*i+2]
      let delta=0
      for(let j=0;j<7;j++){
        const v=sub(a.points[j+1],a.points[j]),v0=sub(p[j+1],p[j])
        const dv=sub(sub(a.points[j+1],p[j+1]),sub(a.points[j],p[j]))
        delta+=dot(dv,add(v,v0))/(norm(v)+norm(v0))
      }
      delta-=dot(sub(a.points[0],p[0]),a.reverseD)+dot(sub(p[0],a.target),sub(a.reverseD,d))
      phase_nm[i]=coldPhase[i]+1e6*delta
    }
    return {admitted,phase_nm,minGap,maxError,
      counts:{launched:n,cold:coldCount,admitted:count,lost,gained,blankClipped}}
  }
  return {solve,mask,coldPhase}
}
