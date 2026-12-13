// A view describes one camera and one state of the instrument.
// The only source of mirror geometry is the G3 physical frame.
import {asModel,arrange} from '../analysis.js'
import {instruments} from '../signals.js'
import {geometry} from '../rays/geometry.js'
import {spanFor} from '../record.js'
export function displayGain(run,k,requested=1,difference=false){
 if(requested<=1||!run.native)return 1
 const peak=spanFor(run,'shape',k,difference)[1]
 const safe=geometry[k].thickness_mm*.38/(Math.abs(peak)*1e-6||1e-12)
 if(requested<=safe)return requested
 const exp=10**Math.floor(Math.log10(safe))
 return Math.max(1,Math.floor(safe/exp)*exp)
}
export function instrumentView(s,v){
 const run=s.run,f=run.frames[s.i],frame=asModel(run,f)
 const opt={...v,run,frame,fi:s.fi,i:s.i,mi:v.mi??s.mi,field:f.fields[s.fi]?.field_mm,view:s.page}
 if(!frame)return opt
 // The whole instrument carries the nominal on-axis chief ray. Selecting a
 // field in the object-to-image section changes the sampled launch aperture.
 const active=v.kind==='rays'||v.kind==='surface'||v.kind==='imaging'||v.part==='projection'||v.part==='stage'
 const mi=opt.mi
 if(!v.pack&&active){
  try{opt.pack=arrange(run,f,s.fi,run.frames[0],s.page==='control'||(v.kind==='surface'&&s.localLight)||s.forward,s.uv)}catch(e){opt.opticalWarning=e.message}
 }
 if(v.kind==='surface'){
  opt.localLight=s.page==='inspect'&&!!s.localLight
  opt.spot=opt.localLight?s.spots?.landings?.[mi]:null
  opt.gain=displayGain(run,mi,v.gain,!!v.spec?.ref)
  opt.backside=!!s.backside
  if(s.page==='inspect'&&s.run.packaged&&s.showSensors&&v.spec?.layer==='temp'){
   opt.sensors=instruments(s,mi)
   opt.virtualProbe=s.virtualProbe||0
  }
 }
 if(v.kind==='rays'){opt.open=s.open;opt.showStop=s.showStop;opt.beam=s.rayBeam}
 if(v.kind==='machine'&&v.meters){opt.tints=true;opt.span=spanFor(run,'temp',0)}
 return opt
}
