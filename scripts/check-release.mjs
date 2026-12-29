import {checkMusic,musicFiles} from './music.mjs'
import {execFileSync} from 'node:child_process'
import {readdirSync,readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {strict as assert} from 'node:assert'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const audioBytes=checkMusic()
const root=fileURLToPath(new URL('../',import.meta.url))
const read=path=>readFileSync(resolve(root,path))
const pairs=['dragon-book-lab','csapp-lab','kernel-lab','container-lab','code-lab']
const publicFiles=readdirSync(resolve(root,'dist'),{recursive:true,withFileTypes:true})
 .filter(x=>x.isFile()).map(x=>resolve(x.parentPath,x.name).slice(root.length+5).replaceAll('\\','/'))
const allowed=new Set([...musicFiles,'.nojekyll','index.html','offline.html','THIRD_PARTY_NOTICES.txt','mark.svg'])
for(const f of allowed)assert.ok(publicFiles.includes(f),'Missing '+f)
let js=0
for(const file of publicFiles){
  assert.ok(allowed.has(file)||/^assets\/[A-Za-z0-9_.-]+\.(js|css)$/.test(file),'Unexpected public file '+file)
  const bytes=read('dist/'+file)
  assert.ok(bytes.length<(file==='offline.html'?1000000+audioBytes:musicFiles.includes(file)?1500000:1000000),'Large output '+file)
  assert.ok(!/local-book|JVBERi0x|%PDF-|Users[\\/]Administrator|BEGIN (RSA |OPENSSH )?PRIVATE KEY/.test(bytes.toString()),'Private material in '+file)
  if(file.endsWith('.js')) js+=gzipSync(bytes).length
}
assert.ok(js<215000,'Check transfer size '+js)
for(const file of ['index.html','offline.html']){
  const html=read('dist/'+file).toString()
  for(const path of pairs)assert.ok(html.includes(path),'Missing course '+path)
  assert.ok(html.includes('https://zfw3842415.github.io/'))
  assert.ok(html.includes('https://github.com/zfw3842415/'))
  if(file==='offline.html')assert.ok(!/(src|href)="\.\//.test(html),'Offline file depends on local resources')
  else{
    for (const m of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))assert.ok(publicFiles.includes(m[1]),m[1])
    assert.equal((html.match(/class="book-link"/g)||[]).length,5)
    for(const path of pairs)assert.ok(html.includes('href="https://zfw3842415.github.io/'+path+'/"'))
  }
}
const tracked=execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean)
assert.ok(tracked.includes('src/catalog.json')&&tracked.includes('src/App.tsx'))
for(const file of tracked){
  assert.ok(!/^(tmp|dist|node_modules)\/|\.pdf$|\.zip$|^\.env|\.local\.html$/i.test(file),'Unexpected source file '+file)
  assert.ok(read(file).length<(musicFiles.some(f=>file==='public/'+f)?1500000:1000000))
}
console.log('Validated',tracked.length,'source files and',publicFiles.length,'distribution files. Gzipped JS:',js,'bytes.')
