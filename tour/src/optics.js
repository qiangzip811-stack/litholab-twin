import * as T from 'three';

import {upstreamPath,maskCenter,maskNormal} from '../../src/model/register.js'
import {buildProjection} from '../../src/model/projection.js'

// The illuminator is an illustrative relay. Its exit matches the central
// mask normal, object conjugate and outgoing chief ray of the G3 assembly.
export function buildOptics({illum, mask, projection}, h) {
  const {box, cyl, pipe, group, mat} = h;
  const TAU = 2 * Math.PI;
  const Y = new T.Vector3(0, 1, 0);
  const v = a => new T.Vector3(...a);
  const points = upstreamPath();
  const names = ['中间焦点', '转向镜', '视场分面镜', '光瞳分面镜', '反射式掩模',
    'M1', 'M2', 'M3', 'M4', 'M5', 'M6', '晶圆面'];
  const alloy = mat(0xc2cdd5, .69, .32);
  const ivory = mat(0xe3eaf0, .42, .34);
  const dark = mat(0x253747, .54, .38);
  const steel = mat(0x617a8d, .72, .28);
  const black = mat(0x0f202e, .28, .44);
  const copper = mat(0xc77841, .67, .32);
  const gold = mat(0xedb965, .74, .26);
  const cobalt = mat(0x2058a0, .46, .25);
  const mirror = mat(0x91bad6, .72, .105);
  const facets = [mirror, mat(0x74a2c6, .65, .14), mat(0xbed9eb, .7, .13)];

  // Profiles are turned about +Y. Radial steps form rims and recessed channels.
  function turned(parent, material, profile, angle=0, span=TAU, steps=48) {
    const shape = new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)), steps, angle, span);
    shape.normalizeNormals();
    const mesh = new T.Mesh(shape, material);
    parent.add(mesh);
    return mesh;
  }
  function washer(parent, material, r, width, y, thickness, angle, span, steps) {
    const a = y - thickness / 2, b = y + thickness / 2, ir = r - width;
    const lip = Math.min(width,thickness)*.16;
    return turned(parent, material, [
      [r,a+lip],[r,b-lip],[r-lip,b],[ir+lip,b],[ir,b-lip],
      [ir,a+lip],[ir+lip,a],[r-lip,a],[r,a+lip]
    ], angle, span, steps);
  }
  function strut(parent, material, start, end, radius, sides=12) {
    const a = v(start), b = v(end), mid = a.clone().lerp(b,.5);
    const s = cyl(parent, material, ...mid.toArray(), radius, a.distanceTo(b), sides);
    s.quaternion.setFromUnitVectors(Y, b.sub(a).normalize());
    return s;
  }
  function head(parent, x, y, z, radius) {
    cyl(parent, steel, x,y,z, radius, .009, 10);
    cyl(parent, black, x,y+.005,z, radius*.5, .004, 6);
  }
  function seat(parent, i) {
    const p = v(points[i]);
    // The local +Y axis bisects the arms of the reflected chief ray.
    const n = v(points[i-1]).sub(p).normalize().add(v(points[i+1]).sub(p).normalize()).normalize();
    const node = group(parent, ...points[i]);
    node.name = names[i];
    node.quaternion.setFromUnitVectors(Y,n);
    return node;
  }
  function mirrorCell(node, radius, thickness, mode) {
    const r=radius, d=thickness;
    const clear = .765*r;
    // Substrate, backing ring and three kinematic support positions.
    cyl(node, dark, 0, -d*.54, 0, r*.83,d*.77,48);
    cyl(node, alloy, 0, -d*.82, 0, r*.89,d*.12,48);
    cyl(node, steel, 0, -d*.975, 0, r*.69,d*.13,48, r*.77);
    cyl(node, dark, 0, -d*1.07, 0, r*.48,d*.075,36);
    cyl(node, alloy, 0, -d*1.13, 0, r*.29,d*.07,32);
    washer(node,gold, r*.415,r*.024, -d*1.115,d*.055);
    turned(node,alloy,[
      [.79*r,-.57*d],[.97*r,-.57*d],[.99*r,-.53*d],[.99*r,-.35*d],
      [.93*r,-.35*d],[.93*r,-.24*d],[.89*r,-.19*d],[.89*r,-.11*d],
      [.86*r,-.08*d],[.79*r,-.08*d],[.79*r,-.57*d]
    ]);
    washer(node,steel,.971*r,.069*r,-.305*d,.075*d);
    washer(node,gold,.852*r,.031*r,-.063*d,.037*d);
    washer(node,copper,.84*r,.032*r,-.633*d,.05*d);
    if (mode==='field' || mode==='pupil') {
      cyl(node, black,0,-.039,0,clear+.01,.045,40);
      const w = clear * (mode==='field' ? .21 : .245);
      const t = clear * (mode==='field' ? .105 : .245);
      for(let i=-5;i<=5;i++) for(let j=-9;j<=9;j++) {
        const x=i*w, z=j*t;
        if(Math.hypot(Math.abs(x)+w*.47,Math.abs(z)+t*.47)>clear) continue;
        const tile=box(node,facets[(i+j+18)%3],x,-.009,z,w*.95,.018,t*.92);
        tile.rotation.set(j*.011,0,-i*.012);
      }
    } else {
      const section=[];
      // Small sag accentuates the curvature and leaves the centre on the path.
      for(let j=10;j>=0;j--) {
        const q=j/10;
        section.push([clear*q, -.035*r*q*q]);
      }
      turned(node, mirror,section);
      cyl(node,steel,0,-.085*d-.018*r,0,clear,.17*d-.036*r,48);
    }
    for (let k=0;k<12;k++) {
      const a = TAU*k/12, rail=group(node);
      rail.rotation.y=a;
      head(rail,0,-.34*d,r*.949,.012);
      if(k%4) continue;
      box(rail,steel,0,-.67*d,.846*r,.246*r,.204*d,.27*r);
      cyl(rail,ivory,0,-.754*d,.915*r,.081*r,.36*d,12);
      cyl(rail,copper,0,-.865*d,.915*r,.092*r,.095*d,12);
      box(rail,alloy,0,-.934*d,r*.555,.119*r,.143*d,.56*r);
      cyl(rail,black,0,-1.045*d,.62*r,.04*r,.035*d,8);
    }
    washer(node, steel,.872*r,.054*r,-.754*d,.049*d);
  }

  // Illumination train: fold mirror and two independently faceted surfaces.
  const bank=group(illum);
  bank.name='照明镜架';
  for (const x of [-1.89,-.69]) {
    box(bank,steel,x,4.108,-.95,.126,2.46,.153,.016);
    box(bank,alloy,x,4.122,-.858,.062,2.39,.035);
    for(const y of [3.015,4.35,5.235]) {
      box(bank,ivory,x,y,-.943,.187,.148,.22,.014);
      strut(bank,dark,[x,y,-.841],[x,y,-.81],.038,8);
    }
  }
  for (const y of [2.935,4.35,5.255]) {
    box(bank,alloy,-1.294,y,-1.012,1.368,.114,.159,.012);
  }
  strut(bank,steel,[-1.87,3.02,-1.075],[-.69,4.36,-1.075],.038);
  strut(bank,steel,[-1.87,5.23,-1.075],[-.69,4.34,-1.075],.038);
  for(const [i,r,d,mode] of [[1,.233,.166,'fold'],[2,.354,.186,'field'],[3,.125,.113,'pupil']]) {
    const node = seat(illum,i);
    mirrorCell(node,r,d,mode);
    const foot = v([0,-1.16*d,0]).applyQuaternion(node.quaternion).add(node.position);
    const [x,y,z] = foot.toArray();
    strut(bank,alloy,[x,y,z],[x,y,-.98],i===3?.024:.051,16);
    strut(bank,dark,[x,y,z-.04],[x,y,z-.18],i===3?.029:.065);
    box(bank,steel,x,y,-.95,.16,.147,.18,.012);
    const near=x<-1.29?-1.89:-.69;
    strut(bank,alloy,[x,y,-.948],[near,y,-.948],.046);
    box(bank,steel,near,y,-.948,.147,.115,.166,.009);
  }
  for(let i=0;i<3;i++) {
    const x=-1.956+i*.041;
    pipe(bank,[copper,dark,steel][i],[[x,3.1,-.82],[x,3.26,-.55],[x,4.84,-.56],
      [x,5.19,-.48],[-1.69,5.283,-.34]],.016);
  }
  // The opening is kept clear in both oblique top view and optical section.
  box(bank,dark,-1.713,3.631,-.751,.29,.538,.263,.025);
  box(bank,alloy,-1.713,3.63,-.606,.255,.489,.035);
  for(let i=0;i<7;i++) box(bank,steel,-1.713,3.49+.048*i,-.582,.185,.018,.012);
  box(bank,cobalt,-1.713,3.836,-.579,.155,.04,.016);

  // Reflective reticle, patterned side down. The exposed upper housing carries
  // longitudinal guideways and a transverse chuck with flex-cable return.
  const carriage=group(mask,...maskCenter);
  carriage.rotation.z=Math.atan2(-maskNormal[0],maskNormal[1]);
  carriage.name='反射式掩模与吸盘';
  box(carriage,mirror,0,.018,0,.94,.036,.856,.009);
  box(carriage,black,0,.067,0,1.152,.062,1.033,.018);
  box(carriage,alloy,0,.149,0,1.43,.104,1.43,.029);
  box(carriage,steel,0,.238,0,1.331,.079,1.265,.018);
  box(carriage,ivory,0,.305,0,1.235,.077,1.204,.022);
  box(carriage,dark,0,.354,0,.953,.036,.926,.019);
  box(carriage,steel,0,.376,0,.809,.038,.782,.015);
  for(let i=0;i<9;i++) box(carriage,black,0,.397,-.3+i*.075,.61,.009,.021);
  for(const side of [-1,1]) {
    box(carriage,gold,side*.411,-.002,0,.016,.004,.784);
    box(carriage,gold,0,-.002,side*.388,.829,.004,.016);
    box(carriage,alloy,0,.311,side*.647,1.49,.2,.148,.012);
    for (let t=-3;t<=3;t++) head(carriage,t*.21,.414,side*.647,.025);
  }
  for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++) {
    const x=i*.11, z=j*.104;
    box(carriage,dark,x,-.001,z,.088,.002,.083);
    box(carriage,gold,x-.012,-.0022,z-.009,.042,.001,.041);
    box(carriage,mirror,x+.023,-.0022,z+.014,.015,.001,.031);
  }
  for(const side of [-1,1]) {
    const z=side*.827;
    box(mask,steel,0,5.88,z,3.847,.21,.241,.025);
    box(mask,alloy,0,6.003,z,3.77,.042,.21,.009);
    box(mask,black,0,5.918,z+side*.122,3.672,.061,.014);
    box(mask,gold,0,5.918,z+side*.134,3.613,.018,.013);
    for(const x of [-1.799,-.895,.258,1.799]) {
      box(mask,ivory,x,5.91,z,.238,.307,.318,.02);
      head(mask,x,6.065,z,.041);
    }
    for(let j=0;j<13;j++) {
      box(mask,steel,.559+.083*j,5.893,z-side*.174,.042,.126,.075);
    }
  }
  for(const x of [-1.8,1.8]) {
    box(mask,alloy,x,5.822,0,.202,.165,1.446,.018);
    box(mask,dark,x,5.954,0,.143,.113,1.34,.012);
  }
  for(let j=0;j<3;j++) {
    const dz=j*.075;
    pipe(mask,[black,copper,black][j],[[.25,5.855,-.13+dz],[.55,5.935,-.13+dz],
      [1.268,5.931,-.13+dz],[1.48,5.986,-.235+dz],[1.666,5.966,-.423+dz],
      [1.765,5.941,-.436+dz]],.026);
  }

  const projectionRig=buildProjection(projection,h);
  return {points,names,projectionRig};
}
