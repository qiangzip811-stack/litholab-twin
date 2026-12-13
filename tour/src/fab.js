import * as T from 'three'

const left=-8.475, right=8.475, trackZ=3.50, shelf=1.722
const halfPi=Math.PI/2, tau=Math.PI*2
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)

// A single mipmapped plan holds the raised-floor perforations and aisle paint.
// This replaces tens of thousands of tiny physical holes at viewing distance.
function floorMap(h){
  return h.canvasTex(2048,1024,(c,W,H)=>{
    const paint=(color,x,y,w,d)=>{
      c.fillStyle=color
      c.fillRect(x,y,w,d)
    }
    paint('#80929f',0,0,W,H)
    const q=W/20
    for(let i=0;i<20;i++)for(let j=0;j<10;j++){
      const x=i*q,y=j*q
      const vent=(j===1||j===7||i===0||i===19||i===4||i===15)
      paint(vent?'#b1c2ce':(i+j)%3?'#cbd6dd':'#c5d2db',x+.84,y+.84,q-1.68,q-1.68)
      paint('#d8e2e7',x+1,y+1,q-2,1.15)
      if(vent){
        c.beginPath()
        for(let r=0;r<12;r++)for(let s=0;s<12;s++){
          const u=x+9+7.65*r,v=y+9+7.65*s
          c.moveTo(u+1.87,v)
          c.arc(u,v,1.87,0,tau)
        }
        c.fillStyle='#596e81'
        c.fill()
      }
      for(const a of [5,q-5])for(const b of [5,q-5])paint('#8192a0',x+a,y+b,2.4,2.4)
    }
    const line=(x,y,w,d,col,l=3)=>{
      c.lineWidth=l;c.strokeStyle=col;c.strokeRect(x,y,w,d)
    }
    for(const [x,w] of [[49,411],[470,1108],[1588,411]]) {
      line(x,292,w,492,'#edf5f7',6)
      line(x,292,w,492,'#58778a',2)
      for(const u of [x,x+w-36])for(const v of [292,777])paint('#1972b6',u,v,36,7)
    }
    for(const x of [left,right]){
      const u=(x+12)*W/24
      line(u-81,702,162,183,'#64727d',16)
      line(u-81,702,162,183,'#ffc64b',7)
      for(let i=0;i<13;i++){
        c.save();c.translate(u-76+i*12,884);c.rotate(.5)
        paint(i%2?'#ffc74d':'#2d414e',-4,-7,9,15);c.restore()
      }
    }
    paint('#667c8b',0,905,W,96)
    paint('#98b4b8',0,912,W,82)
    for(const y of [907,996])paint('#fff5c3',0,y,W,4)
    for(let i=0;i<20;i++)paint('#849fa7',i*q,913,1.3,80)
    for(const x of [115,415,740,1250,1580,1890]){
      c.save();c.translate(x,952)
      for(let j=0;j<2;j++){
        c.beginPath();c.moveTo(0,-19);c.lineTo(22,0);c.lineTo(0,19)
        c.lineWidth=8;c.strokeStyle='#ecf4f1';c.stroke()
        c.translate(23,0)
      }
      c.restore()
    }
    c.fillStyle='#f6fbff';c.textAlign='center';c.font='700 43px Arial'
    c.fillText('BAY   04',W/2,968)
    for(const x of [538,1393])for(let j=0;j<7;j++)paint('#e9f0f0',x+j*17,916,9,72)
  })
}

export function buildFab(parent,h){
  const {mat,group,box,cyl,pipe,mesh}=h
  const fixed=group(parent)
  const ice=mat(0xe9edf2,.26,.31), cloud=mat(0xb9c6d1,.38,.31), white=mat(0xf7f8f7,.19,.36)
  const alloy=mat(0x869aab,.69,.34), steel=mat(0xd8e1e6,.69,.27), ink=mat(0x25384c,.48,.33)
  const gun=mat(0x4b6377,.58,.34), dark=mat(0x101e2c,.16,.49), blue=mat(0x145da9,.38,.33)
  const teal=mat(0x07516a,.58,.24), aqua=mat(0x238996,.43,.34), gold=mat(0xd18a32,.55,.26)
  const yellow=mat(0xf5ae22,.31,.36), red=mat(0xc34c34,.24,.29)
  const led=new T.MeshBasicMaterial({color:0x38efd0})
  const lamp=new T.MeshBasicMaterial({color:0xedfdff})
  const amber=new T.MeshStandardMaterial({color:0xdb8123,metalness:.18,roughness:.22,opacity:.69,transparent:true,depthWrite:false})
  const sign=(g,x,y,z,w,txt,sub,light=false)=>{
    const map=h.canvasTex(512,128,c=>{
      c.fillStyle=light?'#e9eef2':'#152f44';c.fillRect(0,0,512,128)
      c.fillStyle=light?'#164f95':'#36abc6'
      c.fillRect(0,0,12,128)
      c.fillStyle=light?'#172d40':'#f7fcff';c.font='700 52px Arial'
      c.fillText(txt,31,62,465)
      c.font='600 28px Consolas';c.fillStyle=light?'#41627d':'#a8d2e4'
      c.fillText(sub,32,104,459)
    })
    mesh(g,new T.MeshBasicMaterial({map}),x,y,z,new T.PlaneGeometry(w,w*.25))
  }
  function vent(g,x,y,z,w,n=7,side=false){
    for(let i=0;i<n;i++)box(g,gun,x,y+.051*i,z,side ? .014 : w,.022,side ? w : .014)
  }
  function status(g,x,y,z){
    cyl(g,gun,x,y+.165,z,.042,.33,12)
    cyl(g,ink,x,y+.015,z,.105,.037,16)
    for(const [i,m] of [led,yellow,red].entries())
      cyl(g,m,x,y+.309+.098*i,z,.083,.091,20)
    cyl(g,gun,x,y+.568,z,.088,.038,16)
  }
  // Shadow-receiving metal deck and a shallow open section through the floor.
  box(fixed,gun,0,-.357,0,23.70,.234,11.70,.081)
  box(fixed,alloy,0,-.197,0,24.03,.222,12.02,.058)
  box(fixed,cloud,0,-.057,0,24.00,.112,12.00,.026)
  const deck=new T.MeshStandardMaterial({map:floorMap(h),metalness:.13,roughness:.63})
  mesh(fixed,deck,0,-.0004,0,new T.PlaneGeometry(23.98,11.98)).rotation.x=-halfPi
  for(let j=0;j<19;j++){
    const x=(j-9)*1.217
    box(fixed,ink,x,-.31,5.90,.926,.127,.062)
    for(let i=-2;i<=2;i++)box(fixed,alloy,x+.164*i,-.31,5.94,.025,.122,.032)
    box(fixed,steel,x,-.184,6.011,.744,.038,.022)
  }

  // The two station interfaces line up with the same vertical hoist axis.
  // Their front shutters conceal the exchange with the inside of the tools.
  function station(portX,isTrack) {
    const tool=group(fixed,portX,0,0), side=isTrack?-1:1
    const axis=.547*side, height=isTrack?5.37:5.66
    const offset=1.835*side
    for(const x of [axis-1.81,axis+1.81])for(const z of [-1.78,1.864]){
      cyl(tool,ink,x,.081,z,.165,.162,16)
      cyl(tool,alloy,x,.184,z,.105,.097,16)
    }
    box(tool,gun,axis,.288,.02,4.244,.139,4.406,.037)
    box(tool,ice,axis,.48,0,4.211,.281,4.335,.031)
    box(tool,cloud,axis,(height+.51)/2,-1.478,4.147,height-.64,1.34,.039)
    for(const j of [-1,1]){
      const x=axis+j*2.015
      box(tool,ice,x,(height+.48)/2,.001,.113,height-.55,4.23,.018)
      for(let i=0;i<3;i++){
        const z=(i-1)*1.374
        box(tool,white,x+j*.063,2.645,z,.05,3.92,1.353,.017)
        vent(tool,x+j*.095,1.024,z,1.03,8,true)
        vent(tool,x+j*.095,3.933,z,1.03,8,true)
      }
    }
    box(tool,ink,1.679*side,2.43,.865,1.69,3.823,.391)
    box(tool,ink,-1.143*side,2.43,1.781,.644,3.823,.372)
    box(tool,cloud,axis,height-.296,0,4.207,.467,4.323,.038)
    box(tool,white,axis,height-.055,0,4.105,.101,4.207,.023)
    box(tool,isTrack?blue:aqua,axis,height-.615,2.157,4.196,.15,.053)
    box(tool,white,axis,height-.296,2.161,4.191,.529,.054,.015)
    sign(tool,axis,height-.30,2.194,1.89,isTrack?'COAT   /   DEV':'FOUP  BUFFER',
      isTrack?'TRACK    ·    01':'STOCKER    ·    02',true)
    for(let j=-1;j<=1;j++){
      box(tool,cloud,axis+1.328*j,height+.006,-.04,1.236,.043,3.78,.019)
      for(let i=0;i<10;i++)box(tool,gun,axis+1.328*j,height+.03,-1.574+.069*i,.961,.009,.032)
    }
    status(tool,axis+side*1.693,height,.983)
    // One dark recessed FOUP channel per tool. The side walls mask a second
    // view through the port when a user orbits to the rear quarter.
    box(tool,dark,0,2.459,.446,1.443,1.658,.098)
    for(const j of [-1,1])box(tool,ink,j*.709,2.459,1.38,.048,1.612,1.783)
    box(tool,ice,0,1.077,2.084,1.652,1.05,.164,.022)
    vent(tool,0,.827,2.172,1.216,8)
    for(const j of [-1,1]){
      box(tool,steel,j*.761,2.502,2.129,.109,1.674,.191,.015)
      box(tool,gun,j*.696,2.45,2.205,.04,1.51,.042)
      box(tool,gun,j*.566,.905,3.204,.156,1.58,.214,.017)
      box(tool,alloy,j*.566,.132,3.204,.267,.264,.395,.026)
      box(tool,cloud,j*.566,.905,3.006,.105,.164,1.702)
      box(tool,ink,j*.58,1.553,3.135,.105,.109,1.895)
    }
    box(tool,alloy,0,1.641,2.413,1.552,.106,3.45,.016)
    box(tool,gun,0,1.707,2.447,1.285,.026,3.127)
    for(const j of [-1,1]){
      box(tool,steel,j*.492,1.707,2.421,.126,.027,3.165)
      for(let i=0;i<7;i++)box(tool,ink,j*.492,1.718,2.344+i*.251,.1,.008,.045)
    }
    box(tool,blue,0,1.599,4.151,1.415,.058,.025)
    box(tool,led,0,1.65,4.153,.291,.037,.028)
    box(tool,white,0,3.773,2.096,1.622,1.079,.18,.02)
    box(tool,gun,0,3.709,2.211,1.223,.587,.098,.024)
    box(tool,teal,0,3.725,2.27,1.113,.461,.027)
    sign(tool,0,3.738,2.292,1.02,isTrack?'LP   /   A-01':'LP   /   B-02','AUTO  •  FOUP')
    box(tool,ice,axis,height-.916,2.07,4.115,.473,.189)
    for(let j=0;j<3;j++)box(tool,j===0?led:alloy,-.52+.156*j,3.325,2.203,.099,.038,.018)
    for(const m of [yellow,red]){
      const o=cyl(tool,m,.5,3.349,m===red?2.25:2.211,m===red?.057:.094,.065,16)
      o.rotation.x=halfPi
    }
    // Outer module shows the coater stack or the vertical short-term store.
    if(isTrack){
      for(let row=0;row<3;row++){
        const y=1.184+row*1.235
        box(tool,ice,offset,y,2.037,1.61,1.194,.26,.031)
        box(tool,ink,offset,y+.057,2.184,1.407,.738,.076,.026)
        box(tool,teal,offset,y+.057,2.228,1.313,.611,.023,.015)
        box(tool,alloy,offset,y-.188,2.259,1.223,.049,.027)
        for(let i=0;i<2;i++)box(tool,gun,offset,y-.447+i*.068,2.178,1.201,.027,.018)
        box(tool,led,offset+.548,y+.511,2.176,.172,.048,.036)
      }
    }else{
      for(let row=0;row<3;row++){
        const y=.616+1.348*row
        box(tool,gun,offset,y,1.627,1.525,.085,1.317)
        box(tool,ice,offset,y+.023,2.293,1.541,.147,.091,.015)
        box(tool,led,offset+.469,y+.025,2.347,.134,.056,.018)
        if(row!==1)foUp(tool,offset,y+.087,1.761)
        else{
          box(tool,gun,offset,y+.455,1.638,1.476,.693,.343)
          vent(tool,offset,y+.29,1.811,.957,7)
        }
      }
    }
    for(const [x,w] of [[side*.919,.186],[-side*1.136,.612]]){
      box(tool,white,x,2.52,2.094,w,3.918,.159,.015)
      if(w>.22){
        vent(tool,x,.903,2.179,w*.71,11)
        box(tool,gun,x,2.417,2.224,.058,.58,.055,.009)
      }
    }
    const door=group(parent,portX,2.454,2.029)
    box(door,ice,0,0,0,1.364,1.465,.069,.013)
    box(door,cloud,0,0,.042,1.193,1.247,.016)
    box(door,ink,0,.026,.066,.924,.438,.058,.011)
    box(door,teal,0,.026,.102,.876,.393,.014)
    h.bake(door)
    return door
  }

  // FOUP bottom is local y=0, top gripping surface is local y=1.067.
  function foUp(p,x,y,z){
    const g=group(p,x,y,z)
    box(g,ink,0,.047,0,1.078,.094,.973,.027)
    box(g,amber,0,.515,0,1.048,.884,.947,.108)
    for(let j=0;j<10;j++){
      cyl(g,j%2?steel:alloy,0,.139+j*.078,0,.431,.022,26)
    }
    for(const s of [-1,1]){
      for(const z of [-.296,.306])box(g,gold,s*.518,.493,z,.047,.771,.044)
      box(g,gun,s*.555,.591,0,.094,.083,.341,.014)
      box(g,ink,s*.593,.546,0,.063,.214,.29,.013)
    }
    box(g,gold,0,.928,0,.733,.066,.639,.026)
    box(g,ink,0,.985,0,.33,.073,.312,.012)
    box(g,cloud,0,1.037,0,.466,.060,.496,.012)
    return g
  }
  const trackDoor=station(left,true), bufferDoor=station(right,false)
  // A covered wafer interface illustrates the in-line relation of track to scanner.
  box(fixed,cloud,-6.64,2.61,-.29,1.081,1.462,1.44,.047)
  for(const x of [-6.848,-6.449])box(fixed,gun,x,2.61,-.29,.081,1.607,1.513,.017)

  // Back-of-bay services. Keep the front and both ends open for orbital views.
  for(const x of [-11.16,-5.61,0,5.61,11.16]){
    box(fixed,alloy,x,3.978,-4.87,.184,7.95,.211,.019)
    box(fixed,ice,x,3.978,-4.746,.117,7.924,.059)
    box(fixed,gun,x,.104,-4.87,.485,.208,.541,.023)
    box(fixed,steel,x,.314,-4.87,.302,.209,.318,.018)
    for(let j=0;j<4;j++)box(fixed,gun,x,1.515+1.625*j,-4.87,.263,.106,.329)
  }
  for(let i=0;i<4;i++){
    const y=5.36+.297*i
    const m=[alloy,blue,gun,aqua][i]
    cyl(fixed,m,0,y,-4.58,.097,22.31,16).rotation.z=halfPi
    for(let j=-4;j<=4;j++)cyl(fixed,steel,j*2.685,y,-4.58,.118,.095,12).rotation.z=halfPi
    for(const s of [-1,1]){
      const x=s*(10.81-.334*i)
      pipe(fixed,m,[[x,y,-4.58],[x-s*.21,y-.148,-4.53],[x-s*.28,y-.56,-4.264],
        [x-s*.28,3.46,-4.146],[x-s*.28,3.23,-3.93],[x-s*.28,3.201,-2.04]],.083)
    }
  }
  for(let j=0;j<8;j++){
    const x=(j-3.5)*2.796
    const f=group(fixed,x,7.792,-4.487)
    box(f,cloud,0,0,0,2.751,.209,2.045,.029)
    box(f,ice,0,.157,0,2.643,.184,1.894,.037)
    box(f,gun,0,.232,0,1.647,.074,1.667,.019)
    cyl(f,ink,0,.295,0,.789,.079,36)
    for(let i=0;i<9;i++){
      const vane=group(f);vane.rotation.y=tau*i/9
      const blade=box(vane,alloy,0,.36,.466,.233,.037,.536,.017)
      blade.rotation.set(.075,.236,-.405)
    }
    cyl(f,steel,0,.391,0,.229,.128,20)
    cyl(f,gun,0,.468,0,.144,.044,16)
    for(const s of [-1,1]){
      box(f,white,s*1.195,.25,0,.194,.094,1.663,.013)
      box(f,ink,s*1.017,.248,0,.041,.048,1.481)
    }
    for(let i=-5;i<=5;i++)box(f,steel,0,.447,i*.136,Math.sqrt(.81**2-(i*.136)**2)*2,.016,.022)
    box(f,gun,0,-.121,.012,2.493,.075,1.624)
    for(let i=-6;i<=6;i++)box(f,ice,0,-.157,i*.122,2.458,.038,.068)
    box(f,ink,0,-.072,1.026,2.716,.14,.061)
    box(f,lamp,0,-.073,1.069,2.603,.074,.032)
  }
  box(fixed,gun,0,7.528,-4.897,22.574,.193,.237)
  for(const s of [-1,1]){
    const x=s*11.164
    box(fixed,steel,x,8.484,-4.875,.234,1.329,.274,.013)
    box(fixed,cloud,x,9.144,-.655,.242,.16,8.727,.023)
    box(fixed,gun,x,9.079,-.611,.137,.154,8.741)
    box(fixed,alloy,x,8.632,-3.807,.137,.146,2.283).rotation.x=-.378
    box(fixed,cloud,x,8.932,trackZ,.179,.416,.216,.012)
    box(fixed,gun,x,8.704,trackZ,.246,.098,.956,.011)
  }
  // Rail beam has an open central slot; the moving hanger clears the two tracks.
  for(const s of [-1,1]){
    const z=trackZ+s*.279
    box(fixed,steel,0,8.588,z,23.236,.143,.28,.012)
    box(fixed,alloy,0,8.398,z,23.235,.273,.126,.011)
    box(fixed,gun,0,8.278,z,23.231,.061,.274,.009)
    box(fixed,blue,0,8.436,z+s*.071,23.195,.075,.025)
    for(let j=0;j<13;j++){
      const x=(j-6)*1.826
      box(fixed,gun,x,8.476,z+s*.092,.131,.221,.042)
      box(fixed,led,x,8.494,z+s*.122,.054,.053,.027)
    }
  }
  for(const s of [-1,1]){
    box(fixed,ink,s*11.559,8.423,trackZ,.217,.458,.877,.027)
    for(let i=-1;i<=1;i++)box(fixed,yellow,s*11.559,8.438+i*.104,trackZ+.45,.144,.042,.022)
  }
  h.bake(fixed)

  // Belt-suspended hoist. All motion, including the returning empty car and
  // the two exchange shuttles, is evaluated from one reversible timeline.
  const car=group(parent,0,0,trackZ)
  const carriage=group(car)
  box(carriage,ink,0,8.294,0,1.801,.359,.199,.033)
  box(carriage,gun,0,8.047,0,2.071,.156,.936,.049)
  box(carriage,white,0,7.738,0,2.133,.554,1.254,.087)
  box(carriage,blue,0,7.572,0,2.146,.151,1.269,.048)
  box(carriage,ink,0,7.404,0,1.742,.149,1.091,.043)
  sign(carriage,0,7.815,.634,.955,'OHT   04','BAY  ·  04')
  for(const s of [-1,1]){
    box(carriage,gun,s*.977,7.481,0,.227,.463,1.166,.033)
    box(carriage,ice,s*.971,7.273,0,.199,.332,1.083,.025)
    box(carriage,led,s*.747,7.807,.632,.276,.083,.025)
    box(carriage,gun,s*.741,7.798,-.631,.288,.126,.023)
    for(let j=-1;j<=1;j++)box(carriage,gun,s*1.064,7.84,j*.256,.026,.114,.073)
    for(const side of [-1,1]){
      const wheel=cyl(carriage,dark,s*.632,8.401,side*.121,.116,.075,18)
      wheel.rotation.x=halfPi
    }
  }
  const gripper=group(car)
  box(gripper,ink,0,1.175,0,1.021,.141,.785,.034)
  box(gripper,steel,0,1.28,0,.895,.082,.578,.026)
  box(gripper,yellow,0,1.193,.397,.367,.061,.014)
  for(const s of [-1,1]){
    box(gripper,alloy,s*.411,1.221,0,.128,.187,.665,.018)
  }
  const belts=[]
  for(const x of [-.38,.38])for(const z of [-.247,.247])belts.push(box(car,ink,x,0,z,.068,1,.026))
  const payload=foUp(parent,0,0,trackZ), next=foUp(parent,right,shelf,trackZ)
  for(const o of [payload,next,carriage,gripper])h.bake(o)
  const jaws=[-1,1].map(side=>{
    const jaw=group(gripper)
    box(jaw,gun,side*.286,1.081,0,.093,.137,.401,.009)
    box(jaw,gold,side*.235,1.016,0,.125,.040,.373,.007)
    return {side,jaw}
  })
  const fromTool=.999, raised=5.895
  function update(progress){
    const f=T.MathUtils.clamp(progress,0,1)
    const up=smooth(f,.008,.236), across=smooth(f,.236,.527), down=smooth(f,.527,.663)
    const release=smooth(f,.677,.777), back=smooth(f,.777,.912), engage=smooth(f,.912,.986)
    const clearance=.119*(smooth(f,.663,.677)-smooth(f,.986,1))
    const stow=smooth(f,.699,.885), supply=smooth(f,.771,.935)
    const carX=right+(left-right)*(across-back)
    const loadY=shelf+(raised-shelf)*(up-down)
    const liftY=loadY+(raised-shelf)*(release-engage)
    car.position.x=carX
    gripper.position.y=liftY
    for(const {side,jaw} of jaws)jaw.position.x=side*clearance
    for(const belt of belts){
      const bottom=liftY+1.229, top=7.377
      belt.scale.y=top-bottom
      belt.position.y=(top+bottom)/2
    }
    trackDoor.position.y=2.454+1.512*(smooth(f,.633,.694)-smooth(f,.888,.954))
    bufferDoor.position.y=2.454+1.512*(smooth(f,.696,.769)-smooth(f,.937,.998))
    payload.position.set(right+(left-right)*across,loadY,trackZ+(fromTool-trackZ)*stow)
    next.position.z=fromTool+(trackZ-fromTool)*supply
    payload.visible=f<.953
    next.visible=f>.694
  }
  update(0)
  return {update,layers:()=>[
    {name:'涂胶显影机',pos:[-9.31,4.956,2.20]},
    {name:'EUV 光刻机',pos:[-.97,5.86,2.32]},
    {name:'晶圆盒缓存区',pos:[9.67,4.032,2.21]},
    {name:'架空搬送轨道',pos:[3.414,8.454,3.787]}
  ]}
}
