import {displayGain} from '../model/interface.js'
import {$,icon,fmt,signed,tag,rowTitle,mini,swap,toggle,tool,time,fieldName,changeText} from './kit.js'
import {quality,diagnose,spanFor,finite,clamp} from '../record.js'
import {hitPanel} from './path-change.js'
import {surfaceSpec,arrange} from '../analysis.js'
import {colorbar,fieldsBar} from './inspect.js'
import {wafer,fieldPlot,fieldData} from '../charts.js'
import {limits} from '../solver/thermal.js'

export const cmdKeys=['power','angle','flow','tin','ir0','ir1','ir2','ir3']
const data={
 power:['镜前入射','W',1,.1],angle:['M2 绕 y 轴','μrad',1,.0001],
 flow:['M1 冷却流量','g/s',1e3,.05],tin:['入口温偏','K',1,.01]
}
export const inputValue=(p,k)=>k.startsWith('ir')?p?.ir?.[+k[2]]:p?.[k]
export function copyInput(p){
 const u={}
 for(const key of ['power','angle','flow','tin','ir'])if(p?.[key]!=null)u[key]=ArrayBuffer.isView(p[key])||Array.isArray(p[key])?Array.from(p[key]):p[key]
 return u
}
export function validControl(p){
 return cmdKeys.every(k=>{const [a,b]=limits[k.startsWith('ir')?'ir':k],z=inputValue(p,k);return finite(z)&&z>=a-1e-13&&z<=b+1e-13})
}
function inputRow(k,p){
 const [label,unit,mul,step]=data[k],angle=k==='angle'
 const l=limits[k],v=+(inputValue(p,k)*mul).toPrecision(10)
 const a=angle?-.01:l[0]*mul,b=angle?.01:l[1]*mul
 return `<div class="adj"><div class="spread"><label for="input-${k}">${label}<small>${unit}</small></label>
  <input id="input-${k}" data-number="${k}" type="number" min="${l[0]*mul}" max="${l[1]*mul}" step="any" value="${v}"></div>
  <input type="range" aria-label="${label}" data-range="${k}" min="${a}" max="${b}" step="${step}" value="${clamp(v,a,b)}">
  </div>`
}
export function readControls(){
 const p={ir:[]}
 for(const k of cmdKeys){
  const x=$('input-'+k)?.valueAsNumber
  if(!finite(x))throw Error('输入不能为空，请核对调控值。')
  const v=x/(data[k]?.[2]||1)
  const [min,max]=limits[k.startsWith('ir')?'ir':k]
  if(v<min||v>max)throw Error((data[k]?.[0]||'红外吸收')+' 超出允许的数值范围。')
  if(k.startsWith('ir'))p.ir[+k[2]]=v
  else p[k]=v
 }
 return p
}
export function controlLeft(s,f){
 const p=s.draft
 const form=`<div class="card adjustments">${rowTitle('调控目标','SlidersHorizontal',tool('resetDraft','RotateCcw','恢复当前目标值'))}
 <div class="preset-bar"><button data-action="presets">${icon('FlaskConical',15)}载入对照实验 ${icon('ChevronDown',14)}</button></div>
 ${['power','angle','flow','tin'].map(k=>inputRow(k,p)).join('')}
 <div class="irhead spread"><span>M1 四区红外 <small>W / 区</small></span><button class="text-link" data-action="equalIR">同步 A 区</button></div>
 <div class="irgrid">${p.ir.map((v,i)=>`<label><b>${'ABCD'[i]}</b><input aria-label="${'ABCD'[i]} 区吸收热功率，瓦" id="input-ir${i}" type="number" step="any" data-number="ir${i}" value="${+v.toPrecision(7)}" min="0" max=".65"></label>`).join('')}</div>
 <div class="sep"></div>
 <div class="spread"><label class="check" title="将变形引起的光斑变化反馈给热模型"><input id="feedback" type="checkbox" ${s.feedback?'checked':''}>移动光斑试算</label>${tool('feedbackInfo','Info','耦合假设')}</div>
 <div class="runbox"><select aria-label="推演时长" id="horizon">${[1.5,6,15,30,60,90,180].map(n=>`<option value="${n}" ${n===s.horizon?'selected':''}>${n} s</option>`).join('')}</select><button class="primary" data-action="branch">${icon('Play',15)}运行推演</button></div>
 <p class="subtle gap-top">从 <b id="fromTime">${time(f.time_s)}</b> 分支，保持本次目标。只在本机浏览器内计算。</p>
 <div id="controlFail" role="alert" hidden></div>
 </div>`
 const key=s.draftRevision||0
 if($('left').dataset.control!==String(key)||!$('input-power')){
  $('left').dataset.control=key
  swap($('left'),form)
 }
 changeText($('fromTime'),time(f.time_s))
}
function updateSetpoint(s){
 const value=$('angleGoal')
 if(!value)return
 const goal=s.draft?.angle
 value.textContent=finite(goal)?(s.dirtyDraft?'待算 ':'目标 ')+signed(goal*1000,5)+' nrad':'未设定'
}
export function controlChanged(s,t){
 if(t.id==='horizon'){s.horizon=+t.value;return}
 if(t.id==='feedback'){s.feedback=t.checked;return}
 const k=t.dataset.range||t.dataset.number
 if(!k)return
 if(t.dataset.range){
  $('input-'+k).value=(+t.value).toFixed(k==='angle'?6:k==='power'?1:3).replace(/\.?0+$/,'')
  if(!$('input-'+k).value)$('input-'+k).value='0'
 }else{
  const slider=document.querySelector('input[data-range="'+k+'"]')
  if(slider&&finite(t.valueAsNumber))slider.value=t.valueAsNumber
 }
 try{s.draft=readControls();s.dirtyDraft=true;updateSetpoint(s);$('controlFail').hidden=true}
 catch(e){$('controlFail').textContent=e.message;$('controlFail').hidden=false}
}
export function actuatorTable(p,v){
 const rows=[['功率 · W',p.power,v.power,2],['流量 · g/s',p.flow*1000,v.flow*1000,3],['入口 · K',p.tin,v.tin,4],['M2 · nrad',p.angle*1e3,v.angle*1e3,5],...[0,1,2,3].map(i=>['红外 '+'ABCD'[i]+' · W',p.ir[i],v.ir[i],4])]
 return `<table class="numbers"><thead><tr><th>调节量</th><th>目标</th><th>生效</th></tr></thead><tbody>${rows.map(([k,a,b,n])=>`<tr><th>${k}</th><td>${fmt(a,n)}</td><td>${fmt(b,n)}</td></tr>`).join('')}</tbody></table>`
}
export function control(s){
 const {run,i}=s,r=run.frames,f=r[i]
 if(!run.allControls){
  swap($('left'),`<div class="card">${rowTitle('热历史待补充','Info')}<p class="explain">推演需要相同的降阶模型、完整初态和逐步生效值。这份记录仅用于观察。可先切回 E04 或导入工况排程。</p><button class="primary gap-top" data-action="toDemoControl">用 E04 推演</button></div>`)
  swap($('right'),`<div class="card">${rowTitle('工况输入','FileInput')}<button class="outline fill" data-action="page:data">打开数据接入</button></div>`)
  $('floating').hidden=true;$('legend').hidden=true;$('viewTools').hidden=false;$('scienceView').hidden=true;swap($('toolbar'),'<button data-action="page:inspect">查看文件中的物理场</button>')
  swap($('stageText'),'<h1>调控实验</h1><p>请选择有完整热历史的工况</p>');swap($('sourceTag'),'')
  return {kind:'machine',beam:true,pin:false,part:'projection'}
 }
 if(!s.draft||!s.dirtyDraft&&!s.playing&&!run.branch){s.draft=copyInput(f.target||f.actual);s.draftRevision++}
 controlLeft(s,f)
 const isResult=!!run.branch,base=r[0],a=run.hold?.[i],d=diagnose(f),delta=a&&finite(f.score)&&finite(a.score)?f.score-a.score:null
 const fi=s.fi,mode=s.ctrlView,mi=mode==='heat'?0:1
 const model=mode==='heat'?'temp':'shape'
 const angle=mi?f.actual.angle:0,maxAngle=mi?Math.max(...r.map(v=>Math.abs(v.actual?.angle||0)),Math.abs(base.actual.angle)):0
 const mag=maxAngle>0?Math.min(2e9,.24/(maxAngle*1e-6)):1
 const factor=mi&&!s.lite?Math.max(1,Math.floor(mag/10**Math.floor(Math.log10(mag)))*10**Math.floor(Math.log10(mag))):1
 const view=s.ctrlView==='image',optical=mode==='rays'
 let bundle=null
 if(optical)try{bundle=arrange(run,f,fi,base,true,s.uv)}catch(e){s.rayError=e.message}
 if(optical)s.lastPack=bundle
 const spec=view||optical?null:surfaceSpec(run,f,mi,model,null,s.point)
 const angleChange=angle,gain=mi&&!s.lite?displayGain(run,mi,s.gain,false):1
 swap($('stageText'),`<h1>${mode==='heat'?'M1 热响应':mode==='image'?'晶圆成像':optical?'调姿后的光路':'M2 主动调姿'}</h1><p>${mode==='pose'?'绕局部 y 轴 · 实际增量 '+fmt(angleChange*1000,6)+' nrad':optical?'固定物面正追 · '+fieldName(f.fields[fi].field_mm):mode==='heat'?'四区红外与液冷 · 温升计算场':fieldName(f.fields[fi].field_mm)+' · 同起点差值'}</p>`)
 swap($('sourceTag'),tag(isResult?'试算分支':run.packaged?'E04 起点':'排程仿真',isResult?'ok':'blue'))
 swap($('toolbar'),['pose','heat','rays','image'].map((k,j)=>toggle('ctrlView:'+k,['M2 调姿','M1 温升','光路','像面差值'][j],mode===k)).join('')+(!view&&!s.lite?(optical?toggle('amplifyLight','放大差值',s.showDelta):toggle('backside','背面',s.backside)):'')+tool('actuators','Settings2','对照目标和生效值'))
 $('legend').hidden=false
 const span=spec?.span||spanFor(run,'image',mi,true)
 swap($('legend'),`${mode==='pose'&&!s.lite?`<span class="angleLegend">角度 × ${factor.toExponential(0).replace('e+','e')}　形变 × ${gain.toExponential(0).replace('e+','e')}</span>`:''}${colorbar(span,view?'ΔI':mi?'nm':'K',view?'diff':model)}`)
 if(optical)swap($('legend'),s.showDelta&&bundle?.zoom>1?`<span class="traceLegend"><i></i>当前光线　<b></b>变化 × ${bundle.zoom.toExponential(0).replace('e+','e')}</span>`:'<span class="traceLegend"><i></i>正追 · 主光线与 8 个瞳点</span>')
 const missing=!finite(f.score)
 const angularNote=$('floating')
 angularNote.hidden=mode!=='pose'||s.lite
 angularNote.className='pose-note'
 if(!angularNote.hidden){
  const v=f.actual.angle*1000,R=-(v*1e-9)*factor
  const dx=56*Math.cos(R),dy=56*Math.sin(R)
  swap(angularNote,`<button data-action="actuators" aria-label="查看 M2 转角设定和生效值"><b>绕局部 y 轴</b>
  <svg viewBox="0 0 140 48" width="140" height="48" aria-hidden="true"><path d="M8 24h124" fill="none" stroke="#7393b7" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M${70-dx} ${24-dy}L${70+dx} ${24+dy}" fill="none" stroke="#d5760c" stroke-width="3.2" stroke-linecap="round"/><circle cx="70" cy="24" r="4.5" fill="#122f56"/></svg><small id="angleGoal"></small><small>生效 ${signed(v,5)} nrad</small></button>`)
  updateSetpoint(s)
 }
 const qualityInfo=quality(f,run)
 const body=`<section class="card">
 ${rowTitle(isResult?'推演结果':'当前帧','Gauge',tag(...qualityInfo))}
 <div class="scorebox"><strong>${fmt(f.score,6)}</strong><small>J</small></div>
 <p class="subtle gap-top">${missing?'阈值交点缺失，评分无定义。':`主导项　${fieldName(f.fields[d.fi]?.field_mm)} · ${d.name}`}</p>
 ${a?`<div class="sep"></div>${mini('保持原目标 J',fmt(a.score,6))}${mini('本次 − 保持',signed(delta,6))}${f.feedback?`<div class="feedback-line"><b>光斑迭代 ${f.feedback.iterations} 次</b><p>相对固定足迹 ΔJ　${finite(f.score)&&finite(f.feedback.nominal.score)?(f.score-f.feedback.nominal.score).toExponential(3):'—'}</p><button class="text-link" data-action="feedbackReport">查看收敛及适用条件</button></div>`:''}`:''}
 <div class="stack gap-top">${isResult?`<button class="primary" data-action="watchBranch">${icon('Play',15)}回看调节过程</button><button class="outline" data-action="restoreParent">${icon('ArrowLeft',15)}返回起点记录</button>`:`<button class="softbtn" data-action="predict">${icon('SlidersHorizontal',16)}四种策略预测</button>`}</div>
 </section>
 <section class="card"><div class="row-title"><h2>${icon('Aperture')}像面读数</h2>${tool('actuators','Settings2','查看执行器')}</div>
 ${fieldsBar(s,'ctrlField')}${optical?hitPanel(bundle):''}
 <div class="ctrl-preview"><canvas width="64" height="64" id="controlWafer"></canvas><div>${mini('X',signed(f.fields[fi].centroid_nm?.[0],4),'nm')}${mini('Y',signed(f.fields[fi].centroid_nm?.[1],4),'nm')}${mini('RMS',fmt(f.fields[fi].rms_nm,4),'nm')}</div></div>
 <div class="stack"><button class="outline" data-action="recheck">${icon('Orbit',16)}逐面光学重追</button>${!run.experimental?'<button class="outline" data-action="attribute">分镜回退对照</button>':''}</div></section>`
 swap($('right'),body)
 wafer($('controlWafer'),f.fields[fi].wafer,[0,run.limits.max||1])
 if(s.fieldWait)return {kind:'pending',waiting:true}
 $('viewTools').hidden=view||s.lite;$('scienceView').hidden=!view
 if(view){
  swap($('scienceView'),'<div class="plot-wrap"><canvas id="fieldMap"></canvas></div><div id="sampleInfo">相对分支起点的归一化强度变化</div>')
  const cv=$('fieldMap'),draw=()=>fieldPlot(cv,fieldData(f,fi,'image',base),'image',span,{difference:true})
  draw();requestAnimationFrame(()=>{if(cv.isConnected)draw()})
  return s.lite?{kind:'flat'}:{kind:'imaging',mi,pin:false}
 }
 if(optical)return bundle?{kind:'rays',pack:bundle,frame:f,mi,pin:true,showDelta:s.showDelta,tints:false,span:spanFor(run,'temp',mi)}:{kind:'pending',error:s.rayError}
 if(!spec)return {kind:'pending'}
 $('corner').textContent=''
 return {kind:'surface',mi,spec,mesh:true,ghost:true,pick:s.point,poseExperiment:mode==='pose',angle:angleChange,angleGain:factor,gain,showLegend:true,alt:-1}
}
