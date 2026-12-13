// CPU consistency checks independent of the rendered light-ray thickness.
// Plane errors are Euclidean, direction errors are chord distances between
// unit vectors. This is not the aberration metric used by the imaging solver.
import * as T from 'three'
import {trace,traceForward,fields_mm,pointLocal,objectPlane,stagePose} from '../../src/rays/index.js'
import {add,sub,mul,unit,norm,dot} from '../../src/rays/geometry.js'
import {toPrescription,toMachine} from '../../src/model/register.js'
import {probe} from './clearance.mjs'

export function reflectionError(p,q,z,normal){
  const d=unit(sub(q,p)),n=unit(normal)
  return norm(sub(sub(d,mul(n,2*dot(d,n))),unit(sub(z,q))))
}

// At full progression the cylinder's local Y interval [0,1] must span
// its two physical endpoints. The view's register() is the production one.
export function checkBeamDisplay(model,frame,forward){
  const ray=(forward?traceForward:trace)(frame,1)
  model.path.register(ray.points.map(toMachine))
  const pts=model.path.marks.map(v=>toPrescription(v.toArray()))
  const pieces=[...model.path.drive,...model.path.column,...model.path.fan.flatMap(r=>[r.out,r.back])]
  const end=(o,s)=>toPrescription(o.localToWorld(new T.Vector3(0,s,0)).toArray())
  const err=(a,b)=>norm(sub(a,b))
  let max=0
  for(const seg of pieces){
    seg.set(1)
    max=Math.max(max,err(end(seg.object,0),toPrescription(seg.a.toArray())),err(end(seg.object,1),toPrescription(seg.b.toArray())))
  }
  const maxRay=Math.max(...ray.points.map((p,i)=>err(p,pts[i+11])))
  return {segments:pieces.length,endpointError_mm:max,registrationError_mm:maxRay,points:pts}
}

function facet(mesh,p,q,z,n=null){
  const d=unit(sub(q,p)),l=probe(sub(q,mul(d,5)),add(q,mul(d,5)))
  // Probe around the nominal hit and take the closest physical triangle.
  // The test therefore fails if only a separate backing plate is found.
  const hits=mesh.bvh.raycast(l.ray,T.DoubleSide,0,l.length)
  const h=hits.sort((a,b)=>Math.abs(a.distance-5)-Math.abs(b.distance-5))[0]
  if(!h)throw new Error('No receiving triangle on '+mesh.tag)
  return {distance_mm:Math.abs(h.distance-5),
    faceDirectionError:reflectionError(p,q,z,h.face.normal.toArray()),
    referenceDirectionError:n?reflectionError(p,q,z,n):null}
}

export function checkFolds(model,objects,points){
  const find=s=>objects.find(o=>o.tag===s)
  const folds=[]
  for(const k of [1,2,3,8,9,10,11]){
    const id=k<4?'laser':k===11?'mask':'illum'
    const normal=k===11?objectPlane.rotation.map(a=>a[2]):null
    folds.push({id,k,...facet(find(id),points[k-1],points[k],points[k+1],normal)})
  }
  const source=find('source'),a=1.705,c=.675,b2=a*a-c*c,centerX=-2.875
  const collector=model.path.fan.map(r=>{
    // Gradient of the ellipsoid, rotated from the machine to G3 axes.
    const [x,y,z]=r.out.b.toArray()
    const normal=[-z/b2,-(x-centerX)/(a*a),(y-2.9)/b2]
    return facet(source,points[5],toPrescription([x,y,z]),points[7],normal)
  })
  const max=key=>Math.max(...collector.map(c=>c[key]))
  return {folds,collector:{count:collector.length,maxDistance_mm:max('distance_mm'),
    maxFaceDirectionError:max('faceDirectionError'),maxReferenceDirectionError:max('referenceDirectionError')}}
}

export function surfaceChecks(frame,objects){
  const stage=stagePose(frame)
  const physical=Array.from({length:6},(_,k)=>objects.find(o=>o.tag==='M'+(k+1)+':glass'))
  const surfaces=physical.map(o=>({id:o.tag,count:0,peakDistance_mm:0,peakDirectionError:0,peakRootResidual_mm:0}))
  const fields=fields_mm.map(([x,y])=>({target_mm:[x,y],received:0,peakLateral_nm:0}))
  const result={surfaces,fields,peakStagePlane_mm:0,peakObjectPlane_mm:0}
  const v=new T.Vector3()
  function update(r){
    const p=r.points
    for(let i=0;i<6;i++){
      const s=surfaces[i],h=r.hits[i],g=physical[i]
      const near=g.bvh.closestPointToPoint(v.fromArray(p[i+1]),{},0,.5)
      if(!near||near.distance>.5)throw new Error('No mirror mesh at '+s.id+' field '+r.field+' sample '+r.index)
      s.count++
      s.peakDistance_mm=Math.max(s.peakDistance_mm,near.distance)
      s.peakDirectionError=Math.max(s.peakDirectionError,reflectionError(p[i],p[i+1],p[i+2],h.normal))
      s.peakRootResidual_mm=Math.max(s.peakRootResidual_mm,h.error_mm)
    }
    const f=fields[r.field],[x,y,z]=pointLocal(stage,p[7])
    f.received++
    f.peakLateral_nm=Math.max(f.peakLateral_nm,1e6*Math.hypot(x-f.target_mm[0],y-f.target_mm[1]))
    result.peakStagePlane_mm=Math.max(result.peakStagePlane_mm,Math.abs(z))
    result.peakObjectPlane_mm=Math.max(result.peakObjectPlane_mm,Math.abs(pointLocal(objectPlane,p[0])[2]))
  }
  return {update,result}
}

export function sourceSequence(path){
  const {all,fan}=path
  const drop=all.getObjectByName('Sn'),core=all.getObjectByName('core'),focus=all.getObjectByName('IF peak')
  if(!drop||!core||!focus)throw new Error('Missing source markers')
  const count=1000
  const full=s=>s.object.visible&&Math.abs(s.object.scale.y-s.length)<1e-10
  const timing=[]
  for(const [name,lo,hi] of [['source',4,6],['overview',0,17]]){
    path.show(true,lo,hi)
    const first={drop:null,plasma:null,emit:null,reflect:null,focus:null}
    let early=0,volume=0,rewind=0
    const states=[]
    function sample(i){
      path.update(0,i/count)
      for(const ray of [...path.drive,...path.column])if((ray.i<lo||ray.i>hi)&&(ray.object.visible||ray.glint.visible||ray.dot.visible))throw Error('Light leaked outside selected range at segment '+ray.i)
      const outgoing=fan.filter(t=>t.out.object.visible).length,returning=fan.filter(t=>t.back.object.visible).length
      return [drop.visible,core.visible,outgoing>0,returning>0,focus.visible]
    }
    for(let i=0;i<=count;i++){
      const visible=sample(i)
      states.push(visible.join(','))
      Object.keys(first).forEach((key,j)=>{if(visible[j]&&first[key]===null)first[key]=i/count})
      if(drop.visible)volume=Math.max(volume,Math.abs(drop.scale.x*drop.scale.y*drop.scale.z-1))
      if(visible[2]&&!visible[1]||fan.some(t=>t.back.object.visible&&!full(t.out)||focus.visible&&!full(t.back)))early++
    }
    path.update(120,1)
    const held=focus.visible&&fan.every(t=>full(t.out)&&full(t.back))&&
      (name!=='overview'||path.column.every(t=>full(t)))
    for(let i=count;i>=0;i--)if(sample(i).join(',')!==states[i])rewind++
    timing.push({name,samplesPerDirection:count+1,first,early,rewind,held,maxRelativeDropletVolumeChange:volume})
  }
  return timing
}
