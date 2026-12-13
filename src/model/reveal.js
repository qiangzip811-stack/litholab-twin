// Every movable group gets an independent short cutaway transition. Frozen
// hardware batches are never duplicated, and the active cell never detaches.
import * as T from 'three'
export function cutaway(modules,rig){
 const groups=new Map()
 const include=(name,g)=>{
  const variant=new Map()
  groups.set(name,{g,weight:g.visible?1:0,goal:1,variant,original:new Map()})
 }
 for(const [name,g] of Object.entries(modules))if(name!=='projection')include(name,g)
 for(const [k,c] of rig.cells.entries()){include('cell'+k,c.node);include('legs'+k,c.links)}
 include('cage',rig.cage)
 let moving=false
 function finish(e){
  for(const [o,m] of e.original)o.material=m
  e.original.clear()
 }
 function alpha(e,v){
  const {g,variant,original}=e
  e.weight=v
  if(v===0||v===1){finish(e);g.visible=v>0;return}
  g.visible=true
  if(!original.size)g.traverse(o=>{
   if(!o.isMesh||Array.isArray(o.material)||o.userData.dynamic)return
   const m=o.material
   if(!variant.has(m)){
    const a=m.clone()
    a.transparent=true;a.depthWrite=false;a.side=T.FrontSide
    variant.set(m,a)
   }
   original.set(o,m);o.material=variant.get(m)
  })
  for(const [m,mat] of variant)mat.opacity=m.opacity*v
 }
 function apply(opt,instant){
  const whole=opt.kind==='machine'&&!opt.part&&!opt.lesson?.ids
  const local=opt.kind==='surface',rays=opt.kind==='rays',field=opt.kind==='imaging'
  const ids=whole?Object.keys(modules).filter(id=>id!=='shell'||opt.shell):local?['projection']:
   rays?['projection','stage','mask']:field?['stage','projection']:opt.lesson?.ids||[opt.part]
  const visible=new Set(ids)
  const column=visible.has('projection')
  for(const [name,e] of groups){
   const cell=/^(cell|legs)(\d)$/.exec(name)
   const yes=cell?column&&(!local||opt.mi===+cell[2])&&!(rays&&opt.open&&cell[1]==='legs')&&(!field||+cell[2]===4||+cell[2]===5):
    name==='cage'?column&&!local&&!field&&!(rays&&opt.open):visible.has(name)
   e.goal=Number(yes)
   if(instant)alpha(e,e.goal)
   else if(e.weight!==e.goal)moving=true
  }
 }
 function tick(dt){
  if(!moving)return false
  moving=false
  for(const e of groups.values())if(e.weight!==e.goal){
   const next=e.weight+(e.goal?1:-1)*dt*(e.goal?2.5:3.8)
   alpha(e,T.MathUtils.clamp(next,0,1))
   if(e.weight!==e.goal)moving=true
  }
  return true
 }
 function dispose(){for(const e of groups.values()){finish(e);for(const m of e.variant.values())m.dispose()}}
 return {apply,tick,dispose}
}
