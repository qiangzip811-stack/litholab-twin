// Supported names convey both reference planes and units. Nothing loaded
// from disk is ever treated as a URL, a solver checkpoint or executable markup.
import {Gunzip} from 'fflate'
import {parseLive,parseCSV,columns} from '../../tour/src/replay-data.js'
import {parseTin,calcTin} from '../../tour/src/science.js'
import {resolveEUV} from '../solver/flux.js'
import {limits} from '../solver/thermal.js'
import {finite,spatialRanges,builtIn,physicalGates,largest} from '../record.js'
export {calcTin,columns}
const MiB=1024*1024
const ok=(b,msg)=>{if(!b)throw Error(msg)}
const num=(value,name)=>{
 if(typeof value==='number'&&finite(value))return value
 ok(typeof value==='string'&&/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(value)&&finite(Number(value)),name+' 需要有限数值。')
 return Number(value)
}
const vec=(a,n,nullable=false)=>Array.isArray(a)&&a.length===n&&a.every(x=>finite(x)||(nullable&&x===null))
function same(a,b,eps=0){return a?.length===b?.length&&!!a&&!!b&&a.every((x,i)=>Math.abs(x-b[i])<=eps)}
function exactGrid(g,other){return (g?.id===other?.id&&same(g?.grid,other?.grid)&&same(g?.xyz_m,other?.xyz_m,2e-9)&&same(g?.normals,other?.normals,2e-7))}
function readGeometry(raw,mirrors){
 if(!raw)return null
 ok(Array.isArray(raw)&&raw.length===6,'几何信息需要含六面镜。')
 return mirrors.map(m=>{
  const g=raw.find(z=>z.id===m.id),n=m.grid[0]*m.grid[1]
  ok(g&&same(g.grid,m.grid)&&vec(g.xyz_m,n*3),'镜面 '+m.id+' 的坐标尺寸不匹配。请核对局部坐标和行列顺序。')
  if(g.normals!=null){
    ok(vec(g.normals,n*3),'镜面法向坐标与网格不兼容。')
    for(let j=0;j<n;j++)ok(Math.abs(Math.hypot(...g.normals.slice(3*j,3*j+3))-1)<.01,'发现非单位法向量。')
  }
  return {id:m.id,grid:m.grid,xyz_m:g.xyz_m,normals:g.normals}
 })
}
const compact=a=>a?.every(finite)?new Float64Array(a):a
const pick=(o,keys)=>Object.fromEntries(keys.split(' ').map(k=>[k,finite(o?.[k])?o[k]:null]))
function inputs(o={}){
 const a=pick(o,'power flow angle tin');a.ir=vec(o?.ir,4,true)?o.ir.slice():[null,null,null,null]
 for(const k of ['power','flow'])if(a[k]!=null)ok(a[k]>=0,k+' 不允许负值。')
 if(o?.ir!=null)ok(vec(o.ir,4,true),'M1 四区红外数据必须为 4 个数值或 null。')
 return a
}
function cleanGates(g){
 if(!g)return null
 return Object.keys(physicalGates).every(k=>finite(g[k])&&g[k]>0)?pick(g,Object.keys(physicalGates).join(' ')):null
}
function finiteExtremum(a,fn){
 if(!a)return null
 const k=largest(a,fn);return k>=0?a[k]:null
}
export function sanitize(raw,name='本地记录'){
 const [parsed]=parseLive(raw)
 const source=raw.frames??[raw.frame??raw]
 const frameStates=new Map((Array.isArray(raw.frameStates)?raw.frameStates:[]).map(v=>[v.seq,v.inputs]))
 const f0=parsed.rows[0]
 const geo=readGeometry(raw.meta?.geometry,f0.mirrors)
 let gap=0,missing=0,impossible=0
 const frames=parsed.rows.map((a,i)=>{
  const original=source[i]
  const controls=inputs(original.actual)
  const target=inputs(frameStates.get(a.seq)??(original.target?.power!=null?original.target:original.inputs??original.actual))
  const mirrors=a.mirrors.map((m,j)=>{
    const other=original.mirrors.find(q=>q.id===m.id)
    ok(same(m.grid,f0.mirrors[j].grid),'不同物理帧采用了不同的镜面网格。')
    if(m.grid[0]*m.grid[1]>50000)throw Error('单镜超过 50,000 个节点，请先在本地抽取前表面子网格。')
    const dt=compact(m.dT),dn=compact(m.dn)
    if(!dt||!dn)missing++
    if(m.pv!=null)ok(m.pv>=0,'位移峰谷值不应小于零。')
    const max=finiteExtremum(dn,v=>v),min=finiteExtremum(dn,v=>finite(v)?-v:null)
    if(other.xyz_displacement_nm!=null)ok(vec(other.xyz_displacement_nm,m.grid[0]*m.grid[1]*3),'三分量位移必须是网格节点数的三倍，按局部 x、y、z 交替排列。')
    const xyz=vec(other.xyz_displacement_nm,m.grid[0]*m.grid[1]*3)?compact(other.xyz_displacement_nm):undefined
    if(xyz&&geo?.[j]?.normals&&dn)for(let k=0;k<dn.length;k++){
     const normals=geo[j].normals
     let projected=0;for(let l=0;l<3;l++)projected+=normals[3*k+l]*xyz[3*k+l]
     ok(!finite(dn[k])||Math.abs(projected-dn[k])<=Math.max(1e-6,1e-5*Math.abs(dn[k])),'三分量位移与法向投影不符。')
    }
    return {id:m.id,grid:m.grid,dT_K:dt,normal_nm:dn,xyz_displacement_nm:xyz,peak_dT_K:m.peak,surface_peak_dT_K:m.surface??finiteExtremum(dt,v=>v),normal_pv_nm:m.pv??(finite(min)&&finite(max)?max-min:null),...pick(other,'fluid_dT_K flow_kg_s inlet_dT_K liquid_removal_W absorbed_W')}
  })
  const fields=a.fields.map(g=>{
    const other=original.fields.find(r=>r.field_mm===g.field)
    if(g.roots!=null)ok(Number.isInteger(g.roots)&&g.roots>=0,'阈值交点数量无效。')
    if(g.wafer&&g.wafer.length>262144)throw Error('单视场空中像超过 512² 个样本，请先降采样。')
    if(!g.wafer||!g.opd)missing++
    return {field_mm:g.field,rms_nm:g.rms,roots:g.roots,cd_nm:[g.cd1,g.cd2],centroid_nm:[g.cx,g.cy],...pick(other,'score contrast_loss'),passed:typeof other.passed==='boolean'?other.passed:null,
     opd_nm:g.opd?{data:compact(g.opd),pupil_xy:compact(g.xy)}:null,wafer:g.wafer?{data:compact(g.wafer),shape:g.shape,axis_nm:compact(g.axis)}:null}
  })
  if(i&&Math.abs(a.t-parsed.rows[i-1].t-1.5)>1e-6)gap++
  const lost=fields.some(z=>z.roots!=null&&z.roots!==4)
  if(lost&&a.pass)impossible++
  const experimental=original.experimental===true||!!original.feedback
  const fluxMode=original.fluxMode
  ok(fluxMode==null||['applied','nominal','missing'].includes(fluxMode),'无法识别镜面吸收热流的来源。')
  return {seq:a.seq,time_s:a.t,experimental,fluxMode,actual:controls,target,mirrors,fields,score:lost?null:a.J,passed:lost?false:a.pass,runId:'local'}
 })
 const ref=builtIn.meta
 const compatible=!!geo&&geo.every((g,i)=>exactGrid(g,ref.geometry[i]))&&same(parsed.fields,ref.field_mm)
 const engine=String(raw.meta?.engineVersion??'').slice(0,100)
 const originalGates=cleanGates(raw.meta?.scoreLimits)
 const native=compatible&&engine===ref.engineVersion&&finite(parsed.base)&&Math.abs(parsed.base-ref.baseTemperature_K)<1e-7&&!!originalGates&&Object.keys(physicalGates).every(k=>Math.abs(originalGates[k]-physicalGates[k])<1e-9)
 if(native)for(const [index,f] of frames.entries()){
  const rawM=source[index].mirrors
  const supplied=rawM.some(m=>m.euv_node_W!=null||m.euv_flux_W_m2!=null)
  if(f.fluxMode==='missing'||!supplied&&f.fluxMode==='applied'||f.experimental&&!f.fluxMode&&!supplied){f.fluxMode='missing';continue}
  if(!supplied&&f.fluxMode==null)continue
  const mode=f.fluxMode||'applied'
  const validated=f.mirrors.map((m,mi)=>{
   const orig=rawM.find(t=>t.id===m.id)
   return resolveEUV({...m,euv_node_W:orig.euv_node_W,euv_flux_W_m2:orig.euv_flux_W_m2},mi,f.actual.power,mode)
  })
  ok(validated.every(Boolean),'第 '+(index+1)+' 帧吸收热源与网格面积、镜面总功率或发射功率不符。请核对 W 和 W/m²。')
  ok(f.mirrors.reduce((a,m)=>a+m.absorbed_W,0)<=f.actual.power+1e-9,'六镜 EUV 总吸收超过 M1 镜前入射功率。')
  f.fluxMode=mode
  validated.forEach((value,j)=>Object.assign(f.mirrors[j],value))
 }
 const meta={protocol:'euv-live/1',geometry:geo,engineVersion:engine,baseTemperature_K:parsed.base,scoreLimits:originalGates}
 // Imported controls can be replayed as observations. Only an explicit schedule
 // with an initial equilibrium is allowed to launch a new numerical history.
 return spatialRanges({name:String(name).slice(0,145),kind:'文件回放',meta,frames,native,allControls:false,experimental:frames.some(f=>f.experimental),
  anomalies:{gap,missing,impossible},truncated:parsed.truncated})
}
function table(text){
 const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(v=>v.trim())
 ok(lines.length>=2&&lines.length<=20001,'CSV 应包含表头和 1 至 20,000 条有效记录。')
 const head=lines.shift().split(',').map(s=>s.trim())
 ok(head.length<=80&&new Set(head).size===head.length&&head.every(Boolean),'发现重复列名或空表头。')
 return {head,rows:lines.map((line,i)=>{
   const items=line.split(',').map(v=>v.trim().replace(/^"|"$/g,''))
   ok(items.length===head.length,'第 '+(i+2)+' 行列数与表头不符。')
   return Object.fromEntries(items.map((v,j)=>[head[j],v]))
 })}
}
const inRange=(n,lo,hi,key)=>{ok(n>=lo&&n<=hi,key+' 应在 '+lo+' 到 '+hi+' 之间。');return n}
export function parseTable(text,name='本地 CSV'){
 text=text.replace(/^\uFEFF/,'').replace(/\t/g,',')
 const {head,rows}=table(text),has=k=>head.includes(k)
 if(has('t1_us')||has('t2_us')){
  const samples=parseTin(text)
  samples.forEach((a,i)=>{
   const raw=rows[i].arrival_us
   if(raw){a.observed=num(raw,'到靶时刻');ok(a.observed>=a.t2,'到靶实测时刻不可早于第二次过幕。')}
  })
  return {type:'tin',name,samples,L:1,d:2,records:calcTin(samples,1,2)}
 }
 if(has('sensor_id')){
   const grouped=new Map()
   for(const r of rows){
    const id=r.sensor_id
    ok(/^M[1-6]\.T[1-6]$/.test(id),'只支持已配准的 M1.T1 至 M6.T6 测点。')
    const t=num(r.time_s,'time_s'),value=num(r.observed_dT_K,'observed_dT_K'),tol=num(r.tolerance_K,'tolerance_K')
    ok(Math.abs(num(r.reference_K,'reference_K')-295.15)<1e-6,'请先转换到 295.15 K 参考温度。')
    ok(tol>0&&t>=0,'误差容限须大于零，时间须非负。')
    const index=Math.round(t/1.5)
    ok(index<=120&&Math.abs(index*1.5-t)<1e-7,'只能对比 E04 存档已有时刻，范围 0–180 s，间隔 1.5 s。')
    if(!grouped.has(id))grouped.set(id,[])
    const g=grouped.get(id)
    ok(g.length===0||g.at(-1).t<t,'同一测点的时间必须递增，不可重复。')
    g.push({id,t,index,value,tol})
   }
   return {name,type:'sensor',groups:[...grouped.values()]}
 }
 if(has('particle_id')){
  const particles=new Map(),accepted=['moving','escaped','wall','remaining']
  for(const r of rows){
    const k=r.particle_id
    ok(k&&k.length<=60,'粒子编号过长或为空。')
    const v={id:k,t:num(r.time_s,'time_s'),x:num(r.x_mm,'x_mm'),y:num(r.y_mm,'y_mm'),z:num(r.z_mm,'z_mm'),d:num(r.diameter_um,'diameter_um'),status:r.status}
    ok(v.d>0&&v.t>=0&&accepted.includes(v.status),'颗粒直径应为正数，时间非负，status 需为 moving / escaped / wall / remaining。')
    if(!particles.has(k))particles.set(k,[])
    const path=particles.get(k)
    ok(!path.length||path.at(-1).t<v.t&&path.at(-1).status==='moving','每条颗粒轨迹时间需递增，终态之后不能有更多采样。')
    path.push(v)
  }
  ok(particles.size<=1200,'单个文件最多 1,200 颗粒。')
  return {type:'particles',name,paths:[...particles.values()],times:[...new Set(rows.map(r=>+r.time_s))].sort((a,b)=>a-b)}
 }
 if(has('cell_id')){
  const ids=new Set()
  let incoming=0,absorbed=0,totalArea=0
  const cells=rows.map(r=>{
    ok(r.cell_id&&!ids.has(r.cell_id),'面元编号为空或重复。');ids.add(r.cell_id)
    const x=num(r.x_mm,'x_mm'),y=num(r.y_mm,'y_mm'),area=num(r.area_m2,'area_m2'),e=num(r.E_W_m2,'E_W_m2')
    const a=has('absorptance')?inRange(num(r.absorptance,'absorptance'),0,1,'吸收率'):null
    ok(area>0&&e>=0,'面积需要为正，辐照度不能为负。')
    incoming+=area*e;totalArea+=area
    if(a!=null)absorbed+=area*e*a
    return {id:r.cell_id,x,y,area,e,a}
  })
  ok(finite(incoming)&&finite(totalArea),'功率或面积溢出。')
  return {type:'cells',name,cells,incoming,totalArea,absorbed:has('absorptance')?absorbed:null}
 }
 if(has('M1_incident_W')||has('IF_power_W')){
  const atIF=has('IF_power_W')
  ok(!(has('M1_incident_W')&&atIF),'请将中间焦点与 M1 两个参考面的输入分别导入。')
  const expected=['time_s','M1_incident_W','M1_flow_kg_s','M2_delta_Ry_urad','M1_inlet_dT_K','ir1_W','ir2_W','ir3_W','ir4_W']
  if(!atIF)ok(head.every(v=>expected.includes(v)),'有无法识别的控制列，请对照排程模板确认单位。')
  let prev=-1,ir=[.09,.09,.09,.09]
  const res=rows.map((r,i)=>{
   const time=num(r.time_s,'time_s')
   ok(time>=0&&time>prev,'时间需非负、无重复且严格递增。');prev=time
   const k=atIF?'IF_power_W':'M1_incident_W',v=num(r[k],k)
   ok(v>=0,'功率应非负。')
   if(atIF)return {time,power:v}
   const input={power:inRange(v,0,30,k)}
   for(const [col,key] of [['M1_flow_kg_s','flow'],['M2_delta_Ry_urad','angle'],['M1_inlet_dT_K','tin']]){
     if(r[col])input[key]=inRange(num(r[col],col),...limits[key],col)
   }
   let changed=false
   for(let j=0;j<4;j++)if(r['ir'+(j+1)+'_W']){ir[j]=inRange(num(r['ir'+(j+1)+'_W'],'红外'),0,.65,'红外');changed=true}
   if(changed)input.ir=ir.slice()
   return {time,input}
  })
  if(!atIF)ok(res.length>=2&&res.length<=280&&res[0].time===0&&res.at(-1).time<=300,'排程从 0 s 热平衡开始，共 2 至 280 行，末行是终止时刻，最大 300 s。')
  return {name,type:atIF?'if':'schedule',rows:res}
 }
 return {type:'series',name,runs:parseCSV(text)}
}
function decompress(bytes,max){
 const chunks=[];let count=0
 const gz=new Gunzip(block=>{count+=block.length;ok(count<=max,'解压后的数据超出 96 MiB 限制，请分段导入。');chunks.push(block)})
 for(let i=0;i<bytes.length;i+=16384)gz.push(bytes.subarray(i,i+16384),i+16384>=bytes.length)
 const dest=new Uint8Array(count);let k=0
 for(const b of chunks){dest.set(b,k);k+=b.length}
 return dest
}
export async function parseFile(file){
 const csv=/\.(csv|tsv)$/i.test(file.name),gz=/\.gz$/i.test(file.name)
 ok(csv||gz||/\.json$/i.test(file.name),'请导入 .csv、.tsv、.json 或 .json.gz。')
 const max=(csv?5:gz?48:96)*MiB
 ok(file.size>0&&file.size<=max,'文件为空或超出 '+(max/MiB)+' MiB 限制。')
 let buf=new Uint8Array(await file.arrayBuffer())
 if(gz){
   try{buf=decompress(buf,96*MiB)}catch(e){throw Error('无法解压 gzip。'+e.message)}
 }
 const txt=new TextDecoder('utf-8',{fatal:true}).decode(buf)
 if(csv)return parseTable(txt,file.name)
 let d
 try{d=JSON.parse(txt)}catch{throw Error('JSON 无法解析，请核对数据格式、数值和括号。')}
 return {name:file.name,type:'run',run:sanitize(d,file.name)}
}
