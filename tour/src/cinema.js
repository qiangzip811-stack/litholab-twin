import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import * as h from './geo.js'
import {footprint,finishes} from './finish.js'
import {buildStudio} from './studio.js'

const V=a=>new T.Vector3(...a)
const $=id=>document.getElementById(id)
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
// Camera and point-of-interest paths are in the same coordinates as the
// instrument. Tracks leave the support frame and transfer mechanisms in place.
const shots=[
 {name:'整机外观',aim:[.05,2.63,.3],a:[10.6,6.09,21.1],b:[5.45,6.4,20.02],fov:29,duration:11,closed:true},
 {name:'机罩内部',aim:[-.17,2.68,.15],a:[6.1,8.04,19.5],b:[-3.37,6.87,18.71],fov:31,duration:12},
 {name:'锡滴腔体',aim:[-3.57,2.91,.01],a:[-.24,3.58,5.77],b:[-1.93,3.97,4.32],fov:33,duration:10},
 {name:'光学镜组',aim:[.47,3.19,-.24],a:[-.45,4.4,8.72],b:[1.22,3.49,6.29],fov:40,duration:11},
 {name:'晶圆交接',aim:[2.44,2.68,.26],a:[2.07,4.02,3.99],b:[2.49,2.055,2.97],fov:34,duration:9},
 {name:'双工件台',aim:[-.13,1.05,.55],a:[1.2,2.73,5.50],b:[-1.18,2.03,5.43],fov:33,duration:10}
]
// Recover linear view depth from the rendered instrument. Use a depth-aware
// aperture kernel, small-radius contact occlusion and a soft highlight rolloff.
const post=`
varying vec2 vUv;
uniform sampler2D image, depthMap;
uniform vec2 pixel;
uniform float nearZ, farZ, focus, aperture;
float dist(vec2 st){
  float d=texture2D(depthMap,st).r;
  return nearZ*farZ/(farZ-d*(farZ-nearZ));
}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec2 uv=vUv;
 float z=dist(uv);
 float blur=clamp((abs(z-focus)/max(.06,z)-.095)*aperture,0.,7.8);
 vec3 raw=texture2D(image,uv).rgb;
 float weight=1.;
 float occ=0.;
 vec2 direction=vec2(0.0,1.0);
 float alpha=grain(gl_FragCoord.xy);
 float ang=alpha*6.283;
 direction=vec2(cos(ang),sin(ang));
 float rad=clamp(0.046*focus/z,0.016,.145);
 for(int i=0;i<18;i++){
   float r=sqrt((float(i)+.5)/18.);
   direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
   vec2 delta=pixel*direction*r;
   float zt=dist(uv+delta*vec2(12.,12.));
   float dif=(z-zt)/(rad*focus);
   occ+=smoothstep(.018,.17,dif)*(1.-smoothstep(.24,.97,dif));
   if(blur>.38){
     vec2 st=uv+delta*blur;
     float zs=dist(st);
     float w=1.-smoothstep(.03,.65,abs(zs-z)/max(z,.15));
     raw+=texture2D(image,st).rgb*w;weight+=w;
   }
 }
 vec3 color=max(vec3(0.),raw/weight)*(1.-.94*occ/18.);
 float vignette=dot(uv-.5,uv-.5);
 color*=1.12-.48*vignette;
 color=color*vec3(.986,1.,1.012);
 // Simple display-referred photographic shoulder after lighting in linear HDR.
 color=max(vec3(0.),color-.010);
 color=(color*(2.1*color+.15))/(color*(2.02*color+.84)+.16);
 color=mix(vec3(dot(color,vec3(.21,.72,.07))),color,1.04);
 color+=.004*(alpha-.5);
 gl_FragColor=vec4(clamp(color,0.,1.),1.);
 #include <colorspace_fragment>
}`
function lensPass(renderer,camera){
  const gl=renderer.getContext()
  const hdr=!!gl.getExtension('EXT_color_buffer_float')
  const buffer=new T.WebGLRenderTarget(4,4,{type:hdr?T.HalfFloatType:T.UnsignedByteType,
    samples:Math.min(4,renderer.capabilities.maxSamples),depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)})
  const uniforms={image:{value:buffer.texture},depthMap:{value:buffer.depthTexture},pixel:{value:new T.Vector2()},nearZ:{value:camera.near},farZ:{value:camera.far},focus:{value:20},aperture:{value:9}}
  const gallery=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  gallery.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:post})))
  return {render(scene,focus,iris){
    const size=renderer.getDrawingBufferSize(new T.Vector2())
    const s=Math.min(1,Math.sqrt(2211840/(size.x*size.y)))
    const w=Math.round(size.x*s),q=Math.round(size.y*s)
    if(buffer.width!==w||buffer.height!==q)buffer.setSize(w,q)
    uniforms.pixel.value.set(1/w,1/q);uniforms.focus.value=focus;uniforms.aperture.value=iris
    renderer.setRenderTarget(buffer);renderer.render(scene,camera)
    renderer.setRenderTarget(null);renderer.render(gallery,flat)
  },sleep(){buffer.setSize(4,4)}}
}
export function cinema(renderer,vehicle,modules,handlers){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.083,94)
  const original=vehicle.parent
  const controls=new OrbitControls(camera,renderer.domElement)
  controls.minDistance=1.08;controls.maxDistance=25;controls.enablePan=false
  controls.maxPolarAngle=Math.PI*.5+.34;controls.minPolarAngle=.11
  controls.enableDamping=!reduce;controls.dampingFactor=.123
  controls.enabled=false
  const room=h.group(scene),studio=buildStudio(room,h)
  const coat=finishes(vehicle)
  footprint(room)
  const main=new T.DirectionalLight(0xfffaef,1.52);main.position.set(-6,11,6)
  main.castShadow=true;main.shadow.mapSize.set(2048,2048)
  Object.assign(main.shadow.camera,{left:-9.8,right:9.8,top:9.8,bottom:-9.8,near:.7,far:40})
  main.shadow.intensity=.69
  main.shadow.camera.updateProjectionMatrix();main.shadow.normalBias=.011;main.shadow.bias=-.00018
  const warm=new T.DirectionalLight(0xcbe3ff,.86);warm.position.set(6,4,-7)
  const fill=new T.HemisphereLight(0xe2eeff,0x647a92,.237)
  const overhead=new T.DirectionalLight(0xf0f7ff,.48);overhead.position.set(2,13,3)
  scene.add(main,fill,warm,overhead)
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const sample=new T.WebGLCubeRenderTarget(256,{type:hdr?T.HalfFloatType:T.UnsignedByteType})
  const cube=new T.CubeCamera(.09,75,sample)
  cube.position.set(0,3.6,0);cube.update(renderer,scene)
  const gen=new T.PMREMGenerator(renderer)
  scene.environment=gen.fromCubemap(sample.texture).texture;scene.environmentIntensity=.58
  sample.dispose();gen.dispose()
  scene.background=new T.Color(0xabbacd)
  scene.fog=new T.FogExp2(0xd8e3e8,.0041)
  const pass=lensPass(renderer,camera)
  let id=0,running=!reduce,before=0,elapsed=0,need=true,active=false,iris=true
  const bar=$('shots')
  bar.innerHTML=shots.map((s,i)=>'<button data-shot="'+i+'"><span>0'+(i+1)+'</span>'+s.name+'</button>').join('')
  Array.from(bar.children).forEach((b,i)=>b.onclick=()=>select(i))
  function sync(){
    $('camPlay').textContent=running?'暂停运镜':'自动运镜'
    $('camPlay').setAttribute('aria-pressed',running)
    $('camLens').textContent=iris?'浅景深':'全景深'
    $('camLens').setAttribute('aria-pressed',iris)
    $('camTime').textContent=String(Math.floor(elapsed)).padStart(2,'0')+' s'
  }
  function pose(t){
    const s=shots[id],p=t*t*(3-2*t)
    const k=V(s.aim)
    if(id===3){k.x+=.09*p;k.y-=.11*p}
    if(id===4){k.x+=.16*p;k.y-=.04*p}
    k.x+=((id===1?.48:.157)*(p-.5))
    camera.position.lerpVectors(V(s.a),V(s.b),p)
    camera.position.y+=.085*Math.sin(t*Math.PI)
    controls.target.copy(k);camera.lookAt(k);controls.update()
    need=true
  }
  function size(){
    const c=renderer.domElement
    camera.aspect=c.clientWidth/Math.max(c.clientHeight,1)
    const k=shots[id].fov*Math.PI/360
    camera.fov=360/Math.PI*Math.atan(Math.tan(k)*Math.max(1,1.61/camera.aspect))
    camera.updateProjectionMatrix();need=true
  }
  function select(i){
    id=(i+shots.length)%shots.length;elapsed=0
    modules.shell.visible=!!shots[id].closed
    Array.from(bar.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===id))
    const b=bar.children[id];bar.scrollLeft=b.offsetLeft+b.clientWidth/2-bar.clientWidth/2
    $('camName').textContent=shots[id].name
    renderer.shadowMap.needsUpdate=true;size();pose(reduce?.39:0);sync()
  }
  function play(v){running=v;if(v)pose(elapsed/shots[id].duration);sync()}
  controls.addEventListener('start',()=>play(false))
  controls.addEventListener('change',()=>need=true)
  $('camPlay').onclick=()=>play(!running)
  $('camLens').onclick=()=>{iris=!iris;sync();need=true}
  $('camReset').onclick=()=>select(id)
  $('camClose').onclick=handlers.exit
  function show(){
    active=true;controls.enabled=true;coat(true);scene.add(vehicle);running=!reduce;before=performance.now()
    select(0)
  }
  function hide(){
    active=false;controls.enabled=false
    coat(false);original.add(vehicle);pass.sleep();renderer.shadowMap.needsUpdate=true
  }
  function draw(t){
    if(!active)return
    const dt=Math.min((t-before)/1000,.14)
    if(dt<1/32&&!need)return
    before=t
    if(running){
      elapsed+=dt
      if(elapsed>=shots[id].duration)select(id+1)
      pose(elapsed/shots[id].duration)
      $('camTime').textContent=String(Math.floor(elapsed)).padStart(2,'0')+' s'
    }else controls.update()
    if(!need)return
    if(camera.position.y<.38){
      camera.position.y=.38;camera.lookAt(controls.target)
    }
    studio.update?.(t/1000,camera)
    pass.render(scene,camera.position.distanceTo(controls.target),iris?(id<2?7.1:9.3):0);need=false
  }
  return {show,hide,draw,size,step:dir=>select(id+dir),toggle:()=>play(!running)}
}
