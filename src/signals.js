import {gunzipSync,strFromU8} from 'fflate'
import virtual from '../data/e04/probes.bin'
let records
export const loadSensors=()=>records??=JSON.parse(strFromU8(gunzipSync(virtual)))
// External readings are joined only on the exact calibrated sensor ID and
// recorded physical frame. No extrapolation across missing rows.
export function measuredAt(dataset,point,idx){
 if(dataset?.type!=='sensor')return null
 const group=dataset.groups.find(g=>g[0].id===point.id)
 const r=group?.find(q=>q.index===idx)
 if(!r)return null
 const error=r.value-point.dT_K
 return {value:r.value,tolerance:r.tol,error,alert:Math.abs(error)>r.tol,example:!!dataset.example}
}
export function instruments(s,mi=s.mi){
 if(!s.run.packaged)return null
 return loadSensors()[s.i].mirrors[mi].sensors.map((p,j)=>({...p,j,measurement:measuredAt(s.imported,p,s.i)}))
}
