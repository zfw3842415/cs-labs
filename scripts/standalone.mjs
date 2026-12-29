import {embedMusic} from './music.mjs'
import {writeFileSync,readFileSync,copyFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const root=fileURLToPath(new URL('../',import.meta.url))
const from=path=>readFileSync(resolve(root,'tmp/standalone',path),'utf8')
const js=code=>code.replace(/<\/script/ig,'<\\/script')
const icon='data:image/svg+xml;base64,'+Buffer.from(from('mark.svg')).toString('base64')
const page=from('index.html')
  .replace(/<link rel="icon"[^>]+>/,'<link rel="icon" href="'+icon+'">')
  .replace(/<link rel="stylesheet"[^>]* href="([^"]+)"[^>]*>/g,(_,file)=>'<style>'+from(file)+'</style>')
  .replace(/<script type="module"[^>]* src="([^"]+)"[^>]*><\/script>/g,(_,file)=>'<script type="module">'+js(from(file))+'</script>')
if(page.includes('="./assets/')||page.includes('="./mark.svg"')||!page.includes('<style>')||!page.includes('<script type="module">'))throw Error('Incomplete standalone document')
copyFileSync(resolve(root,'THIRD_PARTY_NOTICES.txt'),resolve(root,'dist/THIRD_PARTY_NOTICES.txt'))
const standalone=embedMusic(page)
writeFileSync(resolve(root,'dist/offline.html'),standalone)
console.log('Standalone home',Buffer.byteLength(standalone),'bytes')
