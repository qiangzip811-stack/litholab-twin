import {build} from 'esbuild'
import {readFile,writeFile,mkdir,readdir,unlink} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const get=p=>readFile(p,'utf8')
const digest=b=>createHash('sha256').update(b).digest('hex').slice(0,12)
const offline=process.argv.includes('--offline')
const root=process.cwd()
const config={bundle:true,platform:'browser',minify:true,legalComments:'inline',target:['es2020','safari15'],loader:{'.bin':'binary'},charset:'utf8',write:false}
const single=async(entry,extra={})=>(await build({...config,entryPoints:[entry],format:'iife',...extra})).outputFiles[0].text
const worker=await single('src/compute.worker.js')
const licenses=(await get('THIRD_PARTY_NOTICES.txt')).replaceAll('--','—')
const template=await get('src/layout.html')
const title=template.replace('<!doctype html>','<!doctype html>\n<!--\n'+licenses+'\n-->')
const css=(await Promise.all(['style','details','responsive','fine','integrated'].map(k=>get('src/'+k+'.css')))).join('\n')
await mkdir('app',{recursive:true})
if(!offline){
 const cn=`app/engine-${digest(worker)}.js`
 const res=await build({...config,entryPoints:['src/main.js'],metafile:true,format:'esm',splitting:true,outdir:'app',entryNames:'[name]-[hash]',chunkNames:'chunk-[hash]',define:{__ENGINE__:JSON.stringify('./'+cn),__OFFLINE__:'false'}})
 const entry=Object.entries(res.metafile.outputs).find(([,o])=>o.entryPoint==='src/main.js')[0]
 const files=new Set([path.basename(cn)])
 await writeFile(cn,worker)
 for(const o of res.outputFiles){await writeFile(o.path,o.contents);files.add(path.basename(o.path));console.log(path.relative(root,o.path),o.contents.length)}
 const html=title.replace('/* CSS */',()=>css).replace('<!-- APP -->',`<script type="module" src="./${entry}"></script>`)
 await writeFile('index.html',html)
 for(const f of await readdir('app'))if(/^(main|engine|chunk)-[\w-]+\.js$/.test(f)&&!files.has(f))await unlink('app/'+f)
}else{
 const dest=process.argv[process.argv.indexOf('--offline')+1]||'local'
 await mkdir(dest,{recursive:true})
 const js=await single('src/main.js',{define:{__ENGINE__:'""',__OFFLINE__:'true'}})
 const packed={'docs/litholab-twin-qr.png':(await readFile('docs/litholab-twin-qr.png')).toString('base64')}
 for(const dir of ['data/e04','data/solver','data/rays','examples','assets','assets/guide/soft','assets/guide/steady','tour/voices/soft','tour/voices/steady']){
  for(const f of await readdir(dir)) {
    if(!/\.(?:json|bin|webp|png|csv|gz|svg|mp3)$/.test(f)||f==='e04.json.gz'||f==='run.bin')continue
    const k=dir+'/'+f;packed[k]=(await readFile(k)).toString('base64')
  }
 }
 const script=`globalThis.__EUV_FILES=${JSON.stringify(packed)};globalThis.__EUV_WORKER=${JSON.stringify(worker)};\n${js}`
 let html=title.replace('/* CSS */',()=>css).replace('<!-- APP -->',()=>'<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script>')
 for(const [k,v] of Object.entries(packed)) if(k.endsWith('.svg'))html=html.replaceAll('./'+k,'data:image/'+(k.endsWith('.svg')?'svg+xml':k.split('.').pop())+';base64,'+v)
 await writeFile(path.join(dest,'LithoLab-Twin.html'),html)
 console.log('Offline research copy:',Buffer.byteLength(html),'bytes')
}
