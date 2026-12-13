import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const cache = new Map(), materials = new Map()
function reuse(key,gen){
  if(!cache.has(key)) cache.set(key,gen())
  return cache.get(key)
}
export function mat(color,metalness=.24,roughness=.39){
  const k=[color,metalness,roughness].join(':')
  if(!materials.has(k)) materials.set(k,new T.MeshStandardMaterial({color,metalness,roughness}))
  return materials.get(k)
}
export function group(parent,x=0,y=0,z=0) {
  const g=new T.Group()
  g.position.set(x,y,z);parent.add(g);return g
}
export function mesh(parent,material,x,y,z,geometry){
  const obj=new T.Mesh(geometry,material)
  obj.position.set(x,y,z);parent.add(obj);return obj
}
export function box(p,m,x,y,z,w,h,d,r=0){
  const g=r?reuse(['r',w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,1,r)):reuse('box',()=>new T.BoxGeometry())
  const o=mesh(p,m,x,y,z,g)
  if(!r) o.scale.set(w,h,d)
  return o
}
export function cyl(p,m,x,y,z,r,h,n=40,top=r){
  const g=reuse(['cyl',n,top/r].join(),()=>new T.CylinderGeometry(top/r,1,1,n))
  const obj=mesh(p,m,x,y,z,g)
  obj.scale.set(r,h,r)
  return obj
}
export function ring(p,m,x,y,z,r,tube){
  const g=reuse(['ring',r,tube].join(),()=>new T.TorusGeometry(r,tube,8,r>.4?64:32))
  const o=mesh(p,m,x,y,z,g)
  o.rotation.x=Math.PI/2
  return o
}
export function pipe(p,m,pts,r){
  const a=pts.map(v=>v.isVector3?v:new T.Vector3(...v))
  const c=new T.CatmullRomCurve3(a)
  return mesh(p,m,0,0,0,new T.TubeGeometry(c,Math.max(12,pts.length*4),r,8,false))
}
export function canvasTex(w,h,draw){
  const c=document.createElement('canvas'); c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return t
}
// Bake relative transforms only within a movable module. Indexed surfaces
// share vertices and a material per batch, while moving parts stay separate.
export function bake(part){
  part.updateWorldMatrix(true,true)
  const inv=part.matrixWorld.clone().invert(), sets=new Map()
  part.traverseVisible(o=>{
    if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.userData.dynamic)return
    const key=o.material
    if(!sets.has(key)) sets.set(key,[])
    sets.get(key).push(o)
  })
  for(const [m,items] of sets){
    if(items.length<2)continue
    let n=0,k=0
    for(const {geometry:g} of items){n+=g.attributes.position.count;k+=g.index?g.index.count:g.attributes.position.count}
    const ps=new Float32Array(n*3), ns=new Float32Array(n*3), uv=new Float32Array(n*2), ids=n>65535?new Uint32Array(k):new Uint16Array(k)
    const v=new T.Vector3(), M=new T.Matrix4(), N=new T.Matrix3()
    n=k=0
    for(const o of items){
      const g=o.geometry
      M.multiplyMatrices(inv,o.matrixWorld)
      N.getNormalMatrix(M)
      if(!g.attributes.normal)g.computeVertexNormals()
      let sz=g.attributes.position.count
      for(let i=0;i<sz;i++){
        v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(M).toArray(ps,(n+i)*3)
        v.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(N).toArray(ns,(n+i)*3)
        if(g.attributes.uv){uv[(n+i)*2]=g.attributes.uv.getX(i);uv[(n+i)*2+1]=g.attributes.uv.getY(i)}
      }
      for(let i=0,len=g.index?g.index.count:sz;i<len;i++) ids[k++]=n+(g.index?g.index.getX(i):i)
      n+=sz; o.removeFromParent()
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(ps,3));g.setAttribute('normal',new T.BufferAttribute(ns,3))
    g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(new T.BufferAttribute(ids,1))
    mesh(part,m,0,0,0,g)
  }
  part.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}})
}
export function releaseCache(){cache.clear();materials.clear()}
