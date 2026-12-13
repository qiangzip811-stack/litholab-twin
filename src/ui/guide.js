import {$,esc,icon,fmt,time,fieldName,swap} from './kit.js'
import {voiceButton,guidingAt,guideText} from './narrate.js'
import {diagnose,quality,extrema,options} from '../record.js'
export function guideCaption(s){
 const panel=$('guideCue'),r=s.run.frames,f=r[s.i],m=f.mirrors[0]
 let title,body
 if(s.i===0){
   title='跟随光束进入投影系统'
   body='橙色为驱动激光。锡等离子体发出极紫外光，紫色光线经集光镜汇聚，再穿过反射式投影系统。'
 }else if(s.i===r.length-1){
   title='回到整机 · 查看调控结果'
   const ref=s.run.comparison?.find(z=>z.t===f.time_s)
   body=(ref?'同一时刻，手动保持 J 为 '+fmt(ref.score,4)+'，自动调控为 '+fmt(f.score,4)+'。':'当前综合评分 J 为 '+fmt(f.score,4)+'。')+(f.passed===false?'本帧仍超出成像限值。':'请结合各视场读数查看结果。')
 }else if(s.layer==='temp'){
   title='光能转化为热量'
   body=f.target?.power!==undefined&&f.target.power!==f.actual?.power?'当前积分段为 '+fmt(f.actual.power,1)+' W。下一个积分段将采用 '+fmt(f.target.power,1)+' W，温度会逐步变化。':'M1 当前峰值温升 '+fmt(m.peak_dT_K,4)+' K。测点从镜面的原生温度网格中选择。'
 }else if(s.layer==='shape'){
   const d=s.run.decisions?.find(d=>d.seq===f.seq),e=extrema(m)
   title=d?'预测触发预警':'镜面发生热变形'
   body=d?'如果保持原目标，'+time(f.time_s+d.horizon)+' 的预测 J 为 '+fmt(d.candidates[0].score,4)+'。此时选择'+options[d.best]+'。':'M1 面形峰谷值为 '+fmt(m.normal_pv_nm,4)+' nm。'+(e.peak>=0&&e.def>=0&&e.peak!==e.def?'最高温度和最大绝对位移出现在不同节点。':'位移已在视图中放大。')
 }else if(s.layer==='rays'){
   title='沿热态镜面重新追迹'
   body='七段路径可以分别变长或缩短。紫色为重追光线，橙色虚线放大相对于起点的变化。'
 }else{
   const a=diagnose(f)
   title=quality(f,s.run)[1]==='bad'?'定位成像超限':'比较晶圆像'
   body='当前主导项为 '+fieldName(f.fields[a.fi]?.field_mm)+' 的'+a.name+'，读数 '+fmt(a.v,5)+' '+a.unit+'。请同时检查中心与边缘。'
 }
 if(guidingAt(s))body=guideText(s.i)
 panel.hidden=false
 swap(panel,`<button aria-label="停止自动演示" data-action="guide" class="tool">${icon('X',17)}</button><div class="cueTitle"><b>${esc(title)}</b>${voiceButton(s)}<button data-action="nextCue">下一处 ${icon("SkipForward",13)}</button></div><span>${esc(body)}</span>`)
}
