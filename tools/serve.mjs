// Local preview. Default scope is loopback only.
import {createServer} from 'node:http'
import {stat,readFile} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {snapshot,localRequest} from './bridge.mjs'
const port=+(process.argv.slice(2).find(k=>/^\d+$/.test(k))||4388)
const live=process.argv.includes('--live')
const root=fileURLToPath(new URL('../',import.meta.url))
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.csv':'text/csv; charset=utf-8','.json':'application/json','.mp3':'audio/mpeg','.gz':'application/gzip'}
createServer(async(req,res)=>{
 try{
   const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
   if(pathname==='/local/snapshot'){
     if(!live||!localRequest(req,port))throw 0
     try{
       const data=await snapshot()
       res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Cross-Origin-Resource-Policy':'same-origin','X-Content-Type-Options':'nosniff'})
       res.end(JSON.stringify(data))
     }catch{res.writeHead(503);res.end('Offline')}
     return
   }
   let url=pathname.replace(/^\/litholab-twin(?=\/|$)/,'')
   if(!url.startsWith('/')||url.includes('\\')||url.split('/').some(p=>p.startsWith('.')||p==='node_modules'))throw 0
   if(url.endsWith('/'))url+='index.html'
   let file=path.resolve(root,'.'+url)
   if(!file.startsWith(root))throw 0
   const st=await stat(file)
   if(st.isDirectory()){res.writeHead(301,{Location:pathname+'/'});res.end();return}
   const buf=await readFile(file)
   const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
   let a=range?+range[1]:0,b=range?.[2]?Math.min(+range[2],buf.length-1):buf.length-1
   if(a>b){res.writeHead(416);res.end();return}
   res.writeHead(range?206:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':b-a+1,'Cache-Control':'no-store','Accept-Ranges':'bytes',...(range?{'Content-Range':`bytes ${a}-${b}/${buf.length}`}:{})})
   res.end(req.method==='HEAD'?undefined:buf.subarray(a,b+1))
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log('LithoLab on http://127.0.0.1:'+port+'/litholab-twin/'+(live?' (read-only local bridge enabled)':'')))
