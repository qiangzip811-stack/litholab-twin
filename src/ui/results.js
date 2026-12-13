import {esc,fmt,signed,mini,tag,time,fieldName,icon} from './kit.js'
import {options,finite,decisionWindow} from '../record.js'
import {modal} from './modals.js'
import {actuatorTable} from './control.js'
function table(head,rows){
 return `<div class="table-wrap"><table class="numbers"><thead><tr>${head.map(v=>'<th>'+v+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')}</tr>`).join('')}</tbody></table></div>`
}
function end(msg){return '<p class="explain gap-top">'+msg+'</p>'}
const sci=x=>finite(x)?x.toExponential(3):'—'
export function showResult(s,job,result,archive=false){
 const r=s.run,f=r.frames[s.i],t=f.time_s
 const button=(id,name)=>`<button class="softbtn" data-action="${id}">${name}${icon('ChevronRight',15)}</button>`
 if(job==='predict'){
   const best=result.candidates.find(x=>x.id===result.best)
   s.candidates=result.candidates
   const held=result.candidates[0]
   const windowData=archive?decisionWindow(r,result):null
   const start=windowData?`<p class="forecast-now">${time(t)} 存档 J <b>${fmt(f.score,6)}</b>　关注线 0.90 · 限值 1.00</p>`:''
   let outcome=''
   if(windowData){
    const {horizon,later,index,changes}=windowData
    const cause=changes.length?time(changes[0].time)+' 再次调控，后续轨迹随之更新。':'预测按当前候选推进，存档按后续生效值推进。'
    outcome=later?`<section class="decision-outcome">
      <div>${time(horizon)} 预测 · ${options[best.id]}<b>${fmt(best.score,6)}</b></div>
      <div>${time(horizon)} 存档 · 自动调控<b>${fmt(later.score,6)}</b></div>
      <p>${cause}</p>
      <button class="text-link" data-action="decisionEnd:${index}">查看 ${time(horizon)} 存档成像 ${icon('ArrowRight',14)}</button>
     </section>`:end('本次预测的终点超出 E04 存档时段，尚无同一时刻的存档帧可对照。')
   }
   const main=`<div class="bigline">${tag(archive?'历史决策':'浏览器预测')}<strong>${time(t)} → ${time(t+result.horizon)}</strong></div>${start}
   <div class="forecast-grid">${result.candidates.map((c,j)=>`<button class="forecast ${c.id===best.id?'best':''}" data-action="proposal:${j}"><span>${options[c.id]||esc(c.id)} ${c.id===best.id?'· 建议':''}</span><b>${fmt(c.score,6)}</b><small>${!finite(c.score)?'交点缺失':c.passed?'满足研究判据':'仍超限'}</small></button>`).join('')}</div>
   <div class="callout"><h3>${(archive&&result.applied?'已采纳 · ':'推荐 · ')+options[best.id]}</h3><p>${esc(result.reason||(finite(best.score)&&finite(held.score)?'在已比较的四条路径中，该候选相对保持原目标的 J 变化为 '+signed(best.score-held.score,6)+'。':'本时刻存在缺失的成像交点，请检查各场。'))}</p></div>
   ${outcome}
   ${actuatorTable(best.inputs,best.actual)}
   ${end('表中是建议目标及预测终点的生效值。每个候选都从同一热状态出发，按固定名义光斑计算。点选卡片可以载入该方案。之后若再次调控，轨迹会随之改变。')}`
   modal('四路策略对照',main);return
 }
 if(job==='attribute'){
   const w=result.worst
   const name=({centroid:'像心偏移',cd:'线宽偏差',rms:'波前 RMS',contrast:'阈值裕量损失',roots:'交点数'})[w.key]
   const unit=w.key==='contrast'?'':w.key==='roots'?' 个':' nm'
   const tab=table(['单项回退','同指标'+unit,'改善量','回退后 J'],result.tests.map((e,i)=>[`<button class="text-link" data-action="${i===6?'page:control':'mirror:'+i}">${esc(e.label)}${e.id===result.best?' ★':''}</button>`,fmt(e.value,5),signed(e.relief,5),fmt(e.score,6)]))
   modal('分镜回退 · 条件敏感性',`<h3>${fieldName(w.field_mm)}　${name} ${esc(w.axis?.toUpperCase()||'')}　${fmt(w.value,6)}${unit}</h3>
    ${end('当前 '+time(result.time_s)+'，参考 '+time(result.reference_s)+'。每次只将一个镜体的热弹位移或 M2 转角恢复到参考状态，重新计算三场成像。')}
    ${tab}${end('正值表示当前主导指标得到改善，星号表示组内改善最多。不同分项不可直接相加。该对照用于定位敏感因素，不能单独确定故障原因。')}`);return
 }
 if(job==='recheck'){
  const raw=r.verifications?.find(v=>v.seq===f.seq)?.result?.retrace
  const valid=result.valid!==false,missing=result.fields?.some(y=>y.roots!==4)
  const flipped=valid&&f.passed!=null&&result.passed!==f.passed
  const j=finite(result.score)&&finite(f.score)?result.score-f.score:null
  const label=v=>v==null?'无判定':v?'通过':'超限'
  const head=valid?(flipped?'两种算法判定不同':missing?'阈值交点不完整':'本帧两种判定一致'):'光学复核未完成'
  modal('逐面几何光学复核',`<div class="spread"><h3>${time(t)}</h3>${tag(head,flipped||missing||!valid?'warn':'ok')}</div>${table(['计算路径','综合评分 J','判定'],[['原帧',fmt(f.score,7),label(f.passed)],['热态几何重追',fmt(result.score,7),valid?label(result.passed):'无效'],...(raw?[['存档全阶热力 + 重追',fmt(raw.score,7),label(raw.passed)]]:[])])}
   ${mini('本次重追 − 原帧',signed(j,8))}
   ${valid?table(['视场','交点','RMS nm','像移 X nm','像移 Y nm'],result.fields.map(g=>[fieldName(g.field_mm),g.roots,fmt(g.rms_nm,5),signed(g.centroid_nm?.[0],6),signed(g.centroid_nm?.[1],6)])):end(esc(result.error||'输入的光学状态无效。'))}
   ${end((result.mode==='vector'?'使用三分量位移。':'使用法向位移近似。')+'浏览器在当前镜面位移上重新求交、检查光阑并进行三视场 Abbe 成像。此操作未重算全阶热力场。判据使用未四舍五入的数值。')}
   ${valid?'<div class="modal-foot">'+button('exportCheck','导出复核数据')+button('checkMaps','对照空中像')+'</div>':''}`)
  s.check={result,frame:f}
  return
 }
 if(job==='energy'){
  const m=result.mirrors[s.mi]
  modal(m.id+' 虚拟测温与热收支',`<div class="spread"><h3>${time(t)} · 温度读数</h3>${tag('降阶重建','blue')}</div>${table(['测点','表面','坐标（mm）','温升 K'],m.sensors.map(s=>[s.id,s.side==='front'?'前':'背',s.xyz_mm.map(n=>fmt(n,1)).join(', '),fmt(s.dT_K,5)]))}
  <div class="balance">${mini('EUV 吸收',fmt(m.absorbed_W,5),'W')}${mini('红外吸收',fmt(m.ir_W,5),'W')}${mini('支撑导热',fmt(m.support_W,5),'W')}${mini('辐射散热',fmt(m.radiation_W,5),'W')}${mini('液体带热',fmt(m.liquid_removal_W,5),'W')}${mini('固体储热率',fmt(m.solid_storage_W,6),'W')}${mini('液体储热率',fmt(m.liquid_storage_W,6),'W')}${mini('收支残差',sci(m.imbalance_W),'W')}</div>
  ${end('六个点均为原生模型虚拟测点，非传感器实测。热收支按末积分子步统计，残差包括降阶截断误差。')}<div class="modal-foot">${button('footprint','查看光束能量收支')}</div>`)
  return
 }
 if(job==='footprint'){
  const w=finite(f.actual?.power)?f.actual.power:NaN
  modal('六镜光能传递',`<div class="bigline"><strong>${fmt(w,2)} W</strong> M1 镜前入射</div>
   ${table(['镜面','入射 W','吸收 W','反射 W','落点最大偏移 nm'],result.mirrors.map(m=>[m.id,...[m.incident_fraction,m.absorption_fraction,m.reflected_fraction].map(v=>fmt(v*w,5)),fmt(m.max_hit_shift_nm,3)]))}
   ${mini('光阑截取',result.stopped+' / '+result.launched,'条')}${mini('到达像方',result.admitted,'条')}${mini('像方功率',fmt(w*result.throughput,6),'W')}${mini('光能残差',sci(result.closure*w),'W')}
   ${end('固定物面发射，沿热态镜面正向追迹。能量账包含镜面吸收、杂散损失和截光。光线按能量加权，通过数量比不等于功率比。落点相对理想冷态。')}`)
 }
}
