import {fmt,signed,time,fieldName,esc,icon,rowTitle,tag} from './kit.js'
import {sample,diagnose,quality,finite,largest} from '../record.js'
const step=(k,head,value,unit,click,detail,ico='ChevronRight')=>`<button class="chain-row" data-action="${click}"><span>${k}</span><span>${head}<small>${detail}</small></span>
 <b>${value}<small>${unit}</small></b>${icon(ico,14)}</button>`
export function chainRows(s,wide=false){
 const run=s.run,f=run.frames[s.i],m=f.mirrors[s.mi],name=m.id
 const i=largest(f.fields,x=>x.rms_nm),w=diagnose(f,run.meta?.scoreLimits)
 const field=w.fi!=null?fieldName(f.fields[w.fi]?.field_mm):'未给定'
 const max=f.fields.map(x=>Math.max(-1,...(x.centroid_nm||[]).filter(finite).map(Math.abs)))
 const a=max.indexOf(Math.max(...max))
 const info=wide?'chain-rows roomy':'chain-rows'
 return `<div class="${info}">
 ${step('1','M1 镜前',fmt(f.actual?.power,2),'W','trend:power','带内入射功率')}
 ${step('2',name+' 吸收',fmt(m.absorbed_W,4),'W',run.native?'chain:flux':'mirrorInfo',f.fluxMode==='applied'?'本步移动足迹':f.fluxMode==='missing'?'未提供分布':'EUV 吸收功率')}
 ${step('3',name+' 温升',fmt(sample(f,'temp',s.mi),4),'K','chain:temp','前表面最高温升')}
 ${step('4',name+' 面形',fmt(m.normal_pv_nm,4),'nm','chain:shape','法向位移峰谷值')}
 ${step('5','最大 RMS',fmt(i>=0?f.fields[i].rms_nm:null,5),'nm','chain:opd:'+Math.max(0,i),i>=0?fieldName(f.fields[i].field_mm):'无对应视场')}
 ${step('6','最大像偏',fmt(sample(f,'image',s.mi),5),'nm','chain:image:'+a,max[a]>=0?fieldName(f.fields[a].field_mm):'未提供')}
 ${wide?step('7','判据 J',fmt(f.score,6),'','diagnose',field+' · '+w.name):''}
 </div>`
}
export function chainDetail(s){
 const run=s.run,f=run.frames[s.i],a=f.actual||{},t=f.target||a
 const n=(label,read,unit)=>`<tr><th>${label}</th><td>${read(t)}</td><td>${read(a)}</td><td>${unit}</td></tr>`
 return `<div class="spread wrap"><b>${esc(run.name)} · ${time(f.time_s)}</b>${tag(...quality(f,run))}</div>
 <p class="explain">选择一面镜，按行查看同一时刻的能量、温升、位移和成像。末三项取全系统结果，各自最差的视场可能不同。</p>
 <div class="seg mirror-tabs">${f.mirrors.map((m,i)=>`<button data-action="chainMirror:${i}" aria-pressed="${s.mi===i}">${m.id}</button>`).join('')}</div>
 ${chainRows(s,true)}
 <h3 class="gap-top">本帧控制量</h3>
 <div class="table-wrap"><table class="numbers"><thead><tr><th>输入</th><th>目标</th><th>生效</th><th>单位</th></tr></thead>
 <tbody>${n('M1 镜前',v=>fmt(v.power,2),'W')}${n('M1 冷却流量',v=>fmt(finite(v.flow)?v.flow*1000:null,3),'g/s')}${n('M1 入口温偏',v=>signed(v.tin,4),'K')}${n('M1 四区红外',v=>v.ir?.map(x=>fmt(x,3)).join(' / ')||'—','W/区')}${n('M2 绕 y 轴',v=>signed(finite(v.angle)?v.angle*1000:null,4),'nrad')}</tbody></table></div>
 <p class="explain">热状态依赖此前的每一步。当前温升和位移使用生效值，刚写入的目标可能在下一积分段才开始起作用。反射后的光程受移动方向与局部法向影响，某些光段会缩短。</p>
 <div class="modal-foot">${run.native?'<button class="outline" data-action="chain:rays">看七段光路</button>':''}${run.allControls?'<button class="primary" data-action="focusControl:1">推演调控</button>':'<button class="primary" data-action="page:data">检查数据</button>'}</div>`
}
export function liveColumn(s){
 return `<section class="card signals chain-card">${rowTitle('同帧监测','Workflow',`<button class="text-link" data-action="chainInfo">目标与生效 ${icon('ChevronRight',14)}</button>`)}${chainRows(s)}</section>`
}
