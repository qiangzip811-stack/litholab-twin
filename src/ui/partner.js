// Visualizations for locally supplied event, particle, scalar and surface data.
import {$,icon,esc,fmt,time,signed,swap,toast,download} from './kit.js'
import {lineChart,drawScale,ramp,grad} from '../charts.js'
import {finite,largest,closest,clamp} from '../record.js'
import {calcTin,columns} from '../io/adapters.js'
import {job} from '../compute-client.js'
import {loadSensors} from './probes.js'
import {builtIn} from '../record.js'
const button=(act,txt,css='softbtn')=>`<button data-action="partner:${act}" class="${css}">${txt}${icon('ArrowRight',15)}</button>`
const controlList=(id,arr)=>`<select id="${id}" aria-label="${id==='quantity'?'物理量':'工况或切面'}">${arr.map(([value,label])=>`<option value="${esc(value)}">${esc(label)}</option>`).join('')}</select>`
function kpi(v,label,unit=''){return `<div><span>${label}</span><strong>${v} <small>${unit}</small></strong></div>`}
const compact=x=>x===0?'0':Math.abs(x)<.001||Math.abs(x)>=1e5?x.toExponential(4):fmt(x,4)
const slider=(n,i=0)=>`<div class="play-line"><button class="round" data-action="partner:animate" id="localPlay" aria-label="播放记录">${icon('Play',16)}</button><input id="localSlider" aria-label="记录进度" type="range" min="0" max="${n-1}" step="1" value="${i}"><b id="localTime"></b></div>`
function ptable(keys,rows){
 return `<div class="table-wrap"><table class="numbers"><thead><tr>${keys.map(n=>'<th>'+n+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
}
export function partnerContent(q){
 switch(q.type){
 case 'sensor':return `<div class="spread wrap"><h3>测温核验 · E04 同点同时刻</h3>${controlList('sensorSeries',q.groups.map((rows,j)=>[j,rows[0].id]))}</div>
 <div class="kpis" id="localKPI"></div><div class="hintKeys"><span class="blue">● 观测 − 模型</span><span class="bad">● 文件指定容限</span></div>
 <canvas class="lineplot large" id="localChart" aria-label="测温残差与正负容限"></canvas>${slider(q.groups[0].length)}
 <div class="info-banner" id="residualInfo"></div>
 <div class="formline">${button('firstBreach','定位首次超差')}${button('locateSensor','在六镜上查看','primary')}</div>
 <p class="explain">仅在 E04 同一工况、测点和时刻下比较。横轴为物理秒，纵轴为温差残差（K）。超差可能来自观测漂移、时间错位或模型偏差，单靠残差不能归因。${q.example?'示例在 M1.T2 人为叠加漂移，不含实测数据。':''}</p>`
 case 'tin':return `<div class="spread wrap"><h3>单滴到靶时序</h3><div class="formline"><label>A → B <input type="number" id="lengthAB" value="${q.L}" min=".001" step=".1"> mm</label><label>B → 靶点 <input type="number" id="lengthBT" value="${q.d}" step=".1" min="0"> mm</label></div></div>
 <div class="kpis" id="localKPI"></div>
 <div class="partnerPlot"><canvas id="localChart" aria-label="锡滴通过光幕 A 和 B，到达靶点"></canvas></div>${slider(q.samples.length,q.i)}
 <p class="explain">使用同一颗锡滴的两道光幕时间，假设滴心匀速直线飞行。距离用 mm，时刻用 μs，速度 v = 1000 L / (t₂ − t₁)。有独立到靶记录时显示预测误差。上图标记位置为各检测面，球径作辨识性放大。</p>
 <div class="spread wrap gap-top"><button data-action="openSourceData" class="primary">在光源中播放这一滴</button>${button('exportTin','导出预测表')}<button class="text-link" data-action="lesson:micro:2">查看单滴物理特写</button></div>`
 case 'particles':return `<div class="spread wrap"><h3>颗粒轨迹 · 投影观察</h3>${controlList('axes',[['xy','X–Y 平面'],['xz','X–Z 平面'],['yz','Y–Z 平面']])}</div>
 <div class="kpis" id="localKPI"></div>
 <div class="partnerPlot particles"><canvas id="localChart" aria-label="颗粒轨迹截面"></canvas></div>${slider(q.times.length,q.i)}
 <div class="hintKeys"><span class="blue">● 运动中</span><span class="ok">● 已逸出</span><span class="bad">● 已撞壁</span><span class="muted">● 留在腔内</span></div>
 <p class="explain">轨迹在原文件的毫米坐标中显示。每个编号按当前时刻之前最近一条记录统计，只连接已提供的点。比例按已出现颗粒个数计算。撞壁记录不直接等于集光镜沉积率。</p>
 <div class="spread wrap gap-top"><button data-action="openSourceData" class="primary">三维查看这一批轨迹</button><button class="text-link" data-action="lesson:micro:5">查看论文机制与适用范围</button></div>`
 case 'cells':return `<h3>集光镜面元 · 入射辐照度</h3>
 <div class="kpis" id="localKPI"></div><div class="partnerPlot particles"><canvas id="localChart" aria-label="面元位置和入射辐照度"></canvas></div>
 <div id="cellRead"></div><button data-action="openSourceData" class="primary gap-top">逐点检查集光镜面元</button>
 <p class="explain">按原始面积积分，P = Σ Eᵢ Aᵢ。图中圆点表示面元中心，颜色对应辐照度。缺少吸收率时仅给入射功率。集光镜与投影镜 M1 的参考面不同。</p>`
 case 'series':return `<div class="spread wrap"><h3>标量时序</h3><div class="formline">${controlList('group',q.runs.map((r,i)=>[i,r.label||'运行 '+(i+1)]))}<select id="quantity" aria-label="选择物理量"></select></div></div><div class="kpis" id="localKPI"></div>
 <canvas class="lineplot large" id="localChart"></canvas>${slider(q.runs[0].rows.length)}
 <p class="explain">图线保留文件中的实际时刻与缺测。标量记录不含网格，不能据此还原局部温度、位移或晶圆像。若有完整控制输入和稳态起点，请使用工况排程。</p>`
 case 'schedule':return `<h3>联算排程 · M1 前入射功率</h3><div class="kpis">${kpi(q.rows.length,'输入行','行')}${kpi(time(q.rows.at(-1).time),'总时长')}${kpi(fmt(q.rows[0].input.power,1),'初始功率','W')}</div>
 <div class="scrollTable">${ptable(['时刻 s','功率 W','流量 kg/s','转角 μrad','入口 K','红外 A–D / W'],q.rows.map(({time,input:a})=>[time,a.power,a.flow??'沿用',a.angle??'沿用',a.tin??'沿用',a.ir?.join(' / ')??'沿用']))}</div>
 <p class="explain">初始行为热平衡。每行目标作用于下一积分段，末行是结束边界。未指定项沿用上一目标，默认流量 0.010 kg/s，转角与入口温偏为 0，红外为每区 0.09 W。运行只在浏览器内进行。</p>
 <div class="gap-top">${button('simulate','按排程计算六镜与三场成像','primary')}</div>`
 case 'if':return `<h3>中间焦点 IF · 带内功率</h3><div class="kpis" id="localKPI"></div><canvas class="lineplot" id="localChart"></canvas>
 <div class="info-banner">这组功率在中间焦点测得。请单独核对波段、孔径与积分窗口。只有具备照明、掩模和传输的标定系数时，才可按指定条件折算到 M1。</div>
 <div class="formline gap-top"><label>IF 到 M1 效率 <input id="eta" type="number" min="0" max="1" step="any" placeholder="0–1"></label>${button('convert','预览折算排程')}</div>`
 default:return ''
 }
}
export function stopLocal(s){if(s.localTimer){clearInterval(s.localTimer);s.localTimer=null}if($('localPlay'))swap($('localPlay'),icon('Play',16))}
function paintTin(s,q){
 const z=q.records[q.i],measured=q.samples[q.i].observed
 swap($('localKPI'),kpi(fmt(z.v,3),'滴速','m/s')+kpi(fmt(z.hit,3),'预计到靶','μs')+kpi(fmt(z.diam,2),'滴径','μm')+kpi(finite(measured)?signed(z.hit-measured,3):'—','预测 − 实测','μs'))
 $('localTime').textContent=`第 ${q.i+1} / ${q.records.length} 滴`
 const {ctx:c,w,h}=drawScale($('localChart')),y=h*.50
 const xs=[w*.12,w*.12+w*.76*q.L/(q.L+q.d),w*.88]
 c.strokeStyle='#768fb0';c.setLineDash([5,4]);c.beginPath();c.moveTo(12,y);c.lineTo(w-12,y);c.stroke();c.setLineDash([])
 for(let j=0;j<3;j++){
  const x=xs[j],isLast=j===2
  c.fillStyle=isLast?'#f293331e':'#29a9bd22'
  c.fillRect(x-6,42,12,h-88)
  c.strokeStyle=isLast?'#dd8124':'#20a2b6';c.lineWidth=2;c.beginPath();c.moveTo(x,42);c.lineTo(x,h-46);c.stroke()
  c.fillStyle='#12395b';c.font='bold 12px "Microsoft YaHei"';c.textAlign='center'
  const align=j===1&&x-xs[0]<50?26:j===1&&xs[2]-x<50?-30:0
  c.fillText(['光幕 A','光幕 B','靶点'][j],x+align,27+(align?26:0))
  c.font='12px "Segoe UI"';c.fillText(fmt([z.t1,z.t2,z.hit][j],2)+' μs',x,h-(align?37:16))
 }
 const radius=clamp((z.diam||24)*.53,8,18),x=xs[0]+(xs[2]-xs[0])*(q.phase??1)
 const g=c.createRadialGradient(x-radius*.3,y-radius*.55,0,x,y,radius)
 g.addColorStop(0,'#ffffff');g.addColorStop(.24,'#c4d9ef');g.addColorStop(.63,'#6c8198');g.addColorStop(1,'#183b5f')
 c.fillStyle=g;c.beginPath();c.arc(x,y,radius,0,2*Math.PI);c.fill()
}
function plotCloud(q){
 const {ctx:c,w,h}=drawScale($('localChart')),collector=q.type==='cells',axes=$('axes')?.value||'xy'
 const pts=collector?q.cells:q.paths.flat(),d=pts.map(p=>p[axes[0]]),e=pts.map(p=>p[axes[1]])
 const x0=Math.min(...d),x1=Math.max(...d),y0=Math.min(...e),y1=Math.max(...e)
 const u=Math.min((w-78)/(x1-x0||1),(h-45)/(y1-y0||1)),fx=v=>w/2+(v-(x0+x1)/2)*u,fy=v=>h/2-(v-(y0+y1)/2)*u
 c.strokeStyle='#d8e3f1';c.lineWidth=1;c.fillStyle='#536986';c.font='11px "Segoe UI",sans-serif'
 for(let j=0;j<5;j++){
  const xv=x0+j/4*(x1-x0),yv=y0+j/4*(y1-y0)
  c.beginPath();c.moveTo(fx(xv),fy(y0));c.lineTo(fx(xv),fy(y1));c.moveTo(fx(x0),fy(yv));c.lineTo(fx(x1),fy(yv));c.stroke()
  c.textAlign='right';c.fillText(fmt(yv,0),fx(x0)-8,fy(yv)+3)
  c.textAlign='center';c.fillText(fmt(xv,0),fx(xv),fy(y0)+16)
 }
 c.textAlign='right';c.fillText(axes.toUpperCase()+' · mm',w-9,15)
 if(collector){
  const peak=largest(pts,p=>p.e),max=pts[peak].e
  const rad=clamp(u*Math.min((x1-x0||1),(y1-y0||1))/Math.sqrt(pts.length)*.4,2,12)
  for(const p of pts){c.fillStyle='rgb('+ramp('flux',p.e,[0,max||1]).join(',')+')';c.beginPath();c.arc(fx(p.x),fy(p.y),rad,0,2*Math.PI);c.fill()}
  swap($('localKPI'),kpi(pts.length,'有效面元')+kpi(compact(q.incoming),'总入射','W')+kpi(finite(q.absorbed)?compact(q.absorbed):'—','总吸收','W')+kpi(compact(max),'峰值辐照度','W/m²'))
  const show=p=>swap($('cellRead'),`<span class="scaleLine" style="background:${grad('flux')}"></span>面元 ${esc(p.id)}　${compact(p.e)} W/m²　${compact(p.area)} m²`)
  show(pts[q.selectedCell??peak])
  const cv=$('localChart')
  cv.onpointerdown=cv.onpointermove=ev=>{
   const rect=cv.getBoundingClientRect(),x=ev.clientX-rect.left,y=ev.clientY-rect.top
   q.selectedCell=closest(pts,0,a=>(fx(a.x)-x)**2+(fy(a.y)-y)**2);show(pts[q.selectedCell])
  }
 }else{
  const when=q.times[q.i],stats={escaped:0,wall:0,remaining:0,moving:0}
  for(const path of q.paths){
   const known=path.filter(p=>p.t<=when);if(!known.length)continue
   const last=known.at(-1),co={remaining:'#7c91a9',wall:'#d64432',escaped:'#078b61',moving:'#155ad7'}[last.status]
   stats[last.status]++;c.lineWidth=1.2;c.strokeStyle=co+'73';c.beginPath()
   for(const p of known)c.lineTo(fx(p[axes[0]]),fy(p[axes[1]]))
   c.stroke()
   c.fillStyle=co;c.beginPath();c.arc(fx(last[axes[0]]),fy(last[axes[1]]),clamp(last.d*20,2,5),0,2*Math.PI);c.fill()
  }
  const n=Object.values(stats).reduce((s,v)=>s+v,0)
  swap($('localKPI'),kpi(n,'已出现','颗')+kpi(stats.moving,'运动中','颗')+kpi(fmt(100*stats.escaped/n,1),'逸出比例','%')+kpi(fmt(100*stats.wall/n,1),'撞壁比例','%'))
  $('localTime').textContent=time(when)
 }
}
export function partnerInit(s){
 const q=s.imported
 if(!q||!$('localChart'))return
 const slider=$('localSlider'),chart=$('localChart')
 function quantity(){
   const r=q.runs[+$('group').value],sel=$('quantity')
   sel.innerHTML=Object.entries(columns).filter(([k])=>r.rows.some(v=>finite(v[k]))).map(([k,[text,unit]])=>`<option value="${k}">${text} ${unit}</option>`).join('')
   q.i=0;slider.max=r.rows.length-1;slider.value=0
 }
 function draw(){
   if(!chart.isConnected){stopLocal(s);return}
   if(q.type==='sensor'){
    const rows=q.groups[+$('sensorSeries').value],key=rows[0].id
    const mi=Number(key[1])-1,pi=Number(key[4])-1
    const d=loadSensors(),ref=rows.map(r=>d[r.index].mirrors[mi].sensors[pi].dT_K)
    const errors=rows.map((v,j)=>v.value-ref[j]),bad=errors.map((v,j)=>Math.abs(v)>rows[j].tol)
    const n=bad.filter(Boolean).length
    const rmse=Math.sqrt(errors.reduce((a,b)=>a+b*b,0)/rows.length)
    const j=q.i
    q.first=bad.indexOf(true);q.selected={mi,pi,index:rows[j].index};q.group=+$('sensorSeries').value
    slider.max=rows.length-1;slider.value=q.i
    $('localTime').textContent=time(rows[j].t)
    swap($('localKPI'),kpi(rows.length,'同点配对')+kpi(n,'超差次数')+kpi(fmt(rmse,5),'均方根误差','K')+kpi(n?time(rows[q.first].t):'未超差','首个超差样本'))
    lineChart(chart,[errors,rows.map(x=>x.tol),rows.map(x=>-x.tol)],{x:rows.map(x=>x.t),unit:'K',focus:q.i,decimals:4,colors:['#1559db','#d84f43','#d84f43']})
    chart.onclick=e=>{q.i=chart.pickIndex(e.clientX);draw()}
    $('residualInfo').textContent=key+'　模型 '+fmt(ref[j],5)+' K　观测 '+fmt(rows[j].value,5)+' K　残差 '+signed(errors[j],5)+' K　'+(bad[j]?'已超过':'未超过')+' ±'+fmt(rows[j].tol,4)+' K'
    $('residualInfo').classList.toggle('over',bad[j])
    document.querySelector('[data-action="partner:firstBreach"]').disabled=!n
   }
   else if(q.type==='tin')paintTin(s,q)
   else if(q.type==='cells'||q.type==='particles')plotCloud(q)
   else if(q.type==='series'||q.type==='if'){
     const src=q.type==='if',rows=src?q.rows:q.runs[+$('group').value].rows,k=src?'power':$('quantity').value
     const x=rows.map(r=>r.t??r.time),a=rows.map(r=>r[k]),v=a.filter(finite),unit=src?'W':columns[k][1]
     lineChart(chart,[a],{x,unit,focus:q.i,decimals:Math.max(...v)<1?4:2})
     swap($('localKPI'),kpi(v.length,'有效记录')+kpi(compact(Math.min(...v)),'最小值',unit)+kpi(compact(Math.max(...v)),'最大值',unit)+kpi(finite(a[q.i])?compact(a[q.i]):'—',time(x[q.i]),unit))
     if(slider)$('localTime').textContent=time(x[q.i])
     chart.onclick=e=>{q.i=chart.pickIndex(e.clientX);if(slider)slider.value=q.i;draw()}
   }
 }
 if(slider)slider.oninput=()=>{q.i=+slider.value;draw()}
 if(q.type==='tin')for(const el of [$('lengthAB'),$('lengthBT')])el.onchange=()=>{
   try{
    const L=$('lengthAB').valueAsNumber,d=$('lengthBT').valueAsNumber
    q.records=calcTin(q.samples,L,d);q.L=L;q.d=d;draw()
   }catch(e){toast(e.message);$('lengthAB').value=q.L;$('lengthBT').value=q.d}
 }
 if(q.type==='series'){quantity();$('group').onchange=()=>{quantity();draw()};$('quantity').onchange=draw}
 if(q.type==='particles')$('axes').onchange=draw
 if(q.type==='sensor'){$('sensorSeries').value=String(q.group||0);$('sensorSeries').onchange=()=>{stopLocal(s);q.i=0;draw()}}
 draw();s.redrawPartner=draw
}
export async function partnerAction(s,a){
 const q=s.imported
 if(a==='firstBreach'){stopLocal(s);q.i=Math.max(0,q.first);s.redrawPartner();return}
 if(a==='locateSensor'){
  stopLocal(s)
  s.setRun(builtIn,q.selected.index,'inspect');s.virtualProbe=q.selected.pi;s.mi=q.selected.mi;s.act('placeSensor:'+q.selected.pi);return
 }
 if(a==='animate'){
  if(s.localTimer){stopLocal(s);return}
  const slider=$('localSlider'),max=+slider.max
  if(q.i>=max)q.i=0
  if(q.type==='tin')q.phase=0
  swap($('localPlay'),icon('Pause',16))
  s.localTimer=setInterval(()=>{
   if(!slider.isConnected||s.page!=='data'){stopLocal(s);return}
   if(q.type==='tin'&&q.phase<1)q.phase=clamp(q.phase+.045,0,1)
   else if(q.i>=max){stopLocal(s);return}
   else{q.i++;if(q.type==='tin')q.phase=0}
   slider.value=q.i;s.redrawPartner()
  },q.type==='tin'?35:clamp(4100/(max||1),40,240))
 }else if(a==='exportTin'){
  download(new Blob([['t1_us,t2_us,diameter_um,v_m_s,predicted_us,measured_us',...q.records.map((r,i)=>[r.t1,r.t2,r.diam,r.v,r.hit,q.samples[i].observed].join(','))].join('\r\n')],{type:'text/csv'}),'tin-timing.csv')
 }else if(a==='simulate'){
   await job(s,'schedule',{rows:q.rows})
 }else if(a==='convert'){
  const eta=$('eta').valueAsNumber
  if(!(eta>0&&eta<=1)){toast('请输入大于 0 且不超过 1 的已标定传递效率。');return}
  const raw='time_s,M1_incident_W\n'+q.rows.map(r=>r.time+','+r.power*eta).join('\n')
  const {parseTable}=await import('../io/adapters.js')
  s.imported={...parseTable(raw,'由 IF 折算 · η = '+fmt(eta,5)),example:q.example}
  s.refresh()
 }
}
