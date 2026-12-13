import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {buildSync} from 'esbuild'
import * as T from 'three'
import {buildImported} from '../../src/model/imported.js'

// Use the site's parseTable, including the production import of binary data.
// No WebGL context or browser is needed for coordinate and buffer assertions.
const src=buildSync({stdin:{contents:"export {parseTable} from './src/io/adapters.js'",
 resolveDir:fileURLToPath(new URL('../../',import.meta.url))},bundle:true,
 loader:{'.bin':'binary'},platform:'browser',format:'cjs',write:false})
const mod={exports:{}}
new Function('module',src.outputFiles[0].text)(mod)
const {parseTable}=mod.exports
const demo=key=>parseTable(readFileSync(new URL('../../examples/'+key+'.csv',import.meta.url),'utf8'))
const particles='particle_id,time_s,x_mm,y_mm,z_mm,diameter_um,status\n'
const cells='cell_id,x_mm,y_mm,area_m2,E_W_m2'
const field=q=>buildImported(new T.Group(),null,q)
const approx=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<=eps,a+' vs '+b)
const vector=(a,b,eps=1e-5)=>a.forEach((v,j)=>approx(v,b[j],eps))
const xyz=p=>[p.x,p.y,p.z??0]
const node=(view,k)=>view.root.getObjectByName('import:'+k)
const point=(view,k,i=0)=>view.fromScene(new T.Vector3().fromBufferAttribute(node(view,k).geometry.getAttribute('position'),i).toArray())
function cellPoint(view,i){
 const m=new T.Matrix4()
 node(view,'cells').getMatrixAt(i,m)
 return view.fromScene(new T.Vector3().setFromMatrixPosition(m).toArray())
}
function assertVisible(view){
 const {focus,dir,size,width}=view.camera
 const cam=new T.OrthographicCamera(-width/2,width/2,size/2,-size/2,.01,100)
 cam.position.fromArray(dir).normalize().multiplyScalar(26);cam.lookAt(...focus);cam.updateMatrixWorld(true)
 view.root.updateMatrixWorld(true)
 const box=new T.Box3().setFromObject(view.root)
 for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
  const p=new T.Vector3(x,y,z).project(cam)
  assert.ok([p.x,p.y,p.z].every(x=>Math.abs(x)<1.001),'camera frame must include data and axes')
 }
}

test('Particle CSV uses one metric frame and preserves the supplied terminal states',()=>{
 const q=demo('particles');q.i=7
 const view=field(q),initial=view.meta()
 assert.equal(initial.index,7)
 assert.equal(initial.time_s,q.times[7])
 assert.equal(initial.registered,false)
 assert.deepEqual(initial.axes,['X','Y','Z'])
 assert.equal(initial.axisUnit,'mm')
 assert.deepEqual(initial.bounds,{x:[-70,100],y:[-48,35.99396],z:[-19.99929,19.94544]})
 assert.deepEqual(view.layers(),[])
 const a=view.toScene([0,0,0])
 for(let k=0;k<3;k++){
  const b=new Array(3).fill(0);b[k]=1
  approx(view.toScene(b)[k]-a[k],1/initial.mmPerUnit)
 }
 for(let i=0;i<q.times.length;i++){
  assert.equal(view.update((view.progress(i)*8.1)/8.1).index,i)
 }
 for(const [axis,ticks] of Object.entries(initial.ticks))for(const tick of ticks){
  const k=['x','y','z'].indexOf(axis)
  approx(view.fromScene(tick.at)[k],tick.value)
  approx(tick.value/initial.tickStep_mm,Math.round(tick.value/initial.tickStep_mm))
 }
 for(const i of [0,13,31,q.times.length-1,3,1,0,q.times.length-1]){
  const m=view.update(view.progress(i)),t=q.times[i]
  assert.equal(m.index,i);assert.equal(m.time_s,t)
  const totals={moving:0,escaped:0,wall:0,remaining:0}
  let segments=0
  for(const path of q.paths){
   const known=path.filter(p=>p.t<=t),p=known.at(-1)
   if(!p)continue
   vector(point(view,p.status,totals[p.status]++),xyz(p))
   segments+=known.length-1
  }
  assert.deepEqual(m.counts,totals)
  assert.equal(node(view,'trails').geometry.drawRange.count,2*segments)
 }
 const end=view.meta()
 assert.deepEqual(end.counts,{moving:0,escaped:18,wall:12,remaining:6})
 assert.equal(end.segments,1405);assert.equal(end.time_s,.078)
 assert.equal(q.i,7,'no implicit mutation of the external slider')
 assertVisible(view)
 view.dispose()
})

test('Nonuniform sample intervals, delayed start and reverse seek do not invent observations',()=>{
 const q=parseTable(particles+'a,2,1,2,3,.1,moving\na,3,7,8,9,.1,wall\nb,8,1,6,-4,.2,moving\nb,12,2,3,-5,.2,escaped')
 const view=field(q)
 assert.equal(view.meta(.05).time_s,2)
 assert.equal(view.meta(.5999).time_s,3)
 assert.equal(view.meta().visible,1)
 assert.equal(view.meta(.6).time_s,8)
 assert.equal(view.meta().visible,2)
 assert.equal(view.meta().segments,1)
 vector(point(view,'trails',0),[1,2,3])
 vector(point(view,'trails',1),[7,8,9])
 vector(point(view,'moving'),[1,6,-4])
 vector(point(view,'wall'),[7,8,9])
 assert.equal(view.update(1).segments,2)
 vector(point(view,'trails',2),[1,6,-4])
 vector(point(view,'trails',3),[2,3,-5])
 assert.equal(view.meta(0).visible,1)
 assert.equal(view.meta().segments,0)
 assert.equal(node(view,'wall').visible,false)
 q.i=2;assert.equal(view.update().time_s,8)
 view.dispose()
})

test('Cell example preserves centres, independently integrates both layers and moves the selected ring',()=>{
 const q=demo('collector');q.i=48
 const view=field(q),first=view.meta()
 const incidentColors=node(view,'cells').instanceColor.array.slice()
 assert.equal(first.index,48)
 assert.equal(first.length,368)
 assert.deepEqual(first.axes,['X','Y'])
 assert.deepEqual(first.bounds,{x:[-66,66],y:[-66,66],z:[0,0]})
 assert.equal(first.layer,'flux');assert.equal(first.valueUnit,'W/m²')
 assert.equal(first.registered,false)
 approx(first.integral_W,21.2310495828,1e-10)
 approx(first.absorbed_W,first.integral_W*.31,1e-10)
 approx(first.totalArea_m2,368*3.6e-5,1e-15)
 for(let j=0;j<q.cells.length;j++){
  const c=q.cells[j]
  vector(cellPoint(view,j),xyz(c))
  const m=view.meta(view.progress(j))
  assert.equal(m.index,j)
  assert.equal(m.selected.id,c.id)
  assert.equal(m.selected.value,c.e)
  vector(view.fromScene(node(view,'selection').position.toArray()),xyz(c))
 }
 q.absorb=true
 const next=view.update()
 assert.equal(next.index,48)
 assert.deepEqual(next.values.map(v=>v.unit),['mm','mm','m²','%','W/m²','W'])
 assert.equal(next.values[3].value,'31')
 assert.equal(next.absorb,true)
 approx(next.selected.value,q.cells[48].e*.31)
 approx(next.integral_W,first.absorbed_W)
 assert.deepEqual(next.range,first.range)
 approx(next.peakValue,first.range[1]*.31)
 assert.notDeepEqual(node(view,'cells').instanceColor.array,incidentColors)
 assertVisible(view)
 view.dispose()
})

test('Cell layers use each row’s own area and absorptance, including zero and missing absorptance',()=>{
 const q=parseTable(cells+',absorptance\nx,0,1,2,10,0.1\ny,1,1,4,5,1\nz,2,1,1,1,0')
 const view=field(q),initial=view.meta()
 assert.equal(initial.integral_W,41)
 assert.equal(initial.peakIndex,0)
 const mesh=node(view,'cells'),v=mesh.instanceColor.version
 const oldColor=mesh.instanceColor.array.slice()
 q.absorb=true
 assert.equal(view.update().integral_W,22)
 assert.equal(view.meta().index,1)
 assert.equal(view.meta().selected.power_W,20)
 assert.equal(mesh.instanceColor.version,v+1)
 assert.notDeepEqual(mesh.instanceColor.array,oldColor)
 assert.equal(view.update(1).selected.value,0)
 assert.equal(mesh.instanceColor.version,v+1,'seeking should not upload all colours')
 view.dispose()
 const g=parseTable(cells+'\nonly,10.3,-15.6,.01,0')
 g.absorb=true
 const single=field(g)
 assert.equal(single.progress(),0)
 assert.equal(single.meta(1).index,0)
 assert.equal(single.meta().canAbsorb,false)
 assert.equal(single.meta().absorb,false)
 assert.equal(single.meta().absorbed_W,null)
 assert.equal(single.meta().selected.absorbed_W_m2,null)
 assert.deepEqual(single.meta().range,[0,0])
 assert.ok(single.meta().values.every(t=>typeof t.value==='string'))
 vector(cellPoint(single,0),[10.3,-15.6,0])
 assertVisible(single);single.dispose()
})
test('One particle, one observation, and repeated disposal leave adjacent model data intact',()=>{
 const q=parseTable(particles+'k,2.75,123,-19.34,72.39,.033,remaining')
 const parent=new T.Group(),model=new T.Group();parent.add(model)
 const view=buildImported(parent,null,q)
 assert.equal(view.progress(1),0)
 assert.equal(view.meta(0).index,0)
 assert.equal(view.meta(1).time_s,2.75)
 assert.equal(view.meta().segments,0)
 assert.equal(view.meta().counts.remaining,1)
 assert.equal(node(view,'remaining').geometry.drawRange.count,1)
 vector(point(view,'remaining'),[123,-19.34,72.39])
 assertVisible(view)
 let disposed=0
 node(view,'remaining').material.map.addEventListener('dispose',()=>disposed++)
 view.dispose();view.dispose()
 assert.deepEqual(parent.children,[model]);assert.equal(disposed,1)
})

function footprint(view){
 let total=0,objects=0
 const seen=new Set()
 function include(a){
  if(a&&!seen.has(a)){seen.add(a); total+=a.byteLength}
 }
 view.root.traverse(o=>{
  if(!o.geometry)return
  objects++
  for(const a of Object.values(o.geometry.attributes)){
   include(a.array)
   assert.ok(a.array.every(Number.isFinite))
  }
  include(o.geometry.index?.array)
  include(o.material.map?.image?.data)
  include(o.instanceMatrix?.array)
  include(o.instanceColor?.array)
 })
 return {total,objects}
}
test('Maximum particle table keeps a single static trail buffer for 1,200 independent tracks',()=>{
 const rows=[]
 for(let i=0;i<20000;i++){
  const id=i%1200
  rows.push([id,i,1e8+i*.001,id-600,i*.0001,.07,i>=18800?'wall':'moving'].join(','))
 }
 const q=parseTable(particles+rows.join('\n'))
 const view=field(q)
 const positions=node(view,'trails').geometry.attributes.position
 for(let j=0;j<48;j++){
  const i=(j*1237)%20000,m=view.update(view.progress(i))
  assert.equal(m.index,i);assert.equal(m.visible,Math.min(i+1,1200))
  assert.equal(m.segments,Math.max(0,i+1-1200))
 }
 const m=view.meta(1)
 assert.equal(m.counts.wall,1200)
 assert.equal(m.segments,18800)
 assert.equal(m.samples,20000)
 assert.equal(node(view,'trails').geometry.attributes.position,positions)
 assert.equal(positions.version,0)
 const gpu=footprint(view)
 assert.ok(gpu.total<700000);assert.ok(gpu.objects<=12)
 assertVisible(view)
 view.dispose()
})

test('Maximum cell table draws 20,000 centres in a single batch with reusable buffers',()=>{
 const rows=[]
 for(let j=0;j<20000;j++)rows.push([j,j%200,Math.floor(j/200),1e-6,j%103,(j%7)/6].join(','))
 const q=parseTable(cells+',absorptance\n'+rows.join('\n'))
 const view=field(q)
 const grid=node(view,'cells')
 assert.equal(grid.isInstancedMesh,true)
 assert.equal(grid.count,20000)
 const matrices=grid.instanceMatrix
 for(let j=0;j<40;j++){
  const i=(j*673)%20000
  q.absorb=(j%5===0)
  const r=view.update(view.progress(i))
  assert.equal(r.index,i)
  assert.equal(r.absorb,q.absorb)
  vector(cellPoint(view,i),xyz(q.cells[i]))
 }
 assert.equal(matrices,grid.instanceMatrix)
 const gpu=footprint(view)
 assert.ok(gpu.total<1650000);assert.ok(gpu.objects<=12)
 assertVisible(view);view.dispose()
})
