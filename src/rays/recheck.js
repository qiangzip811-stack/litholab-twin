// Optional nonlinear optical check, intended for a worker. The input
// displacement remains the caller's. This module does not run a full FE solve.
import spec from '../../data/rays/g3.js'
import { prepare,fields_mm } from './geometry.js'
import { trace,makeTraceChannel } from './index.js'
import { modes } from './diffraction.js'
import { transform,measure } from '../solver/abbe.js'

const c=spec.params
const pupil=[]
for(let j=0;j<45;j++)for(let i=0;i<45;i++){
  const u=-1.07+i*(2.14/44),v=-1.07+j*(2.14/44)
  if(u*u+v*v<=1.07*1.07+1e-14)pupil.push([u,v])
}
const cone=modes()
const builders=[]
const stamp=()=>globalThis.performance?.now?.()??Date.now()
const method='G3-Q1-geometric-recheck-Abbe64'

function accepted(values,mask){
  const data=new Float64Array(mask.reduce((v,m)=>v+m,0))
  for(let i=0,k=0;i<mask.length;i++)if(mask[i])data[k++]=values[i]
  return data
}

// Least-squares removal of 1,u,v. Centering the pupil makes the constant
// orthogonal to both tilt columns even when the stop is asymmetric.
function residualOf(sample){
  const n=sample.counts.admitted
  if(n<3)throw new RangeError('通过光阑的瞳点不足')
  const uv=new Float64Array(2*n),w=accepted(sample.phase_nm,sample.admitted)
  let x0=0,y0=0,z0=0
  for(let i=0,k=0;i<pupil.length;i++)if(sample.admitted[i]){
    uv[2*k]=pupil[i][0];uv[2*k+1]=pupil[i][1]
    x0+=uv[2*k];y0+=uv[2*k+1];z0+=w[k];k++
  }
  x0/=n;y0/=n;z0/=n
  let xx=0,yy=0,xy=0,xz=0,yz=0
  for(let i=0;i<n;i++){
    const x=uv[2*i]-x0,y=uv[2*i+1]-y0,z=w[i]-z0
    xx+=x*x;yy+=y*y;xy+=x*y;xz+=x*z;yz+=y*z
  }
  const den=xx*yy-xy*xy
  if(!(den>1e-14))throw new RangeError('无法拟合瞳面倾斜')
  const sx=(xz*yy-yz*xy)/den,sy=(yz*xx-xz*xy)/den
  let ss=0
  for(let i=0;i<n;i++){
    const z=w[i]-z0-sx*(uv[2*i]-x0)-sy*(uv[2*i+1]-y0)
    w[i]=z;ss+=z*z
  }
  return {uv,w,rms:Math.sqrt(ss/n)}
}

function imaging(field,mask){
  const orders=[],coeff=[]
  for(let i=0;i<cone.length;i++)if(mask[i]){
    const q=cone[i]
    orders.push(q.source,q.i,q.j)
    coeff.push(q.re,q.im)
  }
  if(!orders.length)throw new RangeError('没有可成像的衍射级次')
  const meta={n:64,ns:c.source_rings*c.source_sectors,modes:orders.length/3,
    level:c.level,period:c.wafer_period_nm,mm:fields_mm[field][0]}
  return {meta,render:transform(meta,Int16Array.from(orders),Float64Array.from(coeff),c.wavelengths_nm)}
}

function calibrate(plan,phase){
  const {meta,render}=plan
  const stage=render(phase,false)
  const ref=new Float64Array(12)
  ref[0]=stage.xCenter;ref[1]=stage.yCenter;ref.fill(1,8)
  const base=measure(meta,stage,ref,0)
  if(base.roots!==4)throw new RangeError('冷态参考缺少阈值交点')
  ref.set(base.edges_nm,2)
  ref[6]=ref[3]-ref[2];ref[7]=ref[5]-ref[4]
  function intensity(x){
    const pos=x*meta.n/meta.period+meta.n/2,j=Math.floor(pos)
    return stage.profile[j]+(pos-j)*(stage.profile[j+1]-stage.profile[j])
  }
  for(let i=0;i<4;i++){
    const pos=(2*i-3)*meta.period/8,offset=(i%2?-1:1)*meta.period/12
    ref[8+i]=Math.min(meta.level-intensity(pos-offset),intensity(pos+offset)-meta.level)
    if(!(ref[8+i]>0))throw new RangeError('冷态参考缺少边缘裕量')
  }
  return ref
}

function compile(field){
  const spot=makeTraceChannel(field,pupil)
  const orders=makeTraceChannel(field,cone.map(m=>m.uv))
  const plan=imaging(field,orders.mask)
  const reference=calibrate(plan,accepted(orders.coldPhase,orders.mask))
  const axis=Float64Array.from({length:64},(_,i)=>(i-32)*c.wafer_period_nm/64)
  return (ctx,detail)=>{
    const p=spot.solve(ctx),a=orders.solve(ctx)
    const {uv,w,rms}=residualOf(p)
    // A clipping change requires a new coherent-order plan. The cold
    // intensity reference is deliberately kept fixed.
    const active=a.counts.gained||a.counts.lost?imaging(field,a.admitted):plan
    const stage=active.render(accepted(a.phase_nm,a.admitted),detail)
    const metrics=measure(active.meta,stage,reference,rms)
    if(![metrics.rms_nm,metrics.contrast_loss,...metrics.centroid_nm].every(Number.isFinite))
      throw new RangeError('光学读数包含非有限值')
    if(metrics.roots===4&&!Number.isFinite(metrics.score))throw new RangeError('评分不可用')
    if(detail){
      metrics.opd_nm={shape:[w.length],pupil_xy:uv,data:w}
      metrics.wafer={shape:[64,64],axis_nm:axis.slice(),data:stage.image}
    }
    metrics.geometry={pupil:p.counts,abbe:a.counts,
      minBlankMargin_mm:Math.min(p.minGap,a.minGap),
      maxIntersectionResidual_nm:Math.max(p.maxError,a.maxError)}
    return metrics
  }
}

/** A synchronous nonlinear optical check for one euv-live/1 frame.
 * valid distinguishes an evaluable score from missing roots or an input error.
 * passed is always false when valid is false. No device commands or I/O.
 */
export function recheck(frame,{detail=true}={}){
  const start=stamp()
  const out={method,mode:null,runId:frame?.runId??null,seq:frame?.seq??null,
    time_s:frame?.time_s??null,valid:false,passed:false,score:null,fields:[]}
  try{
    const ctx=prepare(frame)
    out.mode=ctx.mode
    const fields=fields_mm.map((_,i)=>{
      const evaluate=builders[i]??(builders[i]=compile(i))
      const result=evaluate(ctx,detail)
      const ray=trace(frame,i)
      result.chiefRay={uv:ray.uv,admitted:ray.admitted,order:ray.order,xyz_mm:ray.points,
        shift_nm:ray.shifts_nm,signedCos:ray.hits.map(h=>h.signedCos),path_mm:ray.path_mm}
      return result
    })
    out.fields=fields
    out.valid=fields.every(f=>f.roots===4&&Number.isFinite(f.score))
    out.score=out.valid?Math.max(...fields.map(f=>f.score)):null
    out.passed=out.valid&&out.score<=1
    out.status=!out.valid?'missing-roots':out.passed?'pass':'overlimit'
  }catch(error){
    out.status='invalid'
    out.error=error instanceof Error?error.message:'热态重追失败'
  }
  out.elapsed_ms=stamp()-start
  return out
}
