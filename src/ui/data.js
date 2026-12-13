import {$,esc,time,icon,tag,download,toast} from './kit.js'
import {builtIn,binary,finite} from '../record.js'
import {modal,errorBox} from './modals.js'
import {parseFile} from '../io/adapters.js'
import {partnerContent,partnerInit,partnerAction,stopLocal} from './partner.js'

const examples=[
 ['六镜物理帧','Layers','6 帧 · 3 个视场','网格温升、位移、OPD 和空中像，直接进入六镜视图。','examples/e04-keyframes.json.gz','六镜仿真'],
 ['工况输入排程','SlidersHorizontal','CSV · 执行器目标','按同一热平衡起点输入功率、流量、镜面转角、入口温偏及红外功率。','examples/schedule.csv','教学排程'],
 ['对照时序','ChartSpline','CSV · 手动 / 自动','每组 151 个时刻，切换输入和成像指标。标量不生成虚构空间场。','data/e04/comparison.csv','六镜仿真'],
 ['锡滴测量','Droplet','CSV · μs','配对两次过幕时刻，按光幕间距预测到靶；可用第三路测量做独立对照。','examples/tin-events.csv','合成示例'],
 ['碎屑输运','Route','CSV · 颗粒轨迹','按颗粒编号、时刻与三维坐标逐步回看，比较逸出、撞壁及残留。','examples/particles.csv','合成示例'],
 ['集光镜面元','Scan','CSV · W/m²','用面元的实际面积积分，分别查看入射功率与吸收功率。','examples/collector.csv','合成示例'],
 ['中间焦点 IF','Focus','CSV · 带内功率','单独记录测量参考面，给出已标定的传递效率后才能折算到 M1。','examples/if-power.csv','合成示例'],
 ['测温残差核验','Activity','CSV · 虚拟点对照','匹配 E04 的 36 个测点与时间戳，对比独立温度读数，定位首次超差。','examples/sensor-check.csv','合成示例']
]
const descriptions=[
 'euv-live/1 的 JSON 或 JSON.GZ。meta.geometry 中的 xyz_m、normals 是镜面局部坐标和单位法向量，各场数组按行展开。匹配 G3 版本、参考温度、阈值、网格和视场才启用原处方追迹。快照没有完整历史时只开放观察和光学复核。',
 'time_s、M1_incident_W 必填。M1_flow_kg_s、M2_delta_Ry_urad、M1_inlet_dT_K、ir1_W 至 ir4_W 可选。首行时刻 0 代表平衡态，最后一行为结束边界。中间每行从该时刻开始改变目标。',
 '至少包含 time_s 和一项已识别变量，如 power_W、peak_dT_K、normal_pv_nm、rms_nm、offset_nm、cd1_nm、J。用 runId、mode 分组。每组物理时间和 seq 递增。功率参考面为 M1 镜前。',
 't1_us 和 t2_us 必填，分别是同一锡滴通过 A、B 的时刻。diameter_um 和 arrival_us 可选。时刻须以同一时钟记录，按滴序排列。支持 1 到 10,000 条记录。',
 'particle_id、time_s、x_mm、y_mm、z_mm、diameter_um、status 必填。status 可取 moving、wall、escaped、remaining。后面三种为轨迹终点。按已出现的颗粒等权统计，源数据若含粒子权重应独立分析。',
 '每个 cell_id 只能出现一次。x_mm、y_mm 为面元中心，area_m2 是其实际表面积，E_W_m2 为入射辐照度，absorptance 是可选的 0–1 吸收率。切勿把投影面积混入原生表面积。',
 '必填 time_s 与 IF_power_W。向照明和掩模组确认带宽、接收孔径、时间窗口和效率来源。界面提供恒定效率折算，不会从液滴速度推断功率。',
 'time_s、sensor_id、observed_dT_K、tolerance_K、reference_K 必填。坐标及工况应与 E04 一致，测点编号 M1.T1 至 M6.T6，时间匹配 0 至 180 s 内的原生 1.5 s 采样，参考温度 295.15 K。容限按独立测量和标定确定。教学样例在 M1.T2 人为加入漂移，用于说明告警。'
]
let importId=0
const localView=()=>location.protocol==='http:'&&(location.hostname==='127.0.0.1'||location.hostname==='localhost')
export function initImports(s){
 $('file').onchange=()=>{const f=$('file').files[0];$('file').value='';if(f)openUpload(s,f)}
 window.addEventListener('resize',()=>{if(s.page==='data')s.redrawPartner?.()})
 window.addEventListener('dragover',e=>{if(s.page==='data'&&e.dataTransfer?.types?.includes('Files'))e.preventDefault()})
 window.addEventListener('drop',e=>{if(s.page!=='data')return;e.preventDefault();if(e.dataTransfer?.files[0])openUpload(s,e.dataTransfer.files[0])})
}
function runInfo(q){
 const {run:r}=q,a=r.frames[0],b=r.frames.at(-1),an=r.anomalies
 return `<div class="kpis">${[[r.frames.length,'物理帧'],[time(b.time_s-a.time_s),'记录时长'],[a.mirrors.length,'镜面'],[a.fields.length,'视场']].map(([v,n])=>`<div><span>${n}</span><strong>${v}</strong></div>`).join('')}</div>
 <div class="reads"><div>${icon('CircleCheck')}同一运行的时刻与帧号递增，场尺寸和镜号校验通过。</div>
 <div>${icon(r.meta.geometry?'CircleCheck':'Info')}${r.meta.geometry?'包含原生几何坐标，可查看局部网格。':'缺少镜面局部坐标，仅按网格索引显示。'}</div>
 <div>${icon(r.native?'CircleCheck':'Info')}${r.native?'符合该研究处方的几何、视场和阈值定义。':'未匹配完整 G3 处方，关闭相应的光线重追和热源投影。'}</div>
 <div>${icon('Info')}${an.missing?'有 '+an.missing+' 组网格或视场未提供完整场。':''}${an.impossible?'发现 '+an.impossible+' 帧存在缺根但文件标为通过，已标记缺根。':''}外来文件按记录回放，不把稀疏时刻当成连续的热历史。</div></div>
 <div class="formline"> <button class="primary" data-action="useRun">查看六镜与成像 ${icon('ArrowRight',15)}</button><button class="outline" data-action="useHome">整机联动</button></div>`
}
export function renderImports(s){
 const q=s.imported,r=s.run
 stopLocal(s)
 const region=`<div class="data-mast"><div><h1>数据接入</h1><p>在浏览器内检查、回放与计算。选择的文件不会上传到 GitHub。</p></div>
 <button class="outline" data-action="restoreBuilt">${icon('RotateCcw',16)}内置 E04</button></div>
 <div class="dataTop"><button class="dropzone" data-action="import" id="dropZone">${icon('FileInput',29)}<strong>选择文件或拖放到这里</strong><span>CSV · TSV · JSON · JSON.GZ</span></button>
 <section class="card activeRun"><div class="spread wrap"><h3>${esc(r.name)}</h3>${tag(r.kind)}</div>
 <p>${r.frames.length} 帧 · ${time(r.frames[0].time_s)} 至 ${time(r.frames.at(-1).time_s)} · ${r.frames[0].fields.length} 个视场</p>
 <div class="formline"><button class="softbtn" data-action="page:home">${icon('Box',16)}回到整机</button><button class="outline" data-action="chainInfo">${icon('Workflow',16)}数据流</button><button class="outline" data-action="csvExport">${icon('FileDown',16)}指标</button><button class="outline" data-action="saveRun">${icon('Download',16)}物理帧</button>${localView()?'<button class="outline" data-action="bridge">本机同步</button>':''}</div>
 </section></div>
 ${q?`<section class="card partner"><div class="spread wrap"><div class="inline wrap">${tag(q.example||'本地文件')}<strong class="filename">${esc(q.name)}</strong></div>${toolClose()}</div>
 <div class="sep"></div>${q.type==='run'?runInfo(q):partnerContent(q)}</section>`:''}
 <div class="section-head dataHead"><h2>可接入的数据</h2><button class="text-link" data-action="formatGuide">格式与采样约定 ${icon('CircleHelp',15)}</button></div>
 <div class="data-grid">
 ${examples.map(([title,ico,sub,info,url,source],j)=>`<article class="dataset"><div class="spread"><div class="event-icon blue">${icon(ico,19)}</div><small>${source}</small></div><h3>${title}</h3><span>${sub}</span><p>${info}</p>
 <div class="spread"><button class="text-link" data-action="example:${j}">查看示例 ${icon('ArrowRight',15)}</button>
 <div class="inline"><button class="tool" aria-label="${title}字段说明" title="字段说明" data-action="format:${j}">${icon('FileText',17)}</button>
 <button class="tool" title="下载${title}样例" aria-label="下载${title}样例" data-action="getExample:${j}">${icon('Download',17)}</button></div></div></article>`).join('')}
 </div><p class="explain dataFoot">合成样例用于验证字段与操作。接入实验前，请记录物理单位、时钟基准、坐标方向、测点参考面、误差范围和校准版本。<a href="https://github.com/qiangzip811-stack/litholab-twin/tree/main/docs" target="_blank" rel="noopener">查看开放格式 ↗</a></p>`
 $('dataPage').innerHTML=region
 s.redrawPartner=null
 if(q&&q.type!=='run')partnerInit(s)
}
function toolClose(){return `<button class="tool" data-action="discard" aria-label="关闭预览">${icon('X',18)}</button>`}
function accept(s,q){
 stopLocal(s)
 q.i=0;s.imported=q
 s.go('data')
 requestAnimationFrame(()=>document.querySelector('.partner')?.scrollIntoView({block:'nearest'}))
}
async function openUpload(s,file,example=''){
 const id=++importId
 s.stop()
 try{
   modal('检查数据',`<div class="busyrow"><i class="busy"></i> 正在核对字段、单位与时间顺序</div>`,'io')
   await new Promise(ok=>setTimeout(ok,40))
   const q=await parseFile(file)
   if(id!==importId||!$('modal').open||$('modal').dataset.type!=='io')return
   q.example=example
   accept(s,q)
 }catch(e){if(id===importId)errorBox(e.message,'未导入，原记录已保留')}
}
async function readAsset(path){
 const local=binary(path)
 if(local)return local
 const r=await fetch('./'+path)
 if(!r.ok)throw Error('资源读取失败。请检查网络或稍后重试。')
 return new Uint8Array(await r.arrayBuffer())
}
export function exportCSV(s){
 const rows=[['mode','seq','time_s','power_W','flow_kg_s','angle_urad','inlet_K','ir1_W','ir2_W','ir3_W','ir4_W','peak_dT_K','normal_pv_nm','rms_nm','offset_nm','cd1_nm','cd2_nm','J','passed','mirror_no','field_mm']]
 for(const f of s.run.frames){
  const a=f.actual||{},m=f.mirrors[s.mi],g=f.fields[s.fi]
  const max=g.centroid_nm.filter(finite).map(Math.abs)
  rows.push([s.run.packaged?'auto':s.run.branch?'branch':'record',f.seq,f.time_s,a.power,a.flow,a.angle,a.tin,...(a.ir||[null,null,null,null]),m.peak_dT_K,m.normal_pv_nm,g.rms_nm,max.length?Math.max(...max):null,...g.cd_nm,f.score,f.passed,s.mi+1,g.field_mm])
 }
 download(new Blob([rows.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'LithoLab-M'+(s.mi+1)+'-F'+s.fi+'.csv')
 toast('已导出当前镜面和视场的时间序列。J 为整机综合评分。')
}
export async function importAction(s,key,arg,extra){
 if(key==='import'){s.stop();$('file').click();return true}
 if(key==='discard'){s.imported=null;s.refresh();return true}
 if(key==='restoreBuilt'){stopLocal(s);s.imported=null;s.setRun(builtIn);return true}
 if(key==='useRun'||key==='useHome'){s.setRun(s.imported.run,0,key==='useHome'?'home':'inspect');return true}
 if(key==='probeCsv'){
   const v=await readAsset('data/e04/virtual-probes.csv')
   download(new Blob([v],{type:'text/csv'}),'E04-virtual-probes.csv')
   return true
 }
 if(key==='getExample'||key==='example'){
   const path=examples[+arg][4],name=path.split('/').pop()
   const bytes=await readAsset(path)
   const file=new File([bytes],name,{type:name.endsWith('.csv')?'text/csv':'application/gzip'})
   if(key==='getExample')download(file,name)
   else await openUpload(s,file,examples[+arg][5])
   return true
 }
 if(key==='formatGuide'||key==='format'){
   const idx=key==='format'?[+arg]:descriptions.map((_,j)=>j)
   modal('导入格式与检查',`<p class="explain">UTF-8 表格最大 5 MiB，20,000 条。JSON 最大 96 MiB，GZIP 最大 48 MiB，解压后最多 96 MiB、300 帧。移动端推荐分段导入。缺测用空白或 null，不能用 0 填充。</p>${idx.map(j=>`<div class="callout"><h3>${examples[j][0]}</h3><p>${descriptions[j]}</p><button class="text-link gap-top" data-action="getExample:${j}">下载对应模板 ${icon('Download',15)}</button></div>`).join('')}`)
   return true
 }
 if(key==='partner'){try{await partnerAction(s,arg)}catch(e){errorBox(e.message)}return true}
 if(key==='saveRun'){
   const r=s.run
   if(r.packaged&&!__OFFLINE__){
    const a=document.createElement('a');a.download='E04.json.gz';a.href='./data/e04/e04.json.gz';document.body.append(a);a.click();a.remove()
    toast('正在下载全精度 E04 物理帧，约 21.8 MB。')
   }else{
     const {gzipSync,strToU8}=await import('fflate')
     if(r.packaged)await Promise.all(r.frames.map(f=>import('../record.js').then(x=>x.fetchFrame(f))))
     const out={runId:'export',meta:r.meta,frames:r.frames.map(f=>({...f,runId:'export'}))}
     const text=JSON.stringify(out,(k,v)=>['checkpoint','_index','fastNormalized'].includes(k)?undefined:ArrayBuffer.isView(v)?Array.from(v):v)
     if(text.length>96*1024*1024)throw Error('完整包超过网页再导入限制，请先导出指标。')
     download(new Blob([gzipSync(strToU8(text),{level:3})],{type:'application/gzip'}),'LithoLab-frames.json.gz')
   }
   return true
 }
 return false
}
