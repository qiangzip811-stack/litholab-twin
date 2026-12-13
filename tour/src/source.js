import * as T from 'three'

// Explanatory LPP section. All lengths are scene units, with X along the collector axis.
// The two foci of the revolved ellipsoid are the plasma centre and the intermediate focus.
const pi = Math.PI, tau = 2 * pi
const axisY = 2.9, plasmaX = -3.55, ifX = -2.2
const centre = (ifX + plasmaX) / 2, a = 1.705, b2 = a * a - (ifX - centre) ** 2
const mirrorX = r => centre - a * Math.sqrt(1 - r * r / b2)
const section = [145 * pi / 180, 342 * pi / 180]

export function collectorPoint(radius, theta) {
  return [mirrorX(radius),axisY+radius*Math.cos(theta),radius*Math.sin(theta)]
}
export function buildSource({source, laser}, h) {
  const {box, cyl, pipe, group, mat} = h
  const steel = mat(0xa6b6c6, .66, .30), edge = mat(0xe4edf3, .64, .22)
  const body = mat(0xc7d4df, .38, .33), dark = mat(0x293b52, .59, .34)
  const gun = mat(0x506577, .72, .28), navy = mat(0x174575, .52, .29)
  const cable = mat(0x1a2d3f, .12, .65)
  const brass = mat(0xd29c51, .69, .26), cu = mat(0xae5938, .66, .31)
  const face = mat(0xb7d2e8, .86, .145), dielectric = mat(0x4a8294, .72, .19)
  const named = (parent, name, x=0, y=0, z=0) => {
    const g = group(parent,x,y,z)
    g.name = name
    return g
  }
  // The profile runs in the (axial, radial) plane, starting on the outside.
  function spin(parent, m, profile, seg=40, cut=null, close=true) {
    const xy = profile.map(([x,r]) => new T.Vector2(r,x))
    if (close) xy.push(xy[0].clone())
    const [lo,hi] = cut || [0,tau]
    const geo = new T.LatheGeometry(xy, seg, lo - pi/2, hi - lo)
    geo.rotateZ(-pi/2)
    parent.add(new T.Mesh(geo,m))
    if (!cut || !close) return
    // The two cut edges have a flat machined metal finish, including the bore.
    const path = profile.map(([x,r]) => new T.Vector2(x,r))
    const triangles = T.ShapeUtils.triangulateShape(path,[])
    for (const theta of cut) {
      const pts = profile.map(([x,r]) => new T.Vector3(x,r*Math.cos(theta),r*Math.sin(theta)))
      const s = new T.BufferGeometry().setFromPoints(pts)
      const idx = triangles.flat()
      s.setIndex(theta === lo ? idx.reverse() : idx)
      s.setAttribute('uv',new T.Float32BufferAttribute(profile.flat(),2))
      s.computeVertexNormals()
      parent.add(new T.Mesh(s,edge))
    }
  }
  function sleeve(g,m,x,len,ro,ri,seg=32,cut=null) {
    const l=x-len/2, u=x+len/2, c=Math.min(.014,len*.18,(ro-ri)*.26)
    spin(g,m,[[l,ro-c],[l+c,ro],[u-c,ro],[u,ro-c],[u,ri],[l,ri]],seg,cut)
  }
  function shaft(g,m,x,len,r,segments=24,y=0,z=0) {
    const part = cyl(g,m,x,y,z,r,len,segments)
    part.rotation.z = -pi/2
    return part
  }
  function bolts(g,x,r,n,sz=.028,range=[0,tau]) {
    for(let i=0;i<n;i++) {
      const t=range[0]+(range[1]-range[0])*(i+.5)/n, y=r*Math.cos(t), z=r*Math.sin(t)
      shaft(g,dark,x,sz*.36,sz*1.24,12,y,z)
      shaft(g,edge,x+sz*.39,sz*.75,sz,6,y,z)
    }
  }
  function bellows(g,x0,x1,r,n) {
    const d=(x1-x0)/n
    const p=[[x0,r]]
    for(let i=0;i<n;i++){
      const x=x0+d*i
      p.push([x+d*.26,r+.023],[x+d*.52,r+.023],[x+d*.84,r])
    }
    p.push([x1,r],[x1,r-.02],[x0,r-.02])
    spin(g,steel,p,24)
  }
  const vessel = named(source,'LPP · 真空腔剖面',0,axisY,0)
  const mirror = named(vessel,'椭球集光镜与冷却环')
  // Bore through the collector for the incoming drive beam. The reflecting face
  // is built front-to-back in radius, so its normal points towards the foci.
  const p = Array.from({length:33},(_,i) => {
    const r=1.117-(1.117-.126)*i/32
    return [mirrorX(r),r]
  })
  spin(mirror,face,p,96,null,false)
  const rear = p.map(([x,r])=>[x-.104,r]).reverse()
  spin(mirror,gun,[...rear,[p[0][0]-.002,p[0][1]],...p.slice(1).map(([x,r])=>[x-.002,r])],80)
  sleeve(mirror,brass,mirrorX(1.117)-.032,.068,1.164,1.111,96)
  sleeve(mirror,dark,-4.086,.213,1.295,1.15,96)
  sleeve(mirror,edge,-4.007,.058,1.29,1.173,96)
  bolts(mirror,-3.973,1.235,32,.028)
  for(let j=0;j<12;j++){
    const t=j*pi/6
    const clip=group(mirror,-3.985,1.155*Math.cos(t),1.155*Math.sin(t))
    clip.rotation.x=t
    box(clip,steel,0,0,0,.062,.112,.112,.01)
    shaft(clip,gun,.039,.02,.023,6)
  }
  sleeve(mirror,brass,-4.585,.074,.156,.105)
  sleeve(mirror,gun,-4.69,.238,.127,.089)
  for(const r of [.34,.56,.78,1.02]) sleeve(mirror,cu,mirrorX(r)-.105,.045,r+.022,r-.023,64)
  spin(vessel,body,[[-4.97,.34],[-4.94,.59],[-4.76,1.015],[-4.49,1.307],
    [-4.35,1.37],[-4.072,1.37],[-4.072,1.32],[-4.339,1.32],[-4.455,1.27],
    [-4.716,.981],[-4.883,.569],[-4.92,.34]],72)
  sleeve(vessel,gun,-4.955,.105,.55,.138,60)
  sleeve(vessel,steel,-4.92,.11,.659,.54,60)
  sleeve(vessel,navy,-4.414,.176,1.383,1.30,80)
  sleeve(vessel,steel,-4.35,.034,1.41,1.315,80)
  sleeve(vessel,steel,-4.143,.116,1.45,1.3,88)
  sleeve(vessel,dark,-4.066,.043,1.438,1.305,80)
  sleeve(vessel,body,-4.0,.094,1.45,1.31,88)
  bolts(vessel,-3.948,1.392,36,.031)
  // Open the upper front quadrant so the plasma, incoming beam and collector
  // remain readable from an oblique camera, while preserving a real wall thickness.
  spin(vessel,body,[[-3.96,1.377],[-3.28,1.377],[-3.041,1.258],[-2.447,.383],
    [-2.447,.312],[-3.087,1.208],[-3.304,1.306],[-3.96,1.306]],56,section)
  spin(vessel,gun,[[-3.93,1.299],[-3.294,1.299],[-3.112,1.206],[-2.454,.304],
    [-2.454,.282],[-3.122,1.181],[-3.311,1.28],[-3.93,1.28]],56,section)
  for(const [x,r] of [[-3.8,1.39],[-3.32,1.39],[-3.066,1.288],[-2.786,.91],[-2.566,.589]]) {
    sleeve(vessel,steel,x,.065,r+.054,r-.068,48,section)
    sleeve(vessel,dark,x-.043,.015,r+.017,r-.066,48,section)
  }
  bolts(vessel,-3.275,1.393,15,.024,section)
  for (let i=0;i<12;i++) {
    const t=section[0]+(section[1]-section[0])*(i+.5)/12
    const rib=group(vessel)
    rib.rotation.x=t
    box(rib,gun,-3.56,1.398,0,.543,.068,.052)
    box(rib,steel,-2.755,.88,0,1.005,.046,.045).rotation.z=-.969
    // Thin internal baffles are discontinuous in the displayed section.
    box(rib,gun,-3.625,1.237,0,.55,.088,.017)
    box(rib,gun,-3.077,1.041,0,.724,.079,.017).rotation.z=-.765
  }
  const port=named(vessel,'中间焦点锥管')
  sleeve(port,gun,-2.458,.108,.405,.213,48)
  sleeve(port,edge,-2.416,.06,.437,.231,48)
  bolts(port,-2.378,.359,14,.023)
  sleeve(port,brass,-2.37,.071,.275,.201)
  sleeve(port,gun,-2.295,.089,.246,.19)
  sleeve(port,steel,-2.24,.068,.294,.17)

  // The droplet line stays clear between the orifice and the catch cup.
  const feed=named(source,'锡滴发生器',plasmaX,axisY,0)
  feed.rotation.z=pi/2
  spin(feed,brass,[[.70,.026],[.81,.072],[.84,.072],[.84,.026],[.70,.012]],32)
  sleeve(feed,steel,.931,.215,.096,.032)
  sleeve(feed,gun,1.02,.052,.137,.033)
  bellows(feed,1.045,1.217,.119,5)
  sleeve(feed,edge,1.24,.064,.212,.052)
  sleeve(feed,navy,1.371,.227,.164,.059)
  sleeve(feed,edge,1.477,.082,.242,.052)
  bolts(feed,1.526,.195,10,.018)
  shaft(feed,gun,1.677,.321,.148,36)
  sleeve(feed,steel,1.679,.254,.158,.144)
  sleeve(feed,brass,1.823,.055,.16,.096)
  shaft(feed,dark,1.859,.066,.089,12)
  for(let j=0;j<6;j++){
    const u=j*pi/3
    shaft(feed,gun,1.36,.256,.012,12,.188*Math.cos(u),.188*Math.sin(u))
  }
  // Rear cantilever carrying the injection head, with twin feedthrough lines.
  const mount=named(source,'锡滴发生器 · 侧向微调支座',plasmaX,axisY,0)
  for (const dx of [-.157,.157]) {
    box(mount,steel,dx,1.354,-.46,.071,.094,.836,.014)
    box(mount,gun,dx,1.151,-.843,.091,.434,.094,.012)
    cyl(mount,edge,dx,1.417,-.785,.033,.029,6)
  }
  box(mount,gun,0,1.029,-.835,.5,.075,.256,.012)
  box(mount,navy,0,1.291,-.668,.453,.121,.205,.018)
  pipe(mount,cu,[[0,1.868,0],[0,1.919,0],[-.087,1.95,-.07],[-.407,1.942,-.12],[-.664,1.752,-.128],[-.792,1.348,-.137]],.024)
  pipe(mount,cable,[[.1,1.66,-.089],[.184,1.687,-.2],[.212,1.612,-.52],[.141,1.344,-.684]],.027)
  const trap=named(source,'残锡捕集器',plasmaX,axisY,0)
  trap.rotation.z=pi/2
  spin(trap,gun,[[-1.31,.195],[-.947,.162],[-.765,.114],[-.70,.155],[-.70,.119],[-.772,.082],[-1.31,.092]],36)
  sleeve(trap,brass,-.726,.058,.174,.125)
  sleeve(trap,steel,-.963,.071,.211,.156)
  sleeve(trap,body,-1.266,.085,.239,.139)
  bolts(trap,-1.208,.19,10,.018)

  // Fixed supports, lower vacuum service modules and their braided supply lines.
  for (const s of [-1,1]) {
    const feet=named(source,'集光器支座',-4.145,0,s*1.066)
    box(feet,gun,0,1.17,0,.58,.078,.447,.021)
    box(feet,body,0,1.591,0,.274,.775,.315,.023)
    box(feet,navy,0,1.396,s*.155,.221,.439,.041,.012)
    box(feet,steel,0,1.886,0,.356,.159,.401,.012).rotation.x=-s*.41
    for (const x of [-.224,.224]) cyl(feet,edge,x,1.2295,0,.039,.041,6)
    for (const x of [-.12,.12]) cyl(feet,gun,x,1.785,0,.037,.303,12)
  }
  const pump=named(source,'真空接口与泵体',-3.14,1.819,.79)
  pump.rotation.z=-pi/2
  pump.rotation.y=-.41
  sleeve(pump,steel,.064,.129,.265,.161)
  shaft(pump,dark,.28,.349,.205,42)
  for(let j=0;j<6;j++) sleeve(pump,gun,.13+j*.049,.028,.258,.198)
  sleeve(pump,edge,.421,.052,.258,.199)
  shaft(pump,navy,.53,.169,.203,36)
  shaft(pump,steel,.616,.072,.187,36)
  bolts(pump,.657,.151,8,.018)
  for (const [i,m] of [cu,steel,cable].entries()) {
    const y=2.02+i*.094
    pipe(source,m,[[-4.71,y,.894],[-4.652,y,1.289],[-4.464,y-.116,1.478],[-4.225,y-.165,1.503],
      [-3.794,y-.244,1.505],[-3.396,y-.273,1.459],[-3.104,y-.283,1.251],[-3.093,1.484,1.097]],i===2?.024:.031)
  }
  for(const x of [-4.395,-3.784]) box(source,gun,x,x< -4?1.966:1.87,1.485,.053,.324,.096,.011)

  // Folded drive-laser train below the vessel. The two horizontal elbows and
  // vertical delivery turn are real 45° mirror planes, with a clear axial bore.
  const lx=-5.45, ly=.91, lz=.94, start=-2.62
  const train=named(laser,'CO₂ · 束线与传输镜组')
  const tube=named(train,'驱动激光传输管',0,ly,lz)
  shaft(tube,navy,-2.41,.394,.226,40)
  shaft(tube,body,-2.228,.131,.228,36)
  sleeve(tube,edge,-2.608,.063,.264,.144)
  sleeve(tube,brass,-2.645,.032,.162,.117)
  sleeve(tube,gun,-3.107,.883,.139,.086)
  sleeve(tube,steel,-3.095,.664,.153,.138)
  for (const x of [-2.716,-3.494,-3.757,-5.13]) {
    sleeve(tube,edge,x,.079,.206,.104)
    bolts(tube,x+.047,.173,8,.016)
  }
  bellows(tube,-3.733,-3.525,.133,6)
  sleeve(tube,gun,-4.44,1.31,.129,.094)
  sleeve(tube,body,-4.439,1.056,.152,.122)
  for (const x of [-3.013,-3.852,-4.858]) {
    box(train,gun,x,.65,lz,.179,.192,.214,.012)
    sleeve(tube,navy,x,.109,.188,.134)
    box(train,steel,x,.578,lz,.303,.055,.454,.012)
  }
  const cross=named(train,'折转横管',lx,ly,0)
  cross.rotation.y=-pi/2
  sleeve(cross,steel,.47,.48,.136,.091)
  for (const x of [.236,.704]) sleeve(cross,gun,x,.054,.18,.083)
  const rise=named(train,'垂直传输管',lx,ly,0)
  rise.rotation.z=pi/2
  sleeve(rise,body,.941,1.406,.163,.099)
  for (let j=0;j<4;j++) sleeve(rise,j%2?steel:gun,.283+j*.41,.081,.204,.108)
  bellows(rise,1.527,1.78,.134,6)
  const end=named(train,'集光镜中心入射口',0,axisY,0)
  bellows(end,-5.207,-5.021,.147,5)
  sleeve(end,edge,-5.047,.079,.232,.116)
  sleeve(end,gun,-4.90825,.1985,.135,.093)
  // Keep actual shell faces in the audit. Only the display material on a
  // delivery tube switches to a transparent cutaway when rays are visible.
  const sleeves=new Map()
  for(const part of [tube,cross,rise,end])part.traverse(o=>{
    if(!o.isMesh)return
    if(!sleeves.has(o.material)){
      const m=o.material.clone()
      m.name='CO2 beam tube · cutaway'
      sleeves.set(o.material,m)
    }
    o.material=sleeves.get(o.material)
  })
  const turns = [
    [[lx,ly,lz],[1,0,-1]], [[lx,ly,0],[0,1,1]], [[lx,axisY,0],[1,-1,0]]
  ]
  for (const [xyz,n] of turns) {
    const fold=named(train,'折转镜',...xyz)
    fold.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),new T.Vector3(...n).normalize())
    shaft(fold,gun,-.043,.081,.229,40)
    shaft(fold,brass,-.013,.022,.202,40)
    shaft(fold,dielectric,-.004,.008,.175,40)
    bolts(fold,.001,.211,8,.012)
    shaft(fold,steel,-.118,.097,.166,24)
    shaft(fold,navy,-.176,.044,.124,24)
  }
  box(train,gun,lx,.596,.451,.443,.087,1.393,.018)
  for (const z of [-.03,.972]) box(train,steel,lx,.704,z,.265,.139,.258,.017)
  for(const [i,m] of [cu,cable].entries()){
    const d=.076*i
    pipe(train,m,[[-5.121,ly,.811],[-5.142,ly,.594],[-5.138,1.155,.334+d],[-5.118,2.464,.334+d],[-5.102,2.675,.278+d],[-5.049,2.698,.27+d]],.027)
  }

  const bounce=[mirrorX(Math.hypot(.60,.64)),axisY+.60,-.64]
  return {
    cutaway:on=>{
      for(const material of sleeves.values()){
        if(material.transparent===on)continue
        material.transparent=on;material.opacity=on?.218:1
        material.depthWrite=!on;material.needsUpdate=true
      }
    },
    points:[[start,ly,lz], ...turns.map(([xyz])=>xyz), [mirrorX(0),axisY,0],
      [plasmaX,axisY,0],bounce,[ifX,axisY,0]],
    names:['CO₂ 激光器','折转镜 1','折转镜 2','折转镜 3','集光镜中心孔','锡等离子体','集光镜','中间焦点']
  }
}
