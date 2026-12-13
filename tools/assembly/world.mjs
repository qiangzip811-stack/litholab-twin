// Headless geometric audit of the exact built instrument (no renderer).
// Read the same source entry point, dynamic surfaces and transform hierarchy
// that the web view uses. The small canvas shim provides procedural textures.
import {buildSync} from 'esbuild'
import {createCanvas} from '@napi-rs/canvas'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import * as T from 'three'
import {sourceMesh} from './clearance.mjs'
import {toPrescription} from '../../src/model/register.js'

const repo=fileURLToPath(new URL('../../',import.meta.url))
const req=createRequire(import.meta.url)
let components
function sourceEntry(){
  if(components)return components
  const out=buildSync({stdin:{contents:[
      "export {buildMachine} from './tour/src/machine.js'",
      "export {makeLightPath} from './tour/src/beams.js'"
    ].join('\n'),resolveDir:repo},loader:{'.bin':'binary'},platform:'node',bundle:true,
    define:{__OFFLINE__:'false',__ENGINE__:'""'},target:'node22',format:'cjs',write:false,external:['three']})
  const m={exports:{}}
  const doc={createElement(name){
    if(name!=='canvas')throw new Error('Geometry build requested unexpected DOM node '+name)
    return createCanvas(16,16)
  }}
  new Function('require','module','exports','document',out.outputFiles[0].text)(req,m,m.exports,doc)
  components=m.exports
  return components
}
export function instrument(){
  const {buildMachine,makeLightPath}=sourceEntry()
  const root=new T.Group()
  const machine=buildMachine(root)
  const path=makeLightPath(new T.Group(),machine.points)
  return {root,machine,path}
}

function groupID(part,path){
  if(part==='projection'){
    const link=path.find(s=>/^M[1-6]:(?:strut-\d|bearing-rail)$/.test(s))
    if(link)return link
    const mirror=path.find(s=>/^M[1-6]$/.test(s))
    if(mirror){
      if(path.includes(mirror+':glass'))return mirror+':glass'
      if(path.some(s=>s.includes('镜座')||s.includes('carrier')))return mirror+':carrier'
      return path.find(s=>s.startsWith(mirror+':'))||mirror+':other'
    }
    return path[0]||'projection-frame'
  }
  if(part==='stage'||part==='handler'){
    const wafer=path.find(s=>['exposure-wafer','metrology-wafer','transfer-wafer'].includes(s))
    return part+' / '+(wafer||path[0]||'other')
  }
  return part
}
function append(chunks,tag,o,transform){
  let acc=chunks.get(tag)
  if(!acc){acc={vertices:[],indices:[],meshes:0};chunks.set(tag,acc)}
  const g=o.geometry,v=g.attributes.position,id=g.index
  if(!v?.count)return
  const p=new T.Vector3()
  const offset=acc.vertices.length/3
  const lo=Math.max(0,g.drawRange.start)
  const hi=Math.min(id?.count??v.count,lo+g.drawRange.count)
  if((hi-lo)%3)throw new Error('Non-triangular draw range in '+tag)
  for(let i=0;i<v.count;i++){
    p.fromBufferAttribute(v,i).applyMatrix4(transform)
    if(!Number.isFinite(p.x+p.y+p.z))throw new RangeError('Non-finite mesh position in '+tag)
    const [x,y,z]=toPrescription([p.x,p.y,p.z])
    acc.vertices.push(x,y,z)
  }
  for(let k=lo;k<hi;k++)acc.indices.push(offset+(id?id.getX(k):k))
  acc.meshes++
}

export function collect(model,{parts=Object.keys(model.machine.parts),byPath=false}={}){
  model.root.updateMatrixWorld(true)
  const chunks=new Map()
  for(const part of parts){
    const top=model.machine.parts[part]
    top.traverse(o=>{
      if(!o.isMesh||o.isSprite) return
      let cur=o
      const names=[]
      while(cur&&cur!==top){
        if(cur.userData.annotation||cur.name.endsWith(':annotations'))return
        if(cur.name)names.unshift(cur.name)
        cur=cur.parent
      }
      const base=groupID(part,names)
      const key=byPath?[base,...names,o.material?.name||o.material?.color?.getHexString()||''].join(' / '):base
      if(o.isInstancedMesh){
        const mat=new T.Matrix4()
        for(let i=0;i<o.count;i++){
          o.getMatrixAt(i,mat)
          append(chunks,key,o,mat.premultiply(o.matrixWorld))
        }
      }else append(chunks,key,o,o.matrixWorld)
    })
  }
  const objects=[]
  for(const [tag,acc] of chunks){
    if(!acc.indices.length)continue
    const obj=sourceMesh(acc.vertices,acc.indices,tag)
    obj.meshes=acc.meshes
    objects.push(obj)
    acc.vertices=acc.indices=null
  }
  return objects
}
