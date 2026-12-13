// Regression gates are numerical tolerances for this teaching scene and the
// supplied finite sample sets. They are not manufacturing specifications.
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'

export const fullCases=['cold','e04_117','e04_117_forward','m2_plus_005','m2_plus_005_forward']

// Hash source inputs rather than model outputs. Normalize JS/JSON line endings
// so a Windows checkout and a Linux checkout produce the same fingerprint.
export function fingerprint(instrument=false){
  const paths=[
    'data/rays/g3.js','data/rays/e04-vectors.bin','data/rays/vector-hash.js','tests/rays/e04-chief.json',
    ...['geometry','kernel','index','diffraction','vectors'].map(s=>'src/rays/'+s+'.js'),
    ...['acceptance','sample','clearance','optical'].map(s=>'tools/assembly/'+s+'.mjs')
  ]
  if(instrument)paths.push(
    ...['carriers','projection','register','substrate'].map(s=>'src/model/'+s+'.js'),
    ...['machine','geo','source','optics','beams'].map(s=>'tour/src/'+s+'.js'),
    ...['instrument','contacts','world','reflections'].map(s=>'tools/assembly/'+s+'.mjs'))
  const sha=createHash('sha256')
  for(const path of paths.sort()){
    const data=readFileSync(new URL('../../'+path,import.meta.url))
    sha.update(path+'\0').update(path.endsWith('.bin')?data:data.toString('utf8').replace(/\r\n/g,'\n')).update('\0')
  }
  return sha.digest('hex')
}

export function validateReference(record){
  const errors=[]
  for(const [key,v] of Object.entries(record.checks)){
    const req=(ok,msg)=>{if(!ok)errors.push(key+' / '+msg)}
    req(v.passed===5091&&v.blocked===852&&v.rays===3899&&v.modes===1192,'launch set')
    req(v.selfCount===0&&!v.pierceCount,'unexpected blank collision')
    req(v.boxPairs.length===15,'six-mirror comparison')
    req(v.edges.length===6&&v.edges.every(e=>e.gap_mm>2.5),'edge margin')
    req(v.wafer.length===6&&v.wafer.every(m=>m.minZ_mm>17.8),'blank to wafer plane')
    req(v.boxPairs.every(p=>(p.closest?.mm??105)>40.5)&&v.boxPairs.some(p=>p.closest?.mm<41),'closest blanks')
    req(v.gapsBelow30mm[0]?.mm>9.4&&v.gapsBelow30mm[0]?.mm<9.6,'nearest ray clearance')
    req(v.launch===(key.endsWith('_forward')?'object':'wafer'),'launch direction')
    req(v.angle_urad===(key.includes('cold')?null:key.startsWith('m2_')?.005:0),'reference state')
  }
  if(record.checks.coarse_cold&&record.checks.cold){
    const coarse=record.checks.coarse_cold,fine=record.checks.cold
    for(const q of fine.gapsBelow30mm){
      const p=coarse.gapsBelow30mm.find(g=>g.id===q.id&&g.pathName===q.pathName)
      if(!p||Math.abs(p.mm-q.mm)>.001)errors.push('cold / mesh sensitivity '+q.id+' '+q.pathName)
    }
  }
  return errors
}

export function validateInstrument(key,v,{quick=false}={}){
  const {registration:r,exposure:e,upstream:u,mechanical:m,optics:o}=v
  const a=o.aperture,s=o.surfaceCheck,err=[]
  const req=(ok,msg)=>{if(!ok)err.push(key+' / '+msg)}
  const forward=key.endsWith('_forward')
  req(v.groups>=70&&v.triangles>500000&&m.pairCount===v.groups*(v.groups-1)/2,'mesh coverage')
  req(r.cells.length===6&&r.cells.reduce((n,c)=>n+c.nodes,0)===932,'native optical nodes')
  req(r.cells.every(c=>c.subdivisions>=5&&c.peakNodeError_mm<2e-5&&c.pivotError_mm<1e-8&&c.basisError<1e-10),'surface registration')
  req(r.cells.every(c=>c.joints.length===3&&c.joints.every(j=>j.rodLength_mm>0&&
    j.movingEndError_mm<1e-8&&j.stationaryEndError_mm<1e-8)),'linkage endpoints')
  if(key==='cold')req(r.coldPathError_mm<1e-8,'cold chief points')
  req(e.skin.absoluteZ_mm<1e-8&&e.centerRegistration_mm<1e-8&&Math.abs(e.frontToBacking_mm)<1e-7,'wafer plane')
  req(Math.abs(e.diameter_mm-300)<.0001&&Math.abs(e.substrateThickness_mm-.775)<.0001,'wafer size')
  req(e.seatHits===61&&e.outerRecessRays===12&&e.seatMin_mm>-.00001&&e.seatMax_mm<.00001&&
    e.outerMin_mm>1.549&&e.outerMax_mm<1.551,'wafer supports')
  req(e.nearestLensZ_mm>8,'lowest projection part')
  req(u.count===53&&u.collectorRays===22&&u.pairTests===53*v.groups&&!u.failures.length,'upstream blockage or coverage')
  req(u.pads.length===2&&u.pads.every(p=>p.hits===9&&Math.max(Math.abs(p.min_mm),Math.abs(p.max_mm))<1e-4),'collector supports')
  req(u.equalPathSpread_mm<1e-8,'collector two-focus property')
  const c=u.reflections.collector
  req(c.count===22&&c.maxReferenceDirectionError<1e-10&&c.maxDistance_mm<.25&&c.maxFaceDirectionError<.05,'collector reflection')
  req(u.reflections.folds.length===7&&u.reflections.folds.every(f=>f.distance_mm<.001&&
    f.faceDirectionError<(f.k===8?.012:1e-4)),'fold surfaces')
  req(u.reflections.folds.find(f=>f.id==='mask')?.referenceDirectionError<(key==='cold'||forward?1e-10:1e-6),'mask chief')
  req(u.display.segments===60&&u.display.endpointError_mm<1e-8&&u.display.registrationError_mm<1e-8,'displayed path endpoints')
  req(u.sequence.length===2&&u.sequence.every(t=>{
    const {drop,plasma,emit,reflect,focus}=t.first
    return drop===0&&plasma>0&&plasma<emit&&emit<reflect&&reflect<focus&&t.early===0&&t.rewind===0&&t.held&&t.maxRelativeDropletVolumeChange<1e-12
  }),'source sequence')
  req(!m.issues.length,'unexpected mechanical contact')
  const seats=m.contacts.filter(c=>c.role==='strut-seat')
  req(seats.length===18&&seats.every(c=>c.farthestFromStation<.09),'bearing seat contact outside endpoint')
  req(m.contacts.filter(c=>c.role==='hinge-joint').length===18,'hinge contacts')
  req(m.contacts.filter(c=>c.role==='frame-joint').length===6,'rail to frame contacts')
  req(a.pupil.launched===4551&&a.pupil.passed===3899&&a.pupil.clipped===652&&
    a.abbe.launched===1392&&a.abbe.passed===1192&&a.abbe.clipped===200,'aperture coverage')
  req(a.stopModelMismatch===0&&a.minInside_mm>.04&&a.minOutside_mm>.01&&a.beforeM5+a.afterM5===5291,'aperture intersection')
  req(o.launch===(forward?'object':'wafer')&&o.totalHits===0&&!o.failures.length,'unexpected optical blockage or launch')
  req(o.fullSegments===35637&&o.preStopSegments===1128&&o.pairs===(o.fullSegments+o.preStopSegments)*v.groups,'path coverage')
  req(o.wafer.reached===5091&&o.wafer.maxRadius_mm<13.1&&s.peakStagePlane_mm<1e-8&&s.peakObjectPlane_mm<1e-8,'wafer and object planes')
  req(s.fields.length===3&&s.fields.every(f=>f.received===1697&&f.peakLateral_nm<(forward?10:1e-4)),'field intercepts')
  req(s.surfaces.length===6&&s.surfaces.every(t=>t.count===5091&&t.peakDistance_mm<.05&&
    t.peakDirectionError<1e-10&&t.peakRootResidual_mm<1e-8),'six-mirror reflection or mesh alignment')
  if(!quick){
    const gaps=o.distancesBelowQueryRadius.filter(g=>g.id.endsWith(':carrier'))
    req(gaps.length===6&&Math.min(...gaps.map(g=>g.mm))>2.2,'carrier clearance')
  }
  return err
}
