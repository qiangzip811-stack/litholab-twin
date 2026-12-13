import {instruments} from '../signals.js'
import {icon,tag,fmt,signed,rowTitle,mini} from './kit.js'
export function measuredCard(s){
 const a=instruments(s),idx=s.virtualProbe||0,p=a[idx],r=p.measurement
 const obs=s.imported?.type==='sensor',side=p.side==='back'?'背面':'前表面'
 const card=`<section class="card measured">
 ${rowTitle(p.id+' 测温','Thermometer',tag(side))}
 <div class="sensors-grid">${a.map((t,j)=>`<button data-action="placeSensor:${j}" data-alert="${!!t.measurement?.alert}" aria-pressed="${idx===j}"><span>${t.id} · ${t.side==='back'?'背面':'前表面'}</span><b>${fmt(t.dT_K,4)} K</b></button>`).join('')}</div>
 <div class="sep"></div>
 ${r?`<div class="sensorCompare ${r.alert?'breach':''}"><div class="spread"><b>${r.example?'合成示例':'本地观测'}</b>${tag(r.alert?'超出容限':'容限内',r.alert?'bad':'ok')}</div>
 ${mini('虚拟测点',fmt(p.dT_K,5),'K')}${mini('文件观测',fmt(r.value,5),'K')}${mini('观测 − 模型',signed(r.error,5),'K')}${mini('允许误差','±'+fmt(r.tolerance,5),'K')}</div>`:
 `<p class="subtle">${obs?'这个时刻没有同一测点的观测值。':'显示研究模型算出的虚拟温升。可导入同点同刻的观测文件以对照残差。'}</p>`}
 <p class="xyz">镜坯局部坐标（mm）<br>${p.xyz_mm.map(x=>fmt(x,3)).join('　')}</p>
 <p class="subtle">标记投影到节点的参考位置。背面测点位于镜坯与背板之间。</p>
 <div class="stack gap-top"><button class="primary" data-action="sense:${s.mi}">${icon('ChartSpline',16)}测点时序</button><button class="outline" data-action="toggleSensor">返回镜面极值</button></div>
 </section>
 <section class="card">${rowTitle('测温与热平衡','Thermometer')}<div class="stack"><button class="softbtn" data-action="energy">本帧热收支</button><button class="outline" data-action="${obs?'page:data':'example:7'}">${obs?'回看观测记录':'打开残差示例'}</button></div></section>`
 return card
}
