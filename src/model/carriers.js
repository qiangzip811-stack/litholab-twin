import * as T from 'three'
import * as h from '../../tour/src/geo.js'
import { geometry, surfaceAt } from '../rays/geometry.js'

// All dimensions are in the local, right-handed G3 frame (mm). The front
// surface is supplied by the optical model. These machined parts are an
// illustrative housing. Their dimensions are not a hardware specification.
const Y = new T.Vector3(0, 1, 0)
const tau = 2 * Math.PI
const halfPi = Math.PI / 2
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x))
function smooth(a, b, value) {
  const u = clamp((value - a) / (b - a), 0, 1)
  return u * u * (3 - 2 * u)
}
function materials() {
  return {
    alloy: h.mat(0xc2cdd5, .69, .32),
    silver: h.mat(0xdce2e6, .82, .22),
    steel: h.mat(0x617a8d, .72, .28),
    graphite: h.mat(0x243345, .38, .48),
    black: h.mat(0x101f2c, .33, .44),
    copper: h.mat(0xc77841, .67, .32),
    gold: h.mat(0xedb965, .74, .26),
    blue: h.mat(0x2058a0, .46, .25)
  }
}

// x coordinates of the lower pair of rear support sites in the G3 sensor
// model. The upper site lies on x = 0. The y locations follow the blank.
const padX = [72.0705605866,94.4566062457,37.4556393639,44.2768030480,83.2899730863,99.0270007603]
const rimWidth = [21.6,24,19.5,19,21,23]
const fittingHeight = [41,49,48,44,42,51]
const fittingRadius = [14.1,16.6,13.6,14.1,14.4,16.8]

function profileFor(k) {
  const blank = geometry[k], t = blank.thickness_mm
  const ys = blank.y_mm, widths = blank.width_mm
  const ymin = ys[0], ymax = ys[ys.length-1], c = (ymin + ymax) / 2
  const span = ymax-ymin
  const sag = (x,y) => surfaceAt(k,x,y)[0]
  // Thin the negative-y edge beside the return cone and the two grazing
  // segments. M5 additionally needs a low-profile rear plate above the wafer.
  function flange(x,y) {
    if (k < 3) return rimWidth[k]
    const f = Math.max(smooth(13,106,y-ymin), smooth(60,152,Math.abs(x)))
    return 2.7 + (rimWidth[k]-2.7)*f
  }
  const depth = y => k===4 ? .42+.58*smooth(12,116,y-ymin) : 1
  const z = (x,y,seat) => sag(x,y) + (seat>t ? t+(seat-t)*depth(y) : seat)
  function width(y) {
    let j = 0
    while (j < ys.length-2 && ys[j+1]<y) j++
    return T.MathUtils.lerp(widths[j],widths[j+1],clamp((y-ys[j])/(ys[j+1]-ys[j]),0,1))
  }
  // Preserve the outline bends from every native Q1 row. Radial offsets
  // keep all nested profiles outside the optical blank, even at clipped ends.
  const outline = ys.map((y,j)=>[widths[j],y])
  outline.push(...ys.map((y,j)=>[-widths[j],y]).reverse(),outline[0])
  const knots = [0]
  for (let j=1; j<outline.length; j++) {
    const a=outline[j-1], b=outline[j]
    knots.push(knots[j-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))
  }
  const length = knots[knots.length-1]
  function at(d) {
    d = clamp(d,0,length)
    let j=0
    while(j<knots.length-2 && d>knots[j+1]) j++
    const a=outline[j], b=outline[j+1], u=(d-knots[j])/(knots[j+1]-knots[j])
    const x=T.MathUtils.lerp(a[0],b[0],u), y=T.MathUtils.lerp(a[1],b[1],u)
    const radius=Math.hypot(x,y-c), w=flange(x,y)
    const dx=x/radius,dy=(y-c)/radius
    const nx=(b[1]-a[1])/(knots[j+1]-knots[j]), ny=(a[0]-b[0])/(knots[j+1]-knots[j])
    const point=(v,seat)=>{
      const r=.92+v*w, px=x+r*dx, py=y+r*dy
      return [px,py,z(px,py,seat)]
    }
    return {point,width:w*Math.max(0,nx*dx+ny*dy),d}
  }
  function chain(start=0,end=length) {
    const path=[at(start)]
    for(let j=1;j<knots.length;j++){
      const left=Math.max(start,knots[j-1]), right=Math.min(end,knots[j])
      if(right-left<1e-6)continue
      const n=Math.ceil((right-left)/21)
      for(let i=1;i<=n;i++)path.push(at(left+(right-left)*i/n))
    }
    return path
  }
  return {blank,k,t,ys,widths,c,span,ymin,ymax,sag,z,depth,width,length,at,chain}
}

function indexed(root, material, ps, ix) {
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(ps,3))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,material)
  root.add(mesh)
  return mesh
}

// Sweep a closed tool profile along the freeform perimeter. Duplicate the
// profile creases for crisp machined highlights. Open sectors receive caps.
function rail(root,m,path,section,capped=false) {
  const ps=[],ix=[],n=path.length
  const rings = section.map(([r,d])=>path.map(p=>p.point(r,d)))
  for(let k=0;k<section.length;k++){
    const left=rings[k],right=rings[(k+1)%rings.length],base=ps.length/3
    for(let j=0;j<n;j++){
      ps.push(...left[j],...right[j])
      if(j+1<n){
        const p=base+2*j
        ix.push(p,p+2,p+3,p,p+3,p+1)
      }
    }
  }
  if(capped)for(const j of [0,n-1]){
    const a=ps.length/3
    for(const ring of rings)ps.push(...ring[j])
    for(let i=1;i<rings.length-1;i++){
      if(!j)ix.push(a,a+i,a+i+1)
      else ix.push(a,a+i+1,a+i)
    }
  }
  indexed(root,m,ps,ix)
}

function shaft(g,m,p,q,r,n=10,top=r) {
  const a=new T.Vector3(...p), b=new T.Vector3(...q)
  const len=a.distanceTo(b), mid=a.clone().lerp(b,.5)
  const o=h.cyl(g,m,mid.x,mid.y,mid.z,r,len,n,top)
  o.quaternion.setFromUnitVectors(Y,b.sub(a).normalize())
  return o
}
function disc(g,m,x,y,z0,z1,r,n=22,top=r) {
  const d=h.cyl(g,m,x,y,(z0+z1)*.5,r,z1-z0,n,top)
  d.rotation.x=halfPi
  return d
}
function screw(g,m,x,y,z,r,axis) {
  const point = t => [x+axis.x*t*r,y+axis.y*t*r,z+axis.z*t*r]
  shaft(g,m.steel,point(-.16),point(.28),r,10,.92*r)
  shaft(g,m.black,point(.26),point(.315),r*.50,6)
}

function perimeter(g,b,m){
  const {k,t}=b
  const path=b.chain()
  const strip=(mat,s)=>rail(g,mat,path,s)
  // Black optical isolation gasket, turned chrome step, copper trim, recessed
  // graphite body, machined flange, and the rear clamping band.
  strip(m.black,[[0,2.25],[.35,2.25],[.35,t+2.4],[0,t+2.4]])
  strip(m.silver,[[.016,1.9],[.034,1.46],[.102,1.46],[.124,2.2],[.124,2.53],[.016,2.53]])
  strip(m.copper,[[.185,1.87],[.259,1.87],[.259,2.6],[.185,2.6]])
  strip(m.graphite,[[.271,3.7],[.446,3.7],[.446,7.8],[.878,7.8],
    [.91,9.2],[.91,t+2.8],[.271,t+2.8]])
  strip(m.steel,[[.862,t*.52],[.939,t*.52],[.939,t*.70],[.862,t*.70]])
  strip(m.copper,[[.873,t*.75],[.94,t*.75],[.94,t*.798],[.873,t*.798]])
  strip(m.alloy,[[.048,t+2],[.92,t+2],[.965,t+2.7],[.965,t+5.3],
    [.907,t+6.5],[.048,t+6.5]])
  const pieces=[6,8,8,8,6,8][k], extent=b.length/pieces
  for(let j=0;j<pieces;j++){
    const start=j*extent+3.2,end=(j+1)*extent-3.2
    rail(g,m.alloy,b.chain(start,end),[
      [.333,5.05],[.395,4.1],[.925,4.1],[1,5.5],
      [1,t*.43],[.953,t*.46],[.333,t*.46]
    ],true)
    const count=extent>155?5:4
    for(let i=0;i<count;i++){
      const p=b.at(start+(i+.5)*(end-start)/count)
      if(p.width<7.8)continue
      const [x,y,z]=p.point(.66,4.1), [,sx,sy]=surfaceAt(k,x,y)
      const axis=new T.Vector3(sx,sy,-1).normalize()
      const radius=clamp(p.width*.146,1.5,3.15)
      screw(g,m,x,y,z,radius,axis)
      if(i===0||i===count-1){
        const back=p.point(.64,t+6.5)
        screw(g,m,...back,radius*.86,axis.negate())
      }
    }
  }
}

function backing(g,b,m) {
  const {t,ys,widths}=b
  const nx=19, ny=ys.length, n=nx*ny
  const ps=[],ix=[]
  const quad=(a,b,c,d)=>ix.push(a,b,c,a,c,d)
  for(const seat of [t+1.55,t+8.4]){
    for(let j=0;j<ny;j++){
      const y=ys[j]
      for(let i=0;i<nx;i++){
        const x=widths[j]*(2*i/(nx-1)-1)
        ps.push(x,y,b.z(x,y,seat))
      }
    }
  }
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const a=j*nx+i,l=a+nx
    quad(a,l,l+1,a+1)
    quad(a+n,a+1+n,l+1+n,l+n)
  }
  for(let i=0;i<nx-1;i++){
    const a=(ny-1)*nx+i
    quad(i,i+1,i+1+n,i+n)
    quad(a,a+n,a+1+n,a+1)
  }
  for(let j=0;j<ny-1;j++){
    const a=j*nx,l=a+nx-1
    quad(a,a+n,a+nx+n,a+nx)
    quad(l,l+nx,l+nx+n,l+n)
  }
  indexed(g,m.graphite,ps,ix)
  rail(g,m.steel,b.chain(),[[-.139,t+2.9],[.235,t+2.9],[.235,t+7.7],
    [.19,t+8.95],[-.139,t+8.95]])
}

// The coolant tubes sit on the rear face, where they turn into paired end
// fittings. Their geometry conveys routing only, not a computed CFD field.
function coolant(g,b,m) {
  const {ymin,ymax,span,t,k}=b
  const y0=ymin+(k===4?.119:k===0?.085:.102)*span, y1=ymax-.10*span
  const tube=k===2||k===3?2.35:2.65
  for(const side of [-1,1]){
    const pos=(q,a=k===2||k===3?.855:.81)=>{
      const y=y0+q*(y1-y0), x=side*a*b.width(y)
      return [x,y,b.z(x,y,t+8.4)+tube*1.44]
    }
    const path=[pos(.025,.595),pos(0,.69)]
    for(let i=0;i<=16;i++)path.push(pos(.031+.938*i/16))
    path.push(pos(1,.69),pos(.975,.595))
    const points=path.map(p=>new T.Vector3(...p))
    const curve=new T.CatmullRomCurve3(points)
    const geo=new T.TubeGeometry(curve,40,tube,7,false)
    g.add(new T.Mesh(geo,side===1?m.copper:m.silver))
    for(const [i,u] of [.035,.31,.66,.965].entries()){
      const a=curve.getPointAt(u),tangent=curve.getTangentAt(u)
      const p=d=>a.clone().addScaledVector(tangent,d).toArray()
      shaft(g,i===0||i===3?m.blue:m.steel,p(-3.65),p(3.65),tube*1.40,10)
    }
    for(const end of [path[0],path[path.length-1]]){
      const [x,y,z]=end, r=tube*1.77
      disc(g,m.alloy,x,y,z-tube*1.95,z+tube*.75,r,8)
      disc(g,m.steel,x,y,z+tube*.70,z+tube*1.20,r*.86,10)
      disc(g,m.gold,x,y,z+tube*1.16,z+tube*1.50,r*.65,10)
      disc(g,m.black,x,y,z+tube*1.46,z+tube*1.57,r*.42,8)
    }
  }
}

function rearHub(g,b,m) {
  const r=Math.min(.153*b.span,.281*Math.max(...b.widths))
  const y=b.c
  const z=b.z(0,y,b.t+8.4)
  disc(g,m.steel,0,y,z-1.25,z+4.9,r,36,r*.966)
  disc(g,m.silver,0,y,z+4.8,z+7.1,r*.97,36,r*.90)
  disc(g,m.graphite,0,y,z+6.9,z+10.1,r*.82,32)
  disc(g,m.copper,0,y,z+10,z+11.3,r*.722,32)
  disc(g,m.steel,0,y,z+11.25,z+13.5,r*.673,28,r*.659)
  disc(g,m.black,0,y,z+13.3,z+14.2,r*.48,24)
  disc(g,m.alloy,0,y,z+14,z+15.45,r*.35,24,r*.315)
  const axis = new T.Vector3(0,0,1)
  for(let j=0;j<8;j++){
    const q=(j+.5)*tau/8
    screw(g,m,r*.847*Math.cos(q),y+r*.847*Math.sin(q),z+7.1,r*.045,axis)
  }
  return {x:0,y,z,r}
}

// Split annular stiffeners leave clearance for the three moving links.
// Each bridge follows the curved rear datum instead of crossing a planar chord.
function stiffeners(g,b,m,hub) {
  const R=hub.r, base=b.t+7.65, top=b.t+14
  const n=new T.Vector3(0,0,1)
  for(const sign of [-1,1]){
    const ring=[]
    for(let i=0;i<=11;i++){
      const a=sign>0?-.225+i*.11:Math.PI-.985+i*.11
      ring.push({point:(d,seat)=>{
        const x=R*d*Math.cos(a),y=b.c+R*d*Math.sin(a)
        return [x,y,b.z(x,y,seat)]
      }})
    }
    rail(g,m.steel,ring,[[1.08,base],[1.42,base],[1.42,top-1.2],[1.39,top],[1.10,top],[1.08,top-1.2]],true)
    rail(g,m.silver,ring,[[1.13,top-.3],[1.19,top-.3],[1.19,top+.53],[1.13,top+.53]],true)
    for(const q of [0,.68]){
      const y=b.c+R*Math.sin(q)*1.31
      const a=sign*R*Math.cos(q)*1.35, f=sign*b.width(y)*.644
      const w=R*.112, path=[]
      const left=Math.min(a,f), right=Math.max(a,f)
      if (right-left<2*w) continue
      for(let j=0;j<=4;j++){
        const x=left+(right-left)*j/4
        path.push({point:(offset,seat)=>[x,y-offset,b.z(x,y-offset,seat)]})
      }
      rail(g,m.steel,path,[[-w,base],[w,base],[w,top-.8],[.77*w,top],[-.77*w,top],[-w,top-.8]],true)
      const head=b.z(f,y,top)
      disc(g,m.alloy,f,y,b.z(f,y,base),head+.5,1.32*w,12,1.21*w)
      screw(g,m,f,y,head+.48,.51*w,n)
      if(b.k<2){
        // Two keyed ferrules per side on the thermally active mirror cells.
        const x=T.MathUtils.lerp(a,f,.62)
        const h=b.z(x,y,top)
        disc(g,m.blue,x,y,h-1,h+2.3,1.13*w,10)
        disc(g,m.copper,x,y,h+2,h+3.2,.85*w,10)
        disc(g,m.black,x,y,h+3.1,h+3.7,.55*w,8)
      }
    }
    for(const j of [1,5,9]){
      const pt=ring[j].point(1.29,top)
      screw(g,m,...pt,R*.058,n)
    }
  }
}

function mount(g,b,m,hub,x,y,n){
  const {k,t}=b
  const low=k===4 && n<2
  const r=fittingRadius[k]*(low?.84:1)
  const foot=b.z(x,y,t+8.4)
  const top=b.sag(x,y)+t+(low?25:fittingHeight[k])
  const v=top-foot
  const section=(mat,a,c,width,steps=16,to=width)=>
    disc(g,mat,x,y,foot+v*a,foot+v*c,r*width,steps,r*to)
  // The flange is joined to the base with three lugs. A dark boot around
  // the actuator separates moving faces from the stepped fixed housing.
  section(m.steel,-.05,.158,1.235,22,1.18)
  section(m.alloy,.15,.238,1.16,20,1.07)
  section(m.graphite,.234,.61,.866,20)
  section(m.blue,.32,.538,.889,20)
  section(m.copper,.585,.655,.889,16)
  section(m.silver,.65,.775,.79,18,.73)
  section(m.black,.771,.892,.642,16)
  section(m.alloy,.885,.96,.86,18)
  section(m.steel,.955,1,.81,18,.73)
  const axis=new T.Vector3(0,0,1)
  for(let j=0;j<3;j++){
    const a=tau*j/3+k*.27
    screw(g,m,x+r*.998*Math.cos(a),y+r*.998*Math.sin(a),foot+.238*v,r*.104,axis)
  }
  // Paired flexure links, cross-pins, and a milled fork on each end.
  const len=Math.hypot(x,y-hub.y)
  const ux=x/len,uy=(y-hub.y)/len
  const point=(d,w,z)=>[ux*d-uy*w,hub.y+uy*d+ux*w,z]
  const start=hub.r*.59, finish=len-r*.62
  const pz=hub.z+9, qz=foot+v*.47
  const pin=(d,z,mult)=>{
    const w=r*mult
    shaft(g,m.steel,point(d,-w,z),point(d,w,z),r*.226,10)
    for(const sign of [-1,1]){
      shaft(g,m.silver,point(d,sign*w*.93,z),point(d,sign*w*1.11,z),r*.256,10)
      shaft(g,m.black,point(d,sign*w*1.08,z),point(d,sign*w*1.17,z),r*.147,6)
    }
  }
  pin(start,pz,.72)
  pin(finish,qz,.89)
  for(const s of [-1,1]){
    const a=point(start,r*.54*s,pz), c=point(finish,r*.72*s,qz)
    shaft(g,m.alloy,a,c,r*.184,10)
    const along=q=>a.map((p,k)=>T.MathUtils.lerp(p,c[k],q))
    shaft(g,m.steel,along(.21),along(.62),r*.237,10)
    shaft(g,m.gold,along(.57),along(.647),r*.241,10)
  }
  return [x,y,top]
}

export function buildCarrier(parent,k) {
  if(!Number.isInteger(k)||k<0||k>5) throw new RangeError('需要 M1 到 M6 的镜片序号。')
  const b=profileFor(k),m=materials()
  const g=h.group(parent)
  g.name=b.blank.id+' · 镜座与背部支承'
  g.userData.component='carrier'
  g.userData.mirror=k
  perimeter(g,b,m)
  backing(g,b,m)
  coolant(g,b,m)
  const hub=rearHub(g,b,m)
  stiffeners(g,b,m,hub)
  const y=b.ymin+.23*b.span, top=b.ymin+.78*b.span
  const anchors=[[-padX[k],y],[padX[k],y],[0,top]].map(([x,y],i)=>mount(g,b,m,hub,x,y,i))
  g.userData.anchors=anchors
  h.bake(g)
  const colors=new Map(Object.entries(m).map(([key,mat])=>[mat,key]))
  g.traverse(o=>{if(o.isMesh)o.name=b.blank.id+' · 镜座 '+(colors.get(o.material)||'metal')})
  return {anchors}
}
