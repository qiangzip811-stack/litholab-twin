import {spotCard} from './landings.js'
import {hitPanel} from './path-change.js'
import {measuredCard} from './measured.js'
import {displayGain} from '../model/interface.js'
import {$,all,fmt,reading,signed,fieldName,time,icon,toggle,tool,tag,rowTitle,swap,mini} from './kit.js'
import {finite,layers,spanFor,coords} from '../record.js'
import {arrange,surfaceSpec,cellNames} from '../analysis.js'
import {fieldPlot,fieldData,grad,wafer} from '../charts.js'
const display={temp:'前表面温升',shape:'法向位移',flux:'EUV 吸收热流',rays:'投影光路',opd:'光瞳波前',image:'晶圆空中像'}
const layerIcon={temp:'Thermometer',shape:'Waves',flux:'Zap',rays:'Waypoints',opd:'Orbit',image:'ScanLine'}
export const mirrorSelector=(s,simple=false)=>{
 const f=s.run.frames[s.i]
 return `<div class="mirror-picker ${simple?'compact':''}">${f.mirrors.map((m,i)=>`<button class="m-choice" data-action="mirror:${i}" aria-pressed="${i===s.mi}"><b>${m.id}</b><div><span>${fmt(m.surface_peak_dT_K??m.peak_dT_K,3)} K</span><small>${fmt(m.normal_pv_nm,3)} nm</small></div>${icon('ChevronRight',15)}</button>`).join('')}</div>`
}
export const fieldsBar=(s,action='pickField')=>`<div class="seg field-bar">${s.run.frames[s.i].fields.map((m,i)=>toggle(action+':'+i,fieldName(m.field_mm),s.fi===i)).join('')}</div>`
export function colorbar(span,unit,key){
 const few=(v)=>reading(v,key==='flux'?1:Math.abs(v)<.1&&v!==0?4:3)
 return `<div class="colorbar"><span>${few(span[0])}</span><i style="background:${grad(key)}"></i><span>${few(span[1])} ${unit}</span></div>`
}
const padAction=(name,ico,txt)=>`<button class="outline fill" data-action="${name}">${icon(ico,16)}${txt}</button>`
export function leftPanel(s,f){
 const show=!!s.run.native
 return `<section class="card listcard">${rowTitle('观察对象','Layers','<small>温升 / 面形 PV</small>')}${mirrorSelector(s)}</section>
 <section class="card info-controls">${rowTitle('物理场','Palette',tool('modelBasis','Info','字段、坐标与参考'))}<div class="channels">
 ${Object.entries(layers).map(([k,label])=>toggle('layer:'+k,label,k===s.layer,layerIcon[k],!show&&['rays','flux'].includes(k)?'disabled title="此文件无匹配的光学处方"':'')).join('')}</div>
 <div class="sep"></div>
 <p class="subtle">${show?'温升和位移取自镜面原生网格。波前与空中像由六镜共同形成。':'读取文件提供的场。无对应处方时不推测镜面坐标与光路。'}</p>
 </section>`
}
export function probeCard(s,spec){
 const {mi,run,i}=s,m=run.frames[i].mirrors[mi]
 if(s.showSensors&&run.packaged&&s.layer==='temp')return measuredCard(s)
 const idx=spec?.index??-1,xyz=idx>=0?coords(run,mi,idx):null
 const mark=idx>=0?'行 '+(1+Math.floor(idx/m.grid[1]))+' · 列 '+(1+idx%m.grid[1]):''
 const info=`<div class="card probe">${rowTitle(m.id+' 测点','Crosshair',tag(s.point>=0?'手动选点':'自动定位'))}
 ${idx>=0?`<div class="point-name">${s.point>=0?'网格测点':s.diff?'当前差值极值':s.layer==='temp'?'最高温节点':s.layer==='shape'?'|uₙ| 最大处的带符号值':'吸收热流峰值'} <small>${mark}</small></div>
 <div class="point-value">${reading(spec.values[idx],s.layer==='flux'?1:4)} <small>${spec.unit}</small></div>
 ${xyz?`<p class="xyz">局部坐标（mm）<br>${xyz.map(n=>fmt(n,3)).join('　')}</p>`:''}
 <div class="sep"></div>${mini('该点温升',fmt(m.dT_K?.[idx],4),'K')}${mini('该点法向位移',signed(m.normal_nm?.[idx],4),'nm')}
 <div class="probeBtns">${toggle('find:peak','最热处',idx===spec.e.peak)}${toggle('find:def','最大位移处',idx===spec.e.def)}</div>`:'<p class="subtle">'+(s.fieldWait?(s.fieldError?'物理场加载失败，可在图中重试。':'正在读取同一时刻的网格数据。'):'当前帧未提供空间分布。可以查看已有标量。')+'</p>'}</div>`
 return spotCard(s)+info+`<div class="card">${rowTitle('镜面与冷却','Fan',tool('mirrorInfo','Info','表面统计与参考'))}
 ${s.layer==='flux'&&spec?'<p class="subtle">'+(s.run.frames[s.i].fluxMode==='applied'?'当前积分步的移动足迹':'名义固定足迹')+' · 以原生曲面面积折算，不含红外加热。</p>':''}
 ${mini('镜面 EUV 吸收',fmt(m.absorbed_W,4),'W')}${mini('峰值温升',fmt(m.peak_dT_K,4),'K')}
 ${mini('法向位移 PV',fmt(m.normal_pv_nm,4),'nm')}
 ${s.layer==='shape'&&!s.lite&&run.native?`<div class="seg gap-top">${toggle('ghost',s.diff?'差值零面':'冷态参考面',s.ghost)}${toggle('localLight','实幅光路',s.localLight)}</div>`:''}
 ${mini('冷却液带走热量',fmt(m.liquid_removal_W,5),'W')}
 <div class="stack gap-top">${run.allControls&&mi<2?padAction('focusControl:'+mi,'SlidersHorizontal',mi?'调整 M2 姿态':'调整 M1 热控'):''}${spec?padAction('profile','ChartSpline','测点剖面'):''}${run.packaged?(s.lite?'':padAction('toggleSensor','Thermometer','在镜面定位测温点'))+padAction('sense:'+mi,'ChartSpline','测温时序与热收支'):run.allControls?padAction('energy','Thermometer','测温与热收支'):''}${!spec?padAction('trend:temp','ChartSpline','查看镜面时序'):''}</div></div>`
}
export function imgCard(s,f){
 const field=f.fields[s.fi]
 return `<section class="card"><div class="row-title"><h2>${icon('Aperture')}选择视场</h2>${tag(field.passed===true?'通过':field.passed===false?'超限':'未判定',field.passed===true?'ok':field.passed===false?'bad':'muted')}</div>
 ${fieldsBar(s)}
 <div class="sep"></div>
 ${mini('波前 RMS',fmt(field.rms_nm,5),'nm')}${mini('像心偏移 X',signed(field.centroid_nm?.[0],5),'nm')}${mini('像心偏移 Y',signed(field.centroid_nm?.[1],5),'nm')}
 ${mini('线宽偏差 1',signed(field.cd_nm?.[0],4),'nm')}${mini('线宽偏差 2',signed(field.cd_nm?.[1],4),'nm')}${mini('阈值交点',field.roots??'—','个')}
 <div class="stack gap-top">${padAction('worst','ScanEye','定位主导指标')}${padAction('lesson:wafer:3','Microscope','查看曝光与显影')}${s.run.native?padAction('recheck','Orbit','逐面光学重追'):''}</div>
 </section><section class="card">${rowTitle('同帧对照','Split',tool('diagnose','Info','成像判据'))}
 <div class="thumbs">${f.fields.map((r,j)=>`<button class="${j===s.fi?'hot':''}" data-action="pickField:${j}"><canvas class="miniWafer" width="64" height="64"></canvas><span>${fieldName(r.field_mm)}</span></button>`).join('')}</div><p class="subtle gap-top">归一化空中像。亮度反映像面光强，未模拟光刻胶及显影。</p></section>`
}
export function rayCard(s,f,pack){
 return `<section class="card">${rowTitle('光线追迹','Route',tool('rayInfo','CircleHelp','两种追迹的区别'))}${fieldsBar(s)}
 <div class="seg gap-top">${toggle('launch:back','晶圆反追',!s.forward)}${toggle('launch:forward','物面正追',s.forward)}</div>
 ${pack?`<div class="section-head gap-top"><small>${pack.source}</small>${tag(pack.ray.admitted?'通过光阑':'受到遮挡',pack.ray.admitted?'ok':'bad')}</div>
 ${mini('几何全长',fmt(pack.ray.path_mm,4),'mm')}
 ${mini('几何长度变化',signed(pack.delta.pathDelta_nm,5),'nm')}
 ${!pack.forward?mini('端点修正后光程差',signed(pack.delta.opdShift_nm,5),'nm'):mini('晶圆落点 · 全局 ΔX',signed(pack.delta.shifts_nm[7][0],5),'nm')}
 <p class="subtle gap-top">${pack.ref?'与本次起点比较。':'与未配平理想冷态比较。'}这条光线只代表一个瞳点，像心由全场成像计算。</p>${hitPanel(pack)}`:'<p class="subtle gap-top">'+(s.fieldWait?(s.fieldError?'镜面数据暂时无法读取。':'正在读取镜面数据。'):'此帧缺少重追所需的镜面信息。')+'</p>'}</section>
 <section class="card">${rowTitle('分段几何路径','Waypoints','<small>变化量 · nm</small>')}
 ${pack?pack.delta.segments.map((a,j)=>`<button class="line-item" data-action="segment:${j}"><span>${cellNames[j]} → ${cellNames[j+1]}</span><b>${signed(a.delta_nm,5)}</b></button>`).join(''):''}
 <div class="seg gap-top">${toggle('cold','冷态参考',s.cold)}${toggle('showStop','显示光阑',s.showStop)}</div>
 <div class="stack gap-top">${s.run.verifications?.length>1?padAction('archive','History','对比全阶存档'):''}${padAction('recheck','Orbit','逐面光学重追')}${padAction('footprint','Zap','光能传递与损失')}</div></section>`
}
export function plotStage(s,f,spec,ref){
 const matrix=!['opd','image'].includes(s.layer),pupil=s.layer==='opd'
 const grid=matrix&&spec?{data:spec.values,shape:[spec.ny,spec.nx]}:matrix?null:fieldData(f,s.fi,s.layer,ref)
 const panel=$('scienceView')
 panel.hidden=false
 swap(panel,`<div class="plot-wrap"><canvas id="fieldMap" role="img" aria-label="${display[s.layer]}，触摸取样"></canvas></div><div id="sampleInfo">${grid?'点按或移动指针读取数值':'此帧没有可显示的空间场'}</div>`)
 const cv=$('fieldMap'),unit=spec?.unit||(pupil?'nm':'归一化强度')
 const draw=()=>fieldPlot(cv,grid,s.layer,spec?.span||spanFor(s.run,s.layer,s.mi,!!ref),{indices:matrix,difference:!!ref,edge:s.edge&&s.run.native})
 draw();requestAnimationFrame(()=>{if(cv.isConnected)draw()})
 cv.onpointermove=cv.onpointerdown=e=>{
   const p=cv.pickPoint?.(e.clientX,e.clientY)
   if(p)$('sampleInfo').textContent=p.pos+'　'+fmt(p.value,5)+' '+unit
   if(matrix&&p&&e.type==='pointerdown')s.act('point:'+p.i)
 }
 all('.miniWafer').forEach((el,j)=>wafer(el,f.fields[j]?.wafer,[0,s.run.limits?.max||1]))
}
export function analysis(s){
 const {run,mi,fi,layer}=s,f=run.frames[s.i],m=f.mirrors[mi],base=run.frames[0]
 const isField=['image','opd'].includes(layer),isRays=layer==='rays'
 const reference=s.diff?base:null
 const spec=isField||isRays?null:surfaceSpec(run,f,mi,layer,reference,s.point)
 let pack=null
 if(isRays)try{pack=arrange(run,f,fi,s.cold?null:base,s.forward,s.uv)}catch(e){s.rayError=e.message}
 s.lastPack=pack
 const flatMode=isField||(!isRays&&(s.lite||!run.native||!spec?.valid||spec?.nx<2||spec?.ny<2))
 const gain=layer==='shape'&&!s.localLight?displayGain(run,mi,s.gain,s.diff):1
 swap($('stageText'),`<h1>${isField?fieldName(f.fields[fi].field_mm)+' ':isRays?'六镜 · ':m.id+' '}${display[layer]}</h1><p>${isField?(s.diff?'相对起点差值':'同帧六镜结果'):isRays?(s.forward?'固定物面发射':'固定晶圆瞳点')+' · '+fieldName(f.fields[fi].field_mm):`${m.grid[0]} × ${m.grid[1]} ${spec?.valid?'原生网格':'网格'}　${layer==='shape'&&!flatMode?(s.diff?'位移差 × ':'形变 × ')+(gain===1?'1':gain.toExponential(0).replace('e+','e')):s.diff?'相对起点差值':layer==='flux'?(f.fluxMode==='applied'?'本步移动足迹':spec?'名义固定足迹':'源项待核对'):finite(run.meta?.baseTemperature_K)?'温度参考 '+fmt(run.meta.baseTemperature_K)+' K':''}`}</p>`)
 swap($('sourceTag'),`<button data-action="runInfo">${tag(time(f.time_s),'blue')}</button>`)
 $('floating').hidden=true
 $('legend').hidden=false
 if(!isRays){
  const span=spec?.span||spanFor(run,layer,mi,s.diff)
  swap($('legend'),layer==='flux'&&!spec?'<span class="traceLegend">本帧没有经核对的吸收热流</span>':colorbar(span,spec?.unit||(layer==='image'?'归一化':'nm'),s.diff?'diff':layer))
 }else{
  swap($('legend'),!s.rayBeam?'<span class="traceLegend">已隐藏光束 · 镜面与镜座</span>':s.showDelta&&pack?.zoom>1?`<span class="traceLegend"><i></i>当前光线　<b></b>路径差 × ${pack.zoom.toExponential(0).replace('e+','e')}</span>`:'<span class="traceLegend"><i></i>主光线与 8 条瞳点样本</span>')
 }
 $('corner').textContent=''
 $('viewTools').hidden=flatMode||s.lite
 const baseToggle=toggle('difference','起点差值',s.diff,'Split')
 const choices=`<button data-action="chooseLayer" class="mobileLayer">${icon('Layers',15)}${layers[layer]}${icon('ChevronDown',13)}</button>`
 const btns=s.showSensors&&run.packaged&&layer==='temp'?(s.lite?'':toggle('backside',s.backside?'背面 4 点':'前表面 2 点',s.backside))+toggle('toggleSensor','测温定位',true,'Thermometer')+tool('sense:'+mi,'ChartSpline','测温时序'):isRays?toggle('rayBeam','光路',s.rayBeam,'Waypoints')+(s.lite?'':toggle('open','剖视',s.open))+toggle('amplifyLight','放大差值',s.showDelta)+toggle('tints','温升',s.tints)+tool('pupil','Target','选择发射瞳点'):
  isField?baseToggle+(layer==='image'&&run.native&&!s.diff?toggle('edge','阈值线',s.edge):'')+`<button data-action="layer:${layer==='opd'?'image':'opd'}">${layer==='opd'?'看空中像':'看波前'}</button>`:
  baseToggle+(!flatMode?toggle('mesh','网格',s.mesh)+toggle('backside','背面',s.backside)+toggle('localLight','光斑',s.localLight)+`<button data-action="gain">${icon('Expand',15)}放大</button>`:'')+tool('probe','Crosshair','查看原生节点')
 swap($('toolbar'),choices+btns)
 swap($('left'),leftPanel(s,f))
 swap($('right'),isField?imgCard(s,f):isRays?rayCard(s,f,pack):probeCard(s,spec))
 if(s.fieldWait)return {kind:'pending',waiting:true}
 $('scienceView').hidden=!flatMode
 if(flatMode){plotStage(s,f,spec,reference);return isField&&run.native&&!s.lite&&f.mirrors[0]?.normal_nm?{kind:'imaging',mi,pin:false}:{kind:'flat'}}
 if(isRays){
   if(!pack)return {kind:'pending',error:s.rayError}
   return {kind:'rays',pack,frame:f,mi,pin:true,showDelta:s.showDelta,tints:s.tints,span:spanFor(run,'temp',mi)}
 }
 return {kind:'surface',spec,mi,pin:true,pick:s.point,mesh:s.mesh,ghost:s.ghost,gain,showLegend:true,angle:0,angleGain:1,alt:s.point<0&&!s.diff&&layer!=='flux'?(layer==='temp'?spec.e.def:spec.e.peak):-1}
}
