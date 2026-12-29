import {strict as assert} from 'node:assert'
import test from 'node:test'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import {App} from '../src/App'
import {courses,displayId,experiments,featured,findEntries,lessons,library,link,parseRoute,progressFor} from '../src/model'

test('Five volumes share a Pages origin and have unique published destinations',()=>{
  assert.deepEqual(courses.map(c=>link(c)),[
    'https://zfw3842415.github.io/dragon-book-lab/',
    'https://zfw3842415.github.io/csapp-lab/',
    'https://zfw3842415.github.io/kernel-lab/',
    'https://zfw3842415.github.io/container-lab/',
    'https://zfw3842415.github.io/code-lab/',
  ])
  assert.equal(new Set(library.map(v=>v.key)).size,5)
})
test('The non-JavaScript shelf exposes all destinations',()=>{
  const html=renderToStaticMarkup(createElement(App))
  for(const c of courses)assert.ok(html.includes('href="'+link(c)+'"'))
  assert.equal((html.match(/class="binding"/g)||[]).length,5)
  assert.ok(html.includes('https://github.com/zfw3842415/cs-labs'))
})
test('Catalog matches all five course inventories',()=>{
  assert.deepEqual(library.map(v=>[v.chapters.length,v.lessons.length,v.experiments.length]),[
    [14,106,107],[13,107,108],[25,147,10],[24,105,17],[25,75,25],
  ])
  assert.equal(lessons.length,540)
  assert.equal(experiments.length,267)
  assert.equal(new Set([...lessons,...experiments].map(x=>x.key)).size,807)
})
test('Every indexed section belongs to the intended route and topic group',()=>{
  for(const [i,volume] of library.entries()){
    for(const entry of volume.lessons) {
      assert.equal(volume.byId.get(entry.id),entry)
      assert.equal(entry.path,(i<2?'learn/':'lesson/')+entry.id)
      assert.match(entry.id,/^[a-zA-Z0-9.]+$/)
      assert.ok(entry.name.trim()&&entry.section.trim())
      assert.ok(entry.tags.every(tag=>typeof tag==='string'))
      const href=new URL(link(volume.course,entry.path))
      assert.equal(href.hash,'#/'+entry.path)
      assert.equal(href.pathname,'/'+volume.course.slug+'/')
    }
  }
})
test('All experiments use supported course routes',()=>{
  for(const x of experiments){
    const v=library.find(item=>item.course===x.course)!
    if(x.course.id==='containers') assert.match(x.path,/^workbench\/(docker|kube|compose)\/[a-z]+$/)
    else if(x.course.id==='code')assert.ok(v.chapters.some(c=>'lab/'+c.id===x.path))
    else if(x.course.id==='kernel')assert.match(x.path,/^lab\/[a-z]+$/)
    else {
      const [section,id,activity]=x.path.split('/')
      assert.equal(section,'labs')
      assert.ok(v.byId.has(id))
      assert.ok(activity==='demo'||activity==='workbench')
    }
  }
  assert.equal(new Set(featured.map(x=>x.entry.key)).size,11)
  assert.equal(new Set(featured.map(x=>x.entry.course.id)).size,5)
})
test('Search accepts the current technology names, aliases and section numbers',()=>{
  assert.deepEqual(findEntries('   K8S  '),findEntries('Kubernetes'))
  assert.deepEqual(findEntries('CSAPP'),findEntries('CS:APP'))
  assert.deepEqual(findEntries('Docker Compose'),findEntries('compose'))
  assert.deepEqual(findEntries('Cache'),findEntries('高速缓存'))
  assert.ok(findEntries('计算机系统 6.4').some(x=>x.path==='labs/6.4/demo'))
  assert.ok(findEntries('Linux 2.2').some(x=>x.name==='进程生命周期'))
  assert.ok(findEntries('1.1').every(x=>displayId(x.id)==='1.1'))
  assert.ok(findEntries('A.1').every(x=>displayId(x.id)==='A.1'))
  assert.equal(findEntries('不存在的标签 7820').length,0)
})
test('A rollout search opens the Kubernetes workbench first and offers the companion lesson',()=>{
  const matches=findEntries('K8s 滚动更新')
  assert.deepEqual(matches.map(x=>[x.kind,x.path]),[
    ['lab','workbench/kube/rollout'],
    ['lesson','lesson/k5.5'],
  ])
  assert.equal(link(matches[0].course,matches[0].path),'https://zfw3842415.github.io/container-lab/#/workbench/kube/rollout')
})
test('The container book indexes Docker, Compose and Kubernetes independently',()=>{
  for(const [q,track,count] of [['Docker','docker',5],['Compose','compose',6],['K8s','kube',6]] as const){
    const hits=findEntries(q,'','lab')
    assert.equal(hits.length,count)
    assert.ok(hits.every(x=>x.path.startsWith('workbench/'+track+'/')))
  }
})
test('Filters isolate lessons, labs and the chosen course',()=>{
  for(const v of library) {
    assert.deepEqual(findEntries('',v.course.id,'lab'),v.experiments)
    assert.deepEqual(findEntries('',v.course.id,'lesson'),v.lessons)
    assert.equal(findEntries('',v.course.id).length,v.experiments.length+v.lessons.length)
  }
})
test('Each course resumes only valid saved IDs and ignores unrelated personal fields',()=>{
  for(const [i,v] of library.entries()){
    const [first,second,third]=v.lessons
    const raw={
      [i===3?'visited':'recent']:[second.id,'bad',second.id,first.id],
      [i<2?'saved':'stars']:[third.id,23],done:[first.id,first.id,null],
      notes:{private:'should-never-appear'},answers:{'1':1},
    }
    const p=progressFor(v,JSON.stringify(raw))
    assert.deepEqual(p.recent,[second,first])
    assert.deepEqual(p.saved,[third])
    assert.deepEqual(p.done,[first])
    assert.equal('notes' in p,false)
    for(const fragment of [null,'{','null','[]','{"recent":1,"saved":[{},"../../"]}']) {
      const p=progressFor(v,fragment)
      assert.deepEqual([p.recent,p.done,p.saved],[[],[],[]])
    }
  }
})
test('Unsupported hashes and invalid filter IDs do not become URLs',()=>{
  assert.deepEqual(parseRoute('#/labs/kernel'),{page:'labs',courseId:'kernel'})
  assert.deepEqual(parseRoute('#/study'),{page:'study',courseId:''})
  assert.equal(parseRoute('#/labs/other').courseId,'')
  assert.equal(parseRoute('#/https://example.org').page,'home')
})

test('编码的 25 个实验和 75 个小节可以检索并从书架直达，学习记录只引用有效小节',()=>{
  const book=library.find(x=>x.key==='code-lab.study.v1')!
  assert.ok(book)
  assert.equal(findEntries('Charles Petzold','code').length,100)
  assert.equal(findEntries('摩尔斯码','code')[0].path,'lesson/1.2')
  assert.equal(findEntries('莫尔斯码','code','lab')[0]?.path,'lab/1')
  assert.equal(findEntries('UTF-8','code','lesson')[0].path,'lesson/20.3')
  assert.equal(findEntries('编码 加法器','code','lab')[0].path,'lab/12')
  assert.deepEqual(parseRoute('#/labs/code'),{page:'labs',courseId:'code'})
  const progress=progressFor(book,JSON.stringify({recent:['17.1','22.1'],done:['25.3','24.1','26.1'],saved:['1.1'],notes:{'17.1':'ignored'}}))
  assert.deepEqual(progress.done.map(x=>x.id),['25.3','24.1'])
  assert.deepEqual(progress.recent.map(x=>x.path),['lesson/17.1','lesson/22.1'])
  assert.equal(link(progress.saved[0].course,progress.saved[0].path),'https://zfw3842415.github.io/code-lab/#/lesson/1.1')
})
