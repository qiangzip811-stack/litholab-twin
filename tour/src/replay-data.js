// File-only adapters. Keep measured and simulated data out of this module.
const finite=Number.isFinite;
const ok=(x,message)=>{if(!x) throw Error(message)};
const val=x=>finite(x)?x:null;
const limit=(s,n)=>String(s??'').slice(0,n);

export const columns={
  power:['M1 镜前入射','W','power_W'],peak:['镜体峰温升','K','peak_dT_K'],
  pv:['法向位移 PV','nm','normal_pv_nm'],rms:['波前 RMS','nm','rms_nm'],
  offset:['像心最大分量','nm','offset_nm'],cd1:['线宽偏差 1','nm','cd1_nm'],cd2:['线宽偏差 2','nm','cd2_nm'],
  J:['综合评分 J','','J'],flow:['M1 冷却流量','kg/s','flow_kg_s'],angle:['M2 绕 y 转角增量','μrad','angle_urad'],
  inlet:['M1 入口温偏','K','inlet_K'],ir1:['M1 红外区 1','W','ir1_W'],ir2:['M1 红外区 2','W','ir2_W'],
  ir3:['M1 红外区 3','W','ir3_W'],ir4:['M1 红外区 4','W','ir4_W'],wall:['求解耗时','ms','compute_ms']
};
function checkSeries(rows) {
  ok(rows.length,'数据中没有可回放的帧。');
  for(let i=0;i<rows.length;i++) {
    const a=rows[i],prev=rows[i-1];
    ok(finite(a.t)&&a.t>=0&&Number.isSafeInteger(a.seq)&&a.seq>=0,'物理时间或帧号无效。');
    ok(!prev||(a.t>prev.t&&a.seq>prev.seq),'同一运行的时间和帧号必须严格递增。请检查重复帧或提供分组列 runId。');
  }
  return rows;
}
const modeName=s=>new Map([['manual','手动'],['auto','自动'],['advice','建议']]).get(s)||s||'轨迹';
function csvRow(line,i) {
  const values=[];let cell='',quoted=false;
  for(let j=0;j<line.length;j++) {
    if(line[j]==='"') {
      if(quoted&&line[j+1]==='"'){cell+='"';j++}else quoted=!quoted;
    } else if(line[j]===','&&!quoted){values.push(cell.trim());cell=''}
    else cell+=line[j];
  }
  ok(!quoted,`CSV 第 ${i} 行引号未配对。不支持跨行字段。`);
  values.push(cell.trim());
  return values;
}
function csvNum(input,line,name) {
  if(!input||/^(?:null|n\/a|na|nan|—|-)$/i.test(input)) return null;
  ok(/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(input) && finite(Number(input)),
    `CSV 第 ${line} 行 ${name} 应为数值或留空。`);
  return Number(input);
}
export function parseCSV(text) {
  const lines=text.replace(/^\uFEFF/,'').trim().split(/\r\n?|\n/);
  ok(lines.length<=20001,'CSV 上限为 20,000 条记录，请分段导出。');
  const keys=csvRow(lines[0],1);
  ok(keys.length<=80 && new Set(keys).size===keys.length,'CSV 表头重复或超过 80 列。');
  const ix=new Map(keys.map((name,i)=>[name,i]));
  ok(ix.has('time_s'),'缺少物理时间 time_s 列。请参看 CSV 模板。');
  const known=Object.entries(columns).filter(([,m])=>ix.has(m[2]));
  ok(known.length,'找不到可识别的物理量列。请核对 CSV 模板中的列名与单位。');
  const runs=new Map();
  for(let i=1;i<lines.length;i++){
    if(!lines[i].trim()) continue;
    const cells=csvRow(lines[i],i+1);
    ok(cells.length===keys.length,`CSV 第 ${i+1} 行列数与表头不一致。`);
    const get=k=>cells[ix.get(k)]||'', num=k=>csvNum(get(k),i+1,k);
    const id=get('runId'), mode=get('mode');
    ok(id.length<=120&&mode.length<=64,'runId 或 mode 内容过长。');
    const key=JSON.stringify([id,mode]);
    if(!runs.has(key)) {
      ok(runs.size<32,'单个文件最多支持 32 组运行。');
      runs.set(key,{kind:'csv',label:[modeName(mode),id].filter(Boolean).join(' · '),rows:[]});
    }
    const r=runs.get(key);
    const a={t:num('time_s'),seq:num('seq')??r.rows.length,pass:/^true$/i.test(get('passed'))?true:/^false$/i.test(get('passed'))?false:null};
    for(const [key,[,,csv]] of known) a[key]=num(csv);
    r.rows.push(a);
  }
  ok(runs.size,'CSV 没有记录。');
  for(const r of runs.values()){
    checkSeries(r.rows);
    ok(known.some(([k])=>r.rows.some(f=>finite(f[k]))),'有一组轨迹的数值全部为空，请移除该组。');
  }
  return [...runs.values()];
}
function vector(a,n,key,coordinate=false) {
  ok(Array.isArray(a)&&a.length===n&&a.every(v=>finite(v)||(!coordinate&&v===null)),`${key} 的维度或数值无效。`);
  return a;
}
function grid(g,key) {
  ok(Array.isArray(g)&&g.length===2&&g.every(n=>Number.isInteger(n)&&n>=1&&n<=1024),`${key} 需要 [行数, 列数]。`);
  return g[0]*g[1];
}
function cleanMirror(m) {
  ok(/^M[1-6]$/.test(m?.id),'镜面编号需为 M1 至 M6。');
  const n=grid(m.grid,'镜面网格');
  return {id:m.id,grid:m.grid,dT:m.dT_K==null?null:vector(m.dT_K,n,'dT_K'),
    dn:m.normal_nm==null?null:vector(m.normal_nm,n,'normal_nm'),
    peak:val(m.peak_dT_K),pv:val(m.normal_pv_nm),surface:val(m.surface_peak_dT_K)};
}
function cleanField(f){
  ok(finite(f?.field_mm),'缺少视场 field_mm。');
  const o=f.opd_nm,w=f.wafer;
  if(o) {
    ok(Array.isArray(o.data)&&o.data.length>0&&o.data.length<=50000,'光瞳采样数量无效。');
    vector(o.data,o.data.length,'光瞳 OPD');vector(o.pupil_xy,2*o.data.length,'光瞳 xy',true);
  }
  if(w) {
    vector(w.data,grid(w.shape,'晶圆采样网格'),'晶圆光强');
    if(w.axis_nm!=null) vector(w.axis_nm,w.shape[1],'晶圆坐标',true);
  }
  return {field:f.field_mm,rms:val(f.rms_nm),roots:val(f.roots),cd1:val(f.cd_nm?.[0]),cd2:val(f.cd_nm?.[1]),
    cx:val(f.centroid_nm?.[0]),cy:val(f.centroid_nm?.[1]),opd:o?.data,xy:o?.pupil_xy,
    wafer:w?.data,shape:w?.shape,axis:w?.axis_nm};
}
export function parseLive(d) {
  ok(d&&typeof d==='object','请提供 euv-live/1 的运行导出或单帧。');
  if(d.meta?.protocol!=null)ok(d.meta.protocol==='euv-live/1','不支持这个协议版本。请提供 euv-live/1。');
  const frames=d.frames??[d.frame??d];
  ok(Array.isArray(frames)&&frames.length>0&&frames.length<=300,'单次需要 1 至 300 个物理帧。');
  const id=d.runId??frames[0]?.runId;
  let mid,fid;
  const rows=frames.map((f,i)=>{
    ok(f && (!id||!f.runId||f.runId===id),'发现不同运行的帧，请分成独立文件。');
    ok(Array.isArray(f.mirrors)&&f.mirrors.length===6&&Array.isArray(f.fields)&&f.fields.length>0&&f.fields.length<=12,
      '需要 euv-live/1 的 mirrors 与 fields。请导出完整运行，或改用 CSV 传入标量。');
    const mirrors=f.mirrors.map(cleanMirror).sort((a,b)=>a.id.localeCompare(b.id));
    const fields=f.fields.map(cleanField).sort((a,b)=>a.field-b.field);
    const ids=mirrors.map(m=>m.id),fs=fields.map(f=>f.field);
    ok(new Set(ids).size===6&&new Set(fs).size===fs.length,'镜片或视场编号重复。');
    if(!i) { mid=ids;fid=fs }
    ok(fs.join()===fid.join(),'运行内视场列表不一致。');
    const a=f.actual??{};
    return {t:val(f.time_s??f.time),seq:f.seq??i, power:val(a.power),flow:val(a.flow),angle:val(a.angle),inlet:val(a.tin),
      ir1:val(a.ir?.[0]),ir2:val(a.ir?.[1]),ir3:val(a.ir?.[2]),ir4:val(a.ir?.[3]),
      J:val(f.score),pass:typeof f.passed==='boolean'?f.passed:null,wall:val(f.durationMs),mirrors,fields};
  });
  return [{kind:'live',label:['euv-live/1',limit(id,120)].filter(Boolean).join(' · '),
    mirrors:mid,fields:fid,base:val(d.meta?.baseTemperature_K),rows:checkSeries(rows),truncated:!!d.truncated}];
}
