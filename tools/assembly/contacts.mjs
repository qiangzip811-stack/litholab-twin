// Robust pair filtering for baked meshes. BVH gives overlapping leaves.
// Test true separating axes, including in-plane axes of coplanar faces.
// This extra step is important for the rim and backing on a common plane.
import * as T from 'three'
import {toMachine} from '../../src/model/register.js'
import {boxGap} from './clearance.mjs'

const I=new T.Matrix4()
const ea=[new T.Vector3(),new T.Vector3(),new T.Vector3()],eb=ea.map(()=>new T.Vector3())
const na=new T.Vector3(),nb=new T.Vector3(),axis=new T.Vector3()
const d1=new T.Vector3(),d2=new T.Vector3(),d3=new T.Vector3()
const tol=1e-7
function separates(a,b,n){
  const size=n.length()
  if(size<1e-12)return false
  const x=n.dot(ea[0]),y=-n.dot(ea[2])
  const i=n.dot(d1),j=n.dot(d2),k=n.dot(d3)
  return Math.max(0,x,y)<Math.min(i,j,k)-tol*size||Math.max(i,j,k)<Math.min(0,x,y)-tol*size
}
export function sat(a,b){
  d1.subVectors(b.a,a.a);d2.subVectors(b.b,a.a);d3.subVectors(b.c,a.a)
  ea[0].subVectors(a.b,a.a);ea[1].subVectors(a.c,a.b);ea[2].subVectors(a.a,a.c)
  eb[0].subVectors(b.b,b.a);eb[1].subVectors(b.c,b.b);eb[2].subVectors(b.a,b.c)
  na.crossVectors(ea[0],ea[1]);nb.crossVectors(eb[0],eb[1])
  if(na.lengthSq()<1e-24||nb.lengthSq()<1e-24)return false
  if(separates(a,b,na)||separates(a,b,nb))return false
  for(let i=0;i<3;i++){
    if(separates(a,b,axis.crossVectors(na,ea[i])))return false
    if(separates(a,b,axis.crossVectors(nb,eb[i])))return false
    for(let j=0;j<3;j++)if(separates(a,b,axis.crossVectors(ea[i],eb[j])))return false
  }
  return true
}
function kind(a,b,p,stations){
  const rod=[a,b].find(t=>/^M[1-6]:strut-[1-3]$/.test(t))
  if(rod&&[a,b].includes('投影物镜计量框架')){
    const mount=stations?.[Number(rod[1])-1]?.[Number(rod.at(-1))-1]
    if(mount&&Math.hypot(...p.map((x,j)=>x-mount[j]))<.066)return 'frame-endpoint'
  }
  const tags=[a,b],has=t=>tags.includes(t)
  const ma=a.match(/^M[1-6]:/)?.[0],mb=b.match(/^M[1-6]:/)?.[0]
  if(ma&&ma===mb){
    const stem=tags.find(t=>t.includes(':stem-')),rod=tags.find(t=>t.includes(':strut-'))
    if(stem&&tags.some(t=>t.endsWith(':carrier')))return 'base-joint'
    if(rod&&stem&&rod.at(-1)===stem.at(-1))return 'hinge-joint'
    if(rod&&tags.some(t=>t.endsWith(':bearing-rail')))return 'strut-seat'
  }
  if(has('投影物镜计量框架')&&tags.some(t=>t.endsWith(':bearing-rail')))return 'frame-joint'
  if(has('source')&&has('frame')&&Math.abs(p[1]-1.131)<.00005&&Math.abs(p[0]+4.145)<.205&&Math.abs(Math.abs(p[2])-1.229)<.074)return 'collector-seat'
  if(has('source')&&has('laser')&&p[0]>=-5.012&&p[0]<=-4.789&&Math.hypot(p[1]-2.9,p[2])<=.235)return 'laser-port'
  if(has('frame')&&has('mask')&&Math.abs(Math.abs(p[0])-1.799)<.14&&p[1]>5.85&&p[1]<6.1&&p[2]<-.84)return 'frame-seat'
  if(has('frame')&&has('投影物镜计量框架')&&p[2]<-1.32&&p[2]>-1.46&&
    (Math.abs(p[1]-3.62)<.09||Math.abs(p[1]-5.42)<.09)&&
    (Math.abs(p[0]+.298)<.09||Math.abs(p[0]-1.306)<.09))return 'frame-seat'
  if(has('frame')&&tags.some(t=>t.startsWith('handler / load-port-'))&&p[1]<=.583)return 'floor-seat'
  if(has('handler / transfer-wafer')&&has('handler / transfer-arm'))return 'wafer-handling'
  if(tags.some(t=>t==='stage / exposure-wafer')&&has('stage / exposure-chuck')||
     tags.some(t=>t==='stage / metrology-wafer')&&has('stage / metrology-chuck'))return 'wafer-seat'
  return 'inspect'
}
function compact(p){return p.map(v=>Math.round(v*1e6)/1e6)}
function witness(a,b,line){
  const q0=new T.Vector3(),q1=new T.Vector3()
  if(a.intersectsTriangle(b,line,true)&&line.start.distanceToSquared(line.end)>1e-17){
    const p=line.getCenter(new T.Vector3())
    if(a.closestPointToPoint(p,q0).distanceTo(p)<1e-6&&b.closestPointToPoint(p,q1).distanceTo(p)<1e-6)return p
  }
  const pt=new T.Vector3(),q=new T.Vector3(),r=new T.Vector3(),edge=new T.Line3()
  let best=Infinity
  for(const [x,y] of [[a,b],[b,a]])for(let i=0;i<3;i++){
    edge.set(y.points[i],y.points[(i+1)%3])
    const d=x.closestPointToSegment(edge,q,r)
    if(d<best){best=d;pt.copy(q)}
    if(d<1e-9)return pt
  }
  return pt
}
export function contacts(objects,stations){
  const rows=[]
  let pairCount=0,broadPhase=0
  const line=new T.Line3()
  for(let i=0;i<objects.length;i++)for(let j=0;j<i;j++){
    const a=objects[j],b=objects[i]
    pairCount++
    if(boxGap(a.box,b.box)>tol)continue
    broadPhase++
    const key=new Map()
    a.bvh.bvhcast(b.bvh,I,{intersectsTriangles:(x,y)=>{
      if(!sat(x,y))return false
      const p=toMachine(witness(x,y,line).toArray()),role=kind(a.tag,b.tag,p,stations)
      const prev=key.get(role)??{a:a.tag,b:b.tag,role,count:0,example:compact(p),min:p.slice(),max:p.slice()}
      if(role==='strut-seat'){
        const rod=[a.tag,b.tag].find(t=>t.includes(':strut-'))
        const station=stations?.[Number(rod[1])-1]?.[Number(rod.at(-1))-1]
        if(station){
          const distance=Math.hypot(...station.map((v,k)=>p[k]-v))
          if((prev.farthestFromStation??-1)<distance){
            prev.farthestFromStation=distance
            prev.farthestExample=compact(p)
            prev.station=station.slice()
          }
        }
      }
      for(let k=0;k<3;k++){prev.min[k]=Math.min(prev.min[k],p[k]);prev.max[k]=Math.max(prev.max[k],p[k])}
      prev.count++;key.set(role,prev)
      return false
    }})
    for(const v of key.values())rows.push({...v,min:compact(v.min),max:compact(v.max)})
  }
  return {pairCount,broadPhase,contacts:rows.filter(v=>v.role!=='inspect'),issues:rows.filter(v=>v.role==='inspect')}
}
