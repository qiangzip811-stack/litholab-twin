import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import * as T from 'three'
import {geometry,poses,aperture,trace,pointLocal,pointWorld,stagePose} from '../../src/rays/index.js'
import {fingerprint,validateInstrument} from './acceptance.mjs'
import {checkBeamDisplay,checkFolds,surfaceChecks,sourceSequence} from './reflections.mjs'
import {MM,toPrescription,toMachine} from '../../src/model/register.js'
import {instrument,collect} from './world.mjs'
import {probe} from './clearance.mjs'
import {opticalSamples,opticalStates} from './sample.mjs'
import {keyOf,pathName} from './optical.mjs'
import {contacts} from './contacts.mjs'

const diff=(a,b)=>a.map((v,j)=>v-b[j])
const dist=(a,b)=>Math.hypot(...diff(a,b))
const round=v=>Math.round(v*1e6)/1e6
const compact=v=>v.map(round)
const endpoint={glass:.30,wafer:.02,reticle:1.5,fold:.3}
const isGlass=t=>/^M[1-6]:glass$/.test(t)
const isMirror=t=>/^M[1-6]:/.test(t)
const owner=t=>isMirror(t)?t.slice(0,2):null
const isStage=t=>t==='stage / exposure-wafer'

function vertexWorld(parent,attribute,index){
  return toPrescription(new T.Vector3().fromBufferAttribute(attribute,index).applyMatrix4(parent.matrixWorld).toArray())
}

export function checkRegistration(model,frame=null){
  const cells=model.machine.parts.projection
  const out=[]
  const applied=poses(frame)
  const rig=model.machine.projectionRig
  for(let i=0;i<6;i++){
    const m=geometry[i],p=applied[i],cell=cells.getObjectByName(m.id)
    const face=cell?.getObjectByName(m.id+':optical-surface')
    if(!face)throw new Error('Cannot locate optical surface of '+m.id)
    const position=face.geometry.getAttribute('position')
    const [ny,nx]=m.grid
    let sub=1
    while(sub<64&&((ny-1)*sub+1)*((nx-1)*sub+1)<position.count)sub++
    if(((ny-1)*sub+1)*((nx-1)*sub+1)!==position.count)throw new Error(m.id+' tessellation does not match native grid')
    let max=0,pivot=0,orientation=0
    const center=toPrescription(cell.getWorldPosition(new T.Vector3()).toArray())
    pivot=dist(center,p.center_mm)
    for(let axis=0;axis<3;axis++){
      const d=[0,0,0];d[axis]=100
      const display=toPrescription(cell.localToWorld(new T.Vector3(...d)).toArray())
      const expected=pointWorld(p,d)
      orientation=Math.max(orientation,dist(display,expected)/100)
    }
    const u=frame?.mirrors[i].xyz_displacement_nm
    for(let j=0;j<ny;j++)for(let k=0;k<nx;k++){
      const r=j*nx+k,idx=(j*((nx-1)*sub+1)+k)*sub
      const local=m.xyz_mm[r].map((v,t)=>v+(u?u[3*r+t]*1e-6:0))
      max=Math.max(max,dist(vertexWorld(face,position,idx),pointWorld(p,local)))
    }
    const joints=rig.cells[i].rods.map(({link,end,to},j)=>{
      const tip=pointWorld(p,end.toArray())
      const start=toPrescription(link.localToWorld(new T.Vector3(0,0,0)).toArray())
      const terminal=toPrescription(link.localToWorld(new T.Vector3(0,1,0)).toArray())
      return {joint:j+1,rodLength_mm:dist(start,terminal),movingEndError_mm:dist(start,tip),
        stationaryEndError_mm:dist(terminal,toPrescription(to.toArray()))}
    })
    out.push({id:m.id,nodes:nx*ny,subdivisions:sub,peakNodeError_mm:max,pivotError_mm:pivot,basisError:orientation,joints})
  }
  const chief=trace(null,1)
  const coldPathError=frame?null:Math.max(...chief.points.map((p,i)=>dist(p,toPrescription(model.machine.points[i+11]))))
  return {coldPathError_mm:coldPathError,scale:MM,cells:out}
}

export function exposureCheck(model,objects,frame=null){
  const plate=stagePose(frame)
  const sheet=model.root.getObjectByName('exposure-wafer')
  if(!sheet)throw new Error('Missing exposure-wafer assembly')
  const face=sheet.getObjectByName('wafer-face'),substrate=sheet.getObjectByName('wafer-substrate')
  if(!face||!substrate)throw new Error('Missing wafer face or substrate in exposure assembly')
  function span(obj){
    const p=obj.geometry.attributes.position
    let lo=Infinity,hi=-Infinity,r=0,maxZ=0
    const center=toPrescription(sheet.getWorldPosition(new T.Vector3()).toArray())
    for(let k=0;k<p.count;k++){
      const [x,y,z]=pointLocal(plate,vertexWorld(obj,p,k))
      lo=Math.min(lo,z);hi=Math.max(hi,z);r=Math.max(r,Math.hypot(x,y));maxZ=Math.max(maxZ,Math.abs(z))
    }
    return {minZ_mm:lo,maxZ_mm:hi,radius_mm:r,absoluteZ_mm:maxZ,center_mm:center}
  }
  const skin=span(face),base=span(substrate)
  const seat=objects.find(o=>o.tag==='stage / exposure-chuck')
  if(!seat)throw new Error('Missing exposure-chuck assembly')
  const gaps=[],recess=[]
  const clean=v=>Math.abs(v)<1e-10?0:v
  const thickness=base.maxZ_mm-base.minZ_mm
  for(const radius of [0,37.5,82.5,120,140,148,149])for(let i=0;i<(radius===0?1:12);i++){
    const x=clean(radius*Math.cos(i*Math.PI/6)),y=clean(radius*Math.sin(i*Math.PI/6))
    const h=probe([x,y,15],[x,y,-120]).hit(seat)
    // Avoid false gaps at the trigonometric seam of a cylinder. Use the
    // actual registered substrate base in the tilted stage frame.
    const pin=pointWorld(plate,[x,y,-.775])
    if(h)(radius===149?recess:gaps).push(pin[2]-h.point.z)
  }
  return {skin,base,centerRegistration_mm:dist(skin.center_mm,plate.center_mm),diameter_mm:2*base.radius_mm,substrateThickness_mm:thickness,
    frontToBacking_mm:skin.minZ_mm-base.maxZ_mm,seatRays:61,seatHits:gaps.length,
    outerRecessRays:recess.length,outerMin_mm:Math.min(...recess),outerMax_mm:Math.max(...recess),
    seatMin_mm:Math.min(...gaps),seatMax_mm:Math.max(...gaps),stagePose_mm:stagePose(frame).center_mm,
    nearestLensZ_mm:Math.min(...objects.filter(o=>isMirror(o.tag)).map(o=>o.box.min.z))}
}

// Absolute vertex coordinates for all physical meshes (including the cover).
// Each source segment has two explicitly identified optical endpoints only.
export function upstreamCheck(model,objects,frame=null,forward=false){
  const {points,...display}=checkBeamDisplay(model,frame,forward)
  const reflections=checkFolds(model,objects,points)
  let count=0,pairTests=0
  const failures=[]
  function visit(name,p,q,a,b){
    const l=probe(p,q)
    count++
    for(const obj of objects){
      const near=a===obj.tag?endpoint.fold:0
      const far=b===obj.tag?b==='mask'?endpoint.reticle:endpoint.fold:0
      pairTests++
      const hit=l.hit(obj,near,far)
      if(hit)failures.push({path:name,obstacle:obj.tag,machine:compact(toMachine(hit.point.toArray())),
        fromStart_mm:hit.distance,toEnd_mm:l.length-hit.distance})
    }
  }
  for(let k=0;k<5;k++)visit('drive '+k,points[k],points[k+1],k<=3?'laser':null,k<=2?'laser':null)
  const pads=[]
  for(const sign of [-1,1]){
    const gaps=[]
    for(const x of [-4.265,-4.145,-4.025])for(const z of [1.18,1.209,1.24]){
      const p=toPrescription([x,1.084,sign*z]),q=toPrescription([x,1.155,sign*z])
      const low=probe(q,p).hit(objects.find(o=>o.tag==='frame'))
      const high=probe(p,q).hit(objects.find(o=>o.tag==='source'))
      if(low&&high)gaps.push(high.point.z-low.point.z)
    }
    pads.push({sign,hits:gaps.length,min_mm:Math.min(...gaps),max_mm:Math.max(...gaps)})
  }
  const lengths=[]
  for(const [k,r] of model.path.fan.entries()){
    const p=toPrescription(r.out.b.toArray())
    visit('Sn to collector '+k,points[5],p,null,'source')
    visit('collector to IF '+k,p,points[7],'source',null)
    lengths.push(dist(points[5],p)+dist(p,points[7]))
  }
  for(let k=7;k<=10;k++)visit('illumination '+k,points[k],points[k+1],k===7?null:'illum',k===10?'mask':'illum')
  return {count,pairTests,pads,display,reflections,sequence:sourceSequence(model.path),collectorRays:lengths.length,equalPathSpread_mm:Math.max(...lengths)-Math.min(...lengths),failures}
}

function stopMetric(x,y){
  // Winding-number check independent of the optical module's crossing parity.
  let inside=0,min=Infinity
  const ring=aperture.polygon
  for(let i=0;i<ring.length;i++){
    const [u,v]=ring[i],[s,t]=ring[(i+1)%ring.length]
    const dx=s-u,dy=t-v,cross=dx*(y-v)-dy*(x-u)
    if(v<=y&&t>y&&cross>0)inside++
    else if(v>y&&t<=y&&cross<0)inside--
    const w=Math.min(1,Math.max(0,((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy)))
    min=Math.min(min,Math.hypot(x-u-w*dx,y-v-w*dy))
  }
  return {inside:inside!==0,distance:min}
}

export function inspectOptical(frame,objects,{forward=false,range=12}={}){
  const nearest=new Map(),failures=new Map(),apertureStats={
    pupil:{launched:0,passed:0,clipped:0},abbe:{launched:0,passed:0,clipped:0},
    minInside_mm:Infinity,minOutside_mm:Infinity,stopModelMismatch:0,afterM5:0,beforeM5:0}
  const nf=frame?poses(frame):geometry
  const passByField=[0,0,0]
  const surfaces=surfaceChecks(frame,objects)
  let clear=0,truncated=0,pairs=0,totalHits=0,rayEnd=0,maxZ=0,maxR=0
  for(const r of opticalSamples(frame,{forward,includeBlocked:true})){
    const allowed=stopMetric(r.stop.local[0],r.stop.local[1])
    if(allowed.inside!==r.stop.open)apertureStats.stopModelMismatch++
    apertureStats[r.kind].launched++
    if(!r.admitted){
      apertureStats[r.kind].clipped++
      apertureStats.minOutside_mm=Math.min(apertureStats.minOutside_mm,allowed.distance)
      if(r.kind!=='abbe')continue
    }else{
      apertureStats[r.kind].passed++
      apertureStats.minInside_mm=Math.min(apertureStats.minInside_mm,allowed.distance)
      passByField[r.field]++
    }
    const pts=r.points,drop=r.admitted?7:5
    const side=diff(pts[6],pts[5]),stop=diff(r.stop.point,pts[5])
    const before=side[0]*stop[0]+side[1]*stop[1]+side[2]*stop[2]<=0
    if(before)apertureStats.beforeM5++
    else apertureStats.afterM5++
    if(r.admitted){
      surfaces.update(r)
      const [x,y,z]=pts[7]
      maxZ=Math.max(maxZ,Math.abs(z));maxR=Math.max(maxR,Math.hypot(x,y))
    }
    for(let j=0;j<drop+Number(!r.admitted&&!before);j++){
      const q=(!r.admitted&&j===5)?r.stop.point:pts[j+1]
      const l=probe(pts[j],q)
      if(r.admitted)clear++;else truncated++
      for(const obj of objects){
        const id=obj.tag,k=isGlass(id)?Number(id[1]):-1
        const near=k===j?endpoint.glass:j===0&&id==='mask'?endpoint.reticle:0
        const far=k===j+1&&(r.admitted||j<5)?endpoint.glass:j===6&&isStage(id)?endpoint.wafer:0
        pairs++
        const hit=l.hit(obj,near,far)
        if(hit){
          const key=id+' vs '+j
          totalHits++
          if(!failures.has(key))failures.set(key,{obstacle:id,path:pathName(j),count:0,
            machine:compact(toMachine(hit.point.toArray())),fromStart_mm:hit.distance,
            toEnd_mm:l.length-hit.distance,...keyOf(r)})
          failures.get(key).count++
        }
        if(near||far||!range||hit)continue
        const limit=nearest.get(id)?.mm??range
        const g=l.gap(obj,limit)
        if(g){
          nearest.set(id,{id,mm:g.mm,pathName:pathName(j),object_mm:g.object,ray_mm:g.path,...keyOf(r),
            local_mm:owner(id)?pointLocal(nf[Number(id[1])-1],g.object):undefined,
            machine:compact(toMachine(g.object))})
        }
      }
      if(j===6)rayEnd++
    }
  }
  return {launch:forward?'object':'wafer',passByField,fullSegments:clear,preStopSegments:truncated,
    pairs,totalHits,surfaceCheck:surfaces.result,failures:[...failures.values()],aperture:apertureStats,
    wafer:{reached:rayEnd,maxAbsZ_mm:maxZ,maxRadius_mm:maxR},
    distancesBelowQueryRadius:[...nearest.values()].sort((a,b)=>a.mm-b.mm)}
}

export function checkInstrument(model,frame=null,{forward=false,range=12}={}){
  model.machine.projectionRig.update(frame)
  const objects=collect(model)
  return {
    groups:objects.length,triangles:objects.reduce((s,o)=>s+o.triangles,0),
    registration:checkRegistration(model,frame),
    exposure:exposureCheck(model,objects,frame),
    upstream:upstreamCheck(model,objects,frame,forward),mechanical:contacts(objects,model.machine.projectionRig.stations),
    optics:inspectOptical(frame,objects,{forward,range})
  }
}
export function showResult(name,out){
  const {registration,exposure,upstream,mechanical,optics}=out
  const pos=Math.max(...registration.cells.map(x=>x.peakNodeError_mm))
  console.log(name,'mesh groups',out.groups,'triangles',out.triangles,'node max mm',pos.toExponential(3))
  console.log('wafer mm',exposure.diameter_mm.toFixed(4),exposure.substrateThickness_mm.toFixed(4),
    'skin gap',exposure.frontToBacking_mm.toFixed(6),'seat gap',exposure.seatMin_mm.toFixed(6),exposure.seatMax_mm.toFixed(6))
  console.log('upstream',upstream.count,'segments, unexpected hits',upstream.failures.length)
  for(const row of upstream.failures)console.log('  HIT',JSON.stringify(row))
  console.log('optical',optics.passByField,'accepted, unexpected hits',optics.totalHits)
  for(const row of optics.failures)console.log('  HIT',JSON.stringify(row))
  console.log('mechanical',mechanical.pairCount,'pairs, design contacts',mechanical.contacts.length,'inspect',mechanical.issues.length)
  for(const row of mechanical.issues)console.log('  CHECK',JSON.stringify(row))
  if(process.argv.includes('--contacts'))for(const row of mechanical.contacts)console.log('  SEAT',JSON.stringify(row))
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const quick=process.argv.includes('--quick'),save=process.argv.includes('--save')
  if(quick&&save)throw new Error('A quick check cannot replace the full audit')
  const out={inputSHA256:fingerprint(true),units:'G3 mm; machine coordinates for mechanical contact locations, bounds, bearing stations and station distances',
    endpoint,nearestQueryLimit_mm:quick?null:12,states:{}}
  const model=instrument()
  for(const [state,frame] of Object.entries(opticalStates())){
    if(quick&&frame)continue
    for(const forward of frame?[false,true]:[false]){
      const key=state+(forward?'_forward':'')
      const result=checkInstrument(model,frame,{forward,range:quick?0:12})
      out.states[key]=result
      showResult(key,result)
      const errors=validateInstrument(key,result,{quick})
      if(errors.length){for(const error of errors)console.error('FAIL',error);process.exitCode=1}
    }
  }
  if(fingerprint(true)!==out.inputSHA256)throw new Error('Model or audit inputs changed during the check')
  if(save&&!process.exitCode)writeFileSync(new URL('../../tests/assembly/instrument.json',import.meta.url),JSON.stringify(out,null,2)+'\n')
}
