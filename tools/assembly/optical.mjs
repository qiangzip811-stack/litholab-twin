import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {geometry,poses,pointWorld,pointLocal,surfaceAt,ORDER} from '../../src/rays/index.js'
import {opticalSamples,opticalStates} from './sample.mjs'
import {fingerprint,validateReference} from './acceptance.mjs'
import {sourceMesh,probe,boxGap,relation,crossing} from './clearance.mjs'

export const pathName=j=>ORDER[j]+' → '+ORDER[j+1]
export const keyOf=r=>({field_mm:r.field_mm,channel:r.kind,sample:r.index,uv:r.uv,launch:r.launch})

// This is an independent tessellation of the mathematical G3 blank. It
// shares only the analytic sag polynomial and native displacement arrays
// with the renderer. It has no Three.js model hierarchy or stage offsets.
export function blank(index,frame=null,sub=6){
  const g=geometry[index], pose=poses(frame)[index]
  const [rows,cols]=g.grid, nx=(cols-1)*sub+1, ny=(rows-1)*sub+1
  const n=nx*ny, pts=new Float64Array(n*6),ix=[]
  const d=frame?.mirrors[index]?.xyz_displacement_nm
  if(frame&&d?.length!==rows*cols*3)throw new TypeError('This reference audit expects native full vector displacements')
  for(let j=0;j<ny;j++){
    const y0=Math.min(Math.floor(j/sub),rows-2),v=j/sub-y0
    const y=g.y_mm[y0]*(1-v)+g.y_mm[y0+1]*v
    const w=g.width_mm[y0]*(1-v)+g.width_mm[y0+1]*v
    for(let i=0;i<nx;i++){
      const x0=Math.min(Math.floor(i/sub),cols-2),u=i/sub-x0
      const x=w*(2*i/(nx-1)-1)
      const p=[x,y,surfaceAt(index,x,y)[0]]
      if(d)for(let k=0;k<3;k++){
        const a=3*(y0*cols+x0)+k,b=a+3*cols
        p[k]+=1e-6*((d[a]*(1-u)+d[a+3]*u)*(1-v)+(d[b]*(1-u)+d[b+3]*u)*v)
      }
      pts.set(pointWorld(pose,p),3*(j*nx+i))
      p[2]+=g.thickness_mm
      pts.set(pointWorld(pose,p),3*(n+j*nx+i))
    }
  }
  function quad(a,b,c,d){ix.push(a,b,c,a,c,d)}
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const k=j*nx+i, l=k+nx
    quad(k,l,l+1,k+1)
    quad(k+n,k+n+1,l+n+1,l+n)
  }
  for(let i=0;i<nx-1;i++){
    const k=(ny-1)*nx+i
    quad(i,i+1,i+n+1,i+n)
    quad(k,k+n,k+n+1,k+1)
  }
  for(let j=0;j<ny-1;j++){
    const k=j*nx,l=k+nx-1
    quad(k,k+n,k+n+nx,k+nx)
    quad(l,l+nx,l+nx+n,l+n)
  }
  return sourceMesh(pts,ix,g.id)
}

export function checkBlanks(frame,sub=6,{forward=false}={}){
  const f=frame??null, ps=poses(f), objects=geometry.map((_,i)=>blank(i,f,sub))
  const gaps=[],piercings=[],self=[],edges=objects.map(()=>null),boxPairs=[]
  const nearest=objects.map(()=>Array(7).fill(null))
  const wafer=objects.map(m=>({id:m.tag,minZ_mm:m.box.min.z}))
  for(let i=0;i<objects.length;i++)for(let j=0;j<i;j++){
    const a=objects[i],b=objects[j],across=crossing(a,b)
    const low=boxGap(a.box,b.box)
    const q=relation(a,b,105)
    if(across)throw new Error('Interference '+a.tag+' '+b.tag)
    boxPairs.push({pair:[a.tag,b.tag],minAabb_mm:low,closest:q})
  }
  let rays=0,modes=0,passed=0,blocked=0,selfCount=0,pierceCount=0
  const counts=[0,0,0],views=[0,0,0]
  for(const ray of opticalSamples(f,{forward,includeBlocked:true})){
    if(!ray.admitted){blocked++;continue}
    const points=ray.points
    if(ray.kind==='abbe'){modes++;views[ray.field]++}
    else{rays++;counts[ray.field]++}
    passed++
    for(let m=0;m<6;m++){
      const hit=ray.hits[m]
      if(!edges[m]||edges[m].gap_mm>hit.gap_mm)
        edges[m]={id:hit.id,...keyOf(ray),gap_mm:hit.gap_mm,local_mm:hit.local_mm}
    }
    for(let j=0;j<7;j++){
      const line=probe(points[j],points[j+1])
      for(let m=0;m<6;m++){
        const obj=objects[m]
        if(j===m||j===m+1){
          const h=line.hit(obj,j===m+1?.3:0,j===m?.3:0)
          if(h){
            selfCount++
            if(self.length<8)self.push({id:obj.tag,path:pathName(j),distance:h.distance,location:h.point.toArray(),...keyOf(ray)})
          }
          continue
        }
        const best=nearest[m][j]?.mm??30
        if(best===0){
          if(line.hit(obj))pierceCount++
          continue
        }
        const g=line.gap(obj,best)
        if(!g)continue
        const row={id:obj.tag,pathName:pathName(j),...g,...keyOf(ray),
          localSurface_mm:pointLocal(ps[m],g.object),localRay_mm:pointLocal(ps[m],g.path)}
        nearest[m][j]=row
        if(g.mm===0){pierceCount++;if(piercings.length<8)piercings.push(row)}
      }
    }
  }
  for(const a of nearest)for(const g of a)if(g)gaps.push(g)
  gaps.sort((a,b)=>a.mm-b.mm)
  return {subdivisions:sub,triangles:objects.reduce((s,m)=>s+m.triangles,0),frames:frame?.time_s??null,
    angle_urad:frame?.actual?.angle??null,launch:forward?'object':'wafer',rays,modes,passed,blocked,counts,views,
    pierceCount,piercings,selfCount,self,edges,wafer,boxPairs,gapsBelow30mm:gaps}
}

export function referenceAudit({sub=8,coarse=4}={}){
  const inputSHA256=fingerprint(),states=opticalStates(),checks={}
  if(coarse)checks.coarse_cold=checkBlanks(null,coarse)
  for(const [id,frame] of Object.entries(states)){
    checks[id]=checkBlanks(frame,sub)
    if(frame)checks[id+'_forward']=checkBlanks(frame,sub,{forward:true})
  }
  return {inputSHA256,kind:'G3 prescription / native blanks only',world:'mm',excludeEndpoint_mm:.3,
    nearestQueryLimit_mm:30,pairQueryLimit_mm:105,geometry:'analytic sag sampled inside every native Q1 cell, +local z extrusion',checks}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const quick=process.argv.includes('--quick'),save=process.argv.includes('--save')
  if(quick&&save)throw new Error('A quick check cannot replace the full audit')
  const out=quick?{checks:{cold:checkBlanks(null,4)}}:referenceAudit()
  if(!quick&&fingerprint()!==out.inputSHA256)throw new Error('Optical inputs changed during the check')
  const errors=validateReference(out)
  if(errors.length){for(const error of errors)console.error('FAIL',error);process.exitCode=1}
  if(save&&!process.exitCode)writeFileSync(new URL('../../tests/assembly/optical.json',import.meta.url),JSON.stringify(out,null,2)+'\n')
  for(const [name,v] of Object.entries(out.checks)){
    console.log(name,v.passed,v.pierceCount,v.selfCount,'gaps',v.gapsBelow30mm.map(n=>[n.id,n.pathName,n.mm]))
    if(name==='cold')console.log('near pairs',v.boxPairs.filter(r=>r.closest).map(r=>[r.pair,r.closest.mm]),'min wafer z',Math.min(...v.wafer.map(m=>m.minZ_mm)))
    if(v.pierceCount||v.selfCount){console.log(JSON.stringify({self:v.self,piercings:v.piercings}));process.exitCode=1}
  }
}
