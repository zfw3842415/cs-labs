// Only needed to refresh the checked-in catalog. Every course keeps its own tsconfig.
import {execFileSync} from 'node:child_process'
import {readFileSync, writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const siblings = resolve(root, process.env.COURSE_ROOT || '..')
const projects = ['dragon-book', 'csapp-lab', 'kernel-lab', 'container-lab','code-lab']
const extract = [
  ...Array(2).fill(`
    import {chapters} from './src/course/index.ts'
    import {registry} from './src/lab/index.ts'
    const groups = chapters.map(ch => ({
      id:ch.id, title:ch.title,
      lessons:ch.sections.map(s => ({
        id:s.id, name:s.title, tags:s.topics.map(t=>t[1]), demo:registry[s.id]?.title,
      }))
    }))
    const labs = []
  `),
  `
    import {chapters} from './src/course.ts'
    import {labs as benches} from './src/labs.ts'
    const groups = chapters.map(ch => ({
      id:ch.id, title:ch.name,
      lessons:ch.units.map(s=>({id:s.id, name:s.name, tags:s.topics.map(t=>t[1])}))
    }))
    const labs = benches.map(x=>({path:'lab/'+x.id,name:x.name,tags:[x.label,x.headline]}))
  `,
  `
    import {chapters,books} from './src/catalog.ts'
    import {byId} from './src/content/index.ts'
    import {topics} from './src/content/subtopics.ts'
    import {missions} from './src/labs.ts'
    const groups = chapters.map(ch => ({
      id:ch.id, title:books[ch.track].name+' · '+ch.title,
      lessons:ch.items.map(({id})=>{
        const unit=byId.get(id)
        return {id,name:unit.title,tags:[...topics(id).map(t=>t.label),...unit.sections.map(t=>t[0])]}
      })
    }))
    const labs = missions.map(x=>({path:'workbench/'+x.track+'/'+x.id,name:books[x.track].name+' · '+x.label,tags:[x.objective]}))
  `,
  `
    import {chapters} from './src/course/index.ts'
    const groups=chapters.map(c=>({id:String(c.id),title:c.title,lessons:c.units.map(u=>({id:u.id,name:u.title,tags:[...u.tags,c.lab]}))}))
    const labs=chapters.map(c=>({path:'lab/'+c.id,name:c.lab,tags:[c.title,...c.units.flatMap(u=>u.tags)]}))
  `
]
const exported = projects.map((project,i)=>{
  const cwd=resolve(siblings,project)
  const store=readFileSync(resolve(cwd,i<2?'src/lib/record.ts':'src/store.ts'),'utf8')
  const key=store.match(/(?:^|\n)(?:export )?const (?:key|storeName|storageKey)\s*=\s*'([.a-z0-9-]+)'/)?.[1]
  assert.match(key,i===3 ? /^dockyard-[.a-z0-9-]+$/ : /^(dragon|csapp|kernel-lab|code-lab)[.-].*study/)
  const source = extract[i]+'\nprocess.stdout.write(JSON.stringify({groups,labs}))'
  const {groups,labs} = JSON.parse(execFileSync(process.execPath,
    ['--import','tsx','--input-type=module','-e',source],{cwd,encoding:'utf8'}))
  const lessons = groups.flatMap(g=>g.lessons)
  assert.equal(new Set(lessons.map(x=>x.id)).size,lessons.length)
  for (const s of lessons) {
    assert.ok(s.name && s.id)
    s.tags = [...new Set(s.tags)].filter(t => t && t!==s.name)
  }
  if(i===0) labs.push({name:'小型编译器工作台',path:'labs/A.9/workbench',tags:['词法分析','语法树','三地址代码']})
  if(i===1) labs.push({name:'Y86-64 处理器工作台',path:'labs/4.1/workbench',tags:['指令','寄存器','流水线']})
  console.log(project,lessons.length,'lessons,',labs.length+lessons.filter(x=>x.demo).length,'labs')
  return {key,groups,labs}
})
// Keep each course chapter on its own line for readable catalog diffs.
const json = '[\n'+exported.map(({key,groups,labs})=>[
  '  {"key":'+JSON.stringify(key)+',"groups":[',
  groups.map(x=>'    '+JSON.stringify(x)).join(',\n'),
  '  ],"labs":'+JSON.stringify(labs)+'}',
].join('\n')).join(',\n')+'\n]\n'
const target=resolve(root,'src/catalog.json')
if(process.argv.includes('--check')) assert.ok(readFileSync(target,'utf8')===json,'Run npm run index to update the catalog')
else writeFileSync(target,json)
