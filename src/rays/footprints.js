// Optional optical-to-thermal feedback. The cold reverse problem supplies
// initial conditions at the object. All moving footprints then propagate
// forward from those fixed launches, never back from a selected wafer pixel.
import spec from '../../data/rays/g3.js'
import {geometry,prepare,mul,fields_mm} from './geometry.js'
import {bounce,locateCell,stopHit} from './kernel.js'
import {trace} from './index.js'
import {modes} from './diffraction.js'

const c=spec.params
const rn=(c.throughput_before_stop/(c.R_gi[0]*c.R_gi[1]))**.25
const reflection=[rn,rn,...c.R_gi,rn,rn]
const stray=reflection.map((_,j)=>j===2||j===3?c.parasitic_fraction_gi:c.parasitic_fraction_ni)
const alpha=reflection.map((r,j)=>1-r-stray[j])
const emptyWeights=()=>geometry.map(g=>new Float64Array(g.xyz_mm.length))

function deposit(array,cell,power){
  const {offset:i,nx,fx,fy}=cell
  // The blank check was made before the Q1 interpolation. Guard only
  // against sub-tolerance round-off on the exact edge.
  const a=Math.max(0,Math.min(fx,1)),b=Math.max(0,Math.min(fy,1))
  const j=i+nx
  array[i]+=power*(1-a)*(1-b);array[i+1]+=power*a*(1-b)
  array[j]+=power*(1-a)*b;array[j+1]+=power*a*b
}
let cache=null
function beam(){
  if(cache)return cache
  const orderList=modes()
  const launches=[],fixed=emptyWeights()
  for(let field=0;field<fields_mm.length;field++)for(const mode of orderList){
    const ref=trace(null,field,mode)
    const seeds=ref.hits.map((h,k)=>[...h.local_mm,ref.segments[k].length_mm])
    let power=mode.power
    for(let j=0;j<6;j++){
      if(j===5&&!ref.stop.open)break
      const cell=locateCell(geometry[j],seeds[j][0],seeds[j][1])
      if(cell.gap< -1e-9)throw new RangeError('冷态入射束超出镜坯')
      deposit(fixed[j],cell,power*alpha[j])
      power*=reflection[j]
    }
    launches.push({p:ref.points[0],d:mul(ref.reverseD,-1),seeds,power:mode.power,field})
  }
  cache={launches,fixed}
  return cache
}

// Storage belongs only to this call. Never return a view on the launch cache,
// or the state/geometry arrays, because the receiver may transfer its buffers.
function landingBuffers(n){
  return geometry.map(({id})=>({id,count:0,world_mm:new Float64Array(3*n),
    local_mm:new Float64Array(2*n),incident_W_per_W:new Float64Array(n),fieldIndex:new Uint8Array(n)}))
}
function compactLandings(rows,capacity){
  for(const row of rows){
    const n=row.count
    if(n===capacity)continue
    // Make views and underlying ArrayBuffers equally short after clipping.
    row.world_mm=row.world_mm.slice(0,3*n)
    row.local_mm=row.local_mm.slice(0,2*n)
    row.incident_W_per_W=row.incident_W_per_W.slice(0,n)
    row.fieldIndex=row.fieldIndex.slice(0,n)
  }
  return rows
}

/**
 * Returns G3 native FE nodal weights in W per W of total M1 incident power.
 * This is a research extension. Fixed reflectances and a fixed object-side
 * bundle are retained. It does not infer new coating coefficients or a new
 * ROM error bound. Use real displacements, never the displayed amplification.
 * Set options.landings to true to retain the incoming samples at each hit.
 */
export function thermalFootprints(frame,options=null){
  const ctx=prepare(frame), {launches,fixed}=beam()
  const weights=emptyWeights()
  const landings=options?.landings===true?landingBuffers(launches.length):null
  const mirrors=geometry.map(({id})=>({
    id,incident_fraction:0,absorption_fraction:0,reflected_fraction:0,
    parasitic_fraction:0,stop_loss_fraction:0,blank_loss_fraction:0,
    mean_shift_nm:[0,0],max_hit_shift_nm:0,relative_L1:0
  }))
  let admitted=0,stopped=0,blankLost=0,throughput=0
  for(const launch of launches){
    let {p,d,power}=launch
    for(let j=0;j<6;j++){
      const a=mirrors[j]
      const seed=launch.seeds[j]
      const h=bounce(j,ctx,p,d,seed)
      if(h.gap_mm< -1e-9){
        a.blank_loss_fraction+=power
        blankLost++
        break
      }
      if(landings){
        // Power arriving here is upstream of this mirror's absorption,
        // reflection and parasitic loss. The stop is downstream of M5.
        const row=landings[j],i=row.count++
        row.world_mm.set(h.point,3*i)
        row.local_mm.set(h.local_mm,2*i)
        row.incident_W_per_W[i]=power
        row.fieldIndex[i]=launch.field
      }
      const absorbed=power*alpha[j]
      deposit(weights[j],h.cell,absorbed)
      a.incident_fraction+=power
      a.parasitic_fraction+=power*stray[j]
      a.absorption_fraction+=absorbed
      const x=(h.local_mm[0]-seed[0])*1e6,y=(h.local_mm[1]-seed[1])*1e6
      a.mean_shift_nm[0]+=x*absorbed
      a.mean_shift_nm[1]+=y*absorbed
      if(absorbed>0)a.max_hit_shift_nm=Math.max(a.max_hit_shift_nm,Math.hypot(x,y))
      power*=reflection[j]
      a.reflected_fraction+=power
      p=h.point;d=h.direction
      if(j===4&&!stopHit(p,d).open){
        a.stop_loss_fraction+=power
        stopped++
        break
      }
      if(j===5){throughput+=power;admitted++}
    }
  }
  let closure=1-throughput
  for(let j=0;j<6;j++){
    const a=mirrors[j], row=weights[j]
    if(a.absorption_fraction>0)a.mean_shift_nm=a.mean_shift_nm.map(v=>v/a.absorption_fraction)
    else a.mean_shift_nm=null
    let baseline=0,diff=0,absorbed=0
    for(let i=0;i<row.length;i++){
      baseline+=fixed[j][i]; diff+=Math.abs(row[i]-fixed[j][i]); absorbed+=row[i]
    }
    if(Math.abs(absorbed-a.absorption_fraction)>1e-11)
      throw new Error(a.id+' 落点分配与镜面吸收功率不守恒')
    a.relative_L1=diff/baseline
    closure-=absorbed+a.parasitic_fraction+a.stop_loss_fraction+a.blank_loss_fraction
  }
  if(!(Math.abs(closure)<1e-10)||admitted+stopped+blankLost!==launches.length)
    throw new Error('光束能量账或通过计数未闭合')
  const result={weights,mirrors,launched:launches.length,admitted,stopped,blankLost,mode:ctx.mode,
    throughput,closure,max_relative_L1:Math.max(...mirrors.map(m=>m.relative_L1)),
    max_hit_shift_nm:Math.max(...mirrors.map(m=>m.max_hit_shift_nm))}
  if(landings)result.landings=compactLandings(landings,launches.length)
  return result
}
