// CPU geometry in a single right-handed coordinate system. Caller chooses
// the unit but all length thresholds must use the same unit as positions.
import {BufferGeometry,BufferAttribute,DoubleSide,Matrix4,Box3,Line3,Ray,Vector3} from 'three'
import {MeshBVH} from 'three-mesh-bvh'

export const V=p=>new Vector3(...p)
const I=new Matrix4()
export function sourceMesh(points,indices,tag=''){
  const geom=new BufferGeometry()
  geom.setAttribute('position',new BufferAttribute(Float64Array.from(points),3))
  if(indices)geom.setIndex(new BufferAttribute(Uint32Array.from(indices),1))
  return prepare(geom,tag)
}
export function prepare(geom,tag=''){
  geom.computeBoundingBox()
  geom.boundsTree=new MeshBVH(geom,{maxLeafTris:8})
  return {geom,bvh:geom.boundsTree,tag,box:geom.boundingBox,triangles:geom.index.count/3}
}
export function relation(a,b,threshold=Infinity){
  const x={},y={}
  if(!(boxGap(a.box,b.box)<threshold))return null
  const result=a.bvh.closestPointToGeometry(b.geom,I,x,y,0.00000001,threshold)
  if(!result||result.distance>threshold)return null
  return {a:a.tag,b:b.tag,mm:result.distance,p:x.point.toArray(),q:y.point.toArray()}
}
export function boxGap(a,b){
  const d=(x,y,z,w)=>Math.max(0,z-y,x-w)
  return Math.hypot(d(a.min.x,a.max.x,b.min.x,b.max.x),d(a.min.y,a.max.y,b.min.y,b.max.y),d(a.min.z,a.max.z,b.min.z,b.max.z))
}
export function crossing(a,b){
  return a.box.intersectsBox(b.box)&&a.bvh.intersectsGeometry(b.geom,I)
}

export function probe(p,q){
  const start=V(p),end=V(q),segment=new Line3(start,end)
  const d=end.clone().sub(start),length=d.length()
  if(length<1e-12)throw new Error('Degenerate optical segment')
  const ray=new Ray(start,d.multiplyScalar(1/length))
  const min=start.clone().min(end),max=start.clone().max(end)
  const expand=new Box3()
  function near(box,margin){
    if(margin===Infinity)return true
    if(box.max.x+margin<min.x||box.min.x-margin>max.x||
       box.max.y+margin<min.y||box.min.y-margin>max.y||
       box.max.z+margin<min.z||box.min.z-margin>max.z)return false
    expand.copy(box).expandByScalar(margin+1e-8)
    return ray.intersectsBox(expand)
  }
  function hit(mesh,trimStart=0,trimEnd=0){
    if(!near(mesh.box,0))return null
    return mesh.bvh.raycastFirst(ray,DoubleSide,trimStart,length-trimEnd)
  }
  function gap(mesh,limit=Infinity){
    if(!near(mesh.box,limit))return null
    // closestPointToSegment only checks edges and endpoints. Test interior
    // piercings first to avoid missing a perpendicular hit far from an edge.
    const cross=hit(mesh)
    if(cross)return {mm:0,object:cross.point.toArray(),path:cross.point.toArray()}
    let best=limit,found=null
    const a=new Vector3(),b=new Vector3()
    mesh.bvh.shapecast({
      intersectsBounds:box=>near(box,best),
      intersectsTriangle:tri=>{
        const d=tri.closestPointToSegment(segment,a,b)
        if(d<best){best=d;found={mm:d,object:a.toArray(),path:b.toArray()}}
        return d===0
      }
    })
    return found
  }
  return {start,end,ray,length,segment,near,hit,gap}
}
