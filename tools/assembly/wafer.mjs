// Three active discs, 50 stored discs and 18 carrier interfaces.
// The audit operates on the same assembled triangle meshes as the website.
// Run the check from any directory. --record writes the public JSON fixture.
import * as T from 'three'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { instrument } from './world.mjs'
import { MM, toPrescription } from '../../src/model/register.js'
import { parts } from '../../tour/src/data.js'

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const eps=2e-6
const round=v=>+v.toFixed(6)
const xyz=v=>v.toArray().map(round)
const mm=v=>round(v/MM)

function isPhysical(o) {
  for(let p=o;p;p=p.parent) if(p.userData.annotation || p.name?.endsWith(':annotations'))return false
  return o.isMesh && !o.isSprite
}
function groupName(obj){
  while(!obj.name&&obj.parent)obj=obj.parent
  return obj.name
}
function eachTriangle(mesh,fn){
  const {index,attributes:{position:p}}=mesh.geometry
  const a=V(),b=V(),c=V()
  const point=(v,i)=>v.fromBufferAttribute(p,index?index.getX(i):i).applyMatrix4(mesh.matrixWorld)
  for(let i=0,n=index?index.count:p.count;i<n;i+=3)fn(point(a,i),point(b,i+1),point(c,i+2))
}

// Extremes of y on a triangle intersected with an infinite vertical cylinder
// occur at a vertex, a segment/circle intersection, or at one of the two
// stationary directions on the circle. Horizontal faces also test the centre.
const normal=V(),candidate=V()
function interval(a,b,c,x,z,r){
  const r2=r*r
  let lo=Infinity,hi=-Infinity
  const include=y=>{lo=Math.min(lo,y);hi=Math.max(hi,y)}
  function edge(p,q){
    const px=p.x-x,pz=p.z-z,dx=q.x-p.x,dz=q.z-p.z
    const A=dx*dx+dz*dz,B=dx*px+dz*pz,C=px*px+pz*pz-r2
    if(C<=1e-12)include(p.y)
    const disc=B*B-A*C
    if(A<1e-18||disc<0)return
    for(const sign of [-1,1]){
      const t=(-B+sign*Math.sqrt(disc))/A
      if(t>=0&&t<=1)include(p.y+t*(q.y-p.y))
    }
  }
  edge(a,b);edge(b,c);edge(c,a)
  T.Triangle.getNormal(a,b,c,normal)
  if(Math.abs(normal.y)>1e-12){
    const radial=Math.hypot(normal.x,normal.z)
    const test=(X,Z)=>{
      const y=a.y-(normal.x*(X-a.x)+normal.z*(Z-a.z))/normal.y
      if(T.Triangle.containsPoint(candidate.set(X,y,Z),a,b,c))include(y)
    }
    if(radial>1e-12){
      const f=r/radial
      test(x+normal.x*f,z+normal.z*f);test(x-normal.x*f,z-normal.z*f)
    }else test(x,z)
  }
  return hi>=lo?[lo,hi]:null
}
// One triangle contains the entire footprint, another touches only its rim.
assert.deepEqual(interval(V(-6,-6,-5),V(6,6,-5),V(0,0,6),0,0,1).map(round),[-1,1])
assert.deepEqual(interval(V(.99,1,-2),V(.99,1,2),V(2,1,0),0,0,1),[1,1])
assert.equal(interval(V(1.01,1,-2),V(1.01,1,2),V(2,1,0),0,0,1),null)
function seatSamples(host) {
  if(host.name === 'transfer-wafer') {
    const pads = host.userData.padCenters_mm
    assert.equal(pads?.length,4)
    return pads.map(([x,z])=>[x*MM,z*MM])
  }
  const points = [[0,0]]
  for(const r of [37.5,75,120,144])for(let i=0;i<12;i++){
    const a = i*Math.PI/6
    // Snap mathematical zeros on the seam to the exact axis.
    points.push([Math.cos(a),Math.sin(a)].map(v=>Math.abs(v)<1e-13?0:r*v*MM))
  }
  return points
}

function discReport(scene,objects,id){
  const host=scene.getObjectByName(id)
  assert(host,id)
  const rim=host.getObjectByName('wafer-substrate')
  const face=host.getObjectByName('wafer-face')
  const {x,z,y:top}=face.getWorldPosition(V())
  const bounds=new T.Box3().setFromObject(rim,true)
  const r=(bounds.max.x-bounds.min.x)*.5,bottom=bounds.min.y
  const footprint=new T.Box3(V(x-r,bottom-eps,z-r),V(x+r,100,z+r))
  const axis=V(0,0,1).transformDirection(face.matrixWorld)
  assert(axis.y>1-1e-12,id+' face normal must point upward')
  assert(Math.abs(bounds.max.y-top)<eps,id+' front gap')
  const cap=new T.Box3().setFromObject(face,true)
  for(const k of ['x','z'])for(const end of ['min','max']){
    assert(Math.abs(cap[end][k]-bounds[end][k])<eps,id+' face misaligned with substrate')
  }
  assert(Math.abs(cap.max.y-cap.min.y)<eps,id+' tilted cap')
  assert(Math.abs(2*r/MM-300)<.001,id+' diameter')
  assert(Math.abs((top-bottom)/MM-.775)<.001,id+' thickness')
  let tested=0,inside=0,collisions=0,contacts=0,overhead=Infinity,nearest=''
  const intruders={}
  for(const m of objects){
    if(m===rim||m===face||!new T.Box3().setFromObject(m).intersectsBox(footprint))continue
    eachTriangle(m,(a,b,c)=>{
      if(Math.max(a.y,b.y,c.y)<bottom-eps||
         Math.max(a.x,b.x,c.x)<x-r||Math.min(a.x,b.x,c.x)>x+r||
         Math.max(a.z,b.z,c.z)<z-r||Math.min(a.z,b.z,c.z)>z+r)return
      tested++
      const range=interval(a,b,c,x,z,r)
      if(!range)return
      inside++
      const [lo,hi]=range
      if(hi<=bottom+eps) {
        if(hi>=bottom-eps) contacts++
      }else if(lo<=top+eps){
        const key=groupName(m)
        intruders[key]=(intruders[key]||0)+1
        collisions++
      }else if(lo<overhead){nearest=groupName(m);overhead=lo}
    })
  }
  const seats=objects.filter(m=>m!==rim&&m!==face)
  const seatGap=([a,b])=>{
    const ray=new T.Raycaster(V(x+a,bottom+.001,z+b),V(0,-1,0),0,.015)
    const first=ray.intersectObjects(seats,false)[0]
    return first?bottom-first.point.y:null
  }
  const seatGaps=seatSamples(host).map(seatGap)
  let edge=null
  if(id!=='transfer-wafer'){
    // Sample on each side of the 148.8 mm ceramic land. Keep the inner
    // probe clear of the polygonal rim's <0.08 mm radial discretisation.
    const ringGaps=R=>Array.from({length:12},(_,i)=>{
      const phi=(i+.25)*Math.PI/6
      return seatGap([R*MM*Math.cos(phi),R*MM*Math.sin(phi)])
    })
    const inner=ringGaps(148.5), outer=ringGaps(149.4)
    assert(inner.every(g=>g!==null&&Math.abs(g)<eps),id+' unsupported ceramic rim')
    assert(outer.every(g=>g!==null&&Math.abs(g-1.55*MM)<eps),id+' isolation groove')
    edge={samplesPerRadius:12,innerRadius_mm:148.5,outerRadius_mm:149.4,
      maxInnerGap_mm:mm(Math.max(...inner.map(Math.abs))),
      outerGapRange_mm:[mm(Math.min(...outer)),mm(Math.max(...outer))]}
  }
  const maxSeatGap=Math.max(...seatGaps.map(v=>v==null?Infinity:Math.abs(v)))
  assert(maxSeatGap<eps,id+' has an unseated point')
  assert.equal(collisions,0,id+' intersects '+JSON.stringify(intruders))
  assert(contacts>0,id+' missing support surface')
  return {id,originMachine:xyz(V(x,top,z)),normalMachine:xyz(axis),
    g3Center_mm:toPrescription([x,top,z]).map(round),diameter_mm:mm(2*r),thickness_mm:mm(top-bottom),
    seatSamples:seatGaps.length,maxAbsSeatGap_mm:mm(maxSeatGap),edge,
    candidateTriangles:tested,overlappingFootprint:inside,seatContactTriangles:contacts,
    interferingTriangles:collisions,nearestOverhead:nearest,overheadGap_mm:Number.isFinite(overhead)?mm(overhead-top):null}
}

function podReport(scene,id){
  const pod=scene.getObjectByName(id), solids=[]
  let stack
  pod.traverse(o=>{
    if(!isPhysical(o))return
    if(o.material.name==='FOUP · stored wafers')stack=o
    else solids.push(o)
  })
  assert(stack,id+' stored wafer geometry missing')
  const bb=new T.Box3().setFromObject(stack,true), {x,z}=bb.getCenter(V())
  const r=bb.getSize(V()).x*.5,p=stack.geometry.attributes.position,levels=new Set()
  const v=V()
  for(let i=0;i<p.count;i++)levels.add(v.fromBufferAttribute(p,i).applyMatrix4(stack.matrixWorld).y)
  const heights=[...levels].sort((a,b)=>a-b)
  assert.equal(heights.length,50)
  assert(Math.abs(2*r/MM-300)<.001,id+' stored diameter')
  const slots=Array.from({length:25},(_,i)=>({bottom:heights[2*i],top:heights[2*i+1],quadrants:new Set(),collisions:0}))
  for(const m of solids)eachTriangle(m,(a,b,c)=>{
    if(Math.max(a.y,b.y,c.y)<bb.min.y-eps||Math.min(a.y,b.y,c.y)>bb.max.y+eps)return
    const span=interval(a,b,c,x,z,r)
    if(!span)return
    for(const s of slots){
      if(Math.abs(span[1]-s.bottom)<eps && span[0]>=s.bottom-eps) {
        s.quadrants.add(Number(a.x+b.x+c.x>3*x)+2*Number(a.z+b.z+c.z>3*z))
      }
      if(span[1]>s.bottom+eps&&span[0]<s.top-eps)s.collisions++
    }
  })
  let thicknessError=0,pitchError=0
  for(const [i,s] of slots.entries()){
    assert.equal(s.collisions,0,id+' slot '+i+' interference')
    assert.equal(s.quadrants.size,4,id+' slot '+i+' missing support')
    thicknessError=Math.max(thicknessError,Math.abs((s.top-s.bottom)/MM-.775))
    if(i)pitchError=Math.max(pitchError,Math.abs((s.top-slots[i-1].top)/MM-10))
  }
  assert(thicknessError<.001 && pitchError<.001,id+' geometry tolerance')
  return {id,storedDiscs:slots.length,diameter_mm:mm(2*r),nominalThickness_mm:.775,
    nominalPitch_mm:10,maxThicknessError_mm:round(thicknessError),maxPitchError_mm:round(pitchError),
    fourSupportQuadrants:slots.filter(q=>q.quadrants.size===4).length,
    interferingTriangles:slots.reduce((a,s)=>a+s.collisions,0)}
}
// Recover all three objective windows from actual coplanar triangle caps,
// irrespective of material choice, material batching, or window tessellation.
function metrologyReport(scene,disc){
  const head=scene.getObjectByName('metrology-head')
  const host=scene.getObjectByName('metrology-wafer')
  const origin=host.getObjectByName('wafer-face').getWorldPosition(V())
  const planeY=origin.y+disc.overheadGap_mm*MM
  const points=[]
  head.traverseVisible(obj=>{
    if(!isPhysical(obj))return
    eachTriangle(obj,(a,b,c)=>{
      if(Math.max(Math.abs(a.y-planeY),Math.abs(b.y-planeY),Math.abs(c.y-planeY))>eps)return
      points.push(a.clone(),b.clone(),c.clone())
    })
  })
  points.sort((a,b)=>a.x-b.x)
  const windows=[]
  for(const p of points){
    // The gap between adjacent windows exceeds 40 mm. The triangulated
    // circular rims have less than 7 mm between adjacent x coordinates.
    if(!windows.length || p.x-windows.at(-1).at(-1).x>20*MM)windows.push([])
    windows.at(-1).push(p)
  }
  assert.equal(windows.length,3,'metrology window count')
  return windows.map(g=>{
    const bb=new T.Box3().setFromPoints(g)
    const centre=bb.getCenter(V()), d=bb.getSize(V())
    assert(Math.abs(d.x-d.z)<eps&&d.x>0,'metrology window shape')
    const radius=d.x*.5
    const offset=Math.hypot(centre.x-origin.x,centre.z-origin.z)
    const margin=150*MM-offset-radius
    assert(margin>eps && centre.y>origin.y,'window extends beyond wafer or touches the face')
    return {centreMachine:xyz(centre),diameter_mm:mm(d.x),axisOffset_mm:mm(offset),
      fullWindowEdgeMargin_mm:mm(margin),heightOverWafer_mm:mm(centre.y-origin.y)}
  })
}

// Neighbouring rigid assemblies: exact surface crossings after AABB rejection.
// Tangency at a fastener or a coincident mounting face is not a penetration.
const boxA=new T.Box3(),boxB=new T.Box3(),ray=new T.Ray(),hit=V()
function cuts(p,q,t){
  ray.origin.copy(p)
  const l=ray.direction.subVectors(q,p).length()
  if(l<eps)return false
  ray.direction.divideScalar(l)
  return ray.intersectTriangle(t.a,t.b,t.c,false,hit)&&
    hit.distanceToSquared(p)>eps*eps&&hit.distanceToSquared(p)<(l-eps)**2
}
function triangleList(group,area){
  const out=[],bb=new T.Box3()
  group.traverseVisible(m=>{
    if(!isPhysical(m)||!bb.setFromObject(m).intersectsBox(area))return
    eachTriangle(m,(a,b,c)=>{
      bb.makeEmpty().expandByPoint(a).expandByPoint(b).expandByPoint(c)
      if(bb.intersectsBox(area))out.push({a:a.clone(),b:b.clone(),c:c.clone(),bb:bb.clone()})
    })
  })
  return out.sort((a,b)=>a.bb.min.x-b.bb.min.x)
}
function pairReport(scene,a,b){
  const A=scene.getObjectByName(a),B=scene.getObjectByName(b)
  assert(A&&B,a+' / '+b)
  boxA.setFromObject(A,true);boxB.setFromObject(B,true)
  const d=V()
  for(const k of ['x','y','z'])d[k]=Math.max(0,boxA.min[k]-boxB.max[k],boxB.min[k]-boxA.max[k])
  const aabbLowerBound_mm=mm(d.length())
  const overlap=boxA.clone().intersect(boxB)
  if(overlap.isEmpty())return {a,b,aabbLowerBound_mm,crossing:false}
  const l=triangleList(A,overlap),r=triangleList(B,overlap)
  for(const s of l)for(const t of r){
    if(t.bb.min.x>s.bb.max.x)break
    if(!s.bb.intersectsBox(t.bb))continue
    if(cuts(s.a,s.b,t)||cuts(s.b,s.c,t)||cuts(s.c,s.a,t)||cuts(t.a,t.b,s)||cuts(t.b,t.c,s)||cuts(t.c,t.a,s))
      return {a,b,aabbLowerBound_mm,crossing:true,first:xyz(hit)}
  }
  return {a,b,aabbLowerBound_mm,crossing:false}
}
function carrierReport(scene) {
  const seats=[]
  scene.traverse(o=>{
    if(o.userData.component!=='carrier')return
    const k=o.userData.mirror,id='M'+(k+1)
    const a=o.userData.anchors
    assert.equal(a?.length,3,id+' support count')
    let triangles=0,batches=0,minArea=Infinity
    const cross=V(),edge=V()
    o.traverse(m=>{
      if(!isPhysical(m))return
      batches++
      for(const q of Object.values(m.geometry.attributes))assert(q.array.every(Number.isFinite))
      eachTriangle(m,(p,q,r)=>{
        const area=.5*cross.subVectors(q,p).cross(edge.subVectors(r,p)).lengthSq()**.5/(MM*MM)
        minArea=Math.min(area,minArea)
        triangles++
      })
    })
    assert(triangles>0&&minArea>1e-9,id+' degenerate triangle')
    const box=new T.Box3().setFromObject(o,true)
    const zmin=toPrescription(box.min.toArray())[2]
    assert(zmin>0,id+' extends below the reference image plane')
    const mounted=a.map((p,j)=>{
      const lug=scene.getObjectByName(id+':stem-'+(j+1))
      assert(lug,id+' missing clevis')
      const world=V(...p).applyMatrix4(o.matrixWorld)
      // A transverse ray across the center of the mating land must hit
      // both the receiver top and the strut end at the same axial point.
      const axis=V(0,0,1).transformDirection(o.matrixWorld)
      const nearest=(object,side)=>{
        const ray=new T.Raycaster(world.clone().addScaledVector(axis,side*2*MM),axis.clone().multiplyScalar(-side),0,4*MM)
        return ray.intersectObject(object,true)[0]?.point.distanceTo(world)/MM
      }
      const contact=Math.max(nearest(o,1),nearest(lug,-1))
      assert(contact<.001,id+' disconnected support '+j+' gap '+contact+' mm')
      return {local_mm:p.map(round),axialGap_mm:round(contact)}
    })
    seats.push({id,batches,triangles,minTriangleArea_mm2:round(minArea),lowestZ_mm:round(zmin),anchors:mounted})
  })
  assert.equal(seats.length,6)
  return seats
}

function physical(scene) {
  const objects=[]
  scene.traverseVisible(m=>{
    if(isPhysical(m)){m.material.side=T.DoubleSide;objects.push(m)}
  })
  return objects
}

export function checkWafers(){
  const {root:scene}=instrument()
  scene.updateMatrixWorld(true)
  const objects=physical(scene)
  const names=['exposure-wafer','metrology-wafer','transfer-wafer']
  const discs=names.map(id=>discReport(scene,objects,id))
  for(const [i,d] of discs.entries()){
    assert.equal(d.originMachine[1],i===2?2.82:1.30)
    assert(d.overheadGap_mm>0)
  }
  assert.deepEqual(discs[0].g3Center_mm.map(v=>v||0),[0,0,0])
  const metrology=metrologyReport(scene,discs[1])
  const pods=['load-port-1','load-port-2'].map(id=>podReport(scene,id))
  const pairs=Object.entries({
    'transfer-arm':['load-port-1','load-port-2','handling-cabinet','rear-cooling','frame','projection','stage','shell'],
    'stage':['projection','frame','laser','source','source-services','shell'],
    'metrology-head':['metrology-chuck','exposure-chuck'],
    'stage-base':['exposure-chuck','metrology-chuck','metrology-head'],
    'exposure-chuck':['metrology-chuck'],
    'load-port-1':['load-port-2','handling-cabinet','shell'],
    'load-port-2':['handling-cabinet','shell']
  }).flatMap(([a,ls])=>ls.map(b=>pairReport(scene,a,b)))
  assert.deepEqual(pairs.filter(p=>p.crossing),[])
  const carriers=carrierReport(scene)
  const exploded=[]
  scene.getObjectByName('shell').visible=false
  const open=physical(scene)
  for(let percent=0;percent<=100;percent+=5){
    for(const {id,shift} of parts)scene.getObjectByName(id).position.fromArray(shift).multiplyScalar(percent/100)
    scene.updateMatrixWorld(true)
    const tested=names.map(id=>discReport(scene,open,id))
    exploded.push({percent,interferingTriangles:tested.reduce((v,r)=>v+r.interferingTriangles,0),
      maxAbsSeatGap_mm:Math.max(...tested.map(d=>d.maxAbsSeatGap_mm))})
  }
  return {protocol:'litholab-wafer-check/1',machineUnitsPerMm:MM,
    tolerance_mm:eps/MM,limits:'Static triangle geometry, ideal circular footprints and sampled assembly positions. No swept mechanism, process tolerance or equipment certification.',
    discs,metrology,pods,carriers,pairs,exploded}
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const report=checkWafers()
  if(process.argv.includes('--record'))writeFileSync(new URL('../../tests/assembly/wafer.json',import.meta.url),JSON.stringify(report,null,2)+'\n')
  console.log('PASS',report.discs.length,'active wafers,',report.pods.reduce((n,p)=>n+p.storedDiscs,0),
    'stored wafers,',report.metrology.length,'metrology windows,',report.pairs.length,'assembly pairs,',
    report.carriers.length,'carriers,',
    report.exploded.length,'exploded positions')
}
