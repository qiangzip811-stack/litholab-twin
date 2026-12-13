// Shared, complete G3 launch cone. The thermal branch sums modal energies
// over all three fields. Imaging keeps complex amplitudes and source IDs.
import spec from '../../data/rays/g3.js'
import { fields_mm } from './geometry.js'
const c=spec.params
const sinc=x=>x===0?1:Math.sin(Math.PI*x)/(Math.PI*x)

function maskAmplitude(i,j){
  const bar=.75*.25*sinc(i*.75)*sinc(j*.25)
  const stem=.25*.25*sinc(i*.25)*sinc(j*.25)
  return [2*bar*Math.cos(.5*Math.PI*j)+stem*Math.cos(.5*Math.PI*i),stem*Math.sin(.5*Math.PI*i)]
}

export function modes(){
  const ns=c.source_rings*c.source_sectors
  const f=c.wavelengths_nm/(c.numerical_aperture*c.wafer_period_nm)
  const cap=Math.ceil((1+c.source_sigma)/f)
  const launches=[]
  for(let k=0;k<c.source_rings;k++){
    const r=c.source_sigma*Math.sqrt((k+.5)/c.source_rings)
    for(let n=0;n<c.source_sectors;n++){
      const angle=2*Math.PI*(n+.5)/c.source_sectors
      const x=r*Math.cos(angle),y=r*Math.sin(angle)
      for(let j=-cap;j<=cap;j++)for(let i=-cap;i<=cap;i++){
        const uv=[x-f*i,y-f*j]
        if(Math.hypot(...uv)>c.tube_pupil_radius)continue
        const [re,im]=maskAmplitude(i,j)
        launches.push({uv,i,j,source:k*c.source_sectors+n,re,im,power:(re*re+im*im)/ns})
      }
    }
  }
  const denom=fields_mm.length*launches.reduce((s,l)=>s+l.power,0)
  for(const l of launches)l.power/=denom
  return launches
}
