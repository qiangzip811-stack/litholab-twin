// CPU-only assembly sampling in the common, right-handed G3 world (mm).
// All paths are ordered Object, M1 ... M6, Wafer. "field" is the index 0..2.
import {readFileSync} from 'node:fs'
import {traceFan,traceForwardFan,fields_mm} from '../../src/rays/index.js'
import {modes} from '../../src/rays/diffraction.js'
import {decodeVectors} from '../../src/rays/vectors.js'

const read=p=>readFileSync(new URL('../../'+p,import.meta.url))
const pupil=[]
for(let j=0;j<=44;j++)for(let i=0;i<=44;i++){
  const x=-1.07+i*(2.14/44),y=-1.07+j*(2.14/44)
  if(x*x+y*y<=1.07*1.07+1e-14)pupil.push([x,y])
}
const orders=modes()
const abbe=orders.map(m=>m.uv)

export const frame117=()=>{
  const samples=JSON.parse(read('tests/rays/e04-chief.json'))
  const add=decodeVectors(read('data/rays/e04-vectors.bin'))
  return add({...samples.find(s=>s.time_s===117),runId:'E04',seq:78})
}
export function opticalStates(){
  const f=frame117()
  return {cold:null,e04_117:f,m2_plus_005:{...f,runId:'M2-shift-on-E04-117',actual:{...f.actual,angle:.005}}}
}
export function* opticalSamples(frame=null,options={}){
  const {includeBlocked=false,forward=false,kinds=['pupil','abbe'],fields=[0,1,2]}=options
  const fan=forward?traceForwardFan:traceFan
  for(const field of fields)for(const kind of kinds){
    if(kind!=='pupil'&&kind!=='abbe')throw new TypeError('Unexpected sample channel '+kind)
    const array=kind==='pupil'?pupil:abbe
    for(let i=0;i<array.length;i+=96){
      const rays=fan(frame,field,array.slice(i,i+96))
      for(let j=0;j<rays.length;j++){
        const r=rays[j],order=kind==='abbe'?orders[i+j]:null
        if(!includeBlocked&&!r.admitted)continue
        yield {field,field_mm:fields_mm[field][0],index:i+j,kind,uv:r.uv,
          admitted:r.admitted,points:r.points,stop:r.stop,hits:r.hits,
          weighting:order?.power??null,blockedAt:r.blockedAt??null,launch:r.launch}
      }
    }
  }
}
