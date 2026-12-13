import * as T from 'three'

// Diagram in normalized chamber coordinates. The trajectories are authored
// curves for distinct transport modes, not samples of the authors' CFD fields.
const V=a=>new T.Vector3(...a)
const blend=(f,l,r)=>T.MathUtils.smoothstep(f,l,r)
const hue=c=>new T.MeshBasicMaterial({color:c})
export function buildDebris(parent,h){
  const {box,ring,cyl,group,mat,mesh}=h
  const fixed=group(parent),wall=mat(0x344e68,.42,.26),rim=mat(0x91a8bf,.65,.27),
        teal=mat(0x1689a3,.53,.28),ice=mat(0xc4d5e3,.34,.37),gold=mat(0xdc8c33,.37,.36)
  // Full box lengths 8,4,4 units represent 2,1,1 m. The inlet and outlet
  // radii are 0.5 scene units. Omit the front face and top for a cutaway.
  const grid=new T.LineBasicMaterial({color:0x8ca5bf,transparent:true,opacity:.27})
  function wallGrid(){
    const pts=[]
    for(let i=0;i<=16;i++){
      let x=i*.5-4
      pts.push(x,-2,-1.996,x,2,-1.996,x,-1.996,-2,x,-1.996,2)
    }
    for(let i=0;i<=8;i++){
      let p=i*.5-2
      pts.push(-4,p,-1.996,4,p,-1.996,-4,-1.996,p,4,-1.996,p)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    fixed.add(new T.LineSegments(g,grid))
  }
  function cutPanel(x,y,z,w,d,cx,rot){
    const s=new T.Shape()
    s.moveTo(-w/2,-d/2);s.lineTo(w/2,-d/2);s.lineTo(w/2,d/2);s.lineTo(-w/2,d/2);s.closePath()
    const hole=new T.Path();hole.absarc(cx,0,.5,0,Math.PI*2,true);s.holes.push(hole)
    const panel=mesh(fixed,wall,x,y,z,new T.ExtrudeGeometry(s,{depth:.095,bevelEnabled:false,curveSegments:24}))
    panel.rotation.set(...rot)
  }
  box(fixed,wall,0,0,-2.066,8,4,.132,.02)
  box(fixed,wall,4.063,0,0,.126,4,4,.022)
  cutPanel(-4.095,0,0,4,4,0,[0,Math.PI/2,0])
  cutPanel(0,-2.095,0,8,4,2,[-Math.PI/2,0,0])
  wallGrid()
  for(let s of [-1,1]){
    for(let t of [-1,1]){
      box(fixed,rim,s*4,0,2*t,.078,4.12,.078,.02)
      box(fixed,ice,s*4,2*t,0,.083,.083,4.08,.019)
      box(fixed,t===1&&s===1?rim:ice,0,2*s,2*t,8.11,.065,.065,.014)
    }
  }
  for(let j=0;j<2;j++){
    const flange=group(fixed,j?2:-4,j?-2:0,0)
    if(!j)flange.rotation.z=-Math.PI/2
    ring(flange,teal,0,.019,0,.53,.038)
    for(let k=0;k<4;k++)ring(flange,k%2?rim:ice,0,-.137-k*.2,0,k===0?.643:.554,k===0?.119:.06)
    mesh(flange,rim,0,-.47,0,new T.CylinderGeometry(.51,.52,.8,56,1,true))
    for(let k=0;k<10;k++)cyl(flange,wall,.66*Math.cos(k*.6283),-.011,.66*Math.sin(k*.6283),.046,.072,6)
  }
  const source=group(parent,-2,0,0)
  const core=mesh(source,hue(0xffbd50),0,0,0,new T.SphereGeometry(.145,28,20))
  const skin=mesh(source,new T.MeshBasicMaterial({color:0xff922f,opacity:.21,transparent:true,depthWrite:false}),0,0,0,new T.SphereGeometry(.295,28,20))
  ring(fixed,gold,-2,0,0,.274,.015)
  h.bake(fixed)
  const paths=[group(parent),group(parent)], movement=[[],[]]
  const sphere=new T.SphereGeometry(1,9,7)
  function curve(raw){return new T.CatmullRomCurve3(raw.map(V))}
  const plus=(a,s)=>a.map(([x,y,z])=>[x,y,z+s])
  let seed=2573
  const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  for(const high of [0,1]){
    const p=paths[high]
    const air=high?[[-4.9,0,0],[-2,0,0],[2,.02,0],[3.59,.22,0],[3.72,.87,0],[2.7,1.62,0],[.68,1.43,0],[-.09,.79,0],[.08,-.38,0],[1.55,-1.19,0],[2,-2.83,0]]:
      [[-4.9,0,0],[-2,0,0],[.3,-.11,0],[1.51,-.71,0],[1.93,-1.58,0],[2,-2.83,0]]
    for(let j=-1;j<=1;j++){
      const c=curve(plus(air,j*.26))
      mesh(p,new T.MeshBasicMaterial({color:0x2bc7e5,transparent:true,opacity:.67,depthWrite:false}),0,0,0,new T.TubeGeometry(c,112,.018,6,false))
      for(let i=0;i<(high?9:6);i++){
        const arrow=mesh(p,hue(0x53eaff),0,0,0,new T.ConeGeometry(.071,.213,8))
        movement[high].push(f=>{
          const frac=(f*(high?1.8:1.05)+i/(high?9:6)+j*.041+1)%1
          arrow.position.copy(c.getPointAt(frac))
          arrow.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),c.getTangentAt(frac))
        })
      }
    }
    const count=154
    const dots=new T.InstancedMesh(sphere,hue(0xffffff),count);dots.frustumCulled=false
    const guides=group(p),info=[]
    p.add(dots)
    for(let i=0;i<count;i++){
      const impact=high&&i%4!==0
      const t=rand()*Math.PI*2,r=.06+.3*rand(),v=r*Math.sin(t),z=r*Math.cos(t)
      const drift=(rand()-.5)*.9,ty=(rand()-.5)*2.76,tz=(rand()-.5)*2.66
      const raw=[[-2,0,0],[-2+drift*.84,v*1.12,z*1.12],[-1.47+drift*.7,v*.68,z*.85]]
      if(impact)raw.push([.67,.4*v+.16*ty,z*.84],[2.54,.48*ty,.49*tz],[3.967,ty,tz])
      else if(high)raw.push([.67,.25+v,z],[3.48,.53+v,z*2],[3.19,1.48+v,z],[1.84,1.44+v,z],[.36,.84+v,z],[.57,-.53+v,z],[1.68,-1.41+v,z],[2+.5*v,-2.84,z*.55])
      else raw.push([-.11+drift,-.13+v*.84,z],[1.46+drift*.68,-.62+.65*v,z*1.2],[1.93+drift*.45,-1.54,z],[2+v*.65,-2.79,z*.7])
      const c=curve(raw)
      if(i<8)mesh(guides,new T.MeshBasicMaterial({color:impact?0xff9d52:0xffcb5f,transparent:true,opacity:.38,depthWrite:false}),0,0,0,new T.TubeGeometry(c,66,.009,5,false))
      info.push({c,impact,lag:.07*rand(),end:(impact?.58:.86)+rand()*.11,size:.018+rand()*.035})
    }
    const temp=new T.Object3D(),amber=new T.Color(0xffb43f),red=new T.Color(0xff593a)
    movement[high].push(f=>{
      info.forEach(({c,lag,end,impact,size},i)=>{
        const v=T.MathUtils.clamp((f-lag)/(end-lag),0,1)
        const k=impact&&v===1
        c.getPoint(v,temp.position)
        temp.scale.setScalar(size*(k?1.26:1))
        temp.updateMatrix();dots.setMatrixAt(i,temp.matrix);dots.setColorAt(i,k?red:amber)
      })
      dots.instanceMatrix.needsUpdate=true;dots.instanceColor.needsUpdate=true
    })
  }
  let active=0
  function update(f){
    const pulse=1-blend(f,0,.27)
    core.scale.setScalar(.35+pulse);skin.scale.setScalar(.31+pulse*1.74)
    for(const fn of movement[active])fn(f)
  }
  function setStep(i){active=i===1?1:0;paths.forEach((g,k)=>g.visible=k===active);update(0)}
  setStep(0)
  return {setStep,update,layers:()=>[
    {name:'氢气入口',pos:[-4.4,0,.28]},
    {name:'锡碎屑释放点',pos:[-2,0,0]},
    {name:active?'端壁撞击区':'输运路径',pos:active?[3.92,.61,.47]:[.95,-.49,0]},
    {name:'底部出口',pos:[2,-2.4,0]}
  ]}
}
