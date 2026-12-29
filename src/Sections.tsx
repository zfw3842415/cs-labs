import {useEffect, useState} from 'react'
import {ArrowRight, ArrowUpRight, Bookmark, BookOpen, Binary, Radio, Braces, Boxes, ChevronDown, ChevronRight, Clock3, Cpu, FlaskConical, Layers3, MemoryStick, Network, Search, SquareTerminal, Workflow, X} from 'lucide-react'
import {Empty,Filters,Result} from './Dialogs'
import {experiments,featured,findEntries,link, type Progress} from './model'

const badges=[Braces,Cpu,Clock3,Boxes,Binary,Radio,Workflow,Layers3,MemoryStick,Network,SquareTerminal]
export function Picks({full=false}:{full?:boolean}) {
  return <section className="picks" aria-label="精选实验">
    <div className="section-top">
      <h2>精选实验</h2>
      {!full&&<a className="text-link" href="#/labs">查看全部 {experiments.length} 个实验 <ArrowRight size={18}/></a>}
    </div>
    <div className="lab-grid">
      {featured.slice(0,full?featured.length:6).map(({entry:x,title,description},i)=>{
        const Icon=badges[i]
        return <a className="project" key={x.key} data-color={x.course.id} href={link(x.course,x.path)}>
          <span className="project-symbol"><Icon strokeWidth={1.8} size={25}/></span>
          <span>{x.course.name}</span><h3>{title}</h3>
          <p>{description}</p><ArrowUpRight className="diagonal" size={22}/>
        </a>
      })}
    </div>
  </section>
}

export function Labs({courseId}:{courseId:string}) {
  const [query,setQuery]=useState('')
  const [limit,more]=useState(20)
  const labs=findEntries(query,courseId,'lab')
  const filtered=!!query.trim()||!!courseId
  useEffect(()=>more(20),[courseId,query])
  return <section className="subpage labs">
    <div className="intro-line">
      <div><h1>实验室</h1><p>从 {experiments.length} 个交互实验里选一个，直接上手。</p></div>
      <div className="filter-input"><Search size={21}/>
        <input type="search" value={query} placeholder="搜索实验" aria-label="搜索实验" onChange={e=>setQuery(e.target.value)}/>
        {query&&<button className="icon-btn" onClick={()=>setQuery('')} aria-label="清除实验关键词"><X size={20}/></button>}
      </div>
    </div>
    <Filters current={courseId} change={id=>{location.hash=id?'/labs/'+id:'/labs'}}/>
    {!filtered&&<Picks full/>}
    <div className="section-top"><h2 aria-live="polite">{filtered?'匹配的实验':'全部实验'} <small>{labs.length}</small></h2></div>
    {!labs.length?<Empty text="没有找到匹配的实验" reset={()=>{location.hash='/labs';setQuery('')}}/>:
      <div className="result-grid">{labs.slice(0,limit).map(x=><Result key={x.key} entry={x}/>)}</div>}
    {labs.length>limit&&<button className="more" onClick={()=>more(n=>n+30)}>显示更多 <ChevronDown size={18}/></button>}
  </section>
}

export function Study({records}:{records:Progress[]}) {
  const [filter,choose]=useState('')
  const [saved,change]=useState(false)
  const selected=records.filter(r=>!filter||r.volume.course.id===filter)
  const entries=selected.flatMap(r=>saved?r.saved:r.recent)
  return <section className="subpage study">
    <div className="intro-line">
      <div><h1>我的学习</h1><p>在同一浏览器里，继续上次的小节或找回收藏。</p></div>
    </div>
    <div className="progress-cards">
      {records.map(({volume:v,done,recent})=>{
        const last=recent[0]
        return <a className="progress-card" key={v.course.id} data-color={v.course.id} href={link(v.course,last?.path||v.lessons[0].path)}>
          <h3><span className="dot"/>{v.course.name}</h3>
          <span>{done.length} / {v.lessons.length} 小节已完成</span>
          <progress aria-label={v.course.name+'学习进度'} value={done.length} max={v.lessons.length}/>
          <strong>{last?'继续 · '+last.name:'开始学习'}<ChevronRight size={18}/></strong>
        </a>
      })}
    </div>
    <div className="study-row">
      <div className="study-tabs" role="group" aria-label="学习记录类型">
        <button aria-pressed={!saved} onClick={()=>change(false)}><Clock3 size={18}/>最近阅读</button>
        <button aria-pressed={saved} onClick={()=>change(true)}><Bookmark size={18}/>我的收藏</button>
      </div>
      <Filters current={filter} change={choose}/>
    </div>
    {entries.length?<div className="result-grid">{entries.map(x=><Result key={x.key} entry={x}/>)}</div>:
      <div className="nothing">
        {saved?<Bookmark/>:<BookOpen/>}
        <strong>{saved?'还没有收藏的小节':'还没有阅读记录'}</strong>
        <p>{saved?'在课程里收藏小节后，就能在这里找到它。':'打开任意小节，下次可以从这里接着读。'}</p>
        <a className="tonal" href={filter?link(selected[0].volume.course):'#/'}>浏览课程 <ArrowRight size={18}/></a>
      </div>}
    <div className="privacy"><FlaskConical size={20}/><p>本页按课程汇总同一站点的阅读记录，数据只保存在当前浏览器中。离线 HTML 与网页版的学习记录相互独立。</p></div>
  </section>
}
