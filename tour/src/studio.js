import * as T from 'three'

// A walk-in gallery around the scanner. All shell coordinates refer to the
// inward face. Wall-local +Z points into the room, +Y stays vertical.
const room={west:-19.4,east:25.5,north:-17.8,south:25.5,top:12.6}
const midX=(room.east+room.west)/2,midZ=(room.south+room.north)/2
const spanX=room.east-room.west,spanZ=room.south-room.north
const pi=Math.PI
const basic=(r,g,b)=>new T.MeshBasicMaterial({color:new T.Color(r,g,b)})

// Fine patterns use mipmaps. The board seams and window reveals are geometric;
// the antistatic tiles, brushed finish and filter mesh use procedural coatings.
function coatings(h){
  let seed=7135
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
  const coating=(map,metalness,roughness,bumpScale)=>{
    const m=new T.MeshStandardMaterial({map,metalness,roughness})
    if(bumpScale){m.bumpMap=map;m.bumpScale=bumpScale}
    return m
  }
  const tile=h.canvasTex(1024,1024,c=>{
    c.fillStyle='#798c9a';c.fillRect(0,0,1024,1024)
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const x=i*256,y=j*256
      c.fillStyle=['#b9c7d0','#bbc8d1','#becad2','#b8c6ce'][Math.floor(random()*4)]
      c.fillRect(x+1.2,y+1.2,253.6,253.6)
      c.lineWidth=1.3;c.strokeStyle='#d7dfe4'
      c.strokeRect(x+2.1,y+2.1,251.8,251.8)
      const perforated=(i===1&&j===2)||(i===3&&j===0)
      if(perforated){
        c.fillStyle='#abbcc6';c.fillRect(x+10,y+10,236,236)
        c.fillStyle='#7e949f';c.beginPath()
        for(let a=0;a<21;a++)for(let b=0;b<21;b++){
          const px=x+18+11*a,py=y+18+11*b
          c.moveTo(px+2.8,py);c.arc(px,py,2.8,0,2*pi)
        }
        c.fill()
      }
      for(const a of [9,247])for(const b of [9,247]){
        c.fillStyle='#748490';c.beginPath();c.arc(x+a,y+b,2.8,0,2*pi);c.fill()
        c.fillStyle='#c6d0d6';c.beginPath();c.arc(x+a,y+b,1.51,0,2*pi);c.fill()
      }
    }
    for(let j=0;j<19580;j++){
      c.fillStyle=j%2?'rgba(52,70,88,.035)':'rgba(250,255,255,.067)'
      c.fillRect(random()*1024,random()*1024,1+random()*2,1+random())
    }
  })
  tile.wrapS=tile.wrapT=T.RepeatWrapping
  tile.repeat.set(12,12)
  const paint=h.canvasTex(384,512,c=>{
    const gradient=c.createLinearGradient(0,0,0,512)
    gradient.addColorStop(0,'#c4d0d8');gradient.addColorStop(.035,'#dce4e8')
    gradient.addColorStop(.37,'#d4dee4');gradient.addColorStop(.89,'#c4d1d9')
    gradient.addColorStop(1,'#a4b4c1')
    c.fillStyle=gradient;c.fillRect(0,0,384,512)
    for(let i=0;i<370;i++){
      c.fillStyle=i%2?'rgba(233,244,248,.033)':'rgba(47,73,95,.014)'
      c.fillRect(i+7,0,1,512)
    }
    c.fillStyle='#acbbc6';c.fillRect(0,0,2,512);c.fillRect(382,0,2,512)
  })
  const metal=h.canvasTex(256,256,c=>{
    const gradient=c.createLinearGradient(0,0,256,190)
    for(const [s,k] of [[0,'#98abb9'],[.22,'#d3dee3'],[.45,'#bac7d1'],[.79,'#dfe5e9'],[1,'#b6c3ce']])gradient.addColorStop(s,k)
    c.fillStyle=gradient;c.fillRect(0,0,256,256)
    for(let i=0;i<256;i++){
      c.fillStyle=random()>.5?'rgba(255,255,255,.069)':'rgba(38,50,65,.054)'
      c.fillRect(0,i,256,1)
    }
  })
  const grid=h.canvasTex(256,256,c=>{
    c.fillStyle='#c1cbd3';c.fillRect(0,0,256,256)
    for(let j=0;j<16;j++){
      c.fillStyle='#697d8e';c.fillRect(0,16*j+2,256,6)
      c.fillStyle='#d7e1e8';c.fillRect(0,16*j+8,256,2)
    }
    for(let i=0;i<8;i++){c.fillStyle='#a1adbc';c.fillRect(i*32+1,0,3,256)}
  })
  const meter=h.canvasTex(512,256,c=>{
    c.fillStyle='#143247';c.fillRect(0,0,512,256)
    c.fillStyle='#215478';c.fillRect(0,0,512,29)
    c.fillStyle='#d8e6ec';c.font='bold 15px Arial';c.fillText('BAY   04     /     AMBIENT MONITOR',17,20)
    for(let i=0;i<5;i++){
      c.fillStyle='#2b586a';c.fillRect(24,53+i*35,292,1.3)
      c.fillRect(24+i*73,53,1.3,140)
    }
    for(let j=0;j<2;j++){
      c.beginPath();c.strokeStyle=j?'#79b6fa':'#6ed7b6';c.lineWidth=2.5
      for(let i=0;i<=120;i++){
        const x=24+i*2.43,y=92+j*48+8*Math.sin(.27*i+j)+random()*14
        if(i)c.lineTo(x,y)
        else c.moveTo(x,y)
      }
      c.stroke()
    }
    c.fillStyle='#bfd7e6';c.font='bold 17px Arial'
    for(const [j,label] of ['AIR FLOW','FILTER','TRANSFER'].entries()){
      c.fillText(label,350,74+j*52)
      c.fillStyle='#5bcbbf';c.fillRect(350,82+j*52,109-j*9,6);c.fillStyle='#bfd7e6'
    }
    c.fillStyle='#256387';c.fillRect(0,223,512,33)
    c.fillStyle='#e0f1f7';c.font='15px Arial';c.fillText('LITHOLAB      /      CONTROL',17,245)
  })
  const glass=new T.MeshPhysicalMaterial({color:0x6d9bb8,metalness:.11,roughness:.15,clearcoat:.45,
    clearcoatRoughness:.16,transparent:true,opacity:.34,depthWrite:false,side:T.FrontSide})
  return {
    tile:coating(tile,.19,.475,.018),paint:coating(paint,.143,.441,.004),
    trim:coating(metal,.718,.314,.004),grid:coating(grid,.225,.51,.026),
    white:h.mat(0xe4eaed,.28,.337),steel:h.mat(0xb6c5d0,.53,.327),
    cove:h.mat(0x7a8c9c,.43,.47),graphite:h.mat(0x42596a,.48,.361),
    black:h.mat(0x1a2d3c,.25,.44),teal:h.mat(0x427695,.41,.31),
    screen:new T.MeshBasicMaterial({map:meter}),glass,
    // Linear intensities preserve bright reflection shapes in a half-float capture.
    key:basic(7.9,8.25,8.55),soft:basic(3.33,3.63,3.96),slot:basic(1.43,1.62,1.76),
    green:basic(.053,1.35,.835),blue:basic(.095,.55,1.24),warm:basic(1.41,.741,.18)
  }
}

function stage(h,g,m){
  const {mesh,box}=h
  const deck=mesh(g,m.tile,0,-.015,0,new T.PlaneGeometry(67.2,67.2))
  deck.rotation.x=-pi/2
  const brass=h.mat(0xd7bc77,.16,.487),green=h.mat(0x759ca4,.16,.486)
  const inset=h.mat(0xdbe6e9,.22,.466)
  // Printed lane edges with a tactile, flush metal service inset near each end.
  for(const s of [-1,1]){
    box(g,green,0,-.010,s*5.638,38.7,.007,.097)
    box(g,inset,0,-.01,s*5.745,38.7,.007,.044)
    box(g,green,0,-.01,s*8.26,38.7,.007,.095)
    box(g,inset,0,-.01,s*8.147,38.7,.007,.044)
    box(g,green,s*11.22,-.01,0,.084,.007,11.32)
    for(const x of [-6.896,6.896]){
      const sign=Math.sign(x)
      box(g,brass,x-sign*.634,-.009,s*3.19,1.342,.008,.063)
      box(g,brass,x,-.009,s*2.624,.067,.008,1.189)
      for(let j=0;j<3;j++)box(g,m.cove,x-sign*(.301+.151*j),-.008,s*3.298,.06,.009,.112).rotation.y=s*.435
    }
    for(const x of [-15.85,-8.49,-.93,6.63,14.19,21.75]){
      for(const j of [-1,1]){
        box(g,inset,x,-.008,s*6.92+j*.175,.537,.008,.079).rotation.y=s*j*.743
      }
    }
    for(const x of [-9.094,9.094]){
      box(g,m.trim,x,-.008,s*2.114,1.18,.008,1.079)
      box(g,m.grid,x,-.003,s*2.114,1.084,.006,.984)
    }
  }
}

function plane(h,g,m,x,y,z,w,height){
  return h.mesh(g,m,x,y,z,new T.PlaneGeometry(w,height))
}

// A dark return behind a bank of metal-edged panels makes the reveals visible
// at grazing angles. Break the wall wherever the window is actually recessed.
function panels(h,g,m,x0,x1,y0,y1,div=2.31){
  const width=x1-x0,height=y1-y0
  if(width<.04||height<.04)return
  const n=Math.max(1,Math.round(width/div)),d=width/n
  h.box(g,m.cove,(x0+x1)/2,(y0+y1)/2,-.144,width,height,.081)
  for(let i=0;i<n;i++){
    const x=x0+d*(i+.5)
    h.box(g,m.paint,x,(y0+y1)/2,-.057,d-.023,height-.026,.113,.016)
  }
}

function keypad(h,g,m,x,y,z){
  const {box}=h
  box(g,m.graphite,x,y,z,.478,.934,.127,.024)
  box(g,m.steel,x,y+.051,z+.057,.402,.773,.043,.015)
  box(g,m.black,x,y+.138,z+.081,.322,.37,.021,.008)
  box(g,m.green,x,y+.138,z+.096,.256,.048,.011)
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)
    box(g,m.graphite,x+(i-1)*.096,y-.133-.096*j,z+.089,.064,.054,.017)
}

function airlock(h,g,m,x){
  const {box,cyl}=h,door=h.group(g,x,0,.014)
  const w=3.96,height=5.341
  box(door,m.graphite,0,height/2,.013,w+.317,height+.07,.145,.028)
  box(door,m.trim,0,height/2,.092,w+.176,height+.014,.071,.024)
  for(const s of [-1,1]){
    const a=s*(w*.25+.007)
    box(door,m.steel,a,height*.49,.148,w*.5-.014,height-.128,.104,.026)
    box(door,m.white,a,height*.50,.203,w*.5-.085,height-.286,.037,.026)
    box(door,m.trim,a,.462,.234,w*.5-.086,.69,.042,.012)
    box(door,m.graphite,a,3.364,.234,1.383,1.741,.056,.072)
    box(door,m.black,a,3.364,.269,1.327,1.678,.029,.062)
    box(door,m.teal,a,3.364,.292,1.266,1.611,.021,.061)
    box(door,m.glass,a,3.364,.309,1.248,1.591,.023,.046)
    box(door,m.graphite,s*.23,2.259,.254,.134,.714,.056,.016)
    for(const y of [2.056,2.488])cyl(door,m.trim,s*.231,y,.353,.045,.211,14).rotation.x=pi/2
    cyl(door,m.trim,s*.231,2.272,.442,.047,.704,16)
    box(door,m.trim,s*(w*.5+.117),height/2,.127,.151,height,.216,.023)
  }
  box(door,m.trim,0,5.447,.126,w+.437,.347,.39,.023)
  box(door,m.graphite,0,5.394,.338,1.09,.157,.041,.012)
  box(door,m.green,0,5.398,.366,.824,.061,.021)
  keypad(h,door,m,w*.5+.65,2.39,.115)
}

function windowBay(h,g,m,x,w,index){
  const {box}=h,slot=h.group(g,x,0,0)
  const bottom=1.951,top=5.157,centre=(bottom+top)*.5,ht=top-bottom
  // The actual alcove extends behind the glass, with its own back plane,
  // mullions, equipment racks, monitors and a second row of luminaires.
  box(slot,m.cove,0,centre,-3.541,w+.14,ht+.31,.15)
  box(slot,m.steel,0,top+.038,-1.744,w,.188,3.604)
  box(slot,m.graphite,0,bottom-.046,-1.744,w,.193,3.604)
  for(const s of [-1,1]){
    box(slot,m.steel,s*(w*.5+.058),centre,-1.71,.142,ht+.136,3.61)
    box(slot,m.trim,s*(w*.5+.013),centre,-.024,.187,ht+.296,.392,.015)
    box(slot,m.graphite,s*(w*.5-.076),centre,.016,.042,ht+.115,.116)
    box(slot,m.trim,0,centre+s*ht*.5,.02,w+.168,.163,.389,.016)
    box(slot,m.graphite,0,centre+s*(ht*.5-.087),.021,w,.042,.116)
    box(slot,m.slot,s*w*.246,top-.084,-2.451,w*.431,.088,.099,.012)
  }
  const n=Math.max(3,Math.round(w/1.54))
  for(let j=0;j<n;j++){
    const cx=w*((j+.5)/n-.5),cw=w/n-.044,cz=-2.541+Math.sin(j*4+index)*.253
    box(slot,m.steel,cx,centre,cz,cw,ht-.384,.644,.033)
    box(slot,m.white,cx,centre,cz+.337,cw-.09,ht-.461,.073,.019)
    box(slot,m.teal,cx,top-.456,cz+.392,cw-.121,.09,.032)
    if((j+index)%3===1){
      box(slot,m.graphite,cx,centre+.173,cz+.414,cw*.82,.731,.126,.024)
      plane(h,slot,m.screen,cx,centre+.173,cz+.482,cw*.746,.601)
      box(slot,m.trim,cx,centre-.427,cz+.485,cw*.814,.08,.48,.022)
      for(let k=0;k<4;k++)box(slot,k?m.cove:m.green,cx-.263+k*.153,centre-.788,cz+.419,.079,.075,.094)
    }else{
      const y=centre+.108
      box(slot,m.graphite,cx,y,cz+.424,cw*.71,1.282,.057,.023)
      for(let k=0;k<4;k++){
        const yy=y+k*.293-.44
        box(slot,m.cove,cx,yy,cz+.473,cw*.666,.25,.089,.011)
        box(slot,m.black,cx-.06,yy,cz+.524,cw*.502,.094,.024)
        box(slot,k===2?m.blue:m.green,cx+cw*.221,yy,cz+.524,.043,.043,.013)
      }
    }
    for(let j=0;j<4;j++)box(slot,m.graphite,cx,bottom+.343+.071*j,cz+.401,cw*.68,.028,.024)
  }
  const panes=Math.max(2,Math.round(w/2.53))
  for(let j=1;j<panes;j++){
    const xx=w*(j/panes-.5)
    box(slot,m.graphite,xx,centre,-.017,.128,ht,.174)
    box(slot,m.trim,xx,centre,.079,.095,ht,.087,.009)
  }
  plane(h,slot,m.glass,0,centre,.012,w-.153,ht-.174)
  box(slot,m.steel,0,bottom-.07,.133,w+.302,.095,.541,.021)
}

function wall(h,g,m,w,config){
  const {box}=h,margin=.162,edge=w*.5
  const {door,win,unit}=config
  const [cx,width]=win, xmin=cx-width/2,xmax=cx+width/2
  panels(h,g,m,-edge,xmin,.288,6.339)
  panels(h,g,m,xmax,edge,.288,6.339)
  panels(h,g,m,xmin,xmax,.288,1.951)
  panels(h,g,m,xmin,xmax,5.157,6.339)
  panels(h,g,m,-edge,edge,6.352,room.top+.031)
  for(const position of [-edge,edge]){
    box(g,m.trim,position,6.28,0,.205,12.581,.215,.042)
  }
  box(g,m.graphite,0,.114,-.054,w,.31,.157)
  box(g,m.steel,0,.198,.036,w,.224,.061)
  box(g,m.cove,0,.028,.071,w,.063,.068)
  box(g,m.trim,0,6.356,.031,w,.108,.147)
  box(g,m.steel,0,6.509,.081,w,.197,.282)
  box(g,m.graphite,0,6.431,.217,w,.043,.042)
  airlock(h,g,m,door)
  windowBay(h,g,m,cx,width,unit)
  // Wide luminous sources well above the normal hero view. Batten edges and
  // dark service reveals give metal highlights a readable shape in the probe.
  for(let j=0;j<3;j++){
    const x=(j-1)*w*.314,sw=w*.256
    box(g,m.cove,x,9.791,.012,sw+.352,2.502,.123,.024)
    box(g,m.white,x,9.791,.099,sw+.224,2.331,.143,.018)
    box(g,m.soft,x,9.791,.189,sw,2.083,.051)
    box(g,m.trim,x,9.791,.224,.093,2.102,.048)
    box(g,m.trim,x,7.05,.012,sw+.164,.217,.139)
    box(g,m.slot,x,7.05,.096,sw,.121,.048)
  }
  for(let j=0;j<10;j++){
    const x=w*((j+.5)/10-.5)
    if(Math.abs(x-door)<3.50)continue
    box(g,m.steel,x,.954,.023,2.907,.783,.081,.018)
    box(g,m.graphite,x,.954,.077,2.784,.687,.042)
    plane(h,g,m.grid,x,.954,.104,2.714,.614)
    for(const s of [-1,1])box(g,m.trim,x+s*.626,.954,.114,.028,.622,.037)
  }
  for(const s of [-1,1]){
    const u=s*(edge-margin-.254)
    box(g,m.cove,u,5.968,.075,.319,11.87,.243,.021)
    box(g,m.trim,u,5.968,.209,.293,11.707,.069,.019)
    box(g,m.graphite,u,6.331,.277,.367,.204,.127)
  }
}

function ceiling(h,g,m){
  const {box}=h
  const pitchX=spanX/10,pitchZ=spanZ/10
  box(g,m.graphite,midX,room.top+.098,midZ,spanX+.07,.186,spanZ+.07)
  for(let k=0;k<10;k++){
    const x=midX+(k-4.5)*pitchX
    for(let j=0;j<10;j++){
      const z=midZ+(j-4.5)*pitchZ
      box(g,m.steel,x,12.484,z,pitchX-.049,.222,pitchZ-.053)
      if(k%2===1){
        // Recessed filter units with narrow retaining crossbars.
        box(g,m.cove,x,12.333,z,pitchX-.438,.138,pitchZ-.366)
        box(g,m.white,x,12.262,z,pitchX-.514,.084,pitchZ-.451)
        const grille=plane(h,g,m.grid,x,12.209,z,pitchX-.692,pitchZ-.636)
        grille.rotation.x=pi/2
        for(const d of [-1,0,1]){
          box(g,m.steel,x+d*.912,12.198,z,.074,.074,pitchZ-.566)
        }
        box(g,m.white,x,12.197,z,pitchX-.577,.091,.066)
      }else{
        box(g,m.white,x,12.308,z,2.021,.167,pitchZ-.148)
        box(g,m.cove,x,12.228,z,1.867,.111,pitchZ-.224)
        box(g,k===2||k===4?m.key:m.soft,x,12.171,z,1.746,.067,pitchZ-.363)
        for(const s of [-1,1])box(g,m.trim,x+s*1.54,12.315,z,.154,.144,pitchZ-.198)
      }
    }
  }
  for(const s of [-1,1]){
    const z=midZ+s*(spanZ/2-.262)
    box(g,m.trim,midX,12.162,z,spanX,.224,.372)
    box(g,m.slot,midX,12.036,z,spanX-.179,.046,.262)
  }
}

function workstation(h,parent,m,x,z,rot){
  const {box,cyl,pipe}=h
  const g=h.group(parent,x,0,z)
  g.rotation.y=rot
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const px=sx*1.099,pz=sz*.569
    cyl(g,m.black,px,.134,pz,.143,.134,20).rotation.z=pi/2
    cyl(g,m.steel,px,.134,pz,.079,.171,16).rotation.z=pi/2
    box(g,m.cove,px,.285,pz,.131,.24,.161,.011)
  }
  box(g,m.graphite,0,.431,0,2.716,.147,1.618,.049)
  box(g,m.white,0,1.446,0,2.568,1.894,1.5,.041)
  for(const s of [-1,1]){
    box(g,m.steel,s*.623,1.439,.769,1.233,1.798,.069,.021)
    box(g,m.white,s*.623,1.441,.795,1.18,1.741,.042,.019)
    box(g,m.graphite,s*.157,1.688,.831,.139,.454,.059,.021)
    box(g,m.trim,s*.157,1.688,.866,.072,.344,.042,.019)
    plane(h,g,m.grid,s*.623,.874,.824,.946,.249)
  }
  box(g,m.trim,0,2.449,.011,2.884,.149,1.816,.041)
  box(g,m.cove,0,2.538,.047,2.829,.043,1.758,.012)
  box(g,m.graphite,0,2.877,-.401,.215,.657,.117,.018)
  box(g,m.graphite,0,3.424,-.313,2.124,1.267,.183,.058)
  plane(h,g,m.screen,0,3.47,-.208,1.966,1.013)
  box(g,m.green,.787,2.901,-.21,.126,.033,.042)
  box(g,m.trim,-.168,2.567,.359,1.968,.027,.531,.007)
  for(let j=0;j<4;j++){
    box(g,m.graphite,-.157,2.593,.209+j*.104,1.661,.029,.079)
    for(let k=0;k<11;k++)box(g,m.cove,-.948+k*.153,2.609,.209+j*.104,.016,.008,.079)
  }
  pipe(g,m.black,[[.438,3.264,-.398],[.426,3.126,-.48],[.173,2.788,-.519],[.113,2.479,-.527]],.021)
}

function batch(h,g){
  h.bake(g)
  // Architectural scenery never occludes the directional soft-shadow pass.
  g.traverse(o=>{
    if(!o.isMesh)return
    o.castShadow=false
    o.receiveShadow=o.material.isMeshStandardMaterial&&!o.material.transparent
  })
}

export function buildStudio(parent,h){
  const m=coatings(h),sections={}
  const add=(key,x=0,z=0,ry=0)=>{
    const g=h.group(parent,x,0,z)
    g.rotation.y=ry
    g.name='Studio / '+key
    sections[key]=g
    return g
  }
  stage(h,add('deck'),m)
  ceiling(h,add('ceiling'),m)
  wall(h,add('rear',midX,room.north),m,spanX,{door:-15.76,win:[1.722,8.96],unit:1})
  wall(h,add('front',midX,room.south,pi),m,spanX,{door:10.271,win:[-5.412,10.46],unit:2})
  wall(h,add('left',room.west,midZ,pi/2),m,spanZ,{door:16.28,win:[-5.982,9.34],unit:3})
  wall(h,add('right',room.east,midZ,-pi/2),m,spanZ,{door:-9.378,win:[5.718,10.95],unit:4})
  // Edge detail belongs to its nearest wall and disappears with it when orbiting.
  workstation(h,sections.left,m,7.876,4.168,.32)
  workstation(h,sections.rear,m,9.126,5.813,-.739)
  for(const g of Object.values(sections))batch(h,g)
  function update(t=0,camera){
    const p=camera?.position
    sections.rear.visible=!p||p.z>room.north+.68
    sections.front.visible=!p||p.z<room.south-.68
    sections.left.visible=!p||p.x>room.west+.68
    sections.right.visible=!p||p.x<room.east-.68
    sections.ceiling.visible=!p||p.y<room.top-.681
    sections.deck.visible=!p||p.y>.063
    // Opaque LED pigments are shared across all rear panels, without reallocations.
    m.green.color.g=1.17+.14*Math.sin(2.517*t)+.035*Math.sin(4.13*t)
    m.blue.color.b=1.14+.102*Math.sin(1.913*t+.54)
  }
  update()
  return {update,sections}
}
