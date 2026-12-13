// A single rigid, right-handed map for the complete instrument.
// +X_G3 => -Z_machine, +Y_G3 => -X_machine, +Z_G3 => +Y_machine.
// Uniform scale fits the research object and wafer reference planes.
import {objectPlane,trace} from '../rays/index.js'
export const origin=[.58,1.3,0]
export const nominal=trace(null,1)
export const MM=(5.565-origin[1])/nominal.points[0][2]
export const orient=([x,y,z])=>[-y,z,-x]
export const toMachine=p=>orient(p).map((v,k)=>origin[k]+v*MM)
export const toPrescription=([x,y,z])=>[(origin[2]-z)/MM,(origin[0]-x)/MM,(y-origin[1])/MM]
export const chief=nominal.points.map(toMachine)
export const maskCenter=toMachine(objectPlane.center_mm)
export const maskNormal=orient(objectPlane.rotation.map(r=>r[2]))
// Incoming direction derived by reflecting the outgoing ray about the physical mask normal.
export function incidentOnMask(object,hit){
 const d=hit.map((x,i)=>x-object[i]),c=d.reduce((s,x,i)=>s+x*maskNormal[i],0)
 const nn=d.map((x,i)=>x-2*c*maskNormal[i])
 return nn.map(x=>x/Math.hypot(...nn))
}
export function upstreamPath(points=chief){
 const [mask,m1]=points,inc=incidentOnMask(mask,m1),t=(mask[1]-4.45)/inc[1]
 const pupil=mask.map((v,k)=>v-t*inc[k])
 return [[-2.2,2.9,0],[-1.16,3.14,0],[-1.535,5.035,-.16],pupil,...points]
}
export function setTransform(node,pose){
 const r=pose.rotation,[a,b,c]=[0,1,2].map(i=>orient(r.map(row=>row[i])))
 const matrix=node.matrix.clone().set(a[0],b[0],c[0],0,a[1],b[1],c[1],0,a[2],b[2],c[2],0,0,0,0,1)
 node.scale.setScalar(MM)
 node.quaternion.setFromRotationMatrix(matrix)
 node.position.fromArray(toMachine(pose.center_mm))
 node.updateMatrix()
}
