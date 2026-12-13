import * as T from 'three'
import * as h from './geo.js'
import {buildSource} from './source.js'
import {buildOptics} from './optics.js'
import {MM} from '../../src/model/register.js'
const {mat,group,box,cyl,ring,pipe,mesh,canvasTex}=h
const ice=mat(0xcbd1d5,.12,.38),pearl=mat(0xdadddd,.095,.41),cloud=mat(0xa1acb5,.29,.37),
  anod=mat(0x8597ab,.73,.31),nickel=mat(0xd5d9dd,.84,.23),slate=mat(0x4b5d72,.68,.32),
  iron=mat(0x222e3d,.52,.38),rubber=mat(0x121c2b,.12,.52),blue=mat(0x1256ba,.46,.29),
  teal=mat(0x07486a,.55,.17),brass=mat(0xd39849,.69,.28),yellow=mat(0xffbe24,.32,.35),
  led=new T.MeshStandardMaterial({color:0x0b9764,emissive:0x15c583,emissiveIntensity:.52,roughness:.22}), red=mat(0xac2118,.17,.28)
const H=Math.PI/2
const waferRadius=150*MM, waferThickness=.775*MM
function assembly(p,name){
  const g=group(p)
  g.name=name
  return g
}
function front(p,m,x,y,z,r,l,n=16){let part=cyl(p,m,x,y,z,r,l,n);part.rotation.x=H;return part}
function fasteners(p,x,y,z,dx,dy,size=.022){
  for(let i of [-1,1])for(let j of [-1,1]){
    front(p,slate,x+i*dx,y+j*dy,z,size,.014,12)
    front(p,nickel,x+i*dx,y+j*dy,z+.009,size*.64,.008,6)
  }
}
// Louvered intake: a continuous dark filter is set behind the folded lips.
// Slats share geometry and are batched with the surrounding service panel.
function bars(p,x,y,z,w,n,side=false){
  const g=group(p,x,y,z),pitch=.041,l=n*pitch
  if(side)g.rotation.y=x<0?-H:H
  box(g,cloud,0,0,-.002,w+.048,l+.037,.018,.008)
  box(g,iron,0,0,.007,w+.012,l+.005,.01)
  for(let i=0;i<n;i++){
    const yy=pitch*(i-(n-1)*.5)
    box(g,ice,0,yy+.007,.017,w,.016,.032).rotation.x=-.33
  }
  if(w>.7){
    for(const s of [-1,1])box(g,cloud,s*w*.319,0,.015,.012,l,.024)
  }
}
function latch(p,x,y,z,ry=0){
  const g=group(p,x,y,z)
  g.rotation.y=ry
  box(g,anod,0,0,.002,.1,.36,.017,.008)
  box(g,rubber,0,0,.011,.078,.328,.016,.008)
  box(g,slate,0,.017,.024,.043,.226,.029,.014)
  box(g,nickel,.001,.031,.039,.028,.163,.006,.003)
  front(g,anod,0,-.129,.026,.021,.017)
  box(g,iron,0,-.129,.036,.004,.024,.003)
}
const labels={}
function plate(p,x,y,z,w,main,sub='',ry=0,light=false){
  const stamp=main+sub+light
  if(!labels[stamp]){
    const map=canvasTex(512,146,(c,W,L)=>{
      c.fillStyle=light?'#e8edf1':'#142637';c.fillRect(0,0,W,L)
      c.fillStyle='#1964db';c.fillRect(0,0,15,L)
      c.fillStyle=light?'#273444':'#f3f8ff';c.font='700 62px Arial'
      c.fillText(main,38,sub?73:95,451)
      c.fillStyle=light?'#374865':'#bed1e9';c.font='500 31px Consolas';c.fillText(sub,39,119,450)
    })
    labels[stamp]=new T.MeshBasicMaterial({map})
  }
  const b=mesh(p,labels[stamp],x,y,z,new T.PlaneGeometry(w,w*146/512));b.rotation.y=ry
}
function cabinet(p,x,y,z,w,l,d,side=false,door=1,intake=true){
  const f=z+d/2
  box(p,slate,x,y,z,w-.011,l-.024,d-.034,.017)
  box(p,ice,x,y,z-.013,w-.018,l-.03,d-.029,.014)
  box(p,pearl,x,y,f-.017,w-.031,l-.053,.053,.011)
  if(l>1) {
    if(door){
      latch(p,x+door*(w*.5-.128),y-.091,f+.011)
      for(const k of [-1,1]){
        const hx=x-door*(w*.5-.036),hy=y+k*(l*.5-.61)
        box(p,cloud,hx,hy,f+.014,.034,.211,.022,.008)
        cyl(p,anod,hx,hy,f+.026,.014,.131,10)
      }
    }else fasteners(p,x,y,f+.012,w*.5-.099,l*.5-.14,.018)
    if(!side&&intake)bars(p,x,y-l*.5+.423,f+.014,w*.675,5)
  }
  if(side){
    const edge=x+w*.5
    for(let i=0;i<3;i++){
      const zz=z+d*((i+.5)/3-.5)
      box(p,cloud,edge,y,zz,.02,l-.12,d/3-.024,.008)
      box(p,ice,edge+.018,y,zz,.028,l-.16,d/3-.052,.01)
      bars(p,edge+.036,y-l*.36,zz,d/3*.68,9,true)
      latch(p,edge+.032,y-.091,zz+(i===1?1:-1)*(d/6-.129),H)
      if(i!==1)bars(p,edge+.036,y+l*.39,zz,d/3*.68,4,true)
    }
  }
}
function structure(p){
  const floor=group(p)
  for(const x of [-5.38,-2.8,1.3,5.18])for(const z of [-1.78,1.78]){
    cyl(floor,rubber,x,.052,z,.235,.10)
    cyl(floor,nickel,x,.13,z,.18,.125)
    cyl(floor,iron,x,.20,z,.265,.115)
    for(let j=0;j<3;j++)ring(floor,anod,x,.116+j*.029,z,.169,.012)
    box(floor,slate,x,.264,z,.68,.055,.61,.02)
  }
  for(const [x,w] of [[-4.03,4.08],[.08,4.06],[4.05,3.81]]){
    box(p,iron,x,.31,0,w,.13,4.38,.045)
    box(p,anod,x,.425,0,w,.176,4.35,.035)
    box(p,ice,x,.445,2.19,w-.04,.15,.065,.015)
    // The laser-turn base plates sit lower than the cabinet plinths.
    const baseTop=x<0?.55:.581
    box(p,nickel,x,(.509+baseTop)/2,0,w-.045,baseTop-.509,4.32,.015)
    for(let i=0;i<7;i++){
      let a=x+w*(i-3)/8
      front(p,iron,a,.436,2.23,.03,.015,12)
      front(p,anod,a,.436,2.24,.017,.012,6)
    }
  }
  for(const x of [-2.115,2.115])for(const z of [-1.82,1.8]){
    box(p,slate,x,.98,z,.189,.81,.26,.032)
    for(const y of [.64,1.29])box(p,anod,x,y,z,.238,.12,.413,.026)
    if(z>0)continue
    box(p,anod,x,3.69,z,.245,5.23,.26,.022)
    for(let i=-1;i<2;i++)box(p,slate,x+i*.063,3.8,z+.13,.021,4.8,.016)
    for(const y of [1.58,3.62,5.45,6.1])box(p,ice,x,y,z,.32,.18,.35,.03)
  }
  for(const y of [1.21,3.63,5.42,6.2])box(p,anod,0,y,-1.86,4.09,.144,.18,.025)
  // Support the collector saddle on the deck while keeping the folded
  // CO2 beam line clear under the front flange.
  box(p,anod,-4.119,.566,-1.848,3.508,.032,.462,.009)
  for(const x of [-5.65,-5.15])cyl(p,slate,x,.566,1.49,.223,.032,32)
  for(const s of [-1,1]){
    const z=s*1.229
    box(p,anod,-4.145,.895,z,.392,.472,.14,.012)
    box(p,slate,-4.145,.613,z+s*.024,.57,.126,.159,.015)
    for(const k of [-1,1])cyl(p,nickel,-4.145+k*.237,.689,z,.026,.029,6)
  }
  for(const x of [-.298,1.306]){
    box(p,slate,x,3.621,-1.584,.125,.103,.403,.01)
    front(p,anod,x,3.621,-1.481,.073,.064)
    box(p,slate,x,5.423,-1.565,.105,.116,.42,.016)
    front(p,nickel,x,5.423,-1.382,.064,.051)
  }
  for(const x of [-1.799,1.799]){
    box(p,slate,x,6.086,-1.771,.152,.219,.19,.015)
    box(p,anod,x,5.978,-1.345,.168,.117,.918,.012)
    for(const j of [-1,1])cyl(p,slate,x,6.044,-1.341+j*.304,.026,.019,6)
  }
  box(p,slate,-1.25,5.345,-1.451,.11,.091,.723,.007)
  box(p,anod,-1.25,5.274,-1.165,.18,.153,.146,.014)
  for(const i of [-1,1]){
    pipe(p,slate,[[i*1.965,.6,-2.06],[i*1.96,2.4,-2.06],[i*1.95,4.9,-2.06],[i*1.96,5.53,-2.03],[i*1.64,5.68,-1.87]],.048)
    for(let j=0;j<2;j++)box(p,iron,i*(5.5-j*.31),i<0?.5477:.5795,-.03,.082,.005,4.2)
  }
}
function services(root){
  const p=assembly(root,'source-services')
  for(let i=0;i<3;i++){
    let x=-5.31+i*1.19
    cabinet(p,x,3,-1.848,1.175,4.82,.552,false,i===1?-1:1)
    box(p,slate,x,.595,-1.848,1.135,.024,.468,.009)
    box(p,slate,x,5.446,-1.85,1.08,.082,.493,.03)
    bars(p,x,4.91,-1.55,.83,6)
    if(i===0)plate(p,x,4.34,-1.55,.69,'EUV','SOURCE  /  01')
    for(let j=0;j<3;j++){
      cyl(p,iron,x+(j-1)*.29,5.537,-1.8,.119,.153,12)
      cyl(p,nickel,x+(j-1)*.29,5.63,-1.8,.083,.049,20)
    }
  }
  // Return the supply runs to the source-side header. Each loop starts on
  // a real deck union and seats in a gland instead of ending in mid-air.
  box(p,slate,-4.48,4.51,-.84,2.63,.238,.236,.032)
  for(const x of [-5.41,-4.66,-3.28]){
    box(p,anod,x,4.51,-1.19,.099,.136,.697,.015)
    box(p,slate,x,4.51,-1.54,.235,.253,.052,.011)
  }
  for(let i=0;i<7;i++){
    const x=-5.31+Math.floor(i/3)*1.19+(i%3-1)*.29
    const y=5.9+i*.022
    pipe(p,[anod,nickel,blue,slate,nickel,slate,blue][i],[[x,5.64,-1.8],[x,y-.12,-1.8],[x,y,-1.67],[x,y,-.99],[x,y-.14,-.84],[x,4.89,-.84],[x,4.685,-.84]],.046)
    cyl(p,iron,x,4.67,-.84,.081,.087,6)
    cyl(p,nickel,x,4.73,-.84,.062,.048,16)
    front(p,brass,x,4.51,-.711,.048,.051,8)
  }
  cooling(assembly(root,'rear-cooling'))
  for(const x of [-5.65,-5.15]){
    cyl(p,iron,x,.613,1.49,.22,.06,32)
    cyl(p,slate,x,1.18,1.49,.205,1.1)
    for(let i=0;i<7;i++)cyl(p,anod,x,.83+i*.092,1.49,.22,.041)
    cyl(p,nickel,x,1.77,1.49,.19,.1)
    pipe(p,nickel,[[x,1.79,1.49],[x,2.082,1.49],[x,2.2,1.426],[x,2.204,1.271]],.073)
    front(p,anod,x,2.204,1.294,.095,.073,18)
  }
  box(p,slate,-5.461,2.204,1.14,.881,.262,.241,.036)
  pipe(p,nickel,[[-5.822,2.204,1.069],[-5.853,2.204,.89],[-5.853,2.204,-1.357],[-5.824,2.204,-1.508]],.068)
  front(p,slate,-5.824,2.204,-1.52,.106,.087,12)
  box(p,nickel,-5.824,2.204,-1.557,.254,.281,.039,.012)
}
function cooling(p){
  // All lines stay behind the transfer envelope. The two vessels each
  // terminate at a top return header and a pair of front service unions.
  const z=-1.694, xs=[2.693,3.436]
  for(const [j,x] of xs.entries()){
    box(p,slate,x,.638,z,.7,.113,.726,.021)
    cyl(p,nickel,x,.739,z,.336,.094,44)
    cyl(p,iron,x,2.96,z,.306,4.35,52)
    for(let i=0;i<6;i++){
      const y=.904+i*.819
      cyl(p,nickel,x,y,z,.322,.074,44)
      ring(p,slate,x,y+.045,z,.308,.011)
      front(p,anod,x,y,z+.316,.041,.027,10)
    }
    cyl(p,slate,x,5.17,z,.298,.088,44,.229)
    cyl(p,nickel,x,5.246,z,.199,.064,32)
    cyl(p,anod,x,5.33,z,.146,.106,12)
    cyl(p,nickel,x,5.39,z,.131,.04,24)
    pipe(p,nickel,[[x,5.405,z],[x,5.667,z],[x,5.785,z-.11],[x,5.81,-1.966]],.079)
    front(p,slate,x,5.81,-1.968,.112,.067,12)
    box(p,slate,x,4.548,-1.395,.465,.435,.158,.028)
    box(p,anod,x,4.548,-1.302,.436,.39,.049,.009)
    fasteners(p,x,4.548,-1.268,.169,.145,.019)
    plate(p,x,3.855,-1.382,.389,j?'VAC 02':'VAC 01')
    for(const side of [-1,1]){
      const xx=x+side*.098
      const m=j?(side<0?blue:nickel):(side<0?slate:nickel)
      // Front sockets and riser are concentric with both bends.
      front(p,iron,xx,4.55,-1.243,.078,.076,8)
      front(p,nickel,xx,4.55,-1.175,.067,.076,20)
      pipe(p,m,[[xx,.824,-.97],[xx,1.035,-.97],[xx,4.263,-.97],[xx,4.42,-.97],[xx,4.519,-1.015],[xx,4.55,-1.114],[xx,4.55,-1.167]],.043)
      cyl(p,nickel,xx,.869,-.97,.064,.066,16)
      cyl(p,iron,xx,.801,-.97,.081,.087,8)
      for(const y of [1.68,3.296])cyl(p,nickel,xx,y,-.97,.054,.108,18)
    }
    box(p,slate,x,.665,-1.093,.532,.168,.547,.023)
    for(const y of [1.68,3.296]){
      box(p,slate,x,y,-1.216,.128,.121,.353,.014)
      box(p,anod,x,y,-1.051,.462,.14,.056,.008)
      box(p,anod,x,y,-.898,.419,.051,.04,.007)
      for(const s of [-1,1])front(p,nickel,x+.182*s,y,-.974,.023,.189,10)
    }
  }
  box(p,slate,3.064,5.81,-2.062,1.143,.282,.18,.041)
  box(p,anod,3.064,5.81,-2.133,1.293,.364,.062,.021)
  for(const x of [2.481,3.648])fasteners(p,x,5.81,-2.094,.024,.129,.022)
}
function waferSurface(){
  // The decorative reticle artwork is not the scientific 96 nm aerial image.
  // The streets have two contrast scales so they survive mobile mipmapping.
  const tex=canvasTex(1024,1024,(c,w,l)=>{
    c.fillStyle='#102a42';c.fillRect(0,0,w,l)
    for(let i=-32;i<w;i+=64)for(let j=-8;j<l;j+=80){
      c.fillStyle='#7994a9';c.fillRect(i+.4,j+.4,63.2,79.2)
      c.fillStyle='#374e68';c.fillRect(i+2,j+2,60,76)
      c.fillStyle='#557088';c.fillRect(i+3,j+3,58,74)
      c.fillStyle='#24384f'
      c.fillRect(i+5,j+7,23,31);c.fillRect(i+31,j+7,27,31)
      for(let n=0;n<6;n++){
        c.fillStyle=n%2?'#6f849d':'#557189'
        c.fillRect(i+7+n*3.4,j+9,1.8,27)
        c.fillRect(i+33,j+9+n*4.5,23,2)
      }
      c.fillStyle='#b2c9d3'
      c.fillRect(i+5,j+41,53,1);c.fillRect(i+29,j+5,1,36)
      c.fillStyle='#334559';c.fillRect(i+5,j+45,38,27)
      c.fillStyle='#658398'
      for(let n=0;n<7;n++)c.fillRect(i+7+n*5,j+47,3,23)
      c.fillStyle='#af9871';c.fillRect(i+46,j+46,11,13)
      c.fillStyle='#94b2c3';c.fillRect(i+46,j+61,11,9)
      c.fillStyle='#c7bd9e'
      for(let n=0;n<12;n++)c.fillRect(i+5+n*4.6,j+74,2.5,1.3)
    }
    // Slim peripheral exclusion band and a dark alignment notch.
    for(const [r,size,color] of [[509,7,'#6e8495'],[504.5,1.8,'#203344'],[502,1.2,'#b9bcbd']]){
      c.lineWidth=size;c.strokeStyle=color;c.beginPath();c.arc(w/2,l/2,r,0,Math.PI*2);c.stroke()
    }
    c.beginPath();c.fillStyle='#172637'
    c.moveTo(w/2-6,l);c.lineTo(w/2,l-5);c.lineTo(w/2+6,l);c.fill()
  })
  tex.anisotropy=6
  const thickness=canvasTex(512,512,(c,w,l)=>{
    const g=c.createLinearGradient(0,l*.12,w,l*.79)
    g.addColorStop(0,'#161616');g.addColorStop(.46,'#858585');g.addColorStop(1,'#e9e9e9')
    c.fillStyle=g;c.fillRect(0,0,w,l)
    for(let x=-16;x<w;x+=32)for(let y=-4;y<l;y+=40){
      c.fillStyle='rgba(255,255,255,.13)';c.fillRect(x+3,y+3,11,15)
      c.fillStyle='rgba(0,0,0,.13)';c.fillRect(x+16,y+3,13,14)
      c.fillStyle='rgba(0,0,0,.06)';c.fillRect(x+3,y+23,16,12)
    }
  })
  thickness.colorSpace=T.NoColorSpace
  return new T.MeshPhysicalMaterial({
    name:'Patterned silicon · illustrative thin film',map:tex,metalness:.70,roughness:.19,
    clearcoat:.14,clearcoatRoughness:.14,envMapIntensity:.84,
    iridescence:.86,iridescenceIOR:1.5,iridescenceThicknessRange:[201,496],iridescenceThicknessMap:thickness
  })
}
function chip(p,x,y,z,id,film){
  const disc=group(p,x,y,z)
  disc.name=id
  disc.userData={diameter_mm:300,thickness_mm:.775,topOrigin:true,axis:[0,1,0]}
  // Leave the top open. The separate optical face closes the cylinder at
  // its actual surface, without a second coplanar cap or an artificial gap.
  const segments=128, body=new T.CylinderGeometry(1,1,1,segments)
  const indices=body.index.array, side=body.groups[0], base=body.groups[2]
  body.setIndex([...indices.subarray(side.start,side.start+side.count),
    ...indices.subarray(base.start,base.start+base.count)])
  body.clearGroups()
  const rim=mesh(disc,mat(0x8296a8,.78,.24),0,-waferThickness/2,0,body)
  rim.scale.set(waferRadius,waferThickness,waferRadius)
  rim.name='wafer-substrate'
  rim.userData.dynamic=true
  const surface=mesh(disc,film,0,0,0,new T.CircleGeometry(waferRadius,segments))
  surface.rotation.x=-H
  surface.name='wafer-face'
  surface.userData.dynamic=true
  return disc
}
function chuck(t,film,exposure){
  const top=1.30, contact=top-waferThickness, R=waferRadius
  // The central ceramic land alone touches the lower face. The concentric
  // guard and service fittings are set back from the wafer edge.
  const layer=(material,r,bottom,upper,finish=r)=>{
    const o=cyl(t,material,0,(bottom+upper)/2,0,r,upper-bottom,96,finish)
    return o
  }
  layer(slate,R+65*MM,1.151,1.191,R+62*MM)
  layer(iron,R+60*MM,1.190,1.206)
  layer(anod,R+59*MM,1.205,1.222,R+57*MM)
  layer(nickel,R+51*MM,1.221,1.242,R+48*MM)
  layer(iron,R+43*MM,1.241,1.251)
  layer(slate,R+40*MM,1.25,1.274,R+37*MM)
  layer(ice,R+24*MM,1.273,contact-4.2*MM,R+21*MM)
  layer(iron,R+9*MM,contact-4.25*MM,contact-1.55*MM,R+7.5*MM)
  layer(mat(0x607580,.46,.38),R-1.2*MM,contact-1.6*MM,contact)
  ring(t,nickel,0,contact-2.5*MM,0,R+6.5*MM,1.1*MM)
  ring(t,teal,0,1.242,0,R+46*MM,1.35*MM)
  ring(t,iron,0,1.274,0,R+25*MM,1.0*MM)
  for(let j=0;j<24;j++){
    const phi=j*Math.PI/12, r=R+31*MM, x=r*Math.cos(phi), z=r*Math.sin(phi)
    cyl(t,anod,x,1.275,z,3.65*MM,1.25*MM,12)
    cyl(t,rubber,x,1.2768,z,1.82*MM,.54*MM,6)
    if(j%3===0) {
      const mount=group(t,(R+54*MM)*Math.cos(phi),1.199,(R+54*MM)*Math.sin(phi))
      mount.rotation.y=-phi
      box(mount,slate,0,0,0,.107,.082,.16,.01)
      box(mount,nickel,0,.041,0,.095,.009,.149,.004)
      for(const s of [-1,1])cyl(mount,iron,.011,.049,s*.047,.012,.007,8)
    }
  }
  // Reference scales remain on the stationary ceramic surround.
  for(const s of [-1,1]){
    const rail=group(t,s*.625,1.173,0)
    box(rail,anod,0,0,0,.084,.045,.72,.008)
    box(rail,rubber,0,.025,0,.065,.009,.657,.003)
    box(rail,nickel,0,.03,0,.052,.003,.637)
    for(let j=-7;j<=7;j++)box(rail,slate,.008,.032,j*.041,.034,.0016,.003)
  }
  const disc=chip(t,0,top,0,exposure?'exposure-wafer':'metrology-wafer',film)
  disc.userData.contact_mm=148.8
}
function stage(root,film){
  const p=assembly(root,'stage-base')
  box(p,slate,.02,.704,.08,3.9,.24,3.91,.07)
  box(p,iron,.02,.84,.06,3.89,.1,3.89,.044)
  for(let i=0;i<13;i++){
    box(p,anod,.035,.898,-1.76+i*.30,3.81,.036,.273,.006)
    box(p,iron,.035,.919,-1.76+i*.30,3.74,.011,.023)
  }
  for(let i of [-1,1]){
    box(p,nickel,.02,.955,i*1.86,3.87,.136,.156,.027)
    box(p,iron,.02,1.03,i*1.86,3.82,.012,.038)
  }
  for(const [x,z] of [[.58,0],[-1.115,.89]]){
    const t=group(assembly(root,x>0?'exposure-chuck':'metrology-chuck'),x,0,z)
    box(t,slate,0,.971,0,1.582,.084,1.545,.035)
    box(t,ice,0,1.057,0,1.528,.131,1.498,.045)
    box(t,anod,0,1.136,0,1.492,.031,1.442,.01)
    for(const i of [-1,1])for(const j of [-1,1]){
      const a=i*.626,b=j*.614
      if(i*j<0){
        box(t,iron,a,1.164,b,.18,.032,.161,.01)
        box(t,ice,a,1.187,b,.156,.018,.135,.007)
        for(const side of [-1,1]){
          box(t,rubber,a+.026*side,1.197,b,.037,.003,.006)
          box(t,rubber,a,1.197,b+.026*side,.006,.003,.037)
        }
        for(let k=-2;k<=2;k++)box(t,slate,a+k*.009,1.197,b+.053,.004,.003,.012)
      }else{
        cyl(t,iron,a,1.16,b,.061,.018,24)
        cyl(t,nickel,a,1.174,b,.049,.017,24)
        cyl(t,rubber,a,1.183,b,.022,.004,6)
      }
    }
    chuck(t,film,x>0)
    // A continuous flush optical reference strip with two end retainers.
    box(t,anod,0,1.063,.748,1.122,.085,.016,.006)
    box(t,iron,0,1.063,.758,1.041,.061,.012,.004)
    box(t,teal,0,1.064,.766,.906,.039,.006)
    box(t,nickel,0,1.079,.770,.899,.004,.003)
    for(const j of [-1,1]){
      front(t,nickel,j*.488,1.065,.766,.021,.012,12)
      front(t,rubber,j*.488,1.065,.773,.009,.004,6)
      for(let q=0;q<8;q++)box(t,cloud,j*(.369+q*.009),1.061,.770,.003,.018,.003)
    }
  }
  const probe=assembly(root,'metrology-head')
  // The cantilever bridge is seated on two uprights behind the measurement
  // table. A dark crosshead and side gussets stay legible against light walls.
  box(probe,slate,-1.238,.963,-.236,1.187,.076,.428,.018)
  box(probe,iron,-1.235,1.477,-.123,1.061,.123,.213,.017)
  for(const [j,x] of [-1.695,-.788].entries()){
    box(probe,anod,x,1.016,-.177,.238,.091,.286,.018)
    box(probe,iron,x,1.291,-.172,.172,.503,.201,.012)
    box(probe,anod,x,1.285,-.069,.105,.446,.026,.006)
    for(const s of [-1,1]){
      box(probe,slate,x+s*.077,1.291,-.063,.021,.436,.021,.004)
      cyl(probe,slate,x+s*.092,1.064,-.086,.014,.018,6)
    }
    box(probe,slate,x,1.497,-.009,.183,.077,.233,.015)
    box(probe,anod,x,1.397,.016,.111,.267,.109,.012).rotation.x=.726
    front(probe,nickel,x,1.456,.136,.027,.021,8)
    const q=x+(j===0?.12:-.12), z=-.361
    pipe(probe,rubber,[[q,.97,z],[q,1.165,z],[q,1.391,z],[q,1.553,-.312],[q,1.606,-.185],[q,1.606,-.083]],.021)
    front(probe,nickel,q,1.606,-.16,.038,.061,10)
    cyl(probe,anod,q,1.019,z,.034,.048,12)
  }
  box(probe,slate,-1.23,1.61,.367,1.138,.161,1.002,.025)
  box(probe,anod,-1.23,1.704,.395,1.082,.046,.878,.012)
  box(probe,iron,-1.224,1.613,.871,1.042,.088,.014,.006)
  box(probe,anod,-1.226,1.614,.879,1.023,.069,.009,.004)
  for(const i of [-1,1])front(probe,iron,-1.226+i*.477,1.614,.887,.015,.01,6)
  box(probe,slate,-1.23,1.729,.052,.911,.009,.116,.004)
  for(let i=-7;i<=7;i++)box(probe,anod,-1.23+i*.054,1.736,.052,.033,.009,.087)
  for(let i=-1;i<=1;i++){
    const x=-1.115+i*.230,z=.765+(i===0?.058:0)
    cyl(probe,iron,x,1.515,z,.103,.038,36)
    cyl(probe,nickel,x,1.469,z,.088,.062,36)
    ring(probe,slate,x,1.482,z,.088,.005)
    cyl(probe,iron,x,1.42,z,.081,.036,32)
    cyl(probe,teal,x,1.402,z,.062,.012,24)
    ring(probe,brass,x,1.442,z,.087,.003)
    cyl(probe,slate,x,1.728,z-.062,.035,.009,20)
    cyl(probe,nickel,x,1.734,z-.062,.029,.006,16)
    cyl(probe,rubber,x,1.737,z-.062,.012,.003,6)
  }
  plate(p,.087,.707,2.037,.80,'TWIN  /  XY','WAFER STAGE',0,true)
}

function handler(root,film){
  const p=assembly(root,'handling-cabinet')
  cabinet(p,5.248,2.878,-.38,1.388,4.60,3.42,true,0)
  cabinet(p,4.189,2.88,-.736,.70,4.6,2.65)
  for(const x of [4.189,5.248])box(p,slate,x,.594,-.543,x<5?.593:1.301,.022,x<5?2.132:2.902,.009)
  box(p,slate,5.235,4.728,1.341,1.332,.019,.014)
  plate(p,5.017,4.931,1.349,.687,'LithoLab','NX    /    13.5 nm',0,true)
  bars(p,5.249,4.502,1.346,.945,4)
  // Recessed operator terminal. Its small display describes the two visible
  // ports rather than reporting simulated process parameters as measured data.
  box(p,cloud,5.23,3.847,1.4,1.142,.807,.177,.047)
  box(p,rubber,5.23,3.847,1.503,1.109,.761,.056,.024)
  const screen=canvasTex(768,474,c=>{
    c.fillStyle='#112232';c.fillRect(0,0,768,474)
    c.fillStyle='#26445c';c.fillRect(0,0,768,79)
    c.fillStyle='#e0e9ee';c.font='bold 35px Arial';c.fillText('WAFER  HANDLING',31,52)
    c.fillStyle='#93b6c6';c.font='27px Arial';c.fillText('DEMO',646,52)
    for(let i=0;i<2;i++){
      const x=31+i*362
      c.fillStyle='#183249';c.fillRect(x,101,341,282)
      c.fillStyle='#cbe6f1';c.font='28px Arial';c.fillText('LP - 0'+(i+1),x+19,147)
      c.fillStyle='#59e4b2';c.fillRect(x+296,122,23,23)
      c.fillStyle='#5b849d';c.fillRect(x+17,168,303,2)
      c.strokeStyle='#79aec4';c.lineWidth=4;c.beginPath();c.arc(x+91,272,58,0,2*Math.PI);c.stroke()
      c.fillStyle='#a1cadb'
      for(let j=0;j<25;j++)c.fillRect(x+187,214+j*4.6,102,2.4)
    }
    c.fillStyle='#398e96';c.fillRect(31,406,174,36)
    c.fillStyle='#355369';c.fillRect(215,406,174,36);c.fillRect(399,406,174,36)
  })
  mesh(p,new T.MeshBasicMaterial({map:screen}),5.23,3.848,1.533,new T.PlaneGeometry(1.014,.629))
  box(p,cloud,5.219,3.162,1.354,1.041,.317,.056,.014)
  for(let i=0;i<3;i++){
    const x=4.838+i*.148
    front(p,iron,x,3.172,1.386,.047,.028)
    front(p,i===0?led:i===1?cloud:blue,x,3.172,1.407,.034,.022)
  }
  front(p,yellow,5.56,3.162,1.395,.117,.05)
  front(p,iron,5.56,3.162,1.44,.055,.055)
  front(p,red,5.56,3.162,1.48,.079,.049,28)
  box(p,slate,4.52,2.91,.83,.144,4.34,.82,.03)
  const amber=new T.MeshPhysicalMaterial({name:'FOUP · amber shell',color:0xb35a13,metalness:0,roughness:.24,
    clearcoat:.81,clearcoatRoughness:.16,transparent:true,opacity:.53,depthWrite:false})
  for(let i=0;i<2;i++)loadPort(assembly(root,'load-port-'+(i+1)),3.65+i*1.476,i+1,amber)
  transferArm(assembly(root,'transfer-arm'),film)
  for(const [x,w,z,d] of [[4.189,.67,-.736,2.591],[5.248,1.327,-.38,3.354]]){
    box(p,anod,x,5.18,z,w,.049,d,.014)
    box(p,ice,x,5.257,z,w-.021,.141,d-.027,.026)
    bars(p,x,5.26,z+d/2-.01,w*.72,2)
  }
  cyl(p,iron,5.64,5.346,.908,.122,.038)
  cyl(p,anod,5.64,5.425,.908,.074,.524)
  for(let j=0;j<3;j++)cyl(p,[led,yellow,red][j],5.64,5.675+j*.142,.908,.102,.134)
  cyl(p,slate,5.64,6.053,.908,.115,.051)
}
// Front-opening pod docked to the load port: the removable face is toward
// the machine. The observer sees the curved, ribbed rear of the housing.
function podShell(p,x,z,amber){
  const tint=mat(0x874117,.08,.28), seal=mat(0x2c3234,.17,.41)
  const outline=(half,front,back,r,inner=0)=>{
    const s=new T.Shape()
    s.moveTo(-half,back);s.lineTo(-half,-front+r)
    s.quadraticCurveTo(-half,-front,-half+r,-front)
    s.lineTo(half-r,-front);s.quadraticCurveTo(half,-front,half,-front+r)
    s.lineTo(half,back)
    if(inner){
      const q=half-inner, f=front-inner
      s.lineTo(q,back);s.lineTo(q,-front+r)
      s.quadraticCurveTo(q,-f,half-r,-f)
      s.lineTo(-half+r,-f);s.quadraticCurveTo(-q,-f,-q,-front+r)
      s.lineTo(-q,back)
    }
    s.closePath()
    return s
  }
  function molded(m,y,hgt,sh,bevel) {
    const geom=new T.ExtrudeGeometry(sh,{depth:hgt,bevelEnabled:!!bevel,
      bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:12})
    geom.rotateX(-H)
    return mesh(p,m,x,y,z,geom)
  }
  // The open U-shaped wall is hollow. End clearances exceed the disc
  // radius, including where the front corners turn into the side walls.
  const outer=outline(.694,.695,.652,.446,.025)
  molded(amber,1.795,.816,outer,.003)
  molded(seal,1.753,.037,outline(.695,.698,.652,.453),.006)
  molded(tint,1.794,.016,outline(.697,.699,.653,.45),.004)
  molded(amber,2.608,.036,outline(.679,.688,.644,.444),.012)
  for(const y of [1.829,2.559,2.596]){
    const band=outline(.701,.702,.651,.453,.018)
    molded(tint,y,.009,band,.002)
  }
  for(const side of [-1,1]){
    // Dock gasket, grip inserts, support rails and anti-warp ribs.
    box(p,seal,x+side*.673,2.22,z-.648,.052,.95,.064,.019)
    box(p,seal,x+side*.691,2.207,z-.026,.04,.693,.239,.011)
    box(p,anod,x+side*.714,2.207,z-.032,.022,.322,.191,.009)
    for(const k of [-1,1])box(p,seal,x+side*.707,2.208+k*.171,z-.026,.041,.045,.322,.011)
    for(const a of [.21,.39,.59,.82,1.07,1.27]){
      const xx=.694-.446*(a/1.57)**2
      const zz=.695-.446*((1.57-a)/1.57)**2
      box(p,tint,x+side*xx,2.208,z+zz,.013,.784,.015,.005)
    }
    box(p,tint,x+side*.218,2.209,z+.696,.034,.797,.026,.011)
    box(p,tint,x+side*.417,2.651,z-.071,.033,.025,.877,.01)
  }
  // Kinematic pickup flange with a cantilevered lip for the overhead vehicle.
  box(p,seal,x,2.664,z,.54,.035,.502,.011)
  box(p,slate,x,2.707,z,.307,.069,.269,.018)
  box(p,seal,x,2.758,z,.508,.051,.474,.023)
  box(p,anod,x,2.787,z,.462,.013,.425,.005)
  for(const a of [-1,1])for(const b of [-1,1])cyl(p,rubber,x+.182*a,2.796,z+.154*b,.018,.007,12)
}
function loadPort(p,x,n,amber){
  const dockZ=2.103, shellScale=(waferRadius+12*MM)/.658
  const z=1.456+.652*shellScale
  box(p,slate,x,1.01,1.786,1.41,.858,.748,.05)
  box(p,ice,x,.99,1.986,1.36,.769,.463,.04)
  bars(p,x,.928,2.226,.95,5)
  box(p,anod,x,1.463,2.123,1.415,.108,1.426,.034)
  box(p,iron,x,1.55,dockZ,1.373,.08,1.366,.021)
  box(p,cloud,x,1.6685,1.941,1.072,.157,1.001,.03)
  box(p,slate,x,2.151,1.415,1.387,1.167,.047,.019)
  box(p,iron,x,2.185,1.437,1.31,1.02,.012,.006)
  const pod=group(p,x,0,z)
  pod.scale.set(shellScale,1,shellScale)
  podShell(pod,0,0,amber)
  const silicon=mat(0x2d3942,.61,.265)
  silicon.name='FOUP · stored wafers'
  const count=25, pitch=10*MM, y0=1.865
  const root=waferRadius+10*MM, fingerInner=waferRadius-9*MM, fingerOuter=root+1.5*MM
  const shelf=1.82*MM, offset=25*MM
  p.userData.slots={count,pitch_mm:10,diameter_mm:300,thickness_mm:.775,x,z,y0}
  for(const side of [-1,1]){
    box(p,iron,x+side*root,2.187,z,5.9*MM,.753,87*MM,.004)
    for(const s of [-1,1]){
      box(p,anod,x+side*(root-2.2*MM),2.187,z+s*offset,2*MM,.734,23*MM)
    }
  }
  for(let j=0;j<count;j++){
    const y=y0+j*pitch
    cyl(p,silicon,x,y,z,waferRadius,waferThickness,72)
    // Four small shelves meet each stored wafer at its lower surface.
    for(const side of [-1,1])for(const s of [-1,1]){
      box(p,slate,x+side*(fingerInner+fingerOuter)/2,y-(waferThickness+shelf)/2,
        z+s*offset,fingerOuter-fingerInner,shelf,20*MM)
    }
  }
  box(p,iron,x,1.672,2.451,.532,.113,.019,.006)
  plate(p,x,1.672,2.463,.358,'LP – 0'+n,'')
  for(let k=0;k<3;k++)front(p,k===0?led:anod,x+.146+.043*k,1.673,2.463,.012,.014,12)
}
function transferArm(p,film){
  const pivot=[3.33,-.364],elbow=[3.529,.838],wrist=[3.095,.3]
  const [x,z]=pivot
  box(p,slate,x,.633,z,.879,.101,.886,.042)
  for(const a of [-1,1])for(const b of [-1,1])cyl(p,nickel,x+.367*a,.691,z+.365*b,.037,.031,6)
  cyl(p,iron,x,1.323,z,.382,1.289)
  for(let i=0;i<6;i++)cyl(p,i%2?slate:nickel,x,1.13+i*.126,z,.4,.104)
  cyl(p,nickel,x,2.104,z,.314,.375)
  ring(p,slate,x,2.14,z,.309,.011)
  ring(p,anod,x,2.215,z,.311,.012)
  function arm(a,b,y,width){
    const [x,z]=a,[X,Z]=b, dx=X-x,dz=Z-z,l=Math.hypot(dx,dz),g=group(p,x,y,z)
    g.rotation.y=-Math.atan2(dz,dx)
    box(g,ice,l/2,0,0,l,.175,width,.042)
    box(g,slate,l/2,.086,0,l*.74,.011,width*.543,.005)
    box(g,anod,l/2,.094,0,l*.718,.008,width*.489,.004)
    for(const s of [-1,1]){
      box(g,anod,l/2,-.021,s*width*.499,l*.681,.014,.009,.004)
      const z=width*.364*s
      for(const x of [l*.21,l*.77]){
        cyl(g,nickel,x,.087,z,.016,.009,16)
        cyl(g,iron,x,.092,z,.009,.002,6)
      }
    }
    cyl(g,slate,0,0,0,width*.545,.203)
    ring(g,anod,0,-.063,0,width*.542,.007)
    ring(g,iron,0,.068,0,width*.539,.007)
    cyl(g,nickel,0,.119,0,width*.46,.041)
    cyl(g,iron,0,.141,0,width*.329,.016,40)
    cyl(g,anod,0,.148,0,width*.283,.014,40)
    ring(g,nickel,0,.154,0,width*.222,.004)
    for(let j=0;j<8;j++){
      const phi=j*Math.PI/4,q=width*.391
      cyl(g,slate,Math.cos(phi)*q,.143,Math.sin(phi)*q,.013,.009,10)
      cyl(g,rubber,Math.cos(phi)*q,.148,Math.sin(phi)*q,.006,.004,6)
    }
    cyl(g,slate,l,0,0,width*.46,.168)
  }
  arm(pivot,elbow,2.39,.455)
  cyl(p,iron,elbow[0],2.495,elbow[1],.154,.061)
  arm(elbow,wrist,2.61,.347)
  cyl(p,anod,wrist[0],2.708,wrist[1],.142,.058)
  cyl(p,nickel,wrist[0],2.742,wrist[1],.127,.024)
  ring(p,iron,wrist[0],2.701,wrist[1],.142,.006)
  ring(p,slate,wrist[0],2.748,wrist[1],.125,.004)
  for(const a of [-1,1]){
    cyl(p,iron,wrist[0]+.018,2.759,wrist[1]+a*.093,.015,.011,12)
    cyl(p,nickel,wrist[0]+.018,2.765,wrist[1]+a*.093,.008,.004,6)
  }
  pipe(p,slate,[[3.154,2.752,.304],[3.197,2.736,.315],[3.206,2.715,.355],[3.261,2.714,.461],[3.377,2.707,.657],[3.406,2.682,.739]],.013)
  // The two fork tines are below the wafer. Only the four independent
  // PEEK-like end pads touch the lower face of the 300 mm teaching sample.
  const cx=2.34,cy=2.82,cz=.3,contact=cy-waferThickness
  const padX=[-.53*waferRadius,.55*waferRadius], padZ=.42*waferRadius
  const shoulder=2.877, tip=cx-.75*waferRadius
  box(p,slate,2.991,2.753,cz,.305,.044,.142,.018)
  box(p,nickel,shoulder,2.755,cz,.103,.044,2*padZ+.074,.017)
  for(const k of [-1,1]){
    const fz=cz+k*padZ
    box(p,anod,(tip+shoulder)/2,2.755,fz,shoulder-tip,.044,.062,.014)
    box(p,slate,(tip+shoulder)/2,2.74,fz,shoulder-tip-.064,.019,.052,.007)
    for(const dx of padX){
      const collar=contact-3.4*MM
      cyl(p,slate,cx+dx,(2.777+collar)/2,fz,10*MM,collar-2.777,24)
      ring(p,brass,cx+dx,collar-1.5*MM,fz,9.8*MM,.85*MM)
      cyl(p,rubber,cx+dx,(collar+contact)/2,fz,8*MM,contact-collar,24)
    }
    cyl(p,nickel,shoulder,2.782,fz,.021,.012,6)
    cyl(p,rubber,shoulder,2.789,fz,.011,.003,6)
  }
  const wafer=chip(p,cx,cy,cz,'transfer-wafer',film)
  wafer.userData.padCenters_mm=padX.flatMap(dx=>[-1,1].map(s=>[dx/MM,s*padZ/MM]))
}
function housing(p){
  // Cabinet widths follow the equipment behind the skin, with independently
  // removable roof filters and paired service doors on the front.
  for(let k=0;k<3;k++){
    const x=-4.214+4.167*k
    box(p,slate,x,6.376,-.06,4.148,.132,4.387,.015)
    box(p,ice,x,6.448,-.057,4.129,.149,4.319,.027)
    box(p,cloud,x,3.44,-2.247,4.131,5.81,.145,.017)
    const width=k===1?2.261:1.442
    const covers=k===1?[0]:[-.891,.891]
    for(const q of covers){
      const m=x+q
      box(p,anod,m,6.528,-.678,width+.077,.039,1.846,.018)
      box(p,pearl,m,6.571,-.678,width,.087,1.762,.024)
      const g=group(p,m,6.618,-.898)
      g.rotation.x=-H
      bars(g,0,0,0,width-.269,16)
      fasteners(g,0,-.213,.002,width*.5-.092,.776,.024)
      for(const t of [-1,1]){
        box(p,slate,m+t*(width*.5-.163),6.613,-.041,.109,.024,.222,.011)
        box(p,nickel,m+t*(width*.5-.163),6.626,-.041,.044,.021,.187,.009)
      }
    }
    for(const s of [-1,1]){
      const z=.985,q=x+s*1.013
      box(p,cloud,q,6.522,z,1.942,.025,1.117,.008)
      box(p,ice,q,6.542,z,1.902,.024,1.075,.009)
    }
  }
  const glass=new T.MeshPhysicalMaterial({name:'Recessed service glazing',color:0x203241,metalness:.48,roughness:.115,
    clearcoat:.63,clearcoatRoughness:.141,envMapIntensity:.62})
  for(let k=0;k<2;k++){
    let x=-4.216+k*4.166
    const bays=k===0?[[1.155,0],[1.488,1],[1.488,-1]]:[[2.065,1],[2.066,-1]]
    let edge=x-2.066
    box(p,slate,x,3.025,2.205,4.154,4.891,.043,.014)
    for(const [j,[w,direction]] of bays.entries()){
      const xx=edge+w/2
      cabinet(p,xx,3.283,2.268,w,4.288,.184,false,direction,false)
      if(j===0){
        plate(p,edge+.413,5.098,2.373,.543,k?'OPTICS':'SOURCE',k?'02    /    PO':'01    /    LPP',0,true)
      }
      if(k===0&&j===0){
        bars(p,xx,4.443,2.375,.767,9)
        box(p,cloud,xx,2.446,2.374,.863,1.04,.018,.008)
        box(p,pearl,xx,2.447,2.382,.831,1.012,.018,.008)
        fasteners(p,xx,2.45,2.392,.355,.447,.017)
        latch(p,xx+.243,2.397,2.395)
      }
      if(k===1&&j===1){
        // The inspection window has a shallow reveal and a double gasket.
        box(p,cloud,xx,3.986,2.379,1.529,.831,.036,.016)
        box(p,iron,xx,3.986,2.403,1.474,.774,.055,.026)
        box(p,glass,xx,3.986,2.432,1.391,.685,.016,.007)
        box(p,slate,xx,3.627,2.436,1.399,.017,.009)
      }
      edge+=w
    }
    box(p,cloud,x,.872,2.27,4.137,.517,.185,.026)
    for(const s of [-1,1]){
      const xx=x+s*1.027
      box(p,ice,xx,.87,2.364,2.034,.476,.041,.013)
      if(k===0||s>0)bars(p,xx,.866,2.389,1.686,6)
      for(let i of [-1,1])front(p,slate,xx+i*.933,.868,2.386,.018,.012,8)
    }
    box(p,iron,x,.587,2.25,4.052,.072,.132,.019)
    box(p,pearl,x,5.88,2.233,4.134,.875,.275,.028)
    box(p,blue,x,5.527,2.375,4.129,.076,.019)
    box(p,anod,x,5.437,2.335,4.115,.03,.037)
  }
  plate(p,-5.131,5.939,2.376,1.724,'LithoLab','EUV    /    0.33 NA',0,true)
  for(const i of [-1,1])for(let j=0;j<3;j++){
    const z=-.02+1.48*(j-1)
    box(p,slate,i*6.245,3.425,z,.121,5.918,1.468,.013)
    box(p,ice,i*6.296,3.454,z,.078,5.847,1.449,.018)
    const g=group(p,i*6.334,3.451,z)
    g.rotation.y=i*H
    if(j!==1)bars(g,0,-2.179,.006,1.09,13)
    if(j!==2)bars(g,0,2.158,.006,1.09,6)
    latch(g,(j%2===0?1:-1)*.553,-.271,.007)
    box(g,cloud,0,1.659,.004,1.442,.017,.011)
    for(let k of [-1,1])front(g,nickel,k*.619,2.784,.007,.024,.019,8)
  }
  box(p,pearl,4.116,5.883,2.16,4.14,.835,.225,.027)
  box(p,blue,4.116,5.527,2.281,4.123,.076,.019)
  box(p,ice,4.465,5.471,1.662,3.451,.151,.876,.019)
  box(p,cloud,4.463,5.399,1.718,3.428,.045,.776,.017)
  box(p,pearl,2.422,3.016,2.237,.652,4.884,.177,.033)
  box(p,ice,2.723,4.123,1.706,.055,2.591,.931,.016)
  box(p,slate,3.588,4.119,1.298,1.698,2.564,.128,.023)
  box(p,ice,3.587,4.118,1.362,1.658,2.523,.057,.021)
  box(p,slate,3.592,4.055,1.394,1.397,2.096,.049,.02)
  box(p,glass,3.592,4.055,1.421,1.303,2.002,.019,.009)
  box(p,cloud,3.591,5.258,1.386,1.611,.133,.028,.011)
  box(p,cloud,4.474,4.117,1.304,.085,2.572,.077,.016)
  box(p,ice,6.066,3.021,1.819,.211,4.853,.949,.037)
  box(p,ice,5.991,4.111,1.366,.094,2.551,.099,.021)
}
export function buildMachine(parent){
  const parts={}
  for(const id of ['laser','source','illum','mask','projection','stage','handler','services','frame','shell']){
    const g=group(parent);g.name=id;parts[id]=g
  }
  const film=waferSurface()
  structure(parts.frame); services(parts.services); handler(parts.handler,film);stage(parts.stage,film);housing(parts.shell)
  const src=buildSource(parts,h),opt=buildOptics(parts,h)
  const points=src.points.concat(opt.points.slice(1)),names=src.names.concat(opt.names.slice(1))
  let components=0
  parent.traverse(o=>{if(o.isMesh)components++})
  for(const part of Object.values(parts)){
    if(part===parts.projection)continue
    if([parts.handler,parts.stage,parts.services].includes(part))for(const sub of [...part.children])h.bake(sub)
    else h.bake(part)
  }
  h.releaseCache()
  opt.projectionRig.attachWafer(parts.stage.getObjectByName('exposure-wafer'))
  return {parts,points,names,components,projectionRig:opt.projectionRig,cutLaser:src.cutaway}
}
