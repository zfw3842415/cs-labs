import {createServer} from 'node:http'
import {fileURLToPath} from 'node:url'
import {resolve,extname} from 'node:path'
import {createReadStream,statSync} from 'node:fs'
const root=resolve(fileURLToPath(new URL('../',import.meta.url)),process.env.COURSE_ROOT||'..')
const projects=new Map([['cs-labs','cs-labs'],['dragon-book-lab','dragon-book'],['csapp-lab','csapp-lab'],['kernel-lab','kernel-lab'],['container-lab','container-lab'],['code-lab','code-lab']])
const mime={'.mp3':'audio/mpeg','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.txt':'text/plain;charset=utf-8','.zip':'application/zip'}
const port=5217
const server=createServer((req,res)=>{
  try{
    const route=req.url.split('?')[0].match(/^\/([a-z-]+)\/(index\.html|mark\.svg|THIRD_PARTY_NOTICES\.txt|kernel-examples\.zip|offline\.html|assets\/[A-Za-z0-9_.-]+)?$/)
    if(req.headers.host!=='127.0.0.1:'+port||!route||!projects.has(route[1])||!['GET','HEAD'].includes(req.method))throw Error()
    const folder=route[1]==='cs-labs'?fileURLToPath(new URL('../',import.meta.url)):resolve(root,projects.get(route[1]))
    const file=resolve(folder,'dist',route[2]||'index.html')
    if(!mime[extname(file)]||!statSync(file).isFile())throw Error()
    res.writeHead(200,{'content-type':mime[extname(file)],'cache-control':'no-store'})
    if(req.method==='HEAD')return res.end()
    createReadStream(file).pipe(res)
  }catch{res.writeHead(404);res.end()}
})
server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/cs-labs/'))
