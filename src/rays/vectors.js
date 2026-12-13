// Optional *built-in E04 only* three-component displacements. This codec
// reconstructs only the archived time samples. It never fits a new run.
import { geometry } from './geometry.js'
export { vectorSHA256, vectorBytes } from '../../data/rays/vector-hash.js'

const dimension=geometry.reduce((n,g)=>n+3*g.xyz_mm.length,0)
export function checksum(bytes){
  let hash=2166136261
  for(const n of bytes)hash=Math.imul(hash^n,16777619)
  return hash>>>0
}

/** Decode the optional E04 vector sidecar. Returns a pure per-frame enricher. */
export function decodeVectors(input){
  const data=input instanceof Uint8Array?input:new Uint8Array(input)
  const view=new DataView(data.buffer,data.byteOffset,data.byteLength)
  const invalid=()=>{throw new RangeError('E04 三分量位移包损坏或版本不匹配')}
  if(data.length<20||data.length>1e6||String.fromCharCode(...data.subarray(0,8))!=='E04XYZ01')invalid()
  const count=view.getUint16(8,true),n=view.getUint16(10,true),rank=view.getUint16(12,true)
  if(n!==dimension||count!==121||view.getUint16(14,true)!==15||rank<1||rank>36)invalid()
  if(view.getUint32(16,true)!==checksum(data.subarray(20)))invalid()
  const times=new Float64Array(count), angle=new Float64Array(count)
  let at=20
  const number=()=>{
    if(at+8>data.length)invalid()
    const x=view.getFloat64(at,true)
    if(!Number.isFinite(x))invalid()
    at+=8
    return x
  }
  for(let i=0;i<count;i++){times[i]=1.5*i;angle[i]=number()}
  const modes=[]
  for(let k=0;k<rank;k++){
    if(at+4>data.length)invalid()
    const scale=view.getUint32(at,true)
    if(!scale||scale>2147483647)invalid()
    at+=4
    const c=new Float64Array(count),basis=new Float64Array(n)
    for(let i=0;i<count;i++)c[i]=number()
    for(let j=0;j<n;j++){
      let word=0,byte,mult=1
      do {
        if(at>=data.length||mult>268435456)invalid()
        byte=data[at++]; word+=(byte&127)*mult; mult*=128
      }while(byte&128)
      const code=(word&1)?-(word+1)/2:word/2
      if(Math.abs(code)>scale)invalid()
      basis[j]=code/scale
    }
    modes.push({c,basis})
  }
  if(at!==data.length)invalid()

  return function enrich(frame){
    const seq=frame?.seq
    if(!Number.isInteger(seq)||seq<0||seq>=count||frame.time_s!==times[seq]||
       (frame.runId!=null&&frame.runId!=='E04')||
       !Number.isFinite(frame.actual?.angle)||Math.abs(frame.actual.angle-angle[seq])>1e-12||
       frame.mirrors?.length!==geometry.length)
      throw new RangeError('本位移包仅用于内置 E04 同时刻原始工况')
    const v=new Float64Array(n)
    for(const {c,basis} of modes){
      const coef=c[seq]
      for(let j=0;j<n;j++)v[j]+=basis[j]*coef
    }
    let j=0
    const mirrors=frame.mirrors.map((m,i)=>{
      const g=geometry[i],len=g.xyz_mm.length
      if(m.id!==g.id||m.grid?.[0]!==g.grid[0]||m.grid?.[1]!==g.grid[1]||m.normal_nm?.length!==len)
        throw new RangeError('请先读取 E04 六镜原生表面数据')
      const u=v.subarray(j,j+3*len)
      j+=3*len
      // The independently archived normal data may be Float32. A mismatch
      // disables this optional path instead of overwriting the original run.
      for(let r=0;r<len;r++){
        const a=g.normals[r],k=3*r
        const d=u[k]*a[0]+u[k+1]*a[1]+u[k+2]*a[2]
        if(!Number.isFinite(m.normal_nm[r])||!(Math.abs(d-m.normal_nm[r])<=1e-7))
          throw new RangeError(g.id+' 法向位移与 E04 同帧投影不一致')
      }
      return {...m,xyz_displacement_nm:u}
    })
    return {...frame,mirrors,vectorOrigin:'E04-ROM-reconstruction'}
  }
}
