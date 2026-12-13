import * as T from 'three'
import * as h from './geo.js'
// Screen-space occlusion can't see a hidden bay under the slab. Project its
// footprint and narrow contact penumbrae at the eight load-bearing positions.
export function footprint(root){
  const tex=h.canvasTex(1536,768,(ctx,w,d)=>{
    const unit=w/16
    function stamp(x,z,sx,sz,blur,opacity,round){
      ctx.save();ctx.filter='blur('+blur+'px)'
      ctx.translate(w/2+x*unit,d/2+z*unit)
      ctx.fillStyle='rgba(6,17,37,'+opacity+')';ctx.beginPath()
      if(round)ctx.ellipse(0,0,unit*sx/2,unit*sz/2,0,0,Math.PI*2)
      else ctx.rect(-unit*sx/2,-unit*sz/2,unit*sx,unit*sz)
      ctx.fill();ctx.restore()
    }
    stamp(0,0,12.5,4.87,50,.26,false);stamp(0,0,12.10,4.46,18,.49,false)
    stamp(.06,.01,11.64,4.17,6,.34,false)
    for(const x of [-5.38,-2.8,1.3,5.18])for(const z of [-1.78,1.78]){
      stamp(x,z,.71,.72,6,.55,true);stamp(x,z,.492,.50,1,.94,true)
    }
  })
  const g=h.mesh(root,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),0,-.012,0,new T.PlaneGeometry(16,8))
  g.rotation.x=-Math.PI/2
}
// A microfinish layer on real surfaces, in object-world coordinates. Smooth
// optical coatings and screen graphics are intentionally left alone.
export function finishes(vehicle){
  const pairs=new Map(),surfaces=[]
  const N=384,data=new Uint8Array(N*N*4)
  let state=51996
  function sample(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
  for(let y=0;y<N;y++){
    let a=sample()
    for(let x=0;x<N;x++){
      a=a*.91+.09*sample()
      const off=(y*N+x)*4
      data[off]=sample()*255;data[off+1]=Math.max(0,Math.min(255,a*357-51))
      data[off+2]=sample()*255;data[off+3]=255
    }
  }
  const texture=new T.DataTexture(data,N,N)
  texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;texture.needsUpdate=true
  vehicle.traverse(o=>{
    if(!o.isMesh)return
    const src=o.userData.original??o.material
    if(!src.isMeshStandardMaterial||src.transparent||src.map||src.roughness<.16)return
    if(!pairs.has(src)){
      const coat=src.clone()
      const hard=coat.metalness>.52
      if(hard){
        coat.roughness=Math.max(.172,coat.roughness*.865)
        coat.metalness=Math.min(.95,coat.metalness+.04)
      }else if(coat.color.r>.39)coat.roughness=.39
      coat.onBeforeCompile=shader=>{
        shader.uniforms.finishTexture={value:texture}
        shader.vertexShader='varying vec3 surfaceXYZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceXYZ=(modelMatrix*vec4(position,1.)).xyz;')
        shader.fragmentShader='varying vec3 surfaceXYZ;uniform sampler2D finishTexture;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          vec2 sheetCoord=surfaceXYZ.xy+surfaceXYZ.z*vec2(.461,.736);
          vec2 streak=texture2D(finishTexture,sheetCoord*vec2(.085,1.66)).rg-.5;
          vec3 grain=texture2D(finishTexture,sheetCoord*vec2(.90,.95)).rgb-.5;
          vec3 variation=texture2D(finishTexture,sheetCoord*vec2(.012,.017)).rgb-.5;
          roughnessFactor=clamp(roughnessFactor+.095*grain.x+.037*variation.b+.097*streak.y,.13,.94);
          diffuseColor.rgb*=1.+.045*grain.z+.016*variation.r+.036*streak.y;
        `).replace('#include <normal_fragment_maps>',`
          #include <normal_fragment_maps>
          normal=normalize(normal+vec3(grain.x,grain.z,streak.y)*.012);
        `)
      }
      coat.customProgramCacheKey=()=> 'lens-finish-02'
      pairs.set(src,coat)
    }
    surfaces.push([o,src,pairs.get(src)])
  })
  return shown=>{for(const [mesh,a,b] of surfaces)mesh.material=shown?b:a}
}
