import {renderToStaticMarkup} from 'react-dom/server'
import {readFileSync,writeFileSync} from 'node:fs'
import {courses,link} from '../src/model'
import {App} from '../src/App'

// Ship legible cover art and real course links before scripts arrive.
// The first client render replaces the static copy with personalized controls.
const page=renderToStaticMarkup(<App/>)
for(const item of courses) {
  if(!page.includes('href="'+link(item)+'"'))throw Error('Missing link to '+item.id)
}
const path='dist/index.html'
const html=readFileSync(path,'utf8')
const slot='<div id="root"></div>'
if(!html.includes(slot))throw Error('Missing prerender slot')
const basic='<noscript><style>.topbar nav,.tour,.masthead button,.head-tools button,.pipe,.book-controls,.picks .text-link{display:none}</style></noscript>'
writeFileSync(path,html.replace(slot,()=>basic+'<div id="root">'+page+'</div>'))
