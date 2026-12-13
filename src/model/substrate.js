import * as T from 'three'
import {geometry,surfaceAt} from '../rays/geometry.js'
import {ramp} from '../palettes.js'

/** One optical surface per physical cell. Native FE nodes are a subset of
 * the tessellation. The smooth reference is evaluated analytically, never
 * interpolated from a round display mirror. Thermal motion is Q1 in (s,y).
 * All material coordinates and vertex positions in this file are local mm.
 */
export function opticalBlank(cell,k,h){
 const g=geometry[k],steps=5,[ny,nx]=g.grid,U=(nx-1)*steps+1,V=(ny-1)*steps+1,count=U*V
 const root=h.group(cell);root.name=g.id+':glass'
 const field=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})
 const steel=new T.MeshStandardMaterial({color:0x9eb2c5,metalness:.73,roughness:.255,side:T.DoubleSide})
 const mirror=new T.MeshPhysicalMaterial({name:g.id+' · EUV multilayer',color:0xc8e2f1,metalness:.9,roughness:.123,clearcoat:.38,clearcoatRoughness:.075,envMapIntensity:1.37,side:T.DoubleSide})
 const points=new Float64Array(count*3),coldNormals=new Float64Array(count*3),weights=new Float32Array(count*4),ids=new Uint16Array(count*4)
 const positions=new T.BufferAttribute(new Float32Array(count*3),3)
 const normals=new T.BufferAttribute(new Float32Array(count*3),3)
 const colors=new T.BufferAttribute(new Float32Array(count*3),3)
 positions.setUsage(T.DynamicDrawUsage);colors.setUsage(T.DynamicDrawUsage)
 const faces=[],lines=[],backData=new Float32Array(count*3),matPoint=new Uint16Array(count)
 const orig=new T.BufferGeometry()
 for(let j=0;j<V;j++)for(let i=0;i<U;i++){
  const r=j*U+i,col=Math.min(nx-2,Math.floor(i/steps)),row=Math.min(ny-2,Math.floor(j/steps))
  const u=i/steps-col,v=j/steps-row,s=i*2/(U-1)-1
  const y=g.y_mm[row]*(1-v)+g.y_mm[row+1]*v
  const x=s*(g.width_mm[row]*(1-v)+g.width_mm[row+1]*v)
  const [z,dx,dy]=surfaceAt(k,x,y)
  const a=row*nx+col,den=Math.hypot(1,dx,dy)
  ids.set([a,a+1,a+nx,a+nx+1],4*r)
  weights.set([(1-u)*(1-v),u*(1-v),(1-u)*v,u*v],r*4)
  matPoint[r]=Math.round(j/steps)*nx+Math.round(i/steps)
  points.set([x,y,z],3*r);coldNormals.set([-dx/den,-dy/den,1/den],3*r)
  backData.set([x,y,z+g.thickness_mm],3*r)
  if(i+1<U&&j+1<V)faces.push(r,r+U,r+1,r+1,r+U,r+U+1)
  if(j%steps===0&&i+1<U)lines.push(r,r+1)
  if(i%steps===0&&j+1<V)lines.push(r,r+U)
 }
 const surf=new T.BufferGeometry()
 surf.setAttribute('position',positions);surf.setAttribute('normal',normals)
 surf.setIndex(faces);surf.setAttribute('color',colors)
 const face=new T.Mesh(surf,mirror);face.userData={dynamic:true,optic:k,nodeMap:matPoint}
 face.name=g.id+':optical-surface';face.castShadow=true;face.receiveShadow=true;root.add(face)
 const back=new T.BufferGeometry()
 back.setAttribute('position',new T.BufferAttribute(backData,3));back.setIndex(faces.slice().reverse());back.computeVertexNormals()
 const rear=new T.Mesh(back,steel);rear.name=g.id+':back';root.add(rear)
 const per=[]
 for(let i=0;i<U-1;i++)per.push(i)
 for(let j=0;j<V-1;j++)per.push(j*U+U-1)
 for(let i=U-1;i>0;i--)per.push((V-1)*U+i)
 for(let j=V-1;j>0;j--)per.push(j*U)
 const wallData=new T.BufferAttribute(new Float32Array(per.length*2*3),3).setUsage(T.DynamicDrawUsage),sides=[]
 for(let j=0;j<per.length;j++){
  const a=j*2,b=(a+2)%(per.length*2),i=per[j]
  sides.push(a,b,a+1,b,b+1,a+1)
  wallData.setXYZ(a+1,backData[i*3],backData[i*3+1],backData[i*3+2])
 }
 const sideGeo=new T.BufferGeometry()
 sideGeo.setIndex(sides);sideGeo.setAttribute('position',wallData)
 const rim=new T.Mesh(sideGeo,steel);rim.name=g.id+':edge';root.add(rim)
 const gridGeo=new T.BufferGeometry()
 gridGeo.setAttribute('position',positions);gridGeo.setIndex(lines)
 orig.setAttribute('position',new T.BufferAttribute(Float32Array.from(points),3));orig.setIndex(lines)
 const opticsLayer=h.group(cell);opticsLayer.name=g.id+':annotations';opticsLayer.userData.annotation=true
 const wire=new T.LineSegments(gridGeo,new T.LineBasicMaterial({color:0x142c55,opacity:.32,transparent:true,depthWrite:false}))
 const ghost=new T.LineSegments(orig,new T.LineBasicMaterial({color:0x16335c,opacity:.25,transparent:true,depthWrite:false,depthTest:false}))
 wire.renderOrder=3;ghost.renderOrder=5
 opticsLayer.add(wire,ghost)
 const tmp=new T.Color()
 const blend=(array,idx,stride,offset)=>{
  let val=0
  for(let r=4*idx;r<idx*4+4;r++){
   const weight=weights[r]
   if(weight===0)continue
   const a=array[ids[r]*stride+offset]
   if(!Number.isFinite(a))return null
   val+=weight*a
  }
  return val
 }
 function vertex(node,index=positions){
   const x=node%nx,y=Math.floor(node/nx),j=y*steps*U+x*steps
   return new T.Vector3().fromBufferAttribute(index,j)
 }
 function update(m,options={}){
   const {spec,wireframe=false,reference=false,amplify=1}=options
   const data=spec?.values
   const displace=spec?.raw&&amplify!==1?spec.raw:m?.normal_nm
   const xyz=amplify===1?m?.xyz_displacement_nm:null
   face.material=data?field:mirror
   wire.visible=!!wireframe;ghost.visible=!!reference&&amplify>1
   for(let i=0;i<count;i++){
    const j=i*3
    const dz=xyz||!displace?0:(blend(displace,i,1,0)??0)*1e-6*amplify
    for(let c=0;c<3;c++){
      positions.array[j+c]=points[j+c]+(xyz?1e-6*(blend(xyz,i,3,c)??0):coldNormals[j+c]*dz)
      normals.array[j+c]=-coldNormals[j+c]
    }
    if(data){
     const rgb=ramp(spec.layerColor,blend(data,i,1,0),spec.span)
     tmp.setRGB(rgb[0]/255,rgb[1]/255,rgb[2]/255,T.SRGBColorSpace).toArray(colors.array,j)
    }
   }
   for(const [i,node] of per.entries()){
     wallData.setXYZ(i*2,positions.getX(node),positions.getY(node),positions.getZ(node))
   }
   positions.needsUpdate=normals.needsUpdate=wallData.needsUpdate=true
   if(data)colors.needsUpdate=true
   if(amplify>1)surf.computeVertexNormals()
   surf.computeBoundingSphere();gridGeo.boundingSphere=surf.boundingSphere;sideGeo.computeVertexNormals();sideGeo.computeBoundingSphere()
 }
 update(null)
 const center=new T.Vector3(),bb=new T.Box3().setFromBufferAttribute(positions)
 bb.getCenter(center)
 return {g,root,face,rear,rim,vertex,center,grid:wire,ghost,annotations:opticsLayer,base:points,subdivisions:steps,bounds:bb,update}
}
