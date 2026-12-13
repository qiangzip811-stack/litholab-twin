const finite=Number.isFinite,clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
const palettes={
 temp:['#123c9a','#216cdc','#36a7e4','#20c6c0','#70d6a0','#f1e669','#ff9f39','#d63a32'],
 shape:['#133b99','#2876dd','#63ade6','#dcebf8','#f7f9fc','#f6dfac','#f2aa5f','#e4613c','#a62137'],
 flux:['#122b63','#2a55b2','#2988cb','#11c3b2','#a9e269','#fed545','#f97b2a','#d62b3a'],
 opd:['#1e3484','#4269bb','#79a7de','#bfdaf3','#f8fbfe','#f7d7b4','#efa061','#d95b37','#9b254a'],
 image:['#061632','#0c2b5a','#10458c','#126cae','#139abe','#28c3bd','#88e3b5','#eeefd1','#fffddf'],
 diff:['#162266','#335cbe','#5089e1','#96bcf4','#f7fbff','#f9d5b3','#f49a59','#d65737','#992141']
}
export const shades=Object.fromEntries(Object.entries(palettes).map(([k,colors])=>{
 const list=colors.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)))
 const z=Array.from({length:256},(_,i)=>{
  const a=i/255*(list.length-1),j=Math.min(list.length-2,Math.floor(a))
  return list[j].map((v,l)=>Math.round(v+(list[j+1][l]-v)*(a-j)))
 })
 return [k,z]
}))
export const ramp=(layer,x,span)=>!finite(x)?[184,193,205]:shades[layer][clamp(Math.round((x-span[0])*255/(span[1]-span[0]||1)),0,255)]
export const grad=layer=>'linear-gradient(90deg,'+palettes[layer].join(',')+')'
