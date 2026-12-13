import {sharePanel} from './share.js'
import {chainDetail} from './chain.js'
import {hitChart} from './path-change.js'
import {$,icon,esc,fmt,time,fieldName,signed,tag,mini,toggle} from './kit.js'
import {finite,quality,diagnose,extrema,coords,options} from '../record.js'
import {archiveCompare,cellNames} from '../analysis.js'
import {getEventInfo,trendDialog,drawTrend} from './home.js'
import {actuatorTable} from './control.js'
import {parts} from '../../tour/src/data.js'
const action=(act,txt,ico='ChevronRight',cls='outline')=>`<button class="${cls}" data-action="${act}">${txt}${icon(ico,15)}</button>`
const call=(h,txt,kind='')=>`<div class="callout ${kind}"><h3>${h}</h3><p>${txt}</p></div>`
const t=(head,rows)=>`<div class="table-wrap"><table class="numbers"><thead><tr>${head.map(s=>'<th>'+s+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+x+'</td>':'<th>'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`
const report=(f,extra=false)=>t(['视场 mm','RMS nm','Δx nm','Δy nm',...(extra?['ΔCD₁','ΔCD₂','交点']:[]),'评分 J'],f.fields.map(g=>[fieldName(g.field_mm).replace(' mm',''),fmt(g.rms_nm,4),signed(g.centroid_nm?.[0],5),signed(g.centroid_nm?.[1],5),...(extra?[signed(g.cd_nm?.[0],4),signed(g.cd_nm?.[1],4),g.roots??'—']:[]),fmt(g.score,6)]))
export function modal(title,html,type=''){
 const d=$('modal')
 d.dataset.type=type;$('dialogTitle').textContent=title
 $('dialogBody').innerHTML=html
 if(!d.open)d.showModal()
 d.scrollTop=0
}
export function close(){if($('modal').open)$('modal').close()}
export function modalProgress(title){
 modal(title,'<div class="busyrow"><i class="busy"></i><span id="jobText">准备计算线程</span></div><progress id="jobProgress" max="1" value="0"></progress><p class="explain">首次计算会按需载入降阶算子。操作仅改变仿真状态，不发送设备指令。</p><div class="modal-foot">'+action('cancelJob','取消计算','X')+'</div>','busy')
 return (msg,n)=>{if($('jobText')){$('jobText').textContent=msg;$('jobProgress').value=n}}
}
export function errorBox(msg,title='无法完成这次操作'){
 modal(title,`<p class="explain">${esc(msg)}</p><div class="modal-foot">${action('close','返回','ArrowLeft')}</div>`)
}
export function staticModal(s,name,arg){
 const {run,i,mi,fi}=s,frames=run.frames,f=frames[i],m=f.mirrors?.[mi]
 const btns=(...xs)=>'<div class="modal-foot">'+xs.join('')+'</div>'
 const hint=text=>'<p class="explain">'+text+'</p>'
 if(name==='chainInfo'){modal('从镜前入射到成像判据',chainDetail(s),'chain');return true}
 if(name==='share'){modal('分享 LithoLab Twin',sharePanel(s));return true}
 if(name==='about'){
  modal('认识 LithoLab Twin',`<div class="modal-hero"><img src="./assets/mark.svg" alt="" width="40" height="40"><div><h3>EUV 光刻机数字孪生实验台</h3><p>六镜热力光研究模型 · 13.5 nm · NA 0.33</p></div></div>
   ${call('从整机进入一片镜子','打开时先演示一次光路，随后保留路径。点选部件标签可单独查看，点击温升列表中的镜号进入原生网格。拖动旋转，双指或滚轮缩放。')}
   ${call('看一遍 180 秒的实验','点击「自动演示」跟随物理时间。当功率改变、模型预测风险或发现超限，画面定位到对应的物理量。也可直接选择事件，再拖动时间轴或用左右方向键逐帧查看。')}
   ${call('在浏览器里做对照','「主动调控」从选中时刻复制热历史，调整目标后与保持原目标的分支对照。演示值、历史仿真、实测导入与模型预测各自标注。本网站不连实机。')}
   <div class="modal-foot">${action('share','分享','Link')}${action('modelBasis','计算与来源','BookOpen')}${action('guide','自动演示','MonitorPlay','primary')}</div>
   <p class="smallnote">键盘 · 空格播放 / 暂停　← → 逐帧　Esc 退出弹窗　R 复位视角</p>
   <p class="smallnote"><a href="https://github.com/qiangzip811-stack/litholab-twin" target="_blank" rel="noopener">开源仓库</a>　<a href="https://github.com/qiangzip811-stack/litholab-twin/releases/latest/download/LithoLab-Twin-Offline.zip" target="_blank" rel="noopener">离线版 ZIP</a>　<button class="text-link" data-action="lite">${s.lite?'重试三维加速':'使用轻量视图'}</button></p>`);return true
 }
 if(name==='modelBasis'){
  modal('物理链与适用范围',`<section class="method">
  <h3>01　从镜前入射到吸收</h3><div class="equation">Qᵢ = ∫ Aᵢ(x, y) Iᵢ(x, y) dA</div>
  <p>本研究算例的输入功率定义在 M1 前的 13.5 nm 带内。各镜的光学权重包含反射、吸收、杂散损失与光阑截取。光源中间焦点 IF 的读数须另行标定后才能作为输入。</p>
  <h3>02　瞬态传热与热弹性</h3><div class="equation">C Ṫ + K(ṁ) T = Q + B p　　uₙ = n · u</div>
  <p>这里的 T 是相对参考态的温升，C 表示热容量，K 包含导热和冷却换热项。Q 是 EUV 吸收热源，B p 表示外加热控输入。位移 u 与热控输入 p 分别计算。</p>
  <p>G3 降阶模型以 128 个状态近似 4,666 个热自由度，按最多 1.5 s 的隐式子步积分。M1 流量改变混合液体的焓流，换热系数与液体总量固定。热弹性通过二次提升算子得到镜面位移。参考温度 295.15 K。未计算局部 CFD、动态应力或振动。</p>
  <h3>03　热态镜面反射</h3><div class="equation">r′ = r + u　　d′ = d − 2 (d · n′) n′</div>
  <p>原生网格上的温升和法向位移独立显示。颜色刻度在时间轴上固定。放大倍率只作用于观察图形。整机、镜面特写和追迹共用 G3 的六个自由曲面、姿态与物像面基准。M2 绕处方顶点的局部 y 轴旋转。镜座和照明系统为教学设计，未用实机标定。</p>
  <h3>04　波前、成像和质量</h3><div class="equation">I = Σₛ wₛ |Σₘ Aₛₘ exp(i φₛₘ)|²</div>
  <p>波前 RMS 移除活塞与倾斜，成像保留衍射级次的相位倾斜。离散 Abbe 标量成像采用 24 个源点、96 nm 晶圆周期和 64 × 64 原生像素，图中为归一化光强。以同一视场冷像为参考。胶后 CD、剂量与良率仍需独立工艺模型和测量。</p>
  <h3>05　数据与来源</h3>
  <p>内置 E04 来自 G3-20261126-v1 + M1-F01-v1 的 6 W 至 12 W 研究仿真，含 121 帧、25 次候选比较与 3 次存档全阶复核。开放记录已移除本机标识与执行日志。反馈控制的判据属于本研究，尚无设备认证。</p>
  <p><a href="https://patents.google.com/patent/US20260016756A1/en" target="_blank" rel="noreferrer">US20260016756A1 · 图 2</a>　<a href="https://github.com/qiangzip811-stack/litholab-twin/blob/main/docs/optical-audit.md" target="_blank" rel="noreferrer">五组光机装配复核</a></p>
  <p><a href="https://www.asml.com/en/technology/lithography-principles/lenses-and-mirrors" target="_blank" rel="noopener">ASML · 光学元件与执行器</a>　<a href="https://www.euspen.eu/knowledge-base/TI16110.pdf" target="_blank" rel="noopener">EUSPEN · EUV 投影热像差控制</a>　<a href="https://github.com/qiangzip811-stack/litholab-twin" target="_blank" rel="noopener">源码与验证记录</a></p>
  </section>`);return true
 }
 if(name==='runInfo'){
   modal('当前运行与数据来源',`<h3>${esc(run.name)}</h3>${run.runId?mini('运行标识',esc(run.runId)):''}${mini('记录类型',esc(run.kind))}${mini('总时长',time(frames.at(-1).time_s-frames[0].time_s))}${mini('记录帧数',frames.length)}${mini('已选帧',f.seq)}${mini('当前时刻',time(f.time_s))}${mini('参考温度',fmt(run.meta?.baseTemperature_K,2),'K')}
   ${hint(run.packaged?'内置压缩分段以 32 位浮点传输场图，数值判定保留原档精度。下载包保留完整输入时序与原始精度的可视化场。':run.branch?'从历史帧分支，后续为本地计算。':'文件在当前浏览器处理，未发送到服务器。')}
   ${btns(action('page:data','数据接入','Database'),action('modelBasis','查看计算依据','BookOpen'))}`);return true
 }
 if(name==='trend'){
  modal('时序对照',trendDialog(s,arg),'trend');s.trendModal=arg;drawTrend(s,arg)
  $('trendPlot').onclick=e=>{s.act('seek:'+e.currentTarget.pickIndex(e.clientX));staticModal(s,'trend',arg)}
  return true
 }
 if(name==='metric'||name==='chooseLayer'){
  const model=name==='metric'
  const keys=model?['power','temp','shape','rms','image','score']:['temp','shape','flux','rays','opd','image']
  const labels=model?['入射功率','峰值温升','法向位移 PV','波前 RMS','最大像心偏差','综合评分 J']:['温升','位移','热流','光路','波前','空中像']
  modal(model?'时间轴指标':'选择观察对象',`<div class="options-grid">${keys.map((k,i)=>toggle((model?'setMetric:':'layer:')+k,labels[i],(model?s.trend:s.layer)===k,null,!run.native&&['flux','rays'].includes(k)?'disabled':'')).join('')}</div>${!model?'<h3 class="gap-top">选择镜面</h3><div class="options-grid">'+f.mirrors.map((m,i)=>toggle('mirror:'+i,m.id,mi===i)).join('')+'</div><h3 class="gap-top">选择视场</h3><div class="options-grid">'+f.fields.map((g,i)=>toggle('pickField:'+i,fieldName(g.field_mm),fi===i)).join('')+'</div>':''}`);return true
 }
 if(name==='events'){
  const v=(run.verifications||[]).map(a=>({t:a.time,i:frames.findIndex(f=>f.seq===a.seq),txt:'全阶热力复核',desc:'重追 J = '+fmt(a.result.retrace?.score,6)}))
  const e=s.events.map(evt=>{const [txt,desc]=getEventInfo(s,evt);return {...evt,txt,desc}})
  const actions=(run.decisions||[]).filter(d=>d.applied).map(d=>({t:d.time,i:frames.findIndex(f=>f.seq===d.seq),txt:'采纳'+(options[d.best]||'控制')+'建议',desc:'前视 '+time(d.horizon)+' · 比较四路方案',key:'forecast'}))
  const rows=[...e,...v,...actions].filter(e=>e.i>=0).sort((a,b)=>a.t-b.t)
  modal('运行事件 · '+frames.length+' 帧',`<div class="events">${rows.map(e=>`<button data-action="openEvent:${e.i}:${e.key||'verify'}"><time>${time(e.t)}</time><span><b>${esc(e.txt)}</b><small>${esc(e.desc)}</small></span>${icon('ChevronRight',16)}</button>`).join('')}</div>`)
  return true
 }
 if(name==='partInfo'){
  const p=parts.find(a=>a.id===s.part)
  modal(p.title,`<p class="explain">${p.body}</p><p class="smallnote">${p.note}</p>${btns(action('tourPart','打开原理特写','BookOpen','primary'))}`)
  return true
 }
 if(name==='diagnose'){
  const w=diagnose(f,run.meta?.scoreLimits),q=quality(f,run)
  const rec=run.verifications?.find(v=>v.seq===f.seq)
  modal('成像检测 · '+time(f.time_s),`<div class="bigline">${tag(...q)}<strong>J　${fmt(f.score,6)}</strong></div>
  ${w.fi!=null?call('主导项　'+fieldName(f.fields[w.fi].field_mm)+' · '+w.name,finite(w.v)?fmt(w.v,6)+' '+w.unit+(finite(w.limit)?'　限值 '+w.limit+' '+w.unit:''):'文件未提供完整的检测量。'):''}
  ${report(f,true)}
  ${run.native?hint('G3 研究判据取三场各分项归一化误差的最大值。波前 RMS 限值 0.65 nm，单轴像心 1.20 nm，两段线宽偏差各 1.50 nm，边缘阈值裕量损失 18%。各场必须有 4 个阈值交点，且 J ≤ 1。判定使用取整前的值。'):hint('当前运行采用文件提供的结果。没有给出的测量量保留为空。')}
  ${rec?call('存档全阶热力与几何重追','逐面重追 J = '+fmt(rec.result.retrace.score,6)+'，'+(rec.result.retrace.passed?'满足成像限值':'未满足成像限值')+'。'+(rec.result.passed?'降阶与同源全阶在该帧的数值对照通过。':'该帧请进一步核对模型差异。')):''}
  ${btns(action('worst','查看主导项','Scan'),run.allControls?action('attribute','分镜回退对照','Split'):'',run.native?action('recheck','重追本帧','Orbit','primary'):'')}`)
  return true
 }
 if(name==='mirrorInfo'||name==='probe'){
  const e=extrema(m)
  const rows=[['最高温升',e.peak],['最大绝对位移',e.def],['选定节点',s.point]].filter(([,idx])=>idx>=0)
  modal(m.id+' 原生网格',`${t(['对象','行 / 列','ΔT · K','法向位移 · nm'],rows.map(([v,k])=>[v,(Math.floor(k/m.grid[1])+1)+' / '+(k%m.grid[1]+1),fmt(m.dT_K?.[k],5),signed(m.normal_nm?.[k],6)]))}
   ${hint('行列从 1 开始。温度和位移各自在离散节点上取极值。面形 PV 为最大与最小法向位移之差。')}
   ${rows.map(([name,k])=>{const p=coords(run,mi,k);return p?mini(name+'点（mm）',p.map(v=>fmt(v,3)).join('　')):''}).join('')}
   ${btns(action('find:peak','定位热峰','Thermometer'),action('find:def','定位位移极值','Focus'))}`)
  return true
 }
 if(name==='gain'){
  modal('局部变形放大倍率',`<div class="options-grid">${[1,1e6,1e7,5e7,1e8,2e8].map(v=>toggle('scale:'+v,v===1?'原比例':v.toExponential().replace('e+',' × 10^'),s.gain===v)).join('')}</div>
  ${hint('以 nm 为单位保留计算数据。放大后的几何仅用于显示，镜面光学追迹仍使用实际位移。为避免放大后镜面穿过镜坯，实际显示倍率以图上数值为准。选择光斑时恢复原比例。')}`);return true
 }
 if(name==='pupil'){
  modal('选择代表光线',`<div class="options-grid">${['主光线','右半瞳','左半瞳','上半瞳','下半瞳','近轴样本'].map((k,j)=>toggle('uv:'+j,k,s.uv===j)).join('')}</div>${hint('中心瞳 [0, 0]，半瞳取 ±0.55，近轴样本 [0.05, 0]。固定发射条件后才比较同一束样本的路径。')}`);return true
 }
 if(name==='rayInfo'){
  modal('追迹的参考面',`${call('晶圆反追','固定晶圆视场和发射瞳坐标，逐面向物面求交。适合与已存档的全阶光学复核比较。端点修正后的光程差与几何分段长度变化不同。')}
  ${call('物面正追','固定冷态物面的入射点和方向，依次重算 M1 到 M6 的落点与出射方向。单光线落点不能代替全光瞳的成像结果。')}
  ${call('查看放大差值','紫色为原始热态光线，金色虚线为相对参考光线的放大偏移。虚线只便于观察。跨网格单元的面形斜率可能不连续。')}`);return true
 }
 if(name==='segment'){
  const j=+arg,pk=s.lastPack
  if(!pk)return false
  const seg=pk.delta.segments[j],shift=pk.delta.shifts_nm[j+1],hit=pk.ray.hits[j]
  modal(cellNames[j]+' → '+cellNames[j+1],`${mini('当前几何长度',fmt(seg.length_mm,8),'mm')}${mini('长度差',signed(seg.delta_nm,7),'nm')}${mini('方向夹角',fmt(seg.angle_urad,7),'μrad')}${mini('终点位移幅值',fmt(Math.hypot(...shift),6),'nm')}${hit?mini('到达镜面的入射角',fmt(hit.incidence_deg,6),'°'):''}
   ${hitChart(pk,j+1)}${j===6&&pk.forward?mini('晶圆局部 X − 设计靶点',signed(pk.ray.waferShift_nm?.[0],6),'nm'):''}
   ${t(['终点量','X','Y','Z'],[['位置 mm',...pk.ray.points[j+1].map(v=>fmt(v,5))],['变化 nm',...shift.map(v=>signed(v,6))]])}
   ${hint('表中位置与变化按 G3 全局轴给出。参考为'+(pk.ref?'本次运行起点。':'未配平理想冷态。')+'所有距离取自对应视场和相同发射瞳点。')}`);return true
 }
 if(name==='archive'){
  const list=archiveCompare(run,fi)
  modal('全阶存档 · 分段路径差',`<p class="explain">${fieldName(f.fields[fi].field_mm)} 视场，固定晶圆瞳坐标 [0, 0]，比较全阶热态重追的同一条代表光线。</p>
  ${list.map(v=>`<h3 class="gap-top">${time(v.t1)} → ${time(v.t2)}</h3>${t(['路段','当前长度 mm','路径差 nm'],v.segments.map((r,j)=>[cellNames[j]+' → '+cellNames[j+1],fmt(r.length_mm,5),signed(r.delta_nm,6)]))}${mini('总几何路径变化',signed(v.pathDelta_nm,6),'nm')}`).join('')}
  ${hint('单条光线的几何长度差不等于去倾斜的光瞳波前 RMS。')}`)
  return true
 }
 if(name==='actuators'){
  modal('调控目标与生效值',`${actuatorTable(f.target||f.actual,f.actual)}${hint('本次运行当前时刻。正在编辑的值只有在运行推演后才产生新状态。M2 为绕处方顶点的局部 y 轴相对配平转角，1 μrad = 1000 nrad。入口相对 295.15 K，红外为各区吸收功率。')}`);return true
 }
 if(name==='feedbackInfo'||name==='feedbackReport'){
  const q=f.feedback
  modal('移动光斑 · 研究试算',`${call('固定物面发射，更新镜面吸收','对 1,392 条带能量权重的光线正向追迹，在热态镜面重新分配吸收功率。每一步从同一初始状态迭代光斑、热传导与变形，检查节点权重变化和通光数量。')}
  ${q?`${mini('当前步迭代次数',q.iterations)}${mini('相对 L¹ 残差',q.residual.toExponential(3))}${mini('判据',q.tolerance.toExponential(2))}${mini('光学能量残差',q.closure.toExponential(3))}${mini('通过 / 发射',q.admitted+' / '+q.launched)}${mini('最大落点变化',fmt(q.max_hit_shift_nm,4),'nm')}${mini('固定足迹 J',fmt(q.nominal.score,9))}${mini('移动足迹 J',fmt(f.score,9))}${q.delta?`${mini('六镜最大温升差',Math.max(...q.delta.map(v=>v.maxT)).toExponential(4),'K')}${mini('最大法向位移差',Math.max(...q.delta.map(v=>v.maxU)).toExponential(4),'nm')}<div class="modal-foot">${action('feedbackMap:0','放大观察空间差值','Expand','primary')}</div>`:''}`:''}
  ${hint('反射率与物面发射保持固定。移动足迹采用原有名义热基，尚未进行独立的全阶和实验标定。分支 J 使用固定光线线性光学筛查，可另作逐面重追。数值收敛只说明迭代达到容差。')}`);return true
 }
 if(name==='presets'){
  const defs=[['入射功率阶跃','6 W 热平衡 → 12 W，观察热积累。'],['微小转角 +0.005 μrad','固定热输入，M2 向正方向转动。'],['微小转角 −0.005 μrad','用相反转角检验像心移动方向。'],['临界判据对照','专门构造的 +0.00104023 μrad 样本，可对比线性光学与逐面重追。'],['增加冷却流量','6 W 热平衡起步，12 W 暴露，M1 流量 13 g/s。'],['移动光斑反馈','12 W 入射，在 6 s 内迭代重算六镜能量分布。']]
  modal('调控对照实验',`<p class="explain">以下预设从 E04 的 0 s 平衡态另起分支，载入后可修改目标再运行。</p><div class="selectList">${defs.map(([h,p],j)=>`<button data-action="preset:${j}"><span><b>${h}</b><small>${p}</small></span>${icon('ChevronRight',16)}</button>`).join('')}</div>`)
  return true
 }
 if(name==='eventDetail'){
   const title=arg==='end'?'末态对照':arg==='power'?'输入切换':'运行记录'
   const after=frames[i+1],cmp=run.comparison?.find(k=>k.t===f.time_s)
   modal(title+' · '+time(f.time_s),`${arg==='power'?`${mini('当前积分段实际功率',fmt(f.actual?.power,2),'W')}${mini('新目标功率',fmt(f.target?.power??f.actual?.power,2),'W')}${after?mini(time(after.time_s)+' 生效功率',fmt(after.actual?.power,2),'W'):''}${hint('边界时刻只改变新目标。下一步积分结束才会读到新热状态。')}`:`${mini('当前综合评分 J',fmt(f.score,6))}${cmp?mini('手动保持 J',fmt(cmp.score,6)):''}${report(f)}${hint('固定采样时刻比较。指标下降不代表满足全部成像判据。')}`}
    ${btns(action('page:inspect','查看六镜','Layers'),action('diagnose','成像判据','Scan','primary'))}`)
   return true
 }
 return false
}
