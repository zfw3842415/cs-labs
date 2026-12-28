import {Cover} from './Books'
import {useEffect, useRef, useState, type KeyboardEvent} from 'react'
import {ArrowRight, BookOpen, Check, ChevronDown, ChevronRight, FlaskConical, Search, SearchX, X} from 'lucide-react'
import {Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle} from './components/ui/dialog'
import {courses, library, displayId, featured, findEntries, link, type Category, type Entry, type Volume} from './model'

export function Filters({current,change}:{current:string,change:(value:string)=>void}) {
  return <div className="filters" role="group" aria-label="按课程筛选">
    {[{id:'',name:'全部'},...courses].map(c=>
      <button type="button" key={c.id} data-color={c.id} aria-pressed={current===c.id} onClick={()=>change(c.id)}>
        {current===c.id?<Check size={15}/>:c.id?<span className="dot"/>:null}
        {c.name}
      </button>)}
  </div>
}

export function Result({entry,active,onHover,index}:{entry:Entry,active?:boolean,onHover?:()=>void,index?:number}) {
  const item=entry.kind==='lab'?'实验':'小节'
  return <a href={link(entry.course,entry.path)} className="result" data-color={entry.course.id}
    id={index===undefined?undefined:'hit-'+index} data-active={!!active} onPointerMove={onHover}>
    <span className="stamp">{entry.kind==='lab'?<FlaskConical/>:<BookOpen/>}</span>
    <span className="result-copy">
      <strong>{entry.name}</strong>
      <small>{entry.course.name}<span>·</span>{entry.id?displayId(entry.id)+' ':''}{item}
        {entry.section&&<span className="result-section"> · {entry.section}</span>}
      </small>
    </span>
    <ArrowRight className="next-arrow" size={18}/>
  </a>
}

export function Empty({text,reset}:{text:string,reset:()=>void}) {
  return <div className="nothing"><SearchX size={35}/><strong>{text}</strong>
    <button className="tonal" onClick={reset}>清除筛选</button>
  </div>
}

type PopProps={close:()=>void,returnTo:HTMLElement|null}
function restore(trigger:HTMLElement|null) {
  return (e:Event) => {
    if (!trigger?.isConnected)return
    e.preventDefault()
    trigger.focus({preventScroll:true})
  }
}

export function Finder({close,returnTo}:{close:()=>void,returnTo:HTMLElement|null}) {
  const [query,setQuery]=useState('')
  const [filter,choose]=useState('')
  const [kind,selectKind]=useState<Category|'all'>('all')
  const [active,setActive]=useState(0)
  const [limit,show]=useState(35)
  const input=useRef<HTMLInputElement>(null)
  const list=useRef<HTMLDivElement>(null)
  const isDefault=!query.trim()&&!filter&&kind==='all'
  const results=isDefault?featured.map(f=>f.entry):findEntries(query,filter,kind)
  function focus() { input.current?.focus({preventScroll:true}) }
  function reset() {setQuery('');choose('');selectKind('all');focus()}
  useEffect(()=>{
    setActive(0)
    show(35)
    list.current?.scrollTo({top:0})
  },[query,filter,kind])
  function handleKey(e:KeyboardEvent<HTMLInputElement>) {
    if(e.nativeEvent.isComposing||!results.length||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return
    if(e.key==='Enter'){
      e.preventDefault()
      document.getElementById('hit-'+active)?.click()
    }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault()
      const n=(active+(e.key==='ArrowDown'?1:-1)+results.length)%results.length
      if(n>=limit)show(n+1)
      setActive(n)
      requestAnimationFrame(()=>document.getElementById('hit-'+n)?.scrollIntoView({block:'nearest'}))
    }
  }

  return <Dialog open onOpenChange={v=>{if(!v)close()}}>
    <DialogContent showCloseButton={false} className="finder" onCloseAutoFocus={restore(returnTo)}
      onOpenAutoFocus={e=>{e.preventDefault();focus()}}>
      <DialogTitle className="sr-only">搜索所有课程</DialogTitle>
      <DialogDescription className="sr-only">搜索课程标题、节号或实验，按上下方向键选择，按回车打开。</DialogDescription>
      <div className="query-row">
        <Search size={24}/>
        <input value={query} ref={input} placeholder="搜索小节、知识点或实验" aria-label="搜索小节、知识点或实验"
          autoComplete="off" spellCheck={false} onKeyDown={handleKey} onChange={e=>setQuery(e.target.value)}/>
        {query&&<button className="icon-btn clear" onClick={()=>{setQuery('');focus()}}>清空</button>}
        <DialogClose className="icon-btn" aria-label="关闭搜索"><X size={22}/></DialogClose>
      </div>
      <div className="finder-options">
        <Filters current={filter} change={v=>{choose(v);focus()}}/>
        {isDefault&&<div className="suggestions"><span>试试</span>
          {['语法树','Cache','虚拟内存','Compose','K8s'].map(x=><button key={x} onClick={()=>{setQuery(x);focus()}}>{x}</button>)}
        </div>}
      </div>
      <div className="match-bar">
        <strong aria-live="polite">{isDefault?'精选实验':results.length+' 个结果'}</strong>
        <div className="kind" role="group" aria-label="按类型筛选">
          {([['all','全部'],['lesson','小节'],['lab','实验']] as const).map(([id,name])=>
            <button key={id} aria-pressed={kind===id} onClick={()=>{selectKind(id);focus()}}>{name}</button>)}
        </div>
      </div>
      <div className="finder-entries" ref={list}>
        {!results.length&&<Empty reset={reset} text="没有找到匹配的小节或实验"/>}
        {results.slice(0,limit).map((x,i)=><Result key={x.key} entry={x} index={i} active={active===i}
          onHover={()=>{if(i!==active)setActive(i)}}/>)}
        {results.length>limit&&<button className="more" onClick={()=>show(n=>n+50)}>显示更多 <ChevronDown size={16}/></button>}
      </div>
      <div className="key-tips"><span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 打开</span><span><kbd>Esc</kbd> 关闭</span></div>
    </DialogContent>
  </Dialog>
}

export function Directory({volume,close,returnTo,lastId}:{volume:Volume,lastId?:string}&PopProps) {
  const {course,chapters,lessons,experiments}=volume
  const last=lastId?volume.byId.get(lastId):undefined
  const preferred=chapters.find(g=>g.lessons.some(s=>s.id===lastId))??chapters[0]
  const [expanded,select]=useState(preferred.id)
  const initial=useRef<HTMLButtonElement>(null)
  return <Dialog open onOpenChange={v=>{if(!v)close()}}>
    <DialogContent className="directory" data-color={course.id} showCloseButton={false}
      onCloseAutoFocus={restore(returnTo)} onOpenAutoFocus={e=>{
        e.preventDefault()
        initial.current?.focus({preventScroll:true})
        if(lastId)initial.current?.scrollIntoView({block:'nearest'})
      }}>
      <div className="folio">
        <div className="flip">
          <div className="jacket volume" data-color={course.id} aria-hidden="true">
            <Cover volume={volume} index={library.indexOf(volume)}/>
          </div>
          <div className="title-page">
            <span className="folio-id">CS Labs　/　0{library.indexOf(volume)+1}</span>
            <div className="folio-print volume" data-color={course.id} aria-hidden="true">
              <Cover volume={volume} index={library.indexOf(volume)}/>
            </div>
            <h3>{course.name}</h3>
            <p>{course.description.match(/[^，、]+[，、]?/g)?.map((phrase,i)=>
              <span key={i}>{phrase}</span>
            )}</p>
            <a href={link(course,last?.path??lessons[0].path)}>
              <small>{last?'接着上次阅读':'从第一节开始'}</small>
              <strong><span>{(last??lessons[0]).name}</span><ArrowRight size={18}/></strong>
            </a>
          </div>
        </div>
      </div>
      <div className="toc-page">
      <div className="toc-head">
        <div><DialogTitle>{course.name}</DialogTitle>
          <DialogDescription>{lessons.length} 个小节 · {experiments.length} 个实验</DialogDescription></div>
        <DialogClose className="icon-btn" aria-label="关闭目录"><X size={22}/></DialogClose>
      </div>
      <div className="toc-scroll">
        {chapters.map((chapter,i)=>{
          const isOpen=expanded===chapter.id
          return <section key={chapter.id} className="chapter">
            <h3><button aria-expanded={isOpen} aria-controls={'group-'+i}
              ref={chapter===preferred?initial:undefined}
              onClick={e=>{
                const button=e.currentTarget
                select(isOpen?'':chapter.id)
                if(!isOpen)requestAnimationFrame(()=>button.scrollIntoView({block:'nearest'}))
              }}>
              <span>{chapter.label}</span>{chapter.name}<ChevronDown size={18}/>
            </button></h3>
            <div id={'group-'+i} hidden={!isOpen}>
              {chapter.lessons.map(x=><a key={x.key} href={link(course,x.path)}>
                <span>{displayId(x.id)}</span><strong>{x.name}</strong>
                {lastId===x.id&&<small>上次</small>}<ChevronRight size={16}/>
              </a>)}
            </div>
          </section>
        })}
      </div>
      <div className="toc-end">
        <DialogClose asChild><a className="tonal" href={'#/labs/'+course.id}><FlaskConical size={18}/>课程实验</a></DialogClose>
        <a className="primary" href={link(course)}>进入课程 <ArrowRight size={18}/></a>
      </div>
      </div>
    </DialogContent>
  </Dialog>
}
