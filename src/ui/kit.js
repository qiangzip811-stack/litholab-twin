import {
 Layers,Layers3,Scan,ScanLine,ScanEye,Focus,Box,Boxes,Monitor,MonitorPlay,Orbit,
 Gauge,Timer,History,ChartNoAxesCombined,ChartSpline,ChartLine,Cpu,Route,Waypoints,
 CircleHelp,Info,Thermometer,Move3d,Move,Rotate3d,Mouse,Expand,Shrink,Volume2,VolumeX,
 FileText,BookOpen,FileInput,FolderOpen,FileDown,Upload,Download,Database,RadioTower,FlaskConical,
 Zap,Waves,Fan,Droplet,Droplets,Workflow,Settings2,SlidersHorizontal,Sun,Snowflake,Clock,Flag,
 SkipBack,SkipForward,Play,Pause,ChevronLeft,ChevronRight,ChevronDown,ChevronUp,RotateCcw,Repeat,
 Locate,ScanSearch,TriangleAlert,CircleAlert,CircleCheck,Maximize,Minimize,Plus,Minus,Check,X,MoveUpRight,
 ArrowUpRight,ArrowRight,ArrowLeft,UnfoldHorizontal,PanelLeftClose,PanelLeftOpen,Ellipsis,ExternalLink,
 Activity,Radio,Radar,Target,Aperture,Eye,EyeOff,Microscope,ChartScatter,MoveDiagonal,Magnet,
 Maximize2,Minimize2,SquareStack,PanelRightOpen,PanelRightClose,StepForward,StepBack,Split,Rows3,
 Lightbulb,CloudDownload,Palette,BarChart3,Link,Star,Pin,GitCompareArrows,Crosshair,PencilRuler,Image,Lock,
} from 'lucide'
const names={Layers,Layers3,Scan,ScanLine,ScanEye,Focus,Box,Boxes,Monitor,MonitorPlay,Orbit,
 Gauge,Timer,History,ChartNoAxesCombined,ChartSpline,ChartLine,Cpu,Route,Waypoints,
 CircleHelp,Info,Thermometer,Move3d,Move,Rotate3d,Mouse,Expand,Shrink,Volume2,VolumeX,
 FileText,BookOpen,FileInput,FolderOpen,FileDown,Upload,Download,Database,RadioTower,FlaskConical,
 Zap,Waves,Fan,Droplet,Droplets,Workflow,Settings2,SlidersHorizontal,Sun,Snowflake,Clock,Flag,
 SkipBack,SkipForward,Play,Pause,ChevronLeft,ChevronRight,ChevronDown,ChevronUp,RotateCcw,Repeat,
 Locate,ScanSearch,TriangleAlert,CircleAlert,CircleCheck,Maximize,Minimize,Plus,Minus,Check,X,MoveUpRight,
 ArrowUpRight,ArrowRight,ArrowLeft,UnfoldHorizontal,PanelLeftClose,PanelLeftOpen,Ellipsis,ExternalLink,
 Activity,Radio,Radar,Target,Aperture,Eye,EyeOff,Microscope,ChartScatter,MoveDiagonal,Magnet,
 Maximize2,Minimize2,SquareStack,PanelRightOpen,PanelRightClose,StepForward,StepBack,Split,Rows3,
 Lightbulb,CloudDownload,Palette,BarChart3,Link,Star,Pin,GitCompareArrows,Crosshair,PencilRuler,Image,Lock}
const cache=new Map()
export function icon(key,size=18,fill='none'){
 const id=key+'/'+size+'/'+fill
 if(cache.has(id))return cache.get(id)
 const content=names[key].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')
 const svg=`<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
 cache.set(id,svg);return svg
}
export function insertIcons(root=document){for(const el of root.querySelectorAll('[data-icon]'))el.outerHTML=icon(el.dataset.icon,+el.dataset.size||18)}
export const $=id=>document.getElementById(id)
export const all=(s,root=document)=>Array.from(root.querySelectorAll(s))
export const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x])
export const fmt=(x,n=2,s=false)=>!Number.isFinite(x)?'—':Math.abs(x)<.5*10**-n?(0).toFixed(n):(s&&x>0?'+':'')+x.toFixed(n).replace('-','−')
export const reading=(x,places=4)=>{
 if(!Number.isFinite(x))return '—'
 if(x!==0&&(Math.abs(x)<Math.pow(10,-places+1)||Math.abs(x)>=1e5))return x.toExponential(3).replaceAll('-','−').replace('e+','e')
 return fmt(x,places)
}
export const signed=(x,n=3)=>fmt(x,n,true)
export const time=t=>(Number.isFinite(t)?Number.isInteger(t)?String(t):t.toFixed(3).replace(/0+$/,''):'—')+' s'
export const pos=x=>(x>0?'+':'')+String(x).replace('-','−')
export const fieldName=f=>Number.isFinite(f)?pos(f)+' mm':'—'
export const mini=(n,v,unit='')=>`<div class="kv"><span>${n}</span><strong>${v} <small>${unit}</small></strong></div>`
export const toggle=(action,label,selected=false,ico=null,attr='')=>`<button data-action="${action}" aria-pressed="${!!selected}" ${attr}>${ico?icon(ico,16):''}${label}</button>`
export const tool=(id,ico,label,attr='')=>`<button data-action="${id}" class="tool" aria-label="${label}" title="${label}" ${attr}>${icon(ico)}</button>`
export const tag=(v,c='blue')=>`<span class="tag ${c}"><i></i>${esc(v)}</span>`
export const rowTitle=(title,ico,extra='')=>`<div class="row-title"><h2>${ico?icon(ico,18):''}${title}</h2>${extra}</div>`
export function swap(el,html){
 if(!el||el.__markup===html)return
 const focus=el.contains(document.activeElement)?document.activeElement?.getAttribute('data-action'):null
 const scroll=el.scrollTop
 el.innerHTML=html;el.__markup=html
 if(focus){const match=all('[data-action]',el).find(b=>b.dataset.action===focus);match?.focus({preventScroll:true})}
 el.scrollTop=scroll
}
export function changeText(el,txt){if(el&&el.textContent!==String(txt))el.textContent=txt}
export function download(blob,name){
 const url=URL.createObjectURL(blob)
 const a=document.createElement('a');a.download=name;a.href=url;a.rel='noopener';document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),15000)
}
let timer
export function toast(msg,delay=3900){
 const el=$('toast');el.hidden=false;el.textContent=msg
 clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,delay)
}
