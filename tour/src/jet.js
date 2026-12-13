import * as T from 'three'

// Follow a main droplet from liquid tin through jet breakup to the target plane.
// Coordinates and time are local to each view. The axisymmetric surfaces below
// are constructed, not fitted measurements or solutions of the free-boundary PDE.
// Kurilovich (2019), sec. 2: https://ir.arcnl.nl/pub/52/2019-Kurilovich.pdf#page=19
// Capillary instability: https://thales.mit.edu/bush/wp-content/uploads/2012/09/pipes.pdf
// Satellite example: https://www.sciencedirect.com/science/article/pii/S0009250915002018
// Dual-beam timing: https://doi.org/10.1016/j.optlastec.2026.115779
const tau=2*Math.PI, halfPi=Math.PI/2
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const V=(x,y,z)=>new T.Vector3(x,y,z)
const Y=V(0,1,0)
const inks=(h)=>({
  tin:h.mat(0xd8e4ee,.93,.147), steel:h.mat(0xc1cdd9,.71,.247),
  light:h.mat(0xe8f1f5,.52,.257), slate:h.mat(0x597187,.62,.29),
  navy:h.mat(0x123f79,.47,.33), gun:h.mat(0x26394d,.49,.37),
  dark:h.mat(0x101e2a,.23,.48), copper:h.mat(0xbc6537,.68,.324),
  gold:h.mat(0xe1a142,.67,.28), ceramic:h.mat(0x2e8ca6,.31,.251),
  aqua:flat(0x008fa2),green:flat(0x4af2c3),orange:flat(0xf59231),ink:flat(0x365d79)
})
function flat(color,opacity=1){
  return new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,toneMapped:false})
}
function rod(h,p,m,a,b,r=.013,n=10){
  const from=V(...a), to=V(...b), mid=from.clone().lerp(to,.5)
  const o=h.cyl(p,m,...mid.toArray(),r,from.distanceTo(to),n)
  o.quaternion.setFromUnitVectors(Y,to.sub(from).normalize())
  return o
}
function arrow(h,p,m,x,y,z,len,r=.023){
  const a=h.group(p,x,y,z)
  const head=Math.min(.155,len*.33)
  h.cyl(a,m,0,(len-head)*.5,0,r,len-head,12)
  h.cyl(a,m,0,len-head*.5,0,r*2.7,head,14,.0001)
  return a
}
// Revolve a section in the radius/height plane. Flat end cuts expose the
// nozzle bore and storage cavity even at an oblique viewing angle.
function section(h,g,m,profile,halfGap=1.365,segments=44){
  const profile2=profile.map(([r,y])=>new T.Vector2(r,y))
  const body=new T.LatheGeometry([...profile2,profile2[0].clone()],segments,halfGap,tau-2*halfGap)
  body.normalizeNormals()
  h.mesh(g,m,0,0,0,body)
  if(!halfGap)return
  const triangles=T.ShapeUtils.triangulateShape(profile2,[]).flat()
  for(const t of [halfGap,tau-halfGap]){
    const pts=profile.map(([r,y])=>V(r*Math.sin(t),y,r*Math.cos(t)))
    const cap=new T.BufferGeometry().setFromPoints(pts)
    cap.setIndex(t===halfGap?triangles.slice():triangles.slice().reverse())
    cap.computeVertexNormals()
    h.mesh(g,m,0,0,0,cap)
  }
}
function collar(h,p,m,y,len,outer,inner,gap=1.365){
  const l=y-len/2,u=y+len/2,b=Math.min(.019,len*.234,(outer-inner)*.278)
  section(h,p,m,[[outer-b,l],[outer,l+b],[outer,u-b],[outer-b,u],[inner,u],[inner,l]],gap)
}

// A single indexed mesh can represent the intact jet and disconnected drops.
// Zero-radius rings produce degenerate triangles only along empty intervals.
// Radial scaling is applied before normals, using the exact conical-frustum
// integral between adjacent rings. volumePi is volume divided by pi.
function axisSurface(h,parent,mat,span,segments,sides=32){
  const r=new Float64Array(segments+1),dx=span/segments
  const end=(segments+1)*sides
  const positions=new T.BufferAttribute(new Float32Array((end+2)*3),3)
  const normals=new T.BufferAttribute(new Float32Array(positions.array.length),3)
  positions.setUsage(T.DynamicDrawUsage);normals.setUsage(T.DynamicDrawUsage)
  const geo=new T.BufferGeometry(),idx=[]
  const cs=[],sn=[]
  for(let j=0;j<sides;j++){
    cs.push(Math.cos(tau*j/sides));sn.push(Math.sin(tau*j/sides))
    const next=(j+1)%sides
    idx.push(end,next,j,end+1,end-sides+j,end-sides+next)
    for(let i=0;i<segments;i++){
      const a=i*sides+j, b=i*sides+(j+1)%sides
      idx.push(a,b,a+sides,b,b+sides,a+sides)
    }
  }
  normals.setXYZ(end,-1,0,0);normals.setXYZ(end+1,1,0,0)
  geo.setAttribute('position',positions);geo.setAttribute('normal',normals);geo.setIndex(idx)
  const obj=h.mesh(parent,mat,0,0,0,geo)
  obj.frustumCulled=false
  function fill(fn,volumePi=0){
    let volume=0,first=segments,last=0
    for(let i=0;i<=segments;i++){
      const q=r[i]=Math.max(0,fn(i*dx-.5*span))
      if(q>0){first=Math.min(i,first);last=i}
      if(i)volume+=(q*q+q*r[i-1]+r[i-1]*r[i-1])*dx/3
    }
    const startX=dx*Math.max(0,first-1)-span*.5,endX=dx*Math.min(segments,last+1)-span*.5
    positions.setXYZ(end,startX,0,0);positions.setXYZ(end+1,endX,0,0)
    const scale=volumePi&&volume?Math.sqrt(volumePi/volume):1
    for(let i=0;i<=segments;i++){
      const x=T.MathUtils.clamp(i*dx-.5*span,startX,endX),q=r[i]*scale
      const slope=(r[Math.min(segments,i+1)]-r[Math.max(0,i-1)])*scale/(i===0||i===segments?dx:2*dx)
      const radial=1/Math.hypot(1,slope)
      for(let j=0;j<sides;j++){
        const k=i*sides+j
        positions.setXYZ(k,x,q*cs[j],q*sn[j])
        normals.setXYZ(k,-slope*radial,cs[j]*radial,sn[j]*radial)
      }
    }
    positions.needsUpdate=normals.needsUpdate=true
  }
  return {obj,fill}
}

function reservoir(parent,h,m){
  const {box,cyl,pipe,group,mesh}=h
  const fixed=group(parent),tank=group(fixed,-2.61,0,0)
  const lineY=-1.509
  // Hollow steel jacket, ceramic inner tube and a circumferential heater.
  section(h,tank,m.steel,[[.278,-1.013],[.426,-.942],[1.09,-.437],[1.171,-.237],
    [1.171,1.828],[1.063,1.828],[1.063,-.229],[1.004,-.349],[.353,-.844],[.219,-.89],[.219,-1.013]])
  section(h,tank,m.dark,[[.21,-1.013],[.261,-.948],[1.012,-.344],[1.061,-.225],
    [1.061,1.812],[1.009,1.812],[1.009,-.212],[.965,-.301],[.144,-.922],[.144,-1.013]])
  section(h,tank,m.tin,[[.0001,-1.028],[.141,-1.028],[.141,-.92],[.963,-.298],
    [1.007,-.213],[1.007,.682],[.959,.632],[.823,.604],[.0001,.604]],1.217,72)
  for(let j=0;j<6;j++)collar(h,tank,j%2?m.gold:m.copper,-.154+j*.275,.137,1.227,1.166)
  collar(h,tank,m.navy,-.231,.196,1.269,1.169)
  collar(h,tank,m.slate,1.481,.226,1.243,1.164)
  collar(h,tank,m.light,1.703,.16,1.302,1.063)
  cyl(tank,m.gun,0,1.861,0,1.266,.131,64)
  cyl(tank,m.steel,0,1.975,0,1.301,.116,64)
  cyl(tank,m.light,0,2.046,0,1.089,.055,64)
  cyl(tank,m.navy,0,2.107,0,.465,.104,36)
  cyl(tank,m.gold,0,2.237,0,.272,.169,6)
  cyl(tank,m.gun,0,2.387,0,.182,.141,28)
  for(let j=0;j<16;j++){
    const x=Math.cos(tau*j/16)*1.167,z=Math.sin(tau*j/16)*1.167
    cyl(tank,m.gun,x,2.056,z,.066,.048,12)
    cyl(tank,m.steel,x,2.103,z,.049,.067,6)
  }
  pipe(tank,m.slate,[[0,2.436,0],[0,2.619,0],[.198,2.732,-.061],[1.643,2.732,-.061]],.099)
  for(const x of [.744,1.32])cyl(tank,m.steel,x,2.732,-.061,.133,.094,12).rotation.z=halfPi
  const arrows=[]
  for(const x of [-.588,0,.588]){
    const o=arrow(h,parent,m.aqua,x-2.61,1.53,.092,.5,.031)
    o.rotation.z=Math.PI;arrows.push(o)
  }
  // The continuous liquid core exits the reservoir and turns into the capillary.
  const elbow=[[-2.61,-.94,0],[-2.61,-1.205,0],[-2.517,-1.413,0],[-2.304,lineY,0],[-1.948,lineY,0]]
  pipe(fixed,m.tin,elbow,.144)
  for(const d of [-.173,.173]){
    pipe(fixed,m.steel,elbow.map(([x,y],i)=>[x+Math.sin((4-i)*Math.PI/8)*d,y+Math.sin(i*Math.PI/8)*d,-.019]),.044)
  }
  collar(h,tank,m.gold,-.99,.151,.318,.151)
  const feed=group(fixed,0,lineY,0)
  feed.rotation.z=-halfPi
  cyl(feed,m.tin,-.001,-.625,0,.141,2.755,40)
  collar(h,feed,m.slate,-1.596,.779,.236,.146)
  collar(h,feed,m.gold,-1.873,.159,.319,.231)
  collar(h,feed,m.light,-.405,1.668,.211,.144)
  for(const x of [-1.129,.343]){
    collar(h,feed,m.gun,x,.204,.538,.209)
    collar(h,feed,m.steel,x,.075,.595,.305)
  }
  section(h,feed,m.steel,[[.416,.432],[.416,.645],[.232,.992],[.202,1.108],
    [.128,1.108],[.128,.788],[.142,.644],[.144,.432]])
  collar(h,feed,m.gold,.695,.121,.395,.287)
  collar(h,feed,m.navy,1.021,.063,.251,.155)
  const actuator=group(parent,0,lineY,0)
  actuator.rotation.z=-halfPi
  for(let i=0;i<4;i++){
    const x=-.857+i*.307
    collar(h,actuator,m.ceramic,x,.268,.468,.22)
    collar(h,actuator,m.gold,x+.141,.028,.487,.218)
  }
  h.bake(actuator)
  // Remote drive readout and insulated leads, separated from the liquid channel.
  const scope=group(fixed,1.617,1.074,-.398)
  box(scope,m.gun,0,0,0,3.361,1.794,.581,.091)
  box(scope,m.steel,0,0,.235,3.382,1.763,.201,.064)
  box(scope,m.navy,0,-.697,.355,3.265,.184,.05,.022)
  box(scope,m.dark,-.262,.086,.354,2.512,1.119,.051,.017)
  for(let i=-5;i<=5;i++)box(scope,m.gun,-.262+i*.211,.086,.383,.009,.941,.007)
  for(let i=-2;i<=2;i++)box(scope,m.gun,-.262,.086+i*.186,.383,2.325,.009,.007)
  for(let j=0;j<2;j++){
    const y=.359-j*.589
    for(const [z,r,l,col] of [[.403,.214,.097,m.gun],[.483,.176,.113,m.slate],[.552,.139,.042,m.light]]){
      cyl(scope,col,1.312,y,z,r,l,24).rotation.x=halfPi
    }
    box(scope,m.dark,1.287,y+.074,.579,.027,.095,.012).rotation.z=.318
    const x=.427+j*.47
    cyl(scope,m.gold,x,-.764,.08,.117,.39,16)
    cyl(scope,m.gun,x,-.999,.08,.081,.171,16)
    pipe(fixed,j?m.copper:m.gun,[[1.617+x,.046,-.318],[1.617+x,-.287,-.318],
      [1.404,-.491-j*.18,-.362],[-.57+j*.63,-.58-j*.114,-.36],[-.57+j*.63,-1.204,-.266]],.038)
  }
  // The ring electrodes are driven by a schematic signal, with no dimensional settings.
  const trace=new T.PlaneGeometry(1,1,120,1)
  const traceMat=flat(0x36eac3);traceMat.side=T.DoubleSide
  const plot=mesh(parent,traceMat,1.355,1.16,.004,trace)
  plot.frustumCulled=false
  const tracePos=trace.attributes.position
  const jet=axisSurface(h,parent,m.tin,3.511,164,28)
  jet.obj.position.set(.689+3.511*.5,lineY,0)
  const motion=[]
  for(let i=0;i<3;i++){
    const flow=arrow(h,parent,m.aqua,0,lineY,.181,.247,.021)
    flow.rotation.z=-halfPi;motion.push(flow)
  }
  const squeeze=[]
  for(const s of [-1,1]){
    const a=arrow(h,parent,m.orange,-.396,lineY+s*.935,.244,.327,.027)
    if(s>0)a.rotation.z=Math.PI
    squeeze.push(a)
  }
  h.bake(fixed)
  return f=>{
    const active=smooth(f,.355,.594),phase=f*4*tau
    const k=1+.076*active*Math.sin(phase)
    actuator.scale.set(k,1,k)
    squeeze.forEach((o,i)=>{
      o.visible=active>.001
      o.scale.setScalar(active)
      o.position.y=lineY+(2*i-1)*(.947+.074*Math.sin(phase))
    })
    for(let i=0;i<121;i++){
      const t=i/120,x=(t-.5)*2.336,y=active*.355*Math.sin(t*tau*2.5-phase)
      tracePos.setXYZ(i,x,y+.024,0)
      tracePos.setXYZ(i+121,x,y-.024,0)
    }
    tracePos.needsUpdate=true
    for(const o of arrows)o.position.y=1.534+.12*Math.cos(phase*.75)
    motion.forEach((o,i)=>{
      const p=(f*2+i/3)%1
      o.position.x=-1.714+2.15*p
      o.scale.setScalar(smooth(f,.08,.266)*smooth(p,0,.087)*(1-smooth(p,.9,1)))
    })
    jet.fill(x=>{
      const d=x+1.7555
      const w=.028+.182*active*smooth(d,.345,3.417)
      return .118*(1+w*Math.sin(tau*d/1.098-phase))
    })
  }
}

const wavelength=2.07, jetRadius=.243, satelliteRadius=.137
const mainRadius=Math.cbrt((.75*jetRadius**2*(4*wavelength)-3*satelliteRadius**3)/4)
const initialY=1.025, streamY=-.931
function selector(h,parent,x,y){
  const g=h.group(parent,x,y,0),paint=flat(0x0096a5)
  for(let j=0;j<4;j++){
    const a=h.group(g)
    a.rotation.z=tau*j/4
    h.box(a,paint,-.488,.567,0,.192,.033,.025)
    h.box(a,paint,-.567,.488,0,.033,.192,.025)
  }
  h.bake(g)
  return g
}
function breakup(parent,h,m){
  const L=wavelength,R=jetRadius,len=L*4
  const fixed=h.group(parent)
  const ref=axisSurface(h,parent,h.mat(0x96acbd,.68,.265),len,192,24)
  const evolving=axisSurface(h,parent,m.tin,len,512,40)
  ref.obj.position.y=initialY
  evolving.obj.position.y=streamY
  const initial=x=>R*(1-.064*Math.cos(tau*x/L))
  ref.fill(initial,R*R*len)
  // An observer travels at the mean jet speed. Wavelength and the original
  // radius indicators stay still, so packet translation cannot mask necking.
  const a=-1.5*L,b=-.5*L
  for(const x of [a,b]){
    rod(h,fixed,m.ink,[x,initialY+.302,.075],[x,initialY+.885,.075],.012)
    h.cyl(fixed,m.aqua,x,initialY+.276,.075,.036,.054,16)
  }
  rod(h,fixed,m.aqua,[a,initialY+.773,.075],[b,initialY+.773,.075],.016)
  for(const side of [-1,1]){
    const head=h.cyl(fixed,m.aqua,side===-1?a+.066:b-.066,initialY+.773,.075,.06,.132,12,.0001)
    head.rotation.z=-side*halfPi
  }
  const rx=L*1.25,rz=.305
  rod(h,fixed,m.orange,[rx,initialY,rz],[rx,initialY+R,rz],.018)
  for(const y of [initialY,initialY+R])rod(h,fixed,m.orange,[rx-.086,y,rz],[rx+.086,y,rz],.012)
  for(let j=-18;j<=18;j++){
    const x=4*j/18
    rod(h,fixed,m.ink,[x-.055,initialY,rz-.017],[x+.055,initialY,rz-.017],.007,6)
  }
  // Fluid moves away from constrictions during the growing axisymmetric mode.
  const flow=[]
  for(let j=-1;j<=1;j++){
    for(const s of [-1,1]){
      const q=arrow(h,parent,m.aqua,j*L+.169*s,streamY+.619,.052,.548,.023)
      q.rotation.z=-s*halfPi
      flow.push(q)
    }
  }
  const chosen=selector(h,parent,-1.5*L,streamY)
  h.bake(fixed)

  // Four main drops plus three satellites represent one possible outcome over
  // the displayed finite length. The linear ripple blends into thin bridges.
  // At separation the radius vanishes at both ends of each future satellite.
  const rs=satelliteRadius, rm=mainRadius
  const hm=.752, hs=L/2-hm
  return f=>{
    const nonlinear=smooth(f,.324,.634)
    const t=smooth(f,.634,1)
    const damp=Math.cos(3.4*Math.PI*t)*Math.exp(-4.25*t)*(1-t)
    const axialM=rm+(hm-rm)*damp, axialS=rs+(hs-rs)*damp
    const amplitude=.064+.593*smooth(f,0,.573)
    evolving.fill(x=>{
      const d=Math.abs(x-Math.round(x/L)*L)
      const ripple=R*(1-amplitude*Math.cos(tau*x/L))
      const big=Math.max(0,1-((L/2-d)/axialM)**2)*rm**3/axialM
      const small=Math.abs(x)<1.5*L?Math.max(0,1-(d/axialS)**2)*rs**3/axialS:0
      return Math.sqrt((1-nonlinear)*ripple*ripple+nonlinear*(big+small))
    },R*R*len)
    for(const q of flow){
      const a=smooth(f,.058,.183)*(1-smooth(f,.502,.629))
      q.scale.setScalar(Math.max(.001,a*(.86+.14*Math.cos(4*tau*f))))
      q.visible=a>.01
    }
    chosen.visible=f>=.77
    chosen.scale.setScalar(1+.19*(1-smooth(f,.77,.91)))
  }
}

// One frame of reference, constant speed. A → B and B → target have the
// same 1:2 spacing as the default dual-gate example. No measured times are
// implied by the normalized animation clock or the illustrative trigger lead.
const tA=.25,tB=.50,triggerAt=.875,arrival=1,aimX=3.79
const at=t=>aimX*(2*t-1)

function timing(parent,h,m,record=false){
  const {box,cyl,group,mesh}=h
  const fixed=group(parent)
  const monitors=[]
  const drop=mesh(parent,m.tin,at(0),0,0,new T.SphereGeometry(mainRadius,64,40))
  drop.name='锡靶滴'
  const chosen=selector(h,parent,at(0),0)
  for(let i=0;i<32;i++){
    rod(h,fixed,m.ink,[at(i/32),0,0],[at((i+.52)/32),0,0],.011,8)
  }
  function gate(x,time,i){
    const head=group(fixed,x,0,0)
    box(head,m.slate,0,-.029,-.867,.286,3.566,.237,.031)
    box(head,m.navy,0,-.027,-.724,.161,3.427,.082,.015)
    for(const s of [-1,1]){
      box(head,m.steel,0,s*1.743,-.399,.536,.344,1.259,.043)
      box(head,m.gun,0,s*1.737,-.798,.385,.388,.323,.031)
      for(let j=0;j<3;j++)box(head,m.gun,0,s*(1.641+j*.069),.236,.36,.019,.021)
      cyl(head,m.gun,0,s*1.507,0,.242,.168,36)
      cyl(head,m.ceramic,0,s*1.402,0,.183,.087,32)
      cyl(head,m.gold,0,s*1.354,0,.188,.052,36)
      cyl(head,m.dark,0,s*1.291,0,.149,.075,32)
      cyl(head,m.green,0,s*1.25,0,.089,.017,28)
      for(const side of [-1,1])cyl(head,m.slate,side*.182,s*1.938,-.683,.041,.066,6)
    }
    // Each curtain is centred on the true x-coordinate of its threshold.
    const light=flat(i?0x0085c9:0x009eae,.23)
    light.side=T.DoubleSide
    const plane=mesh(parent,light,x,0,0,new T.PlaneGeometry(.87,2.486))
    plane.rotation.y=halfPi
    plane.name=i?'光幕 B':'光幕 A'
    const beam=rod(h,parent,flat(0x109ec8,.61),[x,-1.241,0],[x,1.241,0],.015)
    const state=box(parent,flat(0x356180),x,1.738,.257,.386,.141,.042,.013)
    state.name=i?'B 已检测':'A 已检测'
    const check=group(parent,x,-1.735,.273)
    box(head,m.dark,0,-1.735,.252,.343,.291,.044,.022)
    rod(h,check,m.green,[-.102,.008,.023],[-.036,-.059,.023],.021)
    rod(h,check,m.green,[-.036,-.059,.023],[.095,.075,.023],.021)
    check.name=i?'记录 t₂':'记录 t₁'
    monitors.push(f=>{
      const hit=Math.exp(-((f-time)**2)/.000423)
      const on=f>=time
      light.opacity=.139+.17*hit
      beam.material.opacity=.517+.467*hit
      beam.scale.x=beam.scale.z=.015+hit*.021
      state.material.color.setHex(on?0x36efd4:0x356180)
      check.visible=on
    })
  }
  gate(at(tA),tA,0);gate(at(tB),tB,1)
  box(fixed,m.gun,(at(tA)+at(tB))/2,-2.057,-.32,2.708,.301,1.342,.046)
  box(fixed,m.steel,(at(tA)+at(tB))/2,-2.189,-.32,2.796,.106,1.383,.021)
  for(let i=0;i<4;i++)box(fixed,m.slate,at(tA)+.335+.165*i,-2.026,.357,.097,.033,.022)
  // The target reticle and signal cable are explanatory overlays. A probe
  // interaction is distinct from the later, orange drive-pulse trigger.
  const reticle=group(fixed,aimX,0,-.308)
  for(const [r,t,col] of [[.561,.031,m.gold],[.695,.022,m.gun]]){
    const circle=h.ring(reticle,col,0,0,0,r,t)
    circle.rotation.x=0
  }
  for(let j=0;j<24;j++){
    const mark=group(reticle);mark.rotation.z=tau*j/24
    const major=j%6===0
    box(mark,major?m.navy:m.slate,0,.702,.008,major ? .049 : .023,major ? .356 : .09,.021)
  }
  const lock=h.ring(parent,m.green,aimX,0,-.294,.618,.036)
  lock.rotation.x=0
  lock.name='靶心到达'
  // The clock and all four event indicators share the same time coordinate.
  const dial=group(fixed,at(0),-1.351,.264)
  box(dial,m.gun,0,-.617,.144,.121,.197,.067)
  for(const [r,z,material] of [[.57,0,m.gun],[.529,.064,m.steel],[.463,.122,m.dark]]){
    cyl(dial,material,0,0,z,r,.076,48).rotation.x=halfPi
  }
  for(let i=0;i<32;i++){
    const tick=group(dial)
    tick.rotation.z=-tau*i/32
    box(tick,i===28?m.orange:m.light,0,.381,.161,.021,i%4 ? .047 : .108,.021)
  }
  const hand=group(parent,at(0),-1.351,.451)
  hand.name='飞行时钟'
  box(hand,m.green,0,.147,0,.029,.381,.031)
  cyl(hand,m.light,0,0,.017,.047,.048,16).rotation.x=halfPi
  const tick0=at(0),trackEnd=at(arrival)
  const rail=group(fixed,0,-2.047,.431)
  box(rail,m.ink,(tick0+trackEnd)/2,0,0,trackEnd-tick0+.16,.076,.061,.016)
  const timeline=box(parent,m.aqua,0,-2.047,.476,1,.057,.042)
  const lens=[]
  for(const [i,time] of [tA,tB,triggerAt,arrival].entries()){
    if(record&&i===2)continue
    const x=at(time)
    const housing=cyl(rail,m.steel,x,0,.057,.133,.093,24)
    housing.rotation.x=halfPi
    const status=cyl(parent,flat(0x375065),x,-2.047,.563,.086,.048,24)
    status.rotation.x=halfPi
    status.name=['时标 A','时标 B','时标触发','时标到靶'][i]
    lens.push(t=>status.material.color.setHex(t>=time?(i===2?0xff942e:0x33d9c0):0x375065))
  }
  const pulse=rod(h,parent,flat(0xf59933,.84),[at(triggerAt),-2.011,.42],[aimX,-.656,-.406],.019)
  const emitter=arrow(h,parent,m.orange,aimX,-1.717,-.412,.667,.027)
  pulse.name='激光触发信号'
  const direction=arrow(h,fixed,m.aqua,-3.891,.838,0,1.282,.023)
  direction.rotation.z=-halfPi
  if(record){pulse.visible=false;emitter.visible=false}
  h.bake(fixed)
  return (f,diameter)=>{
    if(record){
     const k=Number.isFinite(diameter)?T.MathUtils.clamp(diameter/25,.33,1.9):1
     drop.scale.setScalar(k)
    }
    drop.position.x=chosen.position.x=at(f)
    chosen.visible=f<.145
    hand.rotation.z=-tau*f
    for(const tick of monitors)tick(f)
    for(const tick of lens)tick(f)
    const reach=Math.max(0,Math.min(trackEnd-tick0,at(f)-tick0))
    timeline.visible=reach>0
    timeline.position.x=tick0+reach*.5
    timeline.scale.x=Math.max(.0001,reach)
    pulse.visible=emitter.visible=!record&&f>=triggerAt
    emitter.position.y=-1.718+.381*smooth(f,triggerAt,arrival)
    lock.visible=f>=arrival
  }
}

const pins=[
  [{name:'气压',pos:[-2.61,1.194,.064]},{name:'熔融锡',pos:[-2.777,.157,.283]},
   {name:'环形压电元件',pos:[-.349,-1.074,.281]},{name:'微孔喷嘴',pos:[1.086,-1.459,.071]}],
  [{name:'初始波长 λ',pos:[-wavelength,initialY+.773,.075]},
   {name:'半径 R₀',pos:[1.25*wavelength,initialY+jetRadius,.305]},
   {name:'跟踪主滴',pos:[-1.5*wavelength-.51,streamY-.557,0]},
   {name:'细丝与卫星滴',pos:[wavelength,streamY,.119]}],
  [{name:'光幕 A',pos:[at(tA),1.415,.084]},{name:'光幕 B',pos:[at(tB),-1.414,.084]},
   {name:'激光触发',pos:[at(triggerAt),-1.906,.56]},
   {name:'预定靶点',pos:[aimX,.737,-.308]}]
]

export function buildJet(parent,h){
  const materials=inks(h)
  const entries=[reservoir,breakup,timing].map(build=>({node:h.group(parent),build,draw:null}))
  let active=0
  function setStep(i){
    active=entries[i]?i:0
    for(const [index,record] of entries.entries())record.node.visible=index===active
    const current=entries[active]
    if(!current.draw)current.draw=current.build(current.node,h,materials)
    current.draw(0)
  }
  function update(f){entries[active].draw(T.MathUtils.clamp(f,0,1))}
  setStep(0)
  return {setStep,update,layers:(i=active)=>(pins[i]||pins[active]).map(p=>({name:p.name,pos:p.pos.slice()}))}
}

// With paired measurements, the clock is physical. The two drawn distances
// are schematic and map piecewise to [A,B] and [B,target]. No firing time
// is inferred from a measured crossing pair.
export function buildMeasuredJet(parent,h,q){
 const draw=timing(parent,h,inks(h),true)
 const sample=()=>q.records[q.i]
 function update(f){
  const a=sample(),r=(a.t2-a.t1)/(a.hit-a.t1)
  const t=f>=1?1:f<r?.25+.25*f/r:.50+.50*(f-r)/(1-r)
  draw(t,a.diam)
 }
 function meta(f){
  const a=sample(),t=a.t1+(a.hit-a.t1)*f
  return {type:'tin',title:f>=1?'预计到靶':t>=a.t2?'已通过光幕 B':'已通过光幕 A',clock_us:t,
   values:[{name:'过幕 A',value:a.t1.toFixed(3),unit:'μs'},{name:'过幕 B',value:a.t2.toFixed(3),unit:'μs'},
    {name:'滴速',value:a.v.toFixed(3),unit:'m/s'},{name:'预计到靶',value:a.hit.toFixed(3),unit:'μs'}]}
 }
 return {update,meta,progress:()=>0,layers:()=>pins[2].filter(p=>p.name!=='激光触发'),camera:{focus:[0,-.03,0],dir:[.195,.22,1],size:5.78,width:10.24}}
}
