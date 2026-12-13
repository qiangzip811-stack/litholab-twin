import * as T from 'three'
import {group,mesh,canvasTex} from './geo.js'
import {collectorPoint} from './source.js'
const vec=a=>new T.Vector3(...a)
const up=new T.Vector3(0,1,0),down=new T.Vector3(0,-1,0),flipX=new T.Quaternion(1,0,0,0)
function aimRay(q,v){
  const n=v.clone().normalize()
  if(n.y<-.5)q.setFromUnitVectors(down,n).multiply(flipX)
  else q.setFromUnitVectors(up,n)
}
const ramp=(f,a,b)=>T.MathUtils.clamp((f-a)/(b-a),0,1)
const glowMap=()=>canvasTex(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  for(const [v,a] of [[0,1],[.074,1],[.18,.78],[.29,.37],[.62,.11],[1,0]])g.addColorStop(v,'rgba(255,255,255,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,128,128)
})

// One normalized timeline per shot. The spacing of the beats is chosen for
// legibility. Within the fan a common optical distance drives every ray.
export const sourceTimes={plasma:.19,emit:.34,reflect:.56,focus:.86}
export function sourcePhase(f){
  if(f<.12)return '① 锡滴进入靶点'
  if(f<sourceTimes.plasma)return '① 预脉冲展靶'
  if(f<sourceTimes.emit)return '① 形成锡等离子体'
  if(f<sourceTimes.reflect)return '② EUV 向集光镜发散'
  if(f<sourceTimes.focus)return '③ 反射光向中间焦点会聚'
  return '③ 光束到达中间焦点'
}
export function makeLightPath(parent,points){
  const all=group(parent), marks=points.map(vec),glow=glowMap()
  const hot=0xff7627,violet=0x862bff
  function bloom(p,c,size,order=3){
    const m=new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,color:c,depthTest:true,opacity:.9})
    const o=new T.Sprite(m);o.position.copy(p);o.scale.setScalar(size);o.renderOrder=order
    all.add(o)
    return o
  }
  // A ray grows from its own origin. Keeping both endpoints hidden before
  // arrival prevents the focus or a mirror glint from lighting up in advance.
  function segment(a,b,c,r,alpha=1,cone=null){
    const axis=b.clone().sub(a)
    let length=axis.length()
    const parent=group(all)
    aimRay(parent.quaternion,axis)
    function beam(ra,rb,color,opacity,order,depth=true){
      const m=new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,depthTest:depth})
      const o=mesh(parent,m,0,.5,0,new T.CylinderGeometry(rb,ra,1,10,1,true))
      o.renderOrder=order
    }
    if(cone)beam(cone[0],cone[1],0x856aff,.14,2,true)
    if(r>.009)beam(r*2.48,r*2.48,c,.24,2,true)
    beam(r,r,c,alpha,4)
    if(r>.009)beam(r*.37,r*.37,0xfff7fb,.95,5)
    parent.position.copy(a)
    function set(progress){
      parent.visible=progress>0
      parent.scale.y=length*T.MathUtils.clamp(progress,0,1)
    }
    set(0)
    function align(){
      axis.subVectors(b,a);length=axis.length()
      parent.position.copy(a);aimRay(parent.quaternion,axis)
    }
    return {a,b,get length(){return length},set,align,object:parent}
  }
  const drive=[],column=[]
  for(let i=0;i<marks.length-1;i++){
    if(i===5||i===6)continue
    const list=i<5?drive:column
    const ray=segment(marks[i],marks[i+1],i<5?hot:violet,i<5?.021:i<11?.022:.0195,.99)
    ray.i=i
    ray.dot=bloom(ray.a,0xffffff,.29,7)
    ray.glint=bloom(ray.b,i<5?hot:violet,.23)
    list.push(ray)
  }
  const start=marks[5],focus=marks[7]
  const fan=[]
  function branch(p,weight){
    const out=segment(start,p,0x934aff,weight,.83)
    const back=segment(p,focus,0x7621e9,weight,.77)
    const tip=bloom(start,0xe8c4ff,.116,6)
    const glint=bloom(p,0xb87bff,.118,6)
    fan.push({out,back,tip,glint})
  }
  // All hits lie on the surface used to build the collector, with the same
  // two foci. Include the representative point used by the label layer.
  branch(marks[6],.014)
  for(let i=0;i<14;i++)branch(vec(collectorPoint(.948,2*Math.PI*(i+.38)/14)),.0105)
  for(let i=0;i<7;i++)branch(vec(collectorPoint(.56,2*Math.PI*(i+.12)/7)),.008)
  const total=fan[0].out.length+fan[0].back.length
  const shortest=Math.min(...fan.map(r=>r.out.length))
  const halo=bloom(start,0xff6524,1.18,8),core=bloom(start,0xfffadb,.54,9)
  const image=bloom(focus,0xa036ff,.95,10),point=bloom(focus,0xfff5ff,.34,11)
  const droplet=mesh(all,new T.MeshStandardMaterial({metalness:.73,roughness:.17,color:0xd7e7fc}),start.x,3.56,0,new T.SphereGeometry(.065,26,18))
  for(const [obj,name] of [[halo,'plasma'],[core,'core'],[image,'IF glow'],[point,'IF peak'],[droplet,'Sn']])obj.name=name
  let lo=0,hi=17
  // A single moving ray from object to image. Neither glints nor the line
  // mesh can leak through an opaque cell or a closed cabinet.
  function register(points){
    if(!points||points.length!==8)throw Error('光路应含物面、六镜和晶圆')
    for(let j=0;j<8;j++)marks[j+11].fromArray(points[j])
    for(const ray of column){
      ray.align()
      ray.glint.position.copy(ray.b)
    }
  }
  function line(ray,p,blink=0){
    ray.set(p)
    ray.dot.visible=p>0&&p<1
    ray.glint.visible=p>=1
    if(ray.dot.visible)ray.dot.position.lerpVectors(ray.a,ray.b,p)
    if(ray.glint.visible)ray.glint.scale.setScalar(.23+.053*blink)
  }
  function show(visible,first=0,last=17){
    all.visible=visible;lo=first;hi=last
    // Reset hidden ranges too: a frame can be sought in either direction.
    if(visible)update(0,0)
  }
  function update(clock,progress){
    if(!all.visible)return
    const overview=lo===0&&hi===17,collectorOnly=lo===5
    const f=progress??((clock%9)/9)
    const s=overview?Math.min(f/.63,1):hi===4?f*.26:f
    const {plasma,emit,reflect,focus:arrival}=sourceTimes
    const isSource=lo<=5&&hi>=4
    const advance=s<emit?0:s<reflect?
      shortest*ramp(s,emit,reflect):shortest+(total-shortest)*ramp(s,reflect,arrival)
    const burn=collectorOnly?1:ramp(s,plasma,plasma+.022)
    const pulse=Math.exp(-((s-.234)**2)/.002)
    halo.visible=core.visible=isSource&&burn>0
    halo.scale.setScalar((.82+.38*pulse)*burn)
    core.scale.setScalar((.38+.18*pulse)*burn)
    halo.material.opacity=core.material.opacity=burn*(1-.6*ramp(s,emit,arrival))
    droplet.visible=isSource&&!collectorOnly&&s<plasma+.008
    droplet.position.y=T.MathUtils.lerp(3.53,start.y,ramp(s,0,.12))
    // The incident drive laser travels along +x. Compression is axial;
    // expansion in the transverse plane keeps the ellipsoid volume fixed.
    const spread=1+1.07*ramp(s,.12,plasma)
    droplet.scale.set(1/(spread*spread),spread,spread)
    for(const ray of drive){
      const enabled=ray.i>=lo&&ray.i<=hi
      let p=0
      if(enabled&&s<.316){
        const n=5-lo
        const travel=s<.144?ramp(s,.033,.12):ramp(s,.144,plasma)
        p=T.MathUtils.clamp(travel*n-(ray.i-lo),0,1)
      }
      if(enabled&&(overview||hi===4||lo===4)&&s>=plasma)p=1
      line(ray,p)
      if(ray.i===4)ray.glint.visible=false
    }
    const fanOn=lo<=5&&hi>=6&&s>emit
    for(const {out,back,tip,glint} of fan){
      const l=fanOn?advance:0
      out.set(l/out.length)
      back.set((l-out.length)/back.length)
      glint.visible=fanOn&&l>=out.length
      tip.visible=fanOn&&s<arrival
      if(tip.visible){
        if(l<out.length)tip.position.lerpVectors(out.a,out.b,l/out.length)
        else tip.position.lerpVectors(back.a,back.b,(l-out.length)/back.length)
      }
    }
    image.visible=point.visible=fanOn&&s>=arrival
    const flash=Math.exp(-((s-.893)**2)/.00145)
    image.scale.setScalar(.78+.38*flash);point.scale.setScalar(.28+.11*flash)
    for(const ray of column){
      const p=overview?ramp(f,arrival*.63,.982)*column.length-(ray.i-7):
       ray.i>=lo&&ray.i<=hi?ramp(f,.02,.92)*(hi-lo+1)-(ray.i-lo):0
      line(ray,T.MathUtils.clamp(p,0,1),Math.cos(clock*3+ray.i))
      if(p>=1&&f<.99){
        ray.dot.visible=true
        ray.dot.position.lerpVectors(ray.a,ray.b,(clock*1.14+ray.i*.07)%1)
      }
    }
  }
  return {show,update,all,fan,register,marks,column,drive}
}
