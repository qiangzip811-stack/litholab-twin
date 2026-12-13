import * as T from 'three'

// Narrative time is deliberately nonlinear. Neither scene is a plasma solver
// or a multilayer reflectance calculation. Scene units are chosen for legibility.
const labels=[
  [{name:'激光入口',pos:[-2.46,0,0]},{name:'锡滴喷嘴',pos:[-.207,2.26,0]},{name:'锡靶区',pos:[.06,.06,0]}],
  [{name:'入射波',pos:[-2.48,2.19,.70]},{name:'反射波',pos:[1.88,1.82,.70]},
   {name:'钼层 Mo',pos:[-2.41,-1.43,.55]},{name:'硅层 Si',pos:[2.43,-.505,.55]}]
]
const tau=Math.PI*2, step=(a,b,f)=>T.MathUtils.smoothstep(f,a,b)
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const Y=v(0,1,0)
const basic=(color,opacity=1)=>new T.MeshBasicMaterial({
  color,transparent:opacity<1,depthWrite:opacity===1,opacity,toneMapped:false
})

// A small soft-edged sprite atlas works for both orthographic and oblique views.
function haloMap(){
  const n=96, data=new Uint8Array(n*n*4)
  for(let i=0;i<n*n;i++){
    const r2=((i%n+.5)*2/n-1)**2+((Math.floor(i/n)+.5)*2/n-1)**2
    const a=Math.max(0,1-r2)
    data.set([255,255,255,Math.round(255*a*a*(.24+.76*Math.exp(-6*r2)))],4*i)
  }
  const map=new T.DataTexture(data,n,n)
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}

function halo(g,map,color,order){
  const o=new T.Sprite(new T.SpriteMaterial({map,color,opacity:.8,transparent:true,depthWrite:false,toneMapped:false}))
  o.renderOrder=order
  g.add(o)
  return o
}

function makeTarget(g,h,map){
  const {mesh,box,cyl,ring,group,mat}=h
  const fixed=group(g), silver=mat(0xbbcddc,.76,.23), bright=mat(0xe2e8ec,.61,.24)
  const navy=mat(0x244368,.46,.30), gun=mat(0x364d61,.68,.27), gold=mat(0xd69c4b,.71,.23)
  const inside=mat(0x101c30,.51,.36)
  const optic=group(fixed,-2.51,0,0)
  optic.rotation.z=-Math.PI/2
  // Annular delivery optic and the collector rim, sectioned at the drive port.
  const turn=(p,m,list,n=64)=>{
    const geo=new T.LatheGeometry(list.map(([r,y])=>new T.Vector2(r,y)),n)
    geo.normalizeNormals()
    return mesh(p,m,0,0,0,geo)
  }
  cyl(optic,gun,0,-.79,0,.612,.716,56)
  for(let i=0;i<7;i++) cyl(optic,i===6?navy:silver,0,-1.105+i*.092,0,.669,.048,48)
  cyl(optic,navy,0,-.56,0,.705,.28,56)
  cyl(optic,bright,0,-.476,0,.775,.113,56)
  cyl(optic,gun,0,-.365,0,.92,.167,64)
  turn(optic,gun,[[.32,-.38],[.91,-.36],[1.372,-.079],[1.683,.309],
    [1.683,.403],[1.576,.411],[1.012,.08],[.32,-.173],[.32,-.38]])
  const curve=Array.from({length:28},(_,i)=>{
    const r=1.576-(1.576-.321)*i/27
    return [r,-.116+.212*r*r]
  })
  turn(optic,mat(0x91adc9,.88,.155),curve,96)
  ring(optic,bright,0,.367,0,1.664,.105)
  ring(optic,navy,0,.412,0,1.675,.069)
  ring(optic,gold,0,.412,0,1.587,.027)
  for(let j=0;j<20;j++){
    const t=tau*j/20
    cyl(optic,bright,1.674*Math.cos(t),.472,1.674*Math.sin(t),.026,.028,6)
  }
  cyl(optic,silver,0,-.091,0,.346,.151,48)
  cyl(optic,inside,0,.005,0,.269,.06,48)
  ring(optic,gold,0,.025,0,.292,.022)
  // Fine dispensing tip and a hollow-looking annular aperture.
  const dropper=group(fixed,-.207,2.03,0)
  turn(dropper,gold,[[.049,0],[.137,.208],[.137,.29],[.041,.29],[.041,0],[.049,0]])
  cyl(dropper,inside,0,.039,0,.043,.012)
  cyl(dropper,silver,0,.356,0,.19,.276,36)
  cyl(dropper,gun,0,.54,0,.255,.152,40)
  for(let i=0;i<4;i++)cyl(dropper,bright,0,.506+i*.067,0,.28,.029,36)
  cyl(dropper,navy,0,.794,0,.247,.211,48)
  cyl(dropper,bright,0,.927,0,.31,.077,48)
  cyl(dropper,gun,0,.978,0,.124,.051,36)
  for(let i=0;i<6;i++){
    const stem=group(dropper)
    stem.rotation.y=tau*i/6
    box(stem,gun,.259,.797,0,.039,.192,.038,.007)
    cyl(stem,gold,.251,.983,0,.034,.034,6)
  }
  h.bake(fixed)

  // Deform a closed, triangulated free surface about X. The centre thins as
  // the radius grows. Rim thickening and waves are illustrative, not CFD.
  const shell=new T.SphereGeometry(1,84,48)
  shell.rotateZ(Math.PI/2)
  const pos=shell.attributes.position
  const rest=pos.array.slice()
  const surface=mesh(g,mat(0xd3ddea,.925,.143),0,0,0,shell)
  surface.frustumCulled=false
  function shape(f,spread,vapor){
    const radius=.501+.91*spread
    const thickness=.501**3/(radius*radius)
    const t=4*tau*spread
    for(let i=0;i<pos.count;i++){
      const x=rest[3*i],y=rest[3*i+1],z=rest[3*i+2]
      const phi=Math.atan2(y,z),r=Math.hypot(y,z)
      const w=Math.sin(phi*7+t)*.017+Math.sin(phi*12-t*.43)*.008
      const q=(1+spread*r**6*w)*radius
      const rim=.905*spread*Math.exp(-((r-.965)**2)*850)
      const xx=x*thickness*(1+rim)+spread*(.158*r*r+.036*Math.sin(20*r-t)*r+w*r**3)
      pos.setXYZ(i,xx,y*q,z*q)
    }
    pos.needsUpdate=true
    shell.computeVertexNormals()
    surface.visible=vapor<.999
    surface.scale.setScalar(Math.max(.0001,1-vapor))
    surface.position.set(-.207+.3*spread,1.273*(1-step(0,.195,f)),0)
  }

  const gunPath=group(g), portGlow=halo(g,map,0xff8635,2)
  portGlow.position.x=-2.446
  const cores=[]
  for(const [j,[r1,r2,col,alpha]] of [[.315,.104,0xff6636,.14],[.184,.077,0xff6425,.37],[.066,.035,0xff8a29,.94],[.027,.016,0xffedaa,.96]].entries()){
    const o=mesh(gunPath,basic(col,alpha),.5,0,0,new T.CylinderGeometry(r2,r1,1,32))
    o.rotation.z=-Math.PI/2
    o.renderOrder=3+j
    cores.push({o,alpha})
  }
  // Separate bloom radii keep the edge tinted against a bright gallery backdrop.
  const light=[
    [0x5a32dd,5.44,.71],[0x8739fa,3.92,.75],[0xd367ff,2.86,.94],
    [0xff8e43,2.22,.98],[0xffda79,1.76,.99],[0xfffdea,1.22,1]
  ].map(([color,d,alpha],j)=>({o:halo(g,map,color,7+j),d,alpha}))
  const preFlash=halo(g,map,0xff8233,8)
  const preCore=halo(g,map,0xffefbb,9)
  // A deterministic distribution gives exactly the same expansion on a backward seek.
  let seed=85907
  const rnd=()=>{seed=(1664525*seed+1013904223)>>>0; return seed/4294967296}
  const randomDir=()=>{
    const x=2*rnd()-1,phi=tau*rnd(),r=Math.sqrt(1-x*x)
    return v(x,r*Math.cos(phi),r*Math.sin(phi))
  }
  const tmp=new T.Object3D()
  function particles(n,geometry,material,order=0){
    const o=new T.InstancedMesh(geometry,material,n)
    o.instanceMatrix.setUsage(T.DynamicDrawUsage)
    o.frustumCulled=false;o.renderOrder=order
    g.add(o)
    const samples=Array.from({length:n},()=>({u:randomDir(),phi:tau*rnd(),k:rnd(),s:rnd()}))
    return (amount,draw)=>{
      o.visible=amount>.001
      if(!o.visible)return
      if(material.transparent)material.opacity=amount
      tmp.quaternion.identity()
      for(let i=0;i<n;i++){
        draw(samples[i],i)
        tmp.updateMatrix()
        o.setMatrixAt(i,tmp.matrix)
      }
      o.instanceMatrix.needsUpdate=true
    }
  }
  const satellites=particles(65,new T.SphereGeometry(1,9,6),silver)
  const ions=particles(131,new T.SphereGeometry(1,9,6),basic(0xff9a2b,.92),15)
  const electrons=particles(315,new T.SphereGeometry(1,7,5),basic(0x167dd6,.92),16)
  const flecks=particles(1087,new T.IcosahedronGeometry(1),basic(0xae57d9,.23),5)
  const photons=particles(76,new T.CylinderGeometry(.12,1,1,6),basic(0x834af4,.76),14)
  const beams=particles(41,new T.CylinderGeometry(1,.04,1,8),basic(0xc089fb,.35),6)
  const billows=Array.from({length:16},(_,i)=>({
    o:halo(g,map,i%2?0xb05cff:0xffb56b,i%2?8:10),dir:randomDir(),scale:rnd(),phi:rnd()*tau
  }))
  return f=>{
    const spread=step(.256,.593,f), vapor=step(.691,.788,f)
    const pp=step(.183,.259,f)*(1-step(.271,.356,f))
    const mp=step(.573,.679,f)*(1-step(.704,.793,f))
    const flame=step(.671,.763,f)*(1-.55*step(.873,1,f))
    const expansion=step(.698,1,f)
    shape(f,spread,vapor)
    const front=surface.position.x-.499+spread*.437
    const power=pp*.74+mp
    const reach=f<.45?step(.186,.244,f):step(.577,.662,f)
    gunPath.position.x=-2.47
    gunPath.visible=power>.001
    const aperture=.69+mp*.62
    gunPath.scale.set(Math.max(.001,(front+2.47)*reach),aperture,aperture)
    for(const {o,alpha} of cores)o.material.opacity=alpha*power
    portGlow.material.opacity=power
    portGlow.scale.setScalar(.37+1.15*power)
    const impact=step(.231,.254,f)*(1-step(.257,.364,f))
    for(const [i,o] of [preFlash,preCore].entries()){
      o.position.set(front-.012,0,0)
      o.material.opacity=impact
      o.scale.setScalar((i===0?1.28:.525)*(.51+impact*.49))
    }
    const hot=.054-expansion*.148
    for(const {o,d,alpha} of light){
      o.position.set(hot,0,0)
      const scale=(.43+.61*step(.67,.78,f)+expansion*.21)*d
      o.scale.set(scale*(.80+.20*expansion),scale,1)
      o.material.opacity=alpha*flame
    }
    for(const {o,dir,scale,phi} of billows){
      o.position.copy(dir).multiplyScalar(.30+.23*scale+expansion*.62)
      o.position.x+=hot
      const k=1.045+scale*.85+Math.sin(phi+expansion*8)*.14
      o.scale.set(k,k,1)
      o.material.opacity=flame*(.31+.26*scale)
    }
    satellites(spread*(1-vapor),({phi,k,s})=>{
      const r=.48+spread*(.916+.40*k)
      tmp.position.set(surface.position.x+.13*spread+s*.14-.07,r*Math.cos(phi),r*Math.sin(phi))
      tmp.scale.setScalar((.009+.027*s)*spread*(1-vapor))
    })
    for(const [i,draw] of [ions,electrons,flecks].entries()){
      const amount=(i===2?.50:.91)*step(.687,.751,f)*(1-.28*expansion)
      draw(amount,({u,phi,k,s})=>{
        const r=(.19+k*(i===1?1.17:1.05))*(.76+expansion*.94)
        tmp.position.copy(u).multiplyScalar(r)
        tmp.position.x=hot+tmp.position.x*(.51+.49*expansion)
        if(i===1){
          tmp.position.y+=.089*Math.sin(phi+expansion*16)
          tmp.position.z+=.078*Math.cos(phi+expansion*17)
        }
        tmp.scale.setScalar((.48+s)*(i===0?.036:i===1?.018:.011))
      })
    }
    const radiation=step(.739,.817,f)
    for(const [i,draw] of [photons,beams].entries()){
      draw((i ? .33 : .79)*radiation,({u,k,s})=>{
        const length=i?(.58+1.24*k)*radiation:.18+s*.475
        const r=i ? .27+length*.5 : .66+radiation*(.5+1.61*k)+expansion*.31
        tmp.position.copy(u).multiplyScalar(r)
        tmp.position.x+=hot
        tmp.quaternion.setFromUnitVectors(Y,u)
        const w=i ? .035 : .008+.018*k
        tmp.scale.set(w,length,w)
      })
    }
  }
}

// A narrow ribbon shows the scalar electric field vs propagation distance.
// Each crest is built from optical path length, never from a separate phase clock.
function ribbon(g,h,origin,dir,length,period,amplitude,w,color,increment=0){
  const n=Math.ceil(length/period*26)
  const pos=new T.BufferAttribute(new Float32Array((n+1)*6),3)
  pos.setUsage(T.DynamicDrawUsage)
  const geo=new T.BufferGeometry(), indices=[]
  geo.setAttribute('position',pos)
  for(let i=0;i<n;i++){
    const k=i*2
    indices.push(k,k+1,k+2,k+1,k+3,k+2)
  }
  geo.setIndex(indices)
  const m=basic(color)
  m.side=T.DoubleSide
  const wave=h.mesh(g,m,...origin.toArray(),geo)
  wave.frustumCulled=false
  wave.rotation.z=Math.atan2(dir.y,dir.x)
  return clock=>{
    const head=clock-increment
    wave.visible=head>0
    if(head<=0)return
    const visible=Math.min(n,Math.ceil(n*head/length))
    for(let i=0;i<=visible;i++){
      const x=Math.min(length*i/n,head)
      const y=amplitude*Math.sin(tau*(x-head)/period)
      pos.setXYZ(i*2,x,y-w,0)
      pos.setXYZ(i*2+1,x,y+w,0)
    }
    geo.setDrawRange(0,visible*6)
    pos.needsUpdate=true
  }
}

function makeStack(g,h,map){
  const {mesh,box,mat,group}=h
  const fixed=group(g)
  const si=mat(0xb1c9d7,.43,.282), mo=mat(0x354c65,.72,.244)
  const glass=mat(0x768ca2,.47,.32), edge=mat(0xd9e6eb,.64,.225)
  const d=.37, tSi=.21, tMo=d-tSi, N=6
  const y=.13, x=-.94, z=.684
  const width=6.52, depth=2.28, middle=.55-depth/2
  const base=y+tSi-N*d
  for(let i=0;i<N;i++){
    const b=y-i*d
    box(fixed,si,0,b+tSi/2,middle,width,tSi,depth,.015)
    box(fixed,mo,0,b-tMo/2,middle,width,tMo,depth,.010)
    // Thin bevels and tiny edge catches separate successive periods at a glance.
    box(fixed,edge,0,b+tSi-.012,.549,width-.026,.008,.009)
  }
  box(fixed,glass,0,base-.163,middle,width,.326,depth,.042)
  box(fixed,mo,0,base-.298,middle,width-.03,.05,depth+.008,.011)
  box(fixed,edge,0,base-.334,middle,width-.066,.047,depth-.079,.014)
  const guide=basic(0x677e98,.42)
  const cylinder=(owner,m,a,b,r,n=12)=>{
    const length=a.distanceTo(b)
    const mid=a.clone().lerp(b,.5)
    const o=h.cyl(owner,m,...mid.toArray(),r,length,n)
    o.quaternion.setFromUnitVectors(Y,b.clone().sub(a).normalize())
    return o
  }
  const first=v(x,y,z), sin=.6, cos=.8
  const down=v(sin,-cos,0), up=v(sin,cos,0), normal=v(cos,-sin,0)
  const wavelength=2*d*cos, start=-3.22, end=3.33
  const entering=first.clone().addScaledVector(down,start)
  const last=first.clone().addScaledVector(down,(N-1)*d/cos)
  cylinder(fixed,guide,entering,last,.012)
  // A short, dashed normal at the first interface is the reference for theta.
  for(let j=0;j<11;j++)cylinder(fixed,guide,v(x,y+j*.158,z-.056),v(x,y+j*.158+.087,z-.056),.01,8)
  const waveIn=ribbon(g,h,entering,down,-start+(N-1)*d/cos,wavelength,.103,.026,0x3c4be3,start)
  const returns=[]
  const contactMat=basic(0x9853fc)
  for(let j=0;j<N;j++){
    const sIn=j*d/cos
    const point=first.clone().addScaledVector(down,sIn)
    const projected=sIn*down.dot(up)
    // At a common outgoing phase plane s, the j-th total path equals
    // sIn + (s - projected) = s + 2 j d cos(theta) = s + j lambda.
    const length=end-projected
    const amp=.09*.934**j
    const tip=point.clone().addScaledVector(up,length)
    cylinder(fixed,guide,point,tip,.008)
    const dot=mesh(g,contactMat,...point.toArray(),new T.SphereGeometry(.062,14,10))
    const glow=halo(g,map,0x944afe,4)
    glow.position.copy(point);glow.position.z+=.014
    const advance=ribbon(g,h,point,up,length,wavelength,amp,.021-.0011*j,
      [0x6f31e5,0x7938e5,0x8040e8,0x8848ec,0x9356ee,0x995ef1][j],sIn)
    returns.push({dot,glow,sIn,advance})
  }
  h.bake(fixed)
  // Short moving normal sections connect crests across all contributing rays.
  // Perpendicular offset between adjacent outgoing rays is 2d sin(theta).
  const bars=Array.from({length:Math.ceil(end/wavelength)+3},()=>{
    const p=group(g)
    const m=basic(0x039698,.86)
    const bar=mesh(p,m,0,0,0,new T.CylinderGeometry(.018,.018,1,9))
    bar.quaternion.setFromUnitVectors(Y,normal)
    const band=mesh(p,basic(0x23bbc5,.14),0,0,-.085,new T.PlaneGeometry(1,.086))
    band.material.side=T.DoubleSide
    band.rotation.z=Math.atan2(normal.y,normal.x)
    return {p,m,bar,band}
  })
  return f=>{
    const clock=-2.08+8.85*f
    waveIn(clock)
    for(const {dot,glow,sIn,advance} of returns){
      advance(clock)
      const arrival=step(sIn-.01,sIn+.073,clock)
      const strength=Math.exp(-((clock-sIn-.091)**2)/.062)
      dot.visible=glow.visible=arrival>0
      dot.scale.setScalar(.89+.69*strength)
      glow.material.opacity=arrival*(.51+.48*strength)
      glow.scale.setScalar(.45+strength*.51)
    }
    const phase=((clock+.25*wavelength)%wavelength+wavelength)%wavelength
    for(const [i,{p,m,bar,band}] of bars.entries()){
      const s=phase+i*wavelength
      // A line is visible only after the deeper contributions arrive.
      const count=Math.min(N-1,Math.floor((clock-s)/wavelength+1e-6))
      p.visible=count>=1 && s<end && f>=.48
      if(!p.visible)continue
      const span=count*2*d*sin
      const opacity=step(.48,.58,f)*step(0,.26,s)*(1-step(end-.2,end,s))
      m.opacity=.84*opacity
      band.material.opacity=.135*opacity
      // A crest of sin(k(s-ct)) occurs at phase +pi/2. The local
      // transverse axis of the ribbon is opposite to the normal above.
      p.position.copy(first).addScaledVector(up,s).addScaledVector(normal,span/2-.076)
      p.position.z+=.018
      bar.scale.y=band.scale.x=span+.18
    }
  }
}

export function buildPulse(parent,h){
  const map=haloMap()
  const groups=[h.group(parent),h.group(parent)]
  const stepFns=[makeTarget(groups[0],h,map),makeStack(groups[1],h,map)]
  let active=0
  function setStep(i){
    active=i===1?1:0
    groups.forEach((group,j)=>group.visible=j===active)
    stepFns[active](0)
  }
  function update(f){stepFns[active](T.MathUtils.clamp(f,0,1))}
  setStep(0)
  return {setStep,update,layers:i=>labels[i].map(l=>({...l,pos:l.pos.slice()}))}
}
