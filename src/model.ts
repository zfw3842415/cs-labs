import catalog from './catalog.json'

export const courses = [
  {id:'compilers',slug:'dragon-book-lab',name:'编译原理',english:'Compilers',mark:'COMPILERS',aliases:'编译器 dragon book 龙书',contents:'learn/1.1',description:'从源代码到目标指令，观察词法、语法分析和优化过程。'},
  {id:'systems',slug:'csapp-lab',name:'计算机系统',english:'Computer Systems',mark:'CS:APP',aliases:'深入理解计算机系统 cs:app csapp',contents:'learn/1.1',description:'跟踪一条指令，理解处理器、存储层次和并发。'},
  {id:'kernel',slug:'kernel-lab',name:'Linux 内核',english:'Linux Kernel',mark:'LINUX KERNEL',aliases:'深入Linux内核架构 操作系统 os',contents:'course',description:'跟随一次系统调用，了解进程调度、虚拟内存和文件系统。'},
  {id:'containers',slug:'container-lab',name:'Docker 与 Kubernetes',english:'Cloud Native',mark:'CONTAINERS',aliases:'容器 云原生 集群 dockyard',contents:'courses',description:'构建容器镜像，用 Compose 编排服务，再部署到 Kubernetes。'},
  {id:'code',slug:'code-lab',name:'编码',english:'Code',mark:'CODE',aliases:'隐匿在计算机软硬件背后的语言 Charles Petzold 佩措尔德',contents:'course',description:'从电报码、开关和逻辑门出发，搭出一台计算机。'},
] as const

export type Course = (typeof courses)[number]
export type CourseId = Course['id']
export type Category = 'lesson'|'lab'
export type Entry = {
  course: Course
  name: string
  path: string
  kind: Category
  id: string
  section: string
  tags: string[]
  key: string
}
type Chapter = {id:string,title:string,lessons:{id:string,name:string,tags:string[],demo?:string}[]}
export const base = 'https://zfw3842415.github.io/'
export const source = 'https://github.com/zfw3842415/'
export function link(course:Course, path='') {
  const host=typeof location!=='undefined' && ['localhost','127.0.0.1'].includes(location.hostname)
    && location.pathname.startsWith('/cs-labs/') ? location.origin+'/' : base
  return host+course.slug+'/'+(path?'#/'+path:'')
}
export function displayId(id:string) {
  return id==='kx' ? '结语' : id.replace(/^[dck]/,'')
}
export function chapterLabel(id:string) {
  if (id==='kx') return '结语'
  return /^[A-Z]$/.test(id) ? '附录 '+id : '第 '+displayId(id)+' 章'
}
export const library = courses.map((course, index)=>{
  const {key,groups,labs} = catalog[index] as {
    key:string, groups:Chapter[], labs:{path:string,name:string,tags:string[]}[]
  }
  function make(kind:Category,name:string,path:string,id:string,section:string,tags:string[]):Entry {
    return {kind,course,name,path,id,section,tags,key:course.id+'/'+path}
  }
  const experiments = labs.map(x=>make('lab',x.name,x.path,'','工作台',x.tags))
  const chapters = groups.map(g=>{
    const lessons=g.lessons.map(s=>{
      if(s.demo) experiments.push(make('lab',s.demo,'labs/'+s.id+'/demo',s.id,g.title,[s.name,...s.tags]))
      return make('lesson',s.name,(index<2?'learn/':'lesson/')+s.id,s.id,g.title,s.demo?[s.demo,...s.tags]:s.tags)
    })
    return {id:g.id,label:chapterLabel(g.id),name:g.title,lessons}
  })
  const lessons=chapters.flatMap(g=>g.lessons)
  return {course,key,lessons,chapters,experiments,byId:new Map(lessons.map(x=>[x.id,x]))}
})
export type Volume = (typeof library)[number]
export const lessons=library.flatMap(x=>x.lessons)
export const experiments=library.flatMap(x=>x.experiments)
const highlights = [
  ['compilers/labs/A.9/workbench', '编译一段程序','写下表达式，逐步查看词法单元、语法树和三地址代码。'],
  ['systems/labs/4.1/workbench','运行 Y86-64 指令','单步执行汇编程序，观察寄存器和内存何时改变。'],
  ['kernel/lab/scheduler','谁拿到下一个时间片？','调整任务权重，观察 EEVDF 如何选择下一个任务。'],
  ['containers/workbench/kube/rollout','滚动更新 Kubernetes 应用','替换正在运行的副本，同时维持服务可用。'],
  ['code/lab/12','追踪二进制进位','拨动八位开关，看进位如何从最低位传到最高位。'],
  ['code/lab/1','用灯光发送电文','试着用点、划和停顿传出两个字母。'],
  ['compilers/labs/3.7/demo','从正则表达式到自动机','拼出非确定有限自动机，再把它转换成 DFA。'],
  ['systems/labs/6.4/demo','跟踪缓存命中','拆解内存地址，追踪每次读取会落到哪一组。'],
  ['kernel/lab/vm','翻译虚拟地址','走过多级页表，找到虚拟地址对应的物理页。'],
  ['containers/workbench/compose/startup','用 Compose 启动多容器服务','调试依赖关系，判断数据库何时能接收连接。'],
  ['containers/workbench/docker/cache','检查 Docker 构建缓存','修改一份源文件，看看哪些镜像层需要重建。'],
]
export const featured=highlights.map(([key,title,description])=>{
  const entry=experiments.find(item=>item.key===key)
  if(!entry)throw new Error('Unknown lab '+key)
  return {entry,title,description}
})
const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/摩尔斯/g,'莫尔斯').replace(/k8s/g,'kubernetes')
  .replace(/cs:app/g,'csapp').replace(/docker\s*compose/g,'compose').replace(/docker\s*(?:与|和|&|\+)\s*kubernetes/g,'容器').replace(/容器与集群/g,'容器').replace(/高速缓存/g,'缓存')
  .replace(/cache(?![a-z])/g,'缓存').replace(/容器编排/g,'编排').replace(/\s+/g,' ').trim()
const searchIndex=[...lessons,...experiments].map(entry=>{
  const {course,id,name,section,tags}=entry
  const extra=featured.find(f=>f.entry===entry)
  const topic=normalize(tags.concat(extra?[extra.title,extra.description]:[]).join(' '))
  // A shared book contains three distinct tracks. A search for K8s should
  // not include every Docker-only exercise just because of the book title.
  const courseTerms=course.id==='containers'?course.english:course.name+' '+course.english
  return {entry,title:normalize(name),id:id.toLowerCase(),topic,section:normalize(section),
    memo:normalize([courseTerms,course.aliases,name,section,id,topic].join(' '))}
})

export function findEntries(query:string, courseId='', kind:Category|'all'='all') {
  const q=normalize(query)
  const terms=q.split(' ').filter(Boolean)
  const matches:{item:Entry,score:number}[]=[]
  for (const {entry,title,id,topic,section,memo} of searchIndex) {
    if (courseId&&entry.course.id!==courseId || kind!=='all'&&entry.kind!==kind) continue
    if (!terms.every(t=>/^([0-9]+|[A-Fa-f])\.\d+$/.test(t)?id===t||displayId(entry.id).toLowerCase()===t:memo.includes(t))) continue
    let score=0
    for (const t of terms) {
      if (id===t || displayId(entry.id).toLowerCase()===t) score+=85
      if (title===t) score+=100
      else if (title.startsWith(t)) score+=48
      else if (title.includes(t)) score+=38
      else if (topic.includes(t)) score+=18
      else if (section.includes(t)) score+=12
    }
    matches.push({item:entry,score})
  }
  if(q) matches.sort((a,b)=>b.score-a.score)
  return matches.map(m=>m.item)
}

export type Progress = {volume:Volume,recent:Entry[],saved:Entry[],done:Entry[]}
export function progressFor(volume:Volume, raw:string|null):Progress {
  let record:Record<string,unknown>={}
  if(raw) {
    try {
      const value=JSON.parse(raw)
      if(value&&typeof value==='object'&&!Array.isArray(value))record=value
    } catch { /* Treat unusable state as an empty course. */ }
  }
  function read(field:string) {
    const items=record[field]
    if(!Array.isArray(items))return []
    const ids=new Set(items.filter((id):id is string=>typeof id==='string'))
    return [...ids].map(id=>volume.byId.get(id)).filter((entry):entry is Entry=>!!entry)
  }
  return {volume,recent:read('recent').concat(read('visited')),saved:read('saved').concat(read('stars')),done:read('done')}
}
export function getSetting(key:string) {
  try { return localStorage.getItem(key) } catch {return null}
}
export function study() {
  return library.map(v=>progressFor(v,getSetting(v.key)))
}
export const routes = ['home','labs','study'] as const
export type Page = typeof routes[number]
export function parseRoute(hash:string):{page:Page,courseId:string} {
  const [,name,id]=hash.split('/')
  const page=routes.find(r=>r===name)??'home'
  const courseId=page==='labs'&&courses.some(c=>c.id===id)?id:''
  return {page,courseId}
}
