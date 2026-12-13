import * as T from 'three';

const ratio = 4, width = 3.2, height = 1.6, slit = .2, travel = width + slit;
const maskY = 1.51, waferY = -1.51, lensX = 2.905;
const font = '"Microsoft YaHei UI","PingFang SC",sans-serif';

// Asymmetric line/space, via and logic motifs make the inverted image legible.
// The same scalar texture drives the reticle and both views of the latent image.
function pattern(c,w,h) {
  c.fillStyle='#000'; c.fillRect(0,0,w,h);
  c.fillStyle='#fff';
  c.strokeStyle='#fff';
  const rect=(x,y,a,b)=>c.fillRect(x,y,a,b);
  function comb(x,y,cols,rows,pitch){
    for(let j=0;j<rows;j++){
      for(let i=0;i<cols;i++){
        const end=(j*13+i*7)%5;
        rect(x+i*pitch,y+j*44,Math.max(3,pitch*.53),39-end*2);
      }
    }
  }
  function outline(x,y,a,b,d=4) {
    c.lineWidth=d; c.strokeRect(x,y,a,b);
  }
  function target(x,y){
    for(let i=0;i<3;i++)outline(x-25+i*9,y-25+i*9,50-i*18,50-i*18,4);
    rect(x-2,y-31,4,62); rect(x-31,y-2,62,4);
  }
  outline(8,8,w-16,h-16);
  outline(15,15,w-30,h-30,2);
  for(const x of [52,w-52])for(const y of [52,h-52])target(x,y);
  for(let k=0;k<7;k++){
    const a=k*9;
    rect(100,25+a,134+7*k,4);
    rect(287+a,25,4,93-a);
    rect(684,25+a,245-11*k,4);
    rect(110,428+a,215-k*6,4);
    rect(658,428+a,257-4*k,4);
  }
  for(let i=0;i<3;i++) {
    outline(97+i*7,102+i*7,194-i*14,309-i*14,3.5);
    outline(685+i*7,102+i*7,242-i*14,309-i*14,3.5);
  }
  comb(127,128,14,6,10);
  comb(713,130,20,6,9);
  for(let i=0;i<9;i++){
    const x=32+i*6;
    rect(x,99,3,265+i*4); rect(949+i*5,143-i*5,2.5,246+i*5);
  }
  for(let i=0;i<13;i++){
    const d=i*9;
    c.lineWidth=4;
    c.beginPath();
    c.moveTo(314+d,128); c.lineTo(314+d,169+d*.37);
    c.lineTo(352+d,207+d*.37); c.lineTo(352+d,386);
    c.lineTo(385+d,419); c.lineTo(385+d,484);
    c.stroke();
    rect(308+d,121,7,9);
    rect(376+d,24,4,41+(i%4)*6);
    rect(528+d,316+(i%3)*6,4,162-(i%3)*6);
  }
  for(let i=0;i<10;i++)outline(481+i*9,91+i*9,185-i*18,202-i*18,4);
  for(let i=0;i<8;i++)for(let j=0;j<3;j++)rect(520+i*17,26+j*17,10,10);
  for(let i=0;i<5;i++)rect(324,249+22*i,10,10);
  rect(901,231,6,71); rect(897,296,14,14);
}

function substrate(c,w,h) {
  c.fillStyle='#101f36'; c.fillRect(0,0,w,h);
  const grad=c.createLinearGradient(0,h*.9,w,.06*h);
  const palette=['#0a274b','#256b99','#204070','#52396e','#b47674','#4096a9','#203261','#0b1834'];
  palette.forEach((color,i)=>grad.addColorStop(i/(palette.length-1),color));
  c.fillStyle=grad; c.fillRect(0,0,w,h);
  c.lineWidth=1;
  for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++) {
    const x=w/2+i*88-44,y=h/2+j*65-32.5;
    c.fillStyle='rgba(11,25,45,.31)';c.fillRect(x+1,y+1,86,63);
    c.strokeStyle='rgba(192,222,248,.51)';c.strokeRect(x+1,y+1,86,63);
    c.fillStyle='rgba(157,215,249,.25)';
    for(let n=0;n<11;n++)c.fillRect(x+5+n*7,y+5,3,21+(n%4)*4);
    c.fillRect(x+5,y+42,29,15); c.fillRect(x+42,y+42,34,15);
  }
  c.strokeStyle='rgba(218,236,255,.7)';c.lineWidth=5;
  c.beginPath(); c.arc(w/2,h/2,w*.485,0,Math.PI*2); c.stroke();
  c.fillStyle='#111725'; c.beginPath();
  c.arc(w/2,h,18,0,Math.PI*2);c.fill();
}

// A material fixed to the wafer reads only the fraction that has crossed
// the slit. Integrating a uniform top-hat slit gives a linear ramp of dose.
function imageMaterial(map, front, mask, zoom=false) {
  return new T.ShaderMaterial({
    uniforms:{printing:{value:map},front},
    vertexShader:`
      varying vec2 xy;
      void main(){
        xy = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 xy;
      uniform sampler2D printing;
      uniform float front;
      void main(){
        vec2 p = ${mask ? 'xy':'vec2(1.)-xy'};
        float line = texture2D(printing,p).r;
        float halfSlit = ${slit/(2*width)};
        float distanceToSlit = front-xy.x;
        float dose = clamp(.5+distanceToSlit/(2.*halfSlit),0.,1.);
        float glint = 1.-smoothstep(.0,.38,abs(p.x*.83+p.y*.51-.78));
        vec3 plate = mix(vec3(.01,.021,.052),vec3(.047,.097,.16),glint);
        vec3 fg = ${mask ? 'vec3(.96,.60,.21)' : 'vec3(.134,.905,1.)'};
        vec3 color = mix(plate,fg,line * ${mask ? '1.' : 'dose'});
        ${zoom ? `color += vec3(.18,.062,.73)*(1.-smoothstep(halfSlit*.86,halfSlit,abs(distanceToSlit)));
        color += vec3(.5,.44,.7)*(1.-smoothstep(.001,.004,abs(distanceToSlit))); ` : ''}
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

function drawReadout(c, pct) {
  const f=pct/100;
  c.fillStyle='#0d2034';c.fillRect(0,0,512,448);
  c.fillStyle='#b4c4d9'; c.textAlign='left';c.textBaseline='middle';
  c.font='bold 39px '+font; c.fillText('相对位移',32,48);
  c.fillStyle='#415a70'; c.fillRect(32,83,448,2);
  for(const [name,y,sign,q,color] of [['掩模',154,'+',ratio,'#ffc076'],['晶圆',325,'−',1,'#71ebff']]){
    c.fillStyle=color; c.font='bold 46px '+font;
    c.fillText(name,32,y);
    c.font='bold 66px Consolas,monospace';
    c.fillText(sign+(q*f).toFixed(2),247,y);
    const a=y+58;
    c.fillStyle='#233f55'; c.fillRect(33,a,446,13);
    const length=(q/ratio)*446*f;
    c.fillStyle=color;
    c.fillRect(q===ratio?33:479-length,a,length,13);
    for(let i=0;i<=16;i++){
      c.fillStyle='#6a8498';c.fillRect(33+446*(i/16),a+18,2,i%4?6:12);
    }
  }
}

export function buildScan(parent,h) {
  const {mat,box,group,cyl,ring,mesh,canvasTex}=h;
  const root=group(parent), stand=group(root), reticle=group(root,0,maskY), chuck=group(root,0,waferY);
  root.name='反向同步扫描';
  stand.name='固定机架与狭缝位置';
  reticle.name='掩模台 · +4v';
  chuck.name='晶圆台 · −v';
  const ivory=mat(0xc4d1dc,.44,.33), silver=mat(0x90a3b8,.7,.27), dark=mat(0x24364d,.55,.34);
  const black=mat(0x111e31,.34,.31), gold=mat(0xcf8e47,.67,.28), alloy=mat(0x506479,.61,.26);
  const flat=(color,opacity=1)=>new T.MeshBasicMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1});
  const cyan=flat(0x5be5ff),orange=flat(0xffb660);
  const front={value:0}, img=canvasTex(1024,512,pattern);
  const disk=(p,m,x,y,z,r,d,n=36)=>{
    const o=cyl(p,m,x,y,z,r,d,n);
    o.rotation.x=Math.PI/2;
    return o;
  };
  const rim=(p,m,x,y,z,r,t)=>{
    const o=ring(p,m,x,y,z,r,t);
    o.rotation.x=0;
    return o;
  };
  function bolt(p,x,y,z,r=.05){
    disk(p,black,x,y,z,r,.018,18);
    disk(p,silver,x,y,z+.011,r*.76,.017,16);
    disk(p,black,x,y,z+.022,r*.43,.005,6);
  }
  function panel(p,m,x,y,z,w,l){
    return mesh(p,m,x,y,z,new T.PlaneGeometry(w,l));
  }
  const labelMat=map=>new T.MeshBasicMaterial({map});
  function type(p,x,y,z,w,l,text,color='#dbeafa') {
    const tex=canvasTex(768,Math.max(32,Math.round(768*l/w)),(c,W,H)=>{
      c.fillStyle='#12253b'; c.fillRect(0,0,W,H);
      c.fillStyle=color;c.font='bold '+Math.floor(H*.72)+'px '+font;
      c.textAlign='center'; c.textBaseline='middle';
      c.fillText(text,W/2,H*.535,W*.96);
    });
    panel(p,labelMat(tex),x,y,z,w,l);
  }
  // Two cutaway work surfaces, separated optically. No through-mask ray.
  box(stand,dark,0,0,-.286,8.45,5.98,.34,.126);
  for(const y of [maskY,waferY]){
    box(stand,ivory,0,y,-.104,8.59,2.975,.2,.098);
    box(stand,alloy,0,y,.003,8.32,2.72,.099,.065);
    box(stand,black,0,y,.056,8.16,2.53,.045,.033);
    for(const s of [-1,1]){
      for(const a of [.88,1.04]){
        box(stand,silver,0,y+s*a,.094,8.06,.115,.06,.016);
        box(stand,dark,0,y+s*a,.126,7.98,.022,.013);
      }
      for(let k=0;k<32;k++){
        const x=-3.92+k*7.84/31;
        box(stand,alloy,x,y+s*.664,.087,.194,.223,.034,.009);
      }
      for(const k of [-1,1]){
        bolt(stand,4.1*k,y+1.34*s,.05,.057);
        box(stand,silver,3.955*k,y+s*.745,.138,.17,.995,.11,.027);
        bolt(stand,3.955*k,y+s*.657,.197);
      }
    }
    // A shared encoder pitch lets the two displacements be compared.
    const direction=y>0?1:-1;
    box(stand,dark,0,y-1.235*direction,.168,7.7,.225,.091,.017);
    for(let k=-45;k<=45;k++){
      const d=k%5===0?.135:.058;
      box(stand,k%5===0?ivory:silver,k*.085,y-direction*(1.14+d/2),.218,.013,d,.008);
    }
  }
  // Reflective reticle carrier and the thin, rigid clamp around its border.
  box(reticle,silver,0,0,.183,3.89,2.186,.18,.083);
  box(reticle,dark,0,0,.266,3.7,2.041,.064,.041);
  box(reticle,gold,0,0,.302,3.37,1.791,.027,.016);
  box(reticle,black,0,0,.324,3.32,1.744,.028,.016);
  panel(reticle,imageMaterial(img,front,true),0,0,.341,width,height).name='反射掩模图形';
  for(const a of [-1,1]){
    for(const b of [-1,1]){
      box(reticle,ivory,1.747*a,.581*b,.318,.148,.623,.066,.024);
      bolt(reticle,1.747*a,.766*b,.355,.044);
      bolt(reticle,1.747*a,.391*b,.355,.044);
      box(reticle,alloy,1.8*a,.961*b,.323,.128,.076,.024,.009);
    }
    box(reticle,orange,0,a*1.041,.302,.043,.119,.043);
    box(reticle,silver,0,a*.93,.303,3.189,.044,.016,.007);
    for(let i=-6;i<=6;i++)disk(reticle,dark,.222*i,a*.929,.315,.017,.01,8);
  }
  // Wafer chuck with recessed circular tracks and pins.
  box(chuck,alloy,0,0,.178,2.46,2.153,.18,.093);
  disk(chuck,black,0,0,.223,1.207,.157,112);
  disk(chuck,silver,0,0,.301,1.164,.073,112);
  rim(chuck,dark,0,0,.34,1.135,.017);
  disk(chuck,black,0,0,.346,1.092,.038,112);
  for(let k=0;k<24;k++){
    const a=2*Math.PI*k/24, x=1.115*Math.cos(a),y=1.115*Math.sin(a);
    disk(chuck,k%3?alloy:gold,x,y,.351,.022,.024,12);
  }
  for(const a of [-1,1])for(const b of [-1,1]){
    bolt(chuck,1.128*a,.934*b,.284,.06);
    box(chuck,silver,1.2*a,.813*b,.247,.086,.473,.087,.027);
  }
  disk(chuck,silver,0,0,.363,1.038,.023,112);
  mesh(chuck,labelMat(canvasTex(768,768,substrate)),0,0,.379,new T.CircleGeometry(1.025,112));
  box(chuck,cyan,0,0,.385,width/ratio+.043,height/ratio+.043,.007);
  panel(chuck,imageMaterial(img,front,false),0,0,.39,width/ratio,height/ratio).name='晶圆面曝光场';
  box(chuck,cyan,0,1.155,.356,.04,.108,.034);
  // Fixed violet light band with the same projected scale on both surfaces.
  for(const [y,k,z] of [[maskY,1,.369],[waferY,ratio,.414]]){
    const w=slit/k,l=height/k;
    for(const [scale,color,alpha] of [[2.5,0x8138ff,.15],[1.5,0x8a4aff,.25],[1,0x9161ff,.67],[.26,0xdcccff,.91]]){
      const strip=panel(stand,flat(color,alpha),0,y,z+.003/scale,w*scale,l);
      strip.renderOrder=12+Math.round(3-scale);
    }
    for(const a of [-1,1]){
      box(stand,flat(0xc3b0ff),a*w*.5,y,z+.019,.009,l,.007);
      const yy=y+a*(l*.5+.047);
      box(stand,flat(0x6b37fb),0,yy,z+.018,w+.074,.063,.02,.008);
    }
  }
  // Stationary, recessed readout and magnified latent-image monitor.
  for(const a of [-1,1]){
    const x=lensX*a;
    box(stand,silver,x,waferY,.175,2.245,2.04,.157,.063);
    box(stand,black,x,waferY,.249,2.138,1.939,.073,.034);
    for(const b of [-1,1])for(const c of [-1,1])bolt(stand,x+.993*b,waferY+.894*c,.288,.032);
  }
  const read=canvasTex(512,448,c=>drawReadout(c,0));
  panel(stand,labelMat(read),-lensX,waferY,.292,1.966,1.72);
  type(stand,lensX,waferY+.699,.296,1.85,.244,'潜像放大','#73e9ff');
  const cropWidth=1.965;
  panel(stand,imageMaterial(img,front,false,true),lensX,waferY,.297,cropWidth,cropWidth*height/width);
  const meter=box(root,cyan,lensX,waferY-.669,.301,cropWidth,.047,.025);
  box(stand,alloy,lensX,waferY-.669,.294,cropWidth,.047,.01);
  // The velocity inscriptions and arrows stay in the machine frame.
  for(const [a,y,text,paint,tint] of [[1,maskY,'掩模台   +4v',orange,'#ffc074'],[-1,waferY,'晶圆台   −v',cyan,'#69eaff']]){
    const yy=y+1.246*a;
    box(stand,dark,0,yy,.126,7.703,.284,.14,.026);
    type(stand,-2.775,yy,.199,1.966,.24,text,tint);
    const len=a===1?2.72:.68;
    const start=a===1?-.964:1.918;
    box(stand,paint,start+len*a*.5,yy,.206,len,.046,.017,.008);
    const head=new T.Mesh(new T.ConeGeometry(.093,.198,4),paint);
    head.rotation.z=-a*Math.PI*.5;
    head.position.set(start+a*(len+.065),yy,.207);
    stand.add(head);
    for(let j=0;j<5;j++)box(stand,j<3?paint:alloy,3.263+.086*j,yy,.21,.039,.094,.018);
  }
  for(const p of [stand,reticle,chuck])h.bake(p);
  // Dynamic shadow maps are disabled in the host. Avoid a ghost of the
  // previous carriage position, and keep the screens clear at oblique angles.
  root.traverse(o=>{if(o.isMesh)o.castShadow=false;});
  let last=0;
  function update(f){
    const u=T.MathUtils.clamp(f,0,1);
    reticle.position.x=(u-.5)*travel;
    chuck.position.x=-reticle.position.x/ratio;
    front.value=.5+reticle.position.x/width;
    meter.scale.x=cropWidth*Math.max(.0001,u);
    meter.position.x=lensX-cropWidth*(1-u)*.5;
    const pct=Math.round(100*u);
    if(pct!==last){
      drawReadout(read.image.getContext('2d'),pct);
      read.needsUpdate=true;last=pct;
    }
  }
  const layers=()=>[
    {name:'掩模台',pos:[-3.60,maskY+.86,.21]},
    {name:'固定照明狭缝',pos:[.08,maskY+.445,.399]},
    {name:'晶圆台',pos:[-3.60,waferY-.86,.21]},
    {name:'曝光潜像',pos:[lensX,waferY,.301]}
  ];
  const setStep=()=>update(0);
  setStep();
  return {setStep,update,layers};
}
