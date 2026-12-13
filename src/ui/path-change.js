import {reading,icon,mini} from './kit.js'
import {cellNames} from '../analysis.js'

// A separate, explicitly scaled vector plot. It is never intersected by a ray.
export function hitChart(pack,idx){
 if(!pack)return ''
 const [x,y,z]=pack.delta.shifts_nm[idx]
 const max=Math.max(Math.abs(x),Math.abs(y),1e-7)
 const dp=10**Math.floor(Math.log10(max))
 const limit=Math.ceil(max/dp)*dp
 const u=66+x/limit*42,v=59-y/limit*42
 const point=cellNames[idx]
 return `<div class="hitChart">
 <svg role="img" aria-label="${point} 落点的横向变化，单位纳米" viewBox="0 0 137 126">
  <defs><pattern id="chartPattern" x="24" y="17" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#bdcde4" stroke-width="1"/></pattern></defs>
  <rect x="24" y="17" width="84" height="84" stroke="#d4dfef" fill="url(#chartPattern)"/>
  <path d="M13 59H118 M66 7V111" stroke="#8b9fba" stroke-width="1"/>
  <path d="M114 56l5 3-5 3 M63 11l3-5 3 5" stroke="#6882a4" fill="none"/>
  <g font-size="10" fill="#425d80"><text x="121" y="62">X</text><text x="73" y="12">Y</text></g>
  <circle cx="66" cy="59" r="3.5" fill="#a0adbd"/><path d="M66 59L${u} ${v}" stroke="#965500" stroke-width="1.5"/>
  <circle cx="${u}" cy="${v}" r="6.8" fill="#ff9e3355"/><circle cx="${u}" cy="${v}" r="3.5" fill="#da750b" stroke="#fff"/>
  <text x="66" y="122" text-anchor="middle" font-size="10" fill="#58718e">± ${reading(limit,3)} nm</text>
 </svg>
 <div>${mini('ΔX',reading(x,5),'nm')}${mini('ΔY',reading(y,5),'nm')}${mini('ΔZ',reading(z,5),'nm')}</div></div>`
}
export function hitPanel(pack){
 if(!pack)return ''
 const lengths=pack.delta.segments.map(s=>s.delta_nm)
 const j=lengths.reduce((a,b,k)=>Math.abs(b)>Math.abs(lengths[a])?k:a,0)
 const idx=pack.forward?7:Math.min(6,j+1)
 return `<div class="sep"></div><div class="spread"><b>${cellNames[idx]} 落点变化</b>
 <button class="text-link" data-action="segment:${idx-1}">坐标 ${icon('ChevronRight',13)}</button></div>
 ${hitChart(pack,idx)}
 <p class="smallnote">G3 全局坐标 · ${pack.ref?'相对起点':'相对冷态'}。${pack.forward?'固定物面，显示单束光在晶圆上的变化。':'晶圆端固定，显示长度变化最大一段的反射点。'}</p>`
}
