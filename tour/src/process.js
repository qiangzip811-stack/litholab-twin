import * as T from 'three';

// A positive-tone CAR and a single-damascene copper line. Geometry, time,
// film thicknesses and particle motion are illustrative, not process data.
import {processSteps} from './chapters.js'
const X = 3.4, Z = 2.28;
const floorY = -0.045, oxideY = 0.252, resistY = 0.485;
const tau = Math.PI * 2;
const ease = (t, a, b) => T.MathUtils.smoothstep(t, a, b);
const route = (x, a, b, w = 0.25) => [x - w / 2, x + w / 2, a, b];

// All steps use the same mask. Several runs cross the section edge so their
// stack can be inspected head-on. A few jogs and line ends are kept in view.
const tracks = [
  route(-3.02, -Z, 0.43), route(-3.02, 0.82, Z),
  route(-2.49, -1.75, Z), route(-1.96, -Z, -0.17), route(-1.96, 0.23, 1.7),
  route(-1.42, -Z, 1.24, 0.28), [-1.56, -0.69, 1, 1.24],
  route(-0.82, 1, Z, 0.26), route(-0.82, -1.83, 0.58),
  route(-0.22, -Z, Z, 0.29), route(0.34, -Z, -1.01),
  route(0.34, -0.59, Z), route(0.91, -1.7, 0.62),
  route(0.91, 1.02, 1.87), route(1.47, -Z, 1.54),
  [1.345, 2.18, 1.3, 1.54], route(2.055, 1.3, Z),
  route(2.055, -Z, 0.8), route(2.635, -1.84, Z, 0.28),
  route(3.115, -Z, -0.4, 0.18), route(3.115, 0.02, 1.86, 0.18)
];
const contacts = [
  [-3.02, Z], [-2.49, -1.52], [-1.96, 1.32], [-1.42, -0.86],
  [-0.82, Z], [-0.22, 0.01], [0.34, Z], [0.91, -0.86],
  [1.47, -1.52], [2.055, Z], [2.635, 1.32], [3.115, 0.01]
];

// Mesh the union of axis-aligned rectangles and its exact complement.
// Only the outer sidewalls are needed, avoiding coincident, internal faces.
function patternGeometry(rectangles, inverse = false) {
  const axis = (bound, i) => [...new Set([-bound, bound, ...rectangles.flatMap(r =>
    [r[i], r[i+1]].map(v => T.MathUtils.clamp(+v.toFixed(5), -bound, bound)))])].sort((a,b) => a-b);
  const xs = axis(X, 0), zs = axis(Z, 2);
  const cells = xs.slice(1).map((x, i) => zs.slice(1).map((z, j) => {
    const u = (x + xs[i])/2, v = (z + zs[j])/2;
    return inverse !== rectangles.some(([a,b,c,d]) => a < u && u < b && c < v && v < d);
  }));
  const p = [], indices = [];
  function quad(a, b, c, d) {
    const i = p.length/3;
    p.push(...a,...b,...c,...d);
    indices.push(i,i+1,i+2,i,i+2,i+3);
  }
  cells.forEach((row, i) => row.forEach((solid, j) => {
    if (!solid) return;
    const x = xs[i], u = xs[i+1], z = zs[j], v = zs[j+1];
    const a=[x,0,z], b=[u,0,z], c=[u,0,v], d=[x,0,v];
    const A=[x,1,z], B=[u,1,z], C=[u,1,v], D=[x,1,v];
    quad(A,D,C,B);
    quad(a,b,c,d);
    if (!row[j-1]) quad(a,A,B,b);
    if (!row[j+1]) quad(d,c,C,D);
    if (!cells[i-1]?.[j]) quad(a,d,D,A);
    if (!cells[i+1]?.[j]) quad(b,B,C,c);
  }));
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex(indices);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

const fullSheet = [[-X, X, -Z, Z]];
const shaderVertex = `
  varying vec3 local;
  void main(){
    local = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`;
function opticalEffect(code) {
  return new T.ShaderMaterial({
    uniforms: { time: {value:0} },
    vertexShader: shaderVertex,
    fragmentShader: `
      varying vec3 local;
      uniform float time;
      void main(){
        ${code}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent:true, depthWrite:false, side:T.DoubleSide
  });
}

export function buildProcess(parent, h) {
  const {box, group} = h;
  const root = group(parent);
  root.name = '正胶光刻与单镶嵌铜互连';
  const metal = (hex, m, r, alpha = 1) => new T.MeshStandardMaterial({
    color: hex, metalness:m, roughness:r, transparent:alpha<1, opacity:alpha,
    depthWrite:alpha===1
  });
  const silicon = metal(0x173a63,.42,.26);
  const cap = metal(0x285b86,.48,.22);
  const interlayer = metal(0x496b8b,.21,.27);
  const contactLayer = metal(0x91b3ca,.16,.28);
  const oxide = metal(0xb9d8e8,.13,.23);
  const contactGlass = metal(0x99c7ed,.15,.19,.36);
  const oxideGlass = metal(0x8fc6ed,.17,.19,.48);
  const copper = metal(0xf1a457,.68,.245);
  const cuTop = metal(0xf4a75a,.62,.22);
  const glue = metal(0x05adc1,.18,.17,.87);
  const exposure = metal(0x9776fa,.16,.2,.95);
  const soluble = metal(0xffb860,.15,.25,.9);
  const sheet = patternGeometry(fullSheet);
  const positive = patternGeometry(tracks), negative = patternGeometry(tracks,true);

  function film(name, geo, mat, bottom, top, order = 0) {
    const m = new T.Mesh(geo,mat);
    m.position.y = bottom;
    m.scale.y = top - bottom;
    m.renderOrder = order;
    m.name = name;
    m.receiveShadow = !mat.transparent;
    root.add(m);
    return m;
  }
  function edge(m, hex, opacity) {
    const lines = new T.LineSegments(new T.EdgesGeometry(m.geometry,45),
      new T.LineBasicMaterial({color:hex,opacity,transparent:true,depthWrite:false}));
    lines.renderOrder = m.renderOrder + 1;
    m.add(lines);
  }
  // Established lower interconnect. The contact plugs visibly meet both
  // lower runners and the lithographic openings in the new dielectric.
  box(root,silicon,0,-.66,0,X*2,.386,Z*2,.03).name='硅衬底';
  box(root,cap,0,-.4485,0,X*2,.037,Z*2,.005).name='下层绝缘膜';
  const runners = [-2.06,-1.52,-.86,-.43,.01,.63,1.32,1.82,Z].map(z => [-X,X,z-.118,z+.118]);
  const viaRects = contacts.map(([x,z]) => [x-.082,x+.082,z-.085,z+.085]);
  film('下层铜线',patternGeometry(runners),copper,-.43,-.276);
  film('下层介质',patternGeometry(runners,true),interlayer,-.43,-.276);
  const plugs = film('已填铜的通孔',patternGeometry(viaRects),copper,-.276,floorY);
  const viaDielectric = film('通孔间绝缘层',patternGeometry(viaRects,true),contactLayer,-.276,floorY);
  edge(plugs,0xffdf98,.45);
  edge(viaDielectric,0x335577,.20);
  const dielectric = film('新沉积的介质',sheet,oxide,floorY,oxideY,1);
  edge(dielectric,0xe6fbff,.55);
  const etched = film('沟槽侧壁',negative,oxide,floorY,oxideY);
  edge(etched,0x3c6185,.55);
  const etchFront = film('刻蚀前沿',positive,oxide,floorY,oxideY);
  const coat = film('整面正胶',sheet,glue,oxideY,resistY,3);
  edge(coat,0xc2ffff,.78);
  const latent = film('曝光潜像',positive,exposure,resistY+.001,resistY+.002,5);
  const protective = film('保留的胶膜',negative,glue,oxideY,resistY,3);
  edge(protective,0xbaffff,.78);
  const dissolving = film('可溶区域',positive,soluble,oxideY,resistY,2);
  const traces = film('新一层铜线',positive,cuTop,floorY,oxideY);
  edge(traces,0xffdfa6,.7);
  const excess = film('表面多余的铜',sheet,cuTop,oxideY,oxideY+.127);

  // Rather than rotate an isolated rectangular cutout as a whole, show the
  // radial wetting front and a spiral flow field in a wafer-fixed frame.
  const spin = film('正胶铺展',sheet,opticalEffect(`
    vec2 p = local.xz;
    float r = length(p), a = atan(p.y,p.x);
    float front = .21 + 4.12*smoothstep(0.,1.9,time);
    if(r>front) discard;
    float rim = 1.-smoothstep(0.,.11,front-r);
    float rays = pow(.5+.5*cos(11.*r-3.*a-7.*time),6.);
    vec3 color = mix(vec3(.003,.38,.52),vec3(.54,1.,1.),.63*rim+.49*rays*exp(-.37*time));
    gl_FragColor=vec4(color,.78+.17*rim);
  `),oxideY,resistY+.045,3);
  const vapour = film('溶剂挥发',sheet,opticalEffect(`
    float w = .5+.5*cos(3.1*local.x + local.z - time*3.);
    gl_FragColor = vec4(.6,.97,1.,.11*w*(1.-local.y));
  `),resistY,resistY+.48,6);
  const rays = film('光强分布示意',positive,opticalEffect(`
    float w = .5+.5*cos(16.*local.y+time*7.);
    float b = .5+.5*cos(51.*local.x-4.*local.z);
    float alpha = (1.-smoothstep(.18,1.,local.y))*(.12 + .07*b + .11*w);
    gl_FragColor=vec4(.26,.076,1.,alpha);
  `),resistY+.004,1.46,7);
  const developer = film('显影液',sheet,opticalEffect(`
    float wave = .5+.5*sin(10.*local.x+3.*sin(4.*local.z)-time*5.);
    float fade = 1.-smoothstep(1.3,2.2,time);
    gl_FragColor = vec4(.16,.66,1.,(.18+.2*wave)*fade);
  `),resistY+.001,resistY+.097,8);
  const polish = film('抛光接触带',sheet,opticalEffect(`
    float center = mix(-4.3,4.3,smoothstep(1.3,2.7,time));
    float dist = abs(local.x-center+.25*local.z);
    gl_FragColor = vec4(1.,.98,.85,.74*(1.-smoothstep(0.,.47,dist)));
  `),oxideY+.002,oxideY+.004,9);

  // Instancing keeps the number of draw calls stable. Seeded positions make
  // revisiting the same step reproduce the same illustration.
  const count = 190;
  const sparks = new T.InstancedMesh(new T.SphereGeometry(1,7,5),
    new T.MeshBasicMaterial({color:0xf8ffff,transparent:true,depthWrite:false}), count);
  sparks.name = '工艺粒子示意';
  sparks.renderOrder = 10;
  sparks.instanceMatrix.setUsage(T.DynamicDrawUsage);
  sparks.frustumCulled = false;
  root.add(sparks);
  const matrix = new T.Matrix4();
  const seed = (i,n) => {
    const q = Math.sin((i+1)*321.771+n*28.6)*17385.36;
    return q - Math.floor(q);
  };
  const dots = Array.from({length:count},(_,i) => {
    const [l,r,a,b] = tracks[i%tracks.length];
    const u = seed(i,1), v = seed(i,2);
    return {xt:T.MathUtils.lerp(l+.028,r-.028,u), zt:T.MathUtils.lerp(a+.04,b-.04,v),
      x:(u*2-1)*(X-.06),z:(v*2-1)*(Z-.06),offset:seed(i,3),speed:.7+seed(i,4)*.7};
  });
  let step = 0;
  function particles(t, opacity, bottom, top) {
    sparks.visible = opacity>.001;
    if (!sparks.visible) return;
    sparks.material.opacity=opacity;
    const photon = step===3, heated = step===4, ion = step===6;
    const down = photon || ion || step===0;
    const selected = photon || heated || step===5;
    sparks.material.color.set([0x157cad,0xddffff,0xf9ffff,0xe3d8ff,0xffdd73,0xeaffff,0x7555f7,0x0a99b6,0xffdaa0][step]);
    const n = step===2 ? 65 : count;
    sparks.count=n;
    for(let i=0;i<n;i++){
      const d=dots[i];
      const k=(t*d.speed*(photon||ion ? 1.35 : .65) + d.offset) % 1;
      let x=selected ? d.xt : d.x, z=selected ? d.zt : d.z;
      const r=(heated ? .033 : photon||ion ? .012 : .021) * (.4+.6*Math.sin(k*Math.PI));
      const dy=(ion||photon ? 5 : 1)*r;
      let y=T.MathUtils.lerp(bottom+dy,top-dy,down ? 1-k : k);
      if(ion){
        x=d.xt; z=d.zt;
        if(i%3===0) { x=d.x; z=d.z; y=T.MathUtils.lerp(resistY+dy,top-dy,1-k); }
      } else if(heated) {
        x+=.07*Math.sin(t*1.89+d.offset*tau);
        z+=.04*Math.sin(t+d.speed*8);
      } else if(!down) {
        x+=.055*Math.sin(k*tau+i);
      }
      matrix.makeScale(r,dy,r).setPosition(x,y,z);
      sparks.setMatrixAt(i,matrix);
    }
    sparks.instanceMatrix.needsUpdate=true;
  }
  const dynamic = [dielectric,etched,etchFront,coat,latent,protective,dissolving,
    traces,excess,spin,vapour,rays,developer,polish,sparks];
  for(const m of dynamic) m.userData.dynamic = true;
  const show = (mesh, height) => {
    mesh.visible = height > .0001;
    mesh.scale.y = Math.max(.0001,height);
  };
  const filmThickness = resistY-oxideY, oxideThickness = oxideY-floorY;
  function update(time) {
    const t = Math.max(0,time);
    for(const m of dynamic) m.visible=false;
    if(step<6) show(dielectric, oxideThickness*(step===0 ? .18+.82*ease(t,0,1.8) : 1));
    else etched.visible=true;
    if(step===0) {
      particles(t,.6*(1-ease(t,1.35,2.05)),floorY+dielectric.scale.y,1.38);
    } else if(step===1) {
      spin.visible=t<1.95;
      spin.material.uniforms.time.value=t;
      if(!spin.visible) show(coat,filmThickness+.045);
    } else if(step===2) {
      show(coat,filmThickness+.045*(1-ease(t,0,1.82)));
      vapour.material.uniforms.time.value=t;
      vapour.visible=t<2.2;
      particles(t,.9*(1-ease(t,1.35,2.8)),resistY+.05,1.16);
    } else if(step===3 || step===4) {
      show(coat,filmThickness);
      latent.visible=true;
      latent.material=step===3 ? exposure : soluble;
      latent.material.opacity=step===3 ? .58+.32*ease(t,.1,1.56) : .94;
      if(step===3) {
        rays.visible=true;
        rays.material.uniforms.time.value=t;
        particles(t,.95,resistY,1.46);
      } else {
        soluble.color.set(0x9776fa).lerp(warm,ease(t,0,1.1));
        particles(t,.98,oxideY+.02,resistY+.036);
      }
    } else if(step===5) {
      show(protective,filmThickness);
      const left = 1-ease(t,.1,1.6);
      show(dissolving,filmThickness*left);
      developer.visible=t<2.2;
      developer.material.uniforms.time.value=t;
      particles(t,.85*(1-ease(t,1.4,2.05)),oxideY+filmThickness*left,resistY+.09);
    } else if(step===6) {
      show(protective,filmThickness);
      show(etchFront,oxideThickness*(1-ease(t,0,1.9)));
      particles(t,.9*(1-ease(t,1.78,2.74)),floorY+etchFront.scale.y,1.45);
    } else if(step===7) {
      show(protective,filmThickness*(1-ease(t,0,1.5)));
      particles(t,.77*(1-ease(t,.9,1.75)),oxideY+protective.scale.y,1.19);
    } else {
      show(traces,oxideThickness*ease(t,0,.97));
      show(excess,.127*ease(t,.97,1.29)*(1-ease(t,1.35,2.43)));
      polish.visible=t>1.3&&t<2.7;
      polish.material.uniforms.time.value=t;
      polish.position.y=oxideY+excess.scale.y+.002;
    }
  }
  const warm=new T.Color(0xffb860);
  function setStep(index) {
    step = T.MathUtils.clamp(Math.trunc(index),0,processSteps.length-1);
    dielectric.material=step === 0 ? oxideGlass : oxide;
    viaDielectric.material=step === 0 ? contactGlass : contactLayer;
    soluble.color.copy(warm);
    soluble.opacity=.94;
    update(0);
  }
  const label=(name,x,y,z) => ({name,pos:[x,y,z]});
  function layers(index = step) {
    const out=[label('下层铜线', X,-.35,-1.52),label('硅衬底',-2.92,-.66,Z)];
    if(index===0) {
      out.push(label('通孔',-.82,-.15,Z),label('绝缘介质',X,.099,.75));
    } else if(index<5) {
      out.push(label('正性光刻胶',-2.04,.37,Z));
      if(index<3) out.push(label('绝缘介质',X,.105,.9));
      else out.push(label(index===3 ? '曝光潜像':'脱保护区域',1.47,.489,-.33));
    } else if(index<7) {
      out.push(label('保留胶层',-1.85,.37,Z),label(index===5 ? '露出的介质':'沟槽底部',2.635,index===5?oxideY:floorY,.2));
    } else {
      out.push(label('绝缘介质',-1.88,.155,Z),index===7 ?
        label('通孔顶面',2.635,floorY,1.32) : label('镶嵌铜线',2.635,oxideY,1.32));
    }
    return out;
  }
  setStep(0);
  return {setStep,update,layers};
}
