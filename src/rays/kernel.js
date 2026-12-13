import {
  aperture, surfaceAt, add, sub, mul, dot, cross, norm, unit, mv, pointWorld, pointLocal
} from './geometry.js'

const FRONT_TOL_MM=5e-11
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function onPlane(plane,origin,direction){
  const p=pointLocal(plane,origin), d=mv(plane.inverse,direction)
  if(Math.abs(d[2])<1e-12)throw new RangeError('光线与参考面近乎平行')
  const length=-p[2]/d[2], local=add(p,mul(d,length))
  return {local,length,point:pointWorld(plane,local)}
}

export function stopHit(p,d){
  const hit=onPlane(aperture,p,d)
  const [x,y]=hit.local, ring=aperture.polygon
  let open=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const a=ring[i], b=ring[j]
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])open=!open
  }
  return {...hit,open}
}

function lower(rows,value){
  let i=0,j=rows.length-1
  while(j-i>1){
    const k=(i+j)>>1
    if(rows[k]<=value)i=k
    else j=k
  }
  return i
}

// Q1 material coordinates are (s,y), with physical x=s*w(y). At interior
// element boundaries use the positive side, matching the archived verifier.
export function locateCell(g,x,y){
  const yy=g.y_mm,w=g.width_mm, nx=g.grid[1]
  const j=lower(yy,y),dy=yy[j+1]-yy[j], fy=(y-yy[j])/dy
  const dw=w[j+1]-w[j], width=w[j]+dw*fy
  const s=x/width, i=lower(g.s,s), ds=g.s[i+1]-g.s[i], fx=(s-g.s[i])/ds
  return {offset:j*nx+i,nx,fx,fy,s,dw,dy,dx:width*ds,
    gap:Math.min(width-Math.abs(x),y-yy[0],yy[yy.length-1]-y)}
}

function sampleAt(index,g,u,x,y){
  const [z,sx,sy]=surfaceAt(index,x,y)
  const v=[x,y,z], tx=[1,0,sx], ty=[0,1,sy]
  const cell=locateCell(g,x,y)
  if(u){
    const {offset,nx,fx,fy,dx,dy,s,dw}=cell
    for(let k=0;k<3;k++){
      const l=3*offset+k,h=l+3*nx
      const a=u[l], ab=u[l+3]-a, c=u[h], cd=u[h+3]-c
      const bottom=a+fx*ab, across=c+fx*cd-bottom
      const ux=(ab+fy*(cd-ab))/dx
      // d/dy at fixed physical x includes the taper of the blank.
      v[k]+=(bottom+fy*across)*1e-6
      tx[k]+=ux*1e-6
      ty[k]+=(across-s*dw*ux)/dy*1e-6
    }
  }
  return {v,tx,ty,normal:cross(tx,ty),cell}
}

function coldSeed(index,p,d){
  if(Math.abs(d[2])<1e-12)throw new RangeError('光线与局部基面近乎平行')
  let length=-p[2]/d[2]
  for(let i=0;i<24;i++){
    const x=p[0]+length*d[0], y=p[1]+length*d[1]
    const [z,zx,zy]=surfaceAt(index,x,y)
    const step=(p[2]+length*d[2]-z)/(d[2]-zx*d[0]-zy*d[1])
    length-=clamp(step,-100,100)
    if(Math.abs(step)<=1e-10)break
  }
  return [p[0]+length*d[0],p[1]+length*d[1],length]
}

// Solve for material (x,y) and physical ray distance simultaneously. In the
// thermally displaced case all three components of U enter both tangents.
export function bounce(index,ctx,origin,direction,seed=null){
  const g=ctx.surfaces[index], u=ctx.motion?.[index]
  const p=pointLocal(g,origin), d=mv(g.inverse,direction)
  let [x,y,length]=seed||coldSeed(index,p,d)
  for(let iter=0;iter<10;iter++){
    const s=sampleAt(index,g,u,x,y)
    const r=sub(s.v,add(p,mul(d,length)))
    const err=norm(r)
    if(err<=FRONT_TOL_MM){
      if(!(length>0))throw new RangeError(g.id+' 反射点落在线段反向')
      const n=unit(s.normal), cos=dot(d,n)
      const out=mv(g.rotation,sub(d,mul(n,2*cos)))
      return {id:g.id,local_mm:[x,y],surface_mm:s.v,point:pointWorld(g,s.v),normal:mv(g.rotation,n),
        signedCos:cos,direction:out,length_mm:length,cell:s.cell,gap_mm:s.cell.gap,error_mm:err}
    }
    const den=dot(s.normal,d), det=s.normal[2]
    if(Math.abs(den)<1e-13||Math.abs(det)<1e-13)break
    const dt=dot(s.normal,r)/den
    const rx=dt*d[0]-r[0], ry=dt*d[1]-r[1]
    x+=(s.ty[1]*rx-s.ty[0]*ry)/det
    y+=(s.tx[0]*ry-s.tx[1]*rx)/det
    length+=dt
  }
  throw new RangeError(g.id+' 热态曲面求交未收敛')
}
