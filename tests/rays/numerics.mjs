import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { loadSolver } from '../../src/solver/index.js'
import { geometry,trace,traceFan,traceForward,traceForwardFan,compareRays,poses,pointWorld,pointLocal }
  from '../../src/rays/index.js'
import { thermalFootprints } from '../../src/rays/footprints.js'
import { recheck } from '../../src/rays/recheck.js'
import { vectorSHA256,vectorBytes,decodeVectors } from '../../src/rays/vectors.js'
import { sub,dot,mul,norm,unit } from '../../src/rays/geometry.js'

const repo=new URL('../../',import.meta.url)
const file=p=>readFileSync(new URL(p,repo))
const stored=JSON.parse(file('tests/rays/e04-chief.json'))
let _archive
function archive(){return _archive??(_archive=JSON.parse(gunzipSync(file('data/e04/e04.json.gz'))))}
const bytes=file('data/rays/e04-vectors.bin')
const enrich=decodeVectors(bytes)
const fixed=JSON.parse(file('data/solver/footprints.json')).mirrors
const maxabs=v=>Math.max(...v.map(Math.abs))
const difference=(a,b)=>maxabs(a.map((v,k)=>v-b[k]))
const absBound=(a,b,msg='')=>assert.ok(Number.isFinite(a)&&Math.abs(a)<=b,msg+' '+a+' > '+b)
const asReplay=f=>({...f,runId:'E04',seq:f.time_s/1.5})
const vectorFrame=enrich(asReplay(stored[1]))
const limitUV=1.07

export function verifyRays(){
  let maxError=0,maxLengthError=0,maxLaw=0,maxNorm=0,maxRoundtrip=0
  const pupil=[]
  for(const g of geometry){
    const [ny,nx]=g.grid
    assert.equal(g.xyz_mm.length,nx*ny)
    for(const [k,p] of g.xyz_mm.entries()){
      maxRoundtrip=Math.max(maxRoundtrip,difference(pointLocal(g,pointWorld(g,p)),p))
      maxNorm=Math.max(maxNorm,Math.abs(norm(g.normals[k])-1))
    }
  }
  for(const fi of [0,1,2]){
    let launched=0,admitted=0
    for(let row=0;row<45;row++){
      for(let col=0;col<45;col++){
        const uv=[(col/22-1)*limitUV,(row/22-1)*limitUV]
        if(uv[0]**2+uv[1]**2>limitUV**2+1e-12)continue
        const a=trace(null,fi,{uv})
        launched++
        if(a.admitted)admitted++
        assert.equal(a.pathDelta_nm,0)
        assert.equal(a.opdShift_nm,0)
      }
    }
    pupil.push({fieldIndex:fi,launched,admitted})
    const launch=[[0,0],[-.71,0],[0,-.71],[.71,0],[0,.71],[.55,.55],[-.55,-.55],[1.06,0]]
    for(const rays of [traceFan(vectorFrame,fi,launch),traceForwardFan(vectorFrame,fi,launch)]){
      for(const r of rays){
        assert.equal(r.points.length,8)
        maxError=Math.max(maxError,r.maxIntersectionResidual_nm)
        maxLengthError=Math.max(maxLengthError,Math.abs(r.segments.reduce((s,j)=>s+j.length_mm,0)-r.path_mm))
        for(let i=0;i<6;i++){
          const incoming=unit(sub(r.points[i+1],r.points[i]))
          const outgoing=unit(sub(r.points[i+2],r.points[i+1]))
          const n=r.hits[i].normal
          const reflected=sub(incoming,mul(n,2*dot(incoming,n)))
          maxLaw=Math.max(maxLaw,difference(reflected,outgoing))
        }
      }
    }
  }
  assert.deepEqual(pupil.map(f=>f.admitted),[1300,1299,1300])
  absBound(maxNorm,1e-14)
  absBound(maxRoundtrip,1e-10)
  absBound(maxError,5.1e-5)
  absBound(maxLengthError,1e-10)
  absBound(maxLaw,1e-11)
  return {pupil,minimumGeometrySamples:geometry.reduce((a,m)=>a+m.xyz_mm.length,0),
    maxUnitNormalError:maxNorm,maxRoundtrip_mm:maxRoundtrip,
    selectedRayMaxResidual_nm:maxError,maxSegmentSumError_mm:maxLengthError,maxReflectionComponentError:maxLaw}
}

export function verifyReference(){
  const modes={
    normal:{cases:0,maxXYZComponent_nm:0,maxPath_nm:0,maxDirection_urad:0},
    vector:{cases:0,maxXYZComponent_nm:0,maxPath_nm:0,maxDirection_urad:0}
  }
  const segments={}
  for(const f of stored){
    for(const mode of ['normal','vector']){
      const frame=mode==='vector'?enrich(asReplay(f)):f
      const summary=modes[mode]
      for(const j of [0,1,2]){
        const a=trace(frame,j), b=f.reference[j], cmp=compareRays(a,b)
        assert.equal(a.mode,mode)
        assert.equal(a.admitted,b.admitted)
        assert.equal(cmp.opdShift_nm,null)
        summary.cases++
        summary.maxXYZComponent_nm=Math.max(summary.maxXYZComponent_nm,maxabs(cmp.shifts_nm.flat()))
        summary.maxPath_nm=Math.max(summary.maxPath_nm,Math.abs(cmp.pathDelta_nm))
        summary.maxDirection_urad=Math.max(summary.maxDirection_urad,...cmp.segments.map(s=>s.angle_urad))
        absBound(cmp.pathDelta_nm-(a.path_mm-b.path_mm)*1e6,5e-6)
      }
    }
  }
  absBound(modes.normal.maxXYZComponent_nm,.31)
  absBound(modes.normal.maxPath_nm,.011)
  absBound(modes.vector.maxXYZComponent_nm,.0005)
  absBound(modes.vector.maxPath_nm,.00002)
  const chief=k=>stored[k].reference[1]
  for(const [mode,select] of [
    ['archive',chief],
    ['normal',k=>trace(stored[k],1)],
    ['vector',k=>trace(enrich(asReplay(stored[k])),1)]
  ]){
    const d=compareRays(select(1),select(0))
    assert.ok(d.segments[2].delta_nm<0&&d.segments[3].delta_nm>0)
    segments[mode]={path_nm:d.pathDelta_nm,M2toM3_nm:d.segments[2].delta_nm,M3toM4_nm:d.segments[3].delta_nm}
  }
  return {comparedTimes_s:stored.map(x=>x.time_s),modes,centralField105To117s:segments}
}

export function verifyActuation(){
  const frame={...vectorFrame,actual:{angle:0}},tilted={...vectorFrame,actual:{angle:.005}}
  const m2=poses(frame)[1],m2t=poses(tilted)[1]
  assert.deepEqual(m2.center_mm,m2t.center_mm)
  assert.notDeepEqual(m2.rotation,m2t.rotation)
  const cut=compareRays(traceForward(tilted),traceForward(frame))
  assert.deepEqual(cut.changedCells,['M3','M4','M5','M6'])
  const sample={uv:[.05,0]}
  const current=traceForward(tilted,1,sample),ref=traceForward(frame,1,sample)
  const forward=compareRays(current,ref)
  const reverse=compareRays(trace(tilted,1,sample),trace(frame,1,sample))
  assert.deepEqual(forward.changedCells,[])
  assert.equal(forward.opdShift_nm,null)
  assert.ok(Number.isFinite(reverse.opdShift_nm))
  assert.deepEqual(forward.shifts_nm[1],[0,0,0])
  for(let j=3;j<=7;j++)assert.deepEqual(reverse.shifts_nm[j],[0,0,0])
  assert.ok(Math.abs(forward.shifts_nm[3][0])>1)
  assert.ok(Math.abs(reverse.shifts_nm[1][0])>1)
  const dx=current.waferShift_nm[0]-ref.waferShift_nm[0]
  absBound(dx+3.818,.002)
  const a=thermalFootprints(frame),b=thermalFootprints(tilted)
  assert.deepEqual(a.weights[0],b.weights[0])
  assert.notDeepEqual(a.weights[2],b.weights[2])
  assert.equal(traceForward(frame,1,{uv:[1.06,0]}).waferShift_nm,null)
  return {fixedDisplacementTime_s:117,deltaM2Ry_urad:.005,uv:sample.uv,
    centerRayChangedCells:cut.changedCells,centerRayWaferDeltaX_nm:cut.shifts_nm[7][0],
    forwardWorldDeltaX_nm:forward.shifts_nm.map(v=>v[0]),waferSingleRayDeltaX_nm:dx,
    forwardM2outAngularDelta_urad:forward.segments[2].angle_urad,
    backwardWorldDeltaX_nm:reverse.shifts_nm.map(v=>v[0]),M1WeightsUnchanged:true}
}

export function verifyEnergy(){
  const result=[]
  for(const f of [null,...stored.map(f=>enrich(asReplay(f)))]){
    const flow=thermalFootprints(f)
    const fixedError=Math.max(...flow.weights.map((r,i)=>difference(r,fixed[i].node_W_per_W)))
    assert.equal(flow.launched,1392)
    assert.equal(flow.admitted,1192)
    assert.equal(flow.stopped,200)
    assert.equal(flow.blankLost,0)
    assert.ok(flow.weights.every(a=>a.every(v=>v>=0)))
    absBound(flow.closure,1e-12)
    if(f==null){
      absBound(fixedError,2e-14)
      for(const [i,m] of flow.mirrors.entries())for(const key of
        ['incident_fraction','absorption_fraction','reflected_fraction','parasitic_fraction','stop_loss_fraction'])
        absBound(m[key]-fixed[i][key],2e-14,key)
    }else{
      assert.ok(fixedError>1e-12)
      assert.ok(flow.max_relative_L1>0)
    }
    result.push({time_s:f?.time_s??null,mode:flow.mode,launched:flow.launched,admitted:flow.admitted,
      stopped:flow.stopped,blankLost:flow.blankLost,closure_W_per_W:flow.closure,throughput:flow.throughput,
      maxNodeVsCold_W_per_W:fixedError, max_relative_L1:flow.max_relative_L1,max_hit_shift_nm:flow.max_hit_shift_nm})
  }
  return result
}

export async function verifyCodec(){
  assert.equal(bytes.length,vectorBytes)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),vectorSHA256)
  const solver=await loadSolver({bytes:file('data/solver/g3.bin')})
  const {frames}=archive()
  assert.equal(frames.length,121)
  let state,maxComponent=0,maxNormal=0,maxXYZ=0,maxNorm=0
  for(const [k,g] of solver.geometry().entries()){
    for(let j=0;j<g.xyz_m.length;j++){
      maxXYZ=Math.max(maxXYZ,Math.abs(g.xyz_m[j]*1000-geometry[k].xyz_mm[Math.floor(j/3)][j%3]))
      maxNorm=Math.max(maxNorm,Math.abs(g.normals[j]-geometry[k].normals[Math.floor(j/3)][j%3]))
    }
  }
  for(const [i,f] of frames.entries()){
    state=i?solver.stepApplied(state,f.actual,1.5):solver.initial(f.actual)
    const mech=solver.readMechanical(state)
    const replay=enrich(f)
    const packed={...f,mirrors:f.mirrors.map(m=>({...m,normal_nm:Float32Array.from(m.normal_nm)}))}
    const mobile=enrich(packed)
    for(let j=0;j<6;j++){
      const u=mech.mirrors[j].xyz_displacement_nm,v=replay.mirrors[j].xyz_displacement_nm
      const g=geometry[j]
      maxComponent=Math.max(maxComponent,difference(u,v))
      assert.deepEqual(v,mobile.mirrors[j].xyz_displacement_nm)
      for(let p=0;p<g.xyz_mm.length;p++){
        const projection=dot(g.normals[p],v.subarray(3*p,3*p+3))
        maxNormal=Math.max(maxNormal,Math.abs(projection-packed.mirrors[j].normal_nm[p]))
      }
    }
    assert.ok(!Object.hasOwn(f.mirrors[0],'xyz_displacement_nm'))
  }
  absBound(maxXYZ,1e-11)
  absBound(maxNorm,1e-13)
  absBound(maxComponent,3e-9)
  absBound(maxNormal,1e-7)
  return {samples:frames.length,components:2796,rank:bytes.readUInt16LE(12),bytes:bytes.length,
    sha256:vectorSHA256,maxMeshComponent_mm:maxXYZ,maxNormalComponent:maxNorm,
    maxComponentVsPublicROM_nm:maxComponent,maxProjectionVsFloat32Record_nm:maxNormal}
}

export function verifyErrors(){
  const a=asReplay(stored[1])
  assert.throws(()=>enrich({...a,seq:77}))
  assert.throws(()=>enrich({...a,time_s:115.5}))
  assert.throws(()=>enrich({...a,runId:'arbitrary'}))
  assert.throws(()=>enrich({...a,actual:{angle:.005}}))
  const partial={...a,mirrors:a.mirrors.slice(1)}
  assert.throws(()=>trace(partial))
  assert.throws(()=>enrich(partial))
  const bad=structuredClone(a);bad.mirrors[0].normal_nm[17]=null
  assert.throws(()=>enrich(bad));assert.throws(()=>trace(bad))
  assert.throws(()=>trace({...a,actual:{}}))
  assert.throws(()=>trace(undefined))
  assert.equal(recheck(undefined).status,'invalid')
  assert.equal(recheck({...a,actual:{angle:NaN}}).status,'invalid')
  assert.equal(recheck(bad).passed,false)
  assert.throws(()=>trace(a,NaN))
  assert.throws(()=>trace(a,0,{uv:[0,2]}))
  assert.throws(()=>compareRays(trace(a,0),trace(a,1)))
  assert.throws(()=>compareRays(trace(a,0),traceForward(a,0)))
  const corrupt=Uint8Array.from(bytes);corrupt[91]^=4
  assert.throws(()=>decodeVectors(corrupt))
  assert.throws(()=>decodeVectors(bytes.subarray(0,12)))
  const ray=trace(a),ref=trace(a)
  ray.points[0][0]+=4
  ray.cold[2][1]+=100
  ray.hits[1].normal[0]=12
  assert.deepEqual(trace(a),ref)
  return {invalidInputsRejected:true,nominalCacheProtected:true}
}


export function verifyRecheck(){
  const d=archive(),max={score:0,rms_nm:0,centroid_nm:0,cd_nm:0,edges_nm:0,contrast_loss:0}
  const samples=[]
  let normalOnly=0
  for(const v of d.verifications){
    const f=d.frames[v.seq],ref=v.result.retrace
    const raw=recheck(f,{detail:false}),ray=recheck(enrich(f))
    assert.equal(raw.mode,'normal')
    assert.equal(ray.mode,'vector')
    assert.ok(ray.valid)
    assert.equal(ray.passed,ref.passed)
    assert.equal(ray.seq,v.seq)
    assert.equal(ray.time_s,v.time)
    max.score=Math.max(max.score,Math.abs(ray.score-ref.score))
    normalOnly=Math.max(normalOnly,Math.abs(raw.score-ref.score))
    for(const [index,field] of ray.fields.entries()){
      const r=ref.fields[index]
      assert.equal(field.passed,r.passed)
      assert.equal(field.field_mm,r.field_mm)
      assert.equal(field.roots,r.roots)
      assert.equal(field.roots,4)
      for(const k of ['rms_nm','contrast_loss'])max[k]=Math.max(max[k],Math.abs(field[k]-r[k]))
      for(const k of ['centroid_nm','cd_nm','edges_nm'])max[k]=Math.max(max[k],difference(field[k],r[k]))
      assert.equal(field.wafer.data.length,4096)
      assert.equal(field.wafer.axis_nm.length,64)
      assert.ok(field.wafer.data.every(v=>Number.isFinite(v)&&v>=-1e-12))
      assert.equal(field.geometry.pupil.admitted,d.frames[0].fields[index].opd_nm.data.length)
      assert.equal(field.geometry.abbe.admitted,[397,398,397][index])
      assert.equal(field.opd_nm.data.length,field.geometry.pupil.admitted)
      assert.equal(field.opd_nm.pupil_xy.length,2*field.opd_nm.data.length)
      assert.equal(field.geometry.pupil.lost+field.geometry.pupil.gained,0)
      assert.equal(field.geometry.abbe.lost+field.geometry.abbe.gained,0)
      let s=0,p=0,q=0,t=0
      const w=field.opd_nm.data,uv=field.opd_nm.pupil_xy
      for(let i=0;i<w.length;i++){s+=w[i];p+=uv[i*2]*w[i];q+=uv[i*2+1]*w[i];t+=w[i]*w[i]}
      absBound(Math.max(Math.abs(s),Math.abs(p),Math.abs(q))/w.length,1e-10)
      absBound(Math.sqrt(t/w.length)-field.rms_nm,1e-12)
      const chief=trace(enrich(f),index)
      assert.deepEqual(chief.points,field.chiefRay.xyz_mm)
      assert.deepEqual(field.chiefRay.admitted,true)
    }
    samples.push({time_s:f.time_s,archiveFE:ref.score,vectorROM:ray.score,normalOnly:raw.score,
      status:ray.status,maxResidual_nm:Math.max(...ray.fields.map(x=>x.geometry.maxIntersectionResidual_nm))})
  }
  absBound(max.score,1e-5)
  absBound(max.rms_nm,3e-6)
  absBound(max.centroid_nm,2.5e-5)
  absBound(max.cd_nm,1e-5)
  absBound(max.edges_nm,2.5e-5)
  absBound(max.contrast_loss,3e-6)
  absBound(normalOnly,9e-4)
  assert.equal(samples.length,3)
  const cold=recheck(null)
  assert.equal(cold.mode,'cold')
  for(const g of cold.fields){
    absBound(maxabs(g.centroid_nm),1e-12)
    absBound(maxabs(g.cd_nm),1e-12)
    absBound(g.contrast_loss,1e-12)
  }
  return {samples,maximumAbsoluteDifferenceVsThreeFECheckpoints:max,maxScoreErrorNormalOnly:normalOnly}
}

export async function verifyGates(){
  const solver=await loadSolver({bytes:file('data/solver/g3.bin')})
  const branches=[]
  for(const angle of [0,.00104023,-.005,.005,-.09,.09]){
    const f=solver.read(solver.initial({angle}))
    const result=recheck(f,{detail:false})
    assert.equal(result.mode,'vector')
    assert.equal(result.fields.length,3)
    assert.equal(result.fields[0].wafer,undefined)
    if(angle===.00104023){
      assert.equal(f.passed,false)
      assert.equal(result.passed,true)
      assert.ok(f.score>1&&result.score<1)
    }
    if(Math.abs(angle)===.005)assert.equal(result.status,'overlimit')
    if(Math.abs(angle)===.09){
      assert.equal(result.status,'missing-roots')
      assert.equal(result.score,null)
      assert.equal(result.valid,false)
      assert.equal(result.passed,false)
      for(const g of result.fields){
        assert.equal(g.roots,angle>0?2:0)
        assert.equal(g.score,null)
        assert.equal(g.passed,false)
        assert.ok(g.cd_nm.some(v=>v===null))
      }
    }
    branches.push({M2Ry_urad:angle,linearJ:f.score,retraceJ:result.score,status:result.status,
      roots:result.fields.map(g=>g.roots)})
  }
  return branches
}

export function verifyRecordedTrajectory(){
  const {frames}=archive()
  let firstFailed=null,peakScoreDiff=0,maximumResidual_nm=0,disagreements=0,apertureChanges=0
  for(const f of frames){
    const r=recheck(enrich(f),{detail:false})
    assert.ok(r.valid,'Sequence '+f.seq+' '+r.error)
    if(!r.passed&&firstFailed==null)firstFailed=f.time_s
    if(r.passed!==f.passed)disagreements++
    peakScoreDiff=Math.max(peakScoreDiff,Math.abs(r.score-f.score))
    for(const q of r.fields){
      maximumResidual_nm=Math.max(maximumResidual_nm,q.geometry.maxIntersectionResidual_nm)
      apertureChanges+=q.geometry.pupil.gained+q.geometry.pupil.lost+q.geometry.abbe.gained+q.geometry.abbe.lost
    }
  }
  assert.equal(firstFailed,117)
  assert.equal(disagreements,0)
  assert.equal(apertureChanges,0)
  absBound(maximumResidual_nm,5.01e-5)
  return {frames:frames.length,firstFailed_s:firstFailed,classificationChangesVsArchivedLinear:disagreements,
    largestAbsoluteJDifferenceVsArchivedLinear:peakScoreDiff,apertureChanges,maximumResidual_nm}
}
