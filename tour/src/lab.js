// Scalar, 1-D Abbe imaging of an infinite, half-open binary amplitude grating.
// x is measured in wafer pitches; wavelength and pitch are both in nm.
const TAU = 2*Math.PI;
const initial={wave:13.5, na:.33, pitch:36, sigma:.5, dose:1, threshold:.35};

export function grating({wave,na,pitch,sigma,dose,threshold}) {
  const q=wave/(na*pitch);
  const maxOrder=Math.floor((1+sigma)/q + 1e-12);
  const orders=[];
  for(let m=-maxOrder;m<=maxOrder;m++) {
    if(m && m%2===0) continue;
    const lo=Math.max(-sigma,-1-m*q), hi=Math.min(sigma,1-m*q);
    if(sigma ? hi-lo<=1e-12 : Math.abs(m*q)>1+1e-12) continue;
    orders.push({m,lo,hi,a:m===0 ? .5 : Math.sin(Math.PI*m/2)/(Math.PI*m)});
  }
  // Integrate each cross term over the intersection of the two admitted
  // source intervals. A point source is the sigma=0 limit, including the rim.
  const coef=new Float64Array(2*maxOrder+1);
  for(const a of orders) for(const b of orders) {
    const overlap=Math.min(a.hi,b.hi)-Math.max(a.lo,b.lo);
    const weight=sigma ? Math.max(0,overlap)/(2*sigma) : 1;
    coef[Math.abs(a.m-b.m)] += a.a*b.a*weight;
  }
  const intensity=x=>{
    let s=coef[0];
    for(let i=1;i<coef.length;i++) s+=coef[i]*Math.cos(TAU*i*x);
    return Math.max(0,s);
  };
  // Symmetry reduces the problem to the bright centre (0) through the dark
  // centre (1/2). Resolve every transition before reporting one resist CD.
  const cuts=[];
  let lo=Infinity, hi=-Infinity, wasOpen;
  const n=2048;
  for(let i=0;i<=n;i++) {
    const x=i/(2*n), I=intensity(x);
    lo=Math.min(lo,I); hi=Math.max(hi,I);
    const open=I*dose>=threshold;
    if(i>0 && open!==wasOpen) {
      let l=x-.5/n, r=x;
      for(let j=0;j<26;j++){
        const m=(l+r)/2;
        if((intensity(m)*dose>=threshold)===open) r=m;
        else l=m;
      }
      cuts.push((l+r)/2);
    }
    wasOpen=open;
  }
  const contrast=(hi-lo)/(hi+lo);
  let state, note, width=null;
  if(orders.length===1) {
    state='没有形成条纹';
    note='只有零级光进入光瞳，整片胶受到相同曝光。可增大 NA 或节距。';
  } else if(hi*dose<=threshold) {
    state='胶层连成一片';
    note='亮区曝光不足，无法形成连续开口。试着增加剂量或降低显影阈值。';
  } else if(lo*dose>=threshold) {
    state='光刻胶全部去除';
    note='连最暗处也达到显影阈值。试着降低剂量或提高阈值。';
  } else if(cuts.length!==1 || wasOpen) {
    state='出现额外边缘';
    note='同一半周期内出现多次阈值交叉，无法用单一胶线宽度描述。';
  } else {
    width=pitch*(1-2*cuts[0]);
    const delta=width-pitch/2;
    state='两条胶线已分开';
    note=Math.abs(delta)<.05 ? '残留胶线与目标线宽一致。改变剂量，观察两侧边缘移动。'
      : `残留胶线比目标${delta>0?'宽':'窄'} ${Math.abs(delta).toFixed(1)} nm。${delta>0?'提高':'降低'}剂量可让线宽更接近目标。`;
  }
  return {intensity,lo,hi,orders,cuts,width,contrast,state,note};
}

const styles=`
.lab-root{height:100%;overflow:auto;overscroll-behavior:contain;color:#14243b;background:#f0f4f9;--blue:#145ee9;--text2:#52647a;--line:#dce4ef;font-size:14px;line-height:1.55;text-align:left;font-variant-numeric:tabular-nums}
.lab-root *{box-sizing:border-box}
.lab-root button,.lab-root input{font:inherit;cursor:pointer}
.lab-root button{display:inline-flex;align-items:center;justify-content:center;color:inherit;letter-spacing:normal;line-height:1.25;white-space:nowrap;gap:7px;min-height:34px;padding:7px 13px;font-size:13px;border:1px solid var(--line);border-radius:8px;background:#fff;font-weight:550}
.lab-root button:hover{background:#f5f9ff;border-color:#a4bde6}
.lab-root :focus-visible{outline:3px solid #5086f2;outline-offset:2px}
.lab-wrap{width:min(1220px,94%);margin:auto;padding:clamp(17px,3.6vh,42px) 0 28px}
.lab-head,.lab-block,.lab-field,.lab-seg,.lab-legend,.lab-mini,.lab-actions,.lab-line{display:flex;align-items:center;justify-content:space-between;gap:10px}
.lab-head{margin:0 0 18px}
.lab-head h2{font-size:clamp(23px,2vw,30px);line-height:1.3;font-weight:680;margin:0;letter-spacing:-.02em;color:#14243b}
.lab-head p{margin:5px 0 0;color:var(--text2);font-size:13px}
.lab-head button[aria-pressed=true]{color:var(--blue);background:#eff6ff;border-color:#b8d2ff}
.lab-panels{display:grid;grid-template-columns:minmax(268px,26%) minmax(0,1fr);align-items:stretch;gap:18px}
.lab-controls,.lab-visual{background:#ffffffed;border:1px solid #dce4ef;border-radius:14px;overflow:hidden;min-width:0}
.lab-controls{padding:20px 22px;display:flex;flex-direction:column;gap:clamp(14px,2.15vh,26px);justify-content:space-between}
.lab-field,.lab-line{font-size:14px;line-height:1.4;font-weight:600}
.lab-field output{color:var(--blue);font-weight:670;font-size:15px}
.lab-seg{padding:3px;background:#edf2f8;border-radius:9px;gap:2px;margin-top:8px}
.lab-seg button{flex:1;min-height:33px;padding:5px 4px;border:0;color:#52647a;background:transparent;font-size:13px;font-weight:500;border-radius:7px}
.lab-seg button[aria-pressed=true]{color:var(--blue);background:#fff;box-shadow:0 1px 4px #263b581c;font-weight:650}
.lab-seg button:hover{color:var(--blue)}
.lab-control input[type=range]{display:block;width:100%;padding:0;margin:4px 0 0;accent-color:var(--blue);height:23px;background:transparent;appearance:auto}
.lab-mini{font-size:11px;color:var(--text2);margin-top:0}
.lab-mini b{font-size:11px;font-weight:500}
.lab-visual{display:flex;flex-direction:column;min-width:0}
.lab-block{padding:18px 22px;flex-wrap:wrap;gap:7px;border-bottom:1px solid var(--line)}
.lab-state{display:inline-flex;align-items:center;gap:8px;font-size:17px;font-weight:650}
.lab-state::before{content:"";width:9px;height:9px;background:#078575;border-radius:50%;display:inline-block}
.lab-state[data-problem=true]::before{background:#be641b}
.lab-legend{justify-content:flex-start;color:var(--text2);font-size:12px;gap:16px}
.lab-legend span{display:inline-flex;align-items:center;gap:6px}
.lab-legend span::before{content:"";width:18px;border-top:solid 2px var(--blue)}
.lab-legend .lab-limit::before{border-top:dashed 2px #b55b13}
.lab-legend .lab-ref::before{border-top:dashed 2px #8265ad}
.lab-root [hidden]{display:none!important}
.lab-plot{display:block;flex:1;position:relative;min-height:clamp(302px,39vh,465px);margin:10px 20px 0 16px}
.lab-plot canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:crosshair}
.lab-note{padding:5px 22px 13px;font-size:13px;color:var(--text2)}
.lab-refline{padding:8px 22px;background:#f6f4fb;color:#634590;font-size:12px;border-top:1px solid #e7e1f4}
.lab-metrics{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border-top:1px solid var(--line);padding:14px 0;background:#f9fbfe}
.lab-metrics>div{padding:0 21px;border-left:1px solid var(--line);font-size:12px;color:var(--text2)}
.lab-metrics>div:first-child{border-left:0}
.lab-metrics strong{display:block;font-size:clamp(18px,1.6vw,22px);font-weight:630;color:#14243b;line-height:1.35;margin-top:3px}
.lab-metrics small{font-size:13px;font-weight:500}
.lab-model{margin:16px 0 0;color:#52647a;font-size:13px}
.lab-model summary{cursor:pointer;font-weight:600;color:#314862;min-height:32px;padding:4px 0}
.lab-model summary span{font-weight:400;font-size:12px;margin-left:12px;color:var(--text2)}
.lab-model p{margin:7px 0;max-width:96ch;line-height:1.75}
.lab-model a{color:#1057c8;text-decoration:underline;text-underline-offset:3px;margin-right:16px}
.lab-model .lab-formula{font-family:Cambria,"Times New Roman",serif;font-size:17px;color:#172e4d}
@media(max-height:780px) and (min-width:851px){
.lab-wrap{padding:14px 0 12px}.lab-head{margin-bottom:12px}.lab-controls{padding:14px 18px;gap:10px}
.lab-block{padding:12px 18px}.lab-metrics{padding:9px 0}.lab-model{margin-top:8px}.lab-seg{margin-top:5px}
.lab-plot{min-height:280px}.lab-note{padding-bottom:8px}
}
@media(max-width:850px){
.lab-wrap{width:94%;padding:15px 0 30px}.lab-head{margin-bottom:12px}.lab-panels{grid-template-columns:1fr;gap:12px}
.lab-controls{order:2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 22px;padding:15px}
.lab-head p{display:none}.lab-plot{min-height:320px;margin:7px 14px 0 9px}
.lab-block{padding:12px 15px}.lab-note,.lab-refline{padding:6px 15px 10px}.lab-model{margin-top:11px}
}
@media(max-width:550px){
.lab-head h2{font-size:19px}.lab-actions,.lab-head{gap:6px}.lab-actions button{font-size:12px;padding:5px 9px;min-height:33px}
.lab-actions svg{display:none}.lab-block{gap:6px}.lab-state{font-size:15px}.lab-legend{gap:9px;font-size:11px}
.lab-legend span::before{width:13px}.lab-metrics{padding:10px 0}.lab-metrics>div{padding:0 10px;font-size:11px}
.lab-metrics strong{font-size:17px}.lab-metrics small{font-size:11px}.lab-note{font-size:12px}.lab-plot{min-height:280px}
.lab-controls{padding:14px 12px;gap:14px}.lab-field,.lab-line{font-size:12px;flex-wrap:wrap;gap:4px}.lab-field output{font-size:13px}
.lab-seg{margin-top:5px}.lab-seg button{font-size:12px;white-space:normal;min-height:35px}
.lab-model summary span{display:block;margin-left:17px;margin-top:3px}
}
@media(max-width:365px){.lab-head{flex-wrap:wrap}.lab-metrics>div{padding:0 7px}}
`;

function plot(canvas, p, result, ref, cursor) {
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h) return;
  const scale=Math.min(window.devicePixelRatio||1,2);
  if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
    canvas.width=Math.round(w*scale); canvas.height=Math.round(h*scale);
  }
  const ctx=canvas.getContext('2d'), small=w<500;
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.clearRect(0,0,w,h);
  const blue='#145ee9', grey='#52647a', amber='#a14c0a', purple='#8265ad';
  function text(value,x,y,color=grey,align='left',size=small?11:12,weight=500) {
    ctx.font=`${weight} ${size}px "Segoe UI","Microsoft YaHei",sans-serif`;
    ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(value,x,y);
  }
  function line(x1,y1,x2,y2,color,dash=[],weight=1) {
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);
    ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);
  }
  function rect(x,y,width,height,fill) {ctx.fillStyle=fill;ctx.fillRect(x,y,width,height)}
  const left=small?75:95, right=w-(small?13:24), wid=right-left;
  const X=u=>left+(u+1)*wid/2;
  const targetY=11, row=Math.max(17,h*.065), imageY=targetY+row+11;
  const top=imageY+row+23, bottom=h-88, base=h-26, filmH=27;
  const maxDose=Math.max(result.hi*p.dose,ref?ref.hi*ref.dose:0,p.threshold);
  const ceil=Math.max(.5,Math.ceil(maxDose*2)/2);
  const Y=D=>bottom-(bottom-top)*D/ceil;
  const getColor=ctx.createLinearGradient(0,base-filmH,0,base);
  getColor.addColorStop(0,'#56c8c3');getColor.addColorStop(1,'#168887');
  text('目标胶线',5,targetY+row/2);text('空中像',5,imageY+row/2);
  text('相对曝光',5,top-12);text('显影后',5,base-filmH/2);
  rect(left,targetY,wid,row,'#edf2f7');
  for(const center of [-.5,.5]) rect(X(center-.25),targetY,wid/4,row,'#2a425d');
  for(let i=0;i<wid;i++) {
    const u=2*(i+.5)/wid-1;
    const z=Math.min(1,Math.sqrt(result.intensity(u))/1.16);
    rect(left+i,imageY,1.1,row,`rgb(${15+Math.round(218*z)},${33+Math.round(215*z)},${58+Math.round(197*z)})`);
  }
  for(let i=0;i<=4;i++){
    const x=X(i*.5-1);
    line(x,top,x,bottom,'#e5ebf3');
    if(!small||i%2===0) text(String((i*.5-1)*p.pitch),x,bottom+14,grey,'center',11);
  }
  text('x / nm',5,bottom+14);
  for(const v of [0,ceil*.5,ceil]) {
    line(left,Y(v),right,Y(v),'#dfe7f1');
    text(String(v),left-6,Y(v)+1,grey,'right',11);
  }
  for(const u of [-.75,-.25,.25,.75]) line(X(u),top,X(u),base,'#ccd7e6',[2,4]);
  function trace(fn,color,fill=false) {
    ctx.beginPath();
    const n=Math.max(512,Math.round(wid));
    for(let i=0;i<=n;i++) {
      const x=left+i/n*wid, y=Y(fn(2*i/n-1));
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.strokeStyle=color;ctx.lineWidth=fill?2.4:1.7;
    ctx.setLineDash(fill?[]:[5,4]);ctx.stroke();ctx.setLineDash([]);
    if(fill) {
      ctx.lineTo(right,bottom);ctx.lineTo(left,bottom);ctx.closePath();
      const gradient=ctx.createLinearGradient(0,top,0,bottom);
      gradient.addColorStop(0,'rgba(20,94,233,.20)');gradient.addColorStop(1,'rgba(20,94,233,.025)');
      ctx.fillStyle=gradient;ctx.fill();
    }
  }
  trace(x=>result.intensity(x)*p.dose,blue,true);
  if(ref)trace(x=>ref.intensity(x)*ref.dose,purple);
  line(left,Y(p.threshold),right,Y(p.threshold),'#b55b13',[5,4],1.35);
  rect(left+2,Y(p.threshold)-9,43,17,'#fff8ef');
  text(p.threshold.toFixed(2),left+22,Y(p.threshold),amber,'center',11,600);
  const half=result.cuts;
  const boundaries=[-1,...half.map(t=>-1+t),...half.map(t=>-t).reverse(),...half,...half.map(t=>1-t).reverse(),1];
  for(let i=0;i<boundaries.length-1;i++) {
    const x=boundaries[i],end=boundaries[i+1];
    if(i>0) {
      line(X(x),Y(p.threshold),X(x),bottom,'#db954f',[2,3]);
      ctx.beginPath();ctx.arc(X(x),Y(p.threshold),3,0,TAU);ctx.fillStyle='#b55b13';ctx.fill();
    }
    if(result.intensity((x+end)*.5)*p.dose < p.threshold) {
      rect(X(x),base-filmH,X(end)-X(x),filmH,getColor);
      rect(X(x),base-filmH,X(end)-X(x),2,'#168a88');
    }
  }
  rect(left,base,wid,9,'#b5c6d8');rect(left,base+9,wid,7,'#728ca7');
  if(cursor!=null && cursor>=left && cursor<=right) {
    const u=(cursor-left)/wid*2-1, val=result.intensity(u)*p.dose;
    const x=Math.max(left,Math.min(right-131,cursor-65));
    line(cursor,targetY,cursor,base+16,'#334e76',[3,3]);
    ctx.beginPath();ctx.arc(cursor,Y(val),4,0,TAU);ctx.fillStyle=blue;ctx.fill();
    rect(x,top-22,131,20,'#14243b');
    text(`${(u*p.pitch).toFixed(1)} nm  ·  ${val.toFixed(3)}`,x+65,top-12,'#fff','center',11,600);
  }
}

export function mountLab(el) {
  let params={...initial}, result, baseline=null;
  function choice(key,label,pairs) {
    return `<div class="lab-control"><div class="lab-line">${label}</div>
      <div role="group" aria-label="${label}" class="lab-seg">
      ${pairs.map(([n,label])=>`<button type="button" data-choose="${key}" data-val="${n}">${label}</button>`).join('')}</div></div>`;
  }
  function slider(key,label,min,max,step,unit='') {
    return `<div class="lab-control">
      <label for="lab-${key}" class="lab-field">${label}<output for="lab-${key}" data-show="${key}"></output></label>
      <input type="range" id="lab-${key}" data-range="${key}" min="${min}" max="${max}" step="${step}" aria-label="${label}">
      <div class="lab-mini"><span>${min}${unit}</span><b data-high="${key}">${max}${unit}</b></div>
    </div>`;
  }
  el.innerHTML=`<style>${styles}</style>
    <div class="lab-root" role="region" aria-label="一维光刻成像实验">
      <div class="lab-wrap">
        <div class="lab-head">
          <div><h2>两条线能分开吗？</h2><p>同一位置从上到下依次显示目标、光强、曝光量与显影后的正胶截面。</p></div>
          <div class="lab-actions">
            <button type="button" class="lab-compare" aria-pressed="false">固定对照</button>
            <button type="button" class="lab-reset">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M3.8 10a8.5 8.5 0 1 1 .4 6"/></svg>重置
            </button>
          </div>
        </div>
        <div class="lab-panels">
          <div class="lab-controls">
            ${choice('wave','波长 λ（nm）',[[13.5,'EUV 13.5'],[193,'ArF 193']])}
            ${choice('sigma','照明方式',[[0,'正入射'],[.5,'扩展光源']])}
            ${slider('na','数值孔径 NA',.15,.55,.01)}
            ${slider('pitch','晶圆节距 p',16,480,1,' nm')}
            ${slider('dose','相对剂量 D',.25,2.5,.01,' ×')}
            ${slider('threshold','显影阈值 T',.1,.9,.01)}
          </div>
          <div class="lab-visual">
            <div class="lab-block">
              <div class="lab-state" role="status"></div>
              <div class="lab-legend"><span>曝光量</span><span class="lab-limit">显影阈值</span><span class="lab-ref" hidden>对照</span></div>
            </div>
            <div class="lab-plot"><canvas role="img" aria-label="晶圆面曝光与正胶显影结果"></canvas></div>
            <div class="lab-note"></div>
            <div class="lab-refline" hidden></div>
            <div class="lab-metrics">
              <div>空中像对比度<strong class="lab-contrast"></strong></div>
              <div>目标线宽<strong class="lab-target"></strong></div>
              <div>显影后胶线宽<strong class="lab-cd"></strong></div>
            </div>
          </div>
        </div>
        <details class="lab-model">
          <summary>模型与依据<span>一维标量教学模型，计算值不代表设备分辨率或实测线宽。</span></summary>
          <p class="lab-orders"></p>
          <p>图中截取无限周期图形的两个周期。暗线与亮区各宽 p/2，掩模等效振幅取 0 和 1。尺度已折算到晶圆面。选用 193 nm 时允许 NA 高于 1，以表示浸没式光学系统。切回极紫外时，超过 0.55 的 NA 会降至 0.55。</p>
          <p class="lab-formula">a₀ = ½　 aₘ = sin(πm/2) / (πm)　(m ≠ 0)<br>
          I(x) = ⟨ | ∑ aₘ exp(i 2πmx / p) |² ⟩<sub>s</sub>　 |s + mλ / (NA · p)| ≤ 1</p>
          <p>只对通过光瞳的级次 m 求和。正入射取 s = 0，扩展光源对归一化入射坐标 s ∈ [−0.5, 0.5] 均匀平均强度。空中像按单位明场归一化，颜色越浅表示光强越高。对比度为 (I<sub>最大</sub> − I<sub>最小</sub>) / (I<sub>最大</sub> + I<sub>最小</sub>)。</p>
          <p>曝光量等于 D × I(x)。达到阈值 T 的位置去胶，青色表示保留的正胶。D 和 T 均为相对量。模型假设无像差、准确对焦，忽略偏振、三维掩模、随机性、酸扩散和刻蚀。固定对照时按相同的相对位置 x/p 叠加两条曲线，坐标数字使用当前节距。</p>
          <p><a href="https://lithoguru.com/scientist/litho_papers/2003_133_Methods%20for%20Benchmarking%20Photolithography%20Simulators.pdf#page=3" target="_blank" rel="noopener noreferrer">Smith 与 Mack · Abbe 成像公式</a>
          <a href="https://www.asml.com/technology/lithography-principles/lenses-and-mirrors" target="_blank" rel="noopener noreferrer">ASML · 投影光学与数值孔径</a></p>
        </details>
      </div>
    </div>`;
  const $=s=>el.querySelector(s);
  const canvas=$('canvas');
  const controls=[...el.querySelectorAll('[data-range]')];
  const buttons=[...el.querySelectorAll('[data-choose]')];
  const pin=$('.lab-compare');
  function redraw(cursor) {plot(canvas,params,result,baseline,cursor)}
  function update() {
    const p=params;
    const naMax=p.wave===13.5 ? .55 : 1.35;
    p.na=Math.min(p.na,naMax);
    $('#lab-na').max=naMax;
    $('[data-high="na"]').textContent=naMax.toFixed(2);
    for(const button of buttons) {
      button.setAttribute('aria-pressed',p[button.dataset.choose]===Number(button.dataset.val));
    }
    for(const input of controls) {
      const key=input.dataset.range;
      input.value=p[key];
      const label=key==='pitch'?p.pitch+' nm':p[key].toFixed(2)+(key==='dose'?' ×':'');
      input.setAttribute('aria-valuetext',label);
      $(`[data-show="${key}"]`).textContent=label;
    }
    result=grating(p);
    const r=result;
    $('.lab-state').textContent=r.state;
    $('.lab-state').dataset.problem=r.width===null;
    $('.lab-note').textContent=r.note;
    $('.lab-contrast').textContent=(r.contrast*100).toFixed(1)+'%';
    $('.lab-target').innerHTML=(p.pitch/2).toFixed(1)+' <small>nm</small>';
    $('.lab-cd').innerHTML=r.width==null?'—':r.width.toFixed(1)+' <small>nm</small>';
    $('.lab-orders').textContent=`当前至少有部分光源能通过的非零振幅级次为 ${r.orders.map(o=>o.m>0?'+'+o.m:o.m).join('、')}。`;
    $('.lab-ref').hidden=!baseline;
    $('.lab-refline').hidden=!baseline;
    pin.setAttribute('aria-pressed',!!baseline);
    pin.textContent=baseline?'取消对照':'固定对照';
    if(baseline) {
      const b=baseline;
      $('.lab-refline').textContent=`对照按 x/p 对齐　${b.wave} nm · NA ${b.na.toFixed(2)} · p ${b.pitch} nm · σ ${b.sigma} · D ${b.dose.toFixed(2)} · T ${b.threshold.toFixed(2)}　${b.width==null ? b.state:'胶线宽 '+b.width.toFixed(1)+' nm'}`;
    }
    canvas.setAttribute('aria-label',`${r.state}。${r.note} 空中像对比度 ${(r.contrast*100).toFixed(1)}%。`);
    redraw();
  }
  for(const input of controls) input.addEventListener('input',()=>{
    params[input.dataset.range]=input.valueAsNumber;
    update();
  });
  for(const button of buttons) button.addEventListener('click',()=>{
    params[button.dataset.choose]=Number(button.dataset.val);
    update();
  });
  pin.addEventListener('click',()=>{baseline=baseline?null:{...params,...result};update()});
  $('.lab-reset').addEventListener('click',()=>{params={...initial};baseline=null;update()});
  canvas.addEventListener('pointermove',event=>redraw(event.clientX-canvas.getBoundingClientRect().left));
  canvas.addEventListener('pointerleave',()=>redraw());
  update();
  const observer=new ResizeObserver(()=>redraw());
  observer.observe(canvas);
  return ()=>observer.disconnect();
}
