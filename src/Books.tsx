import {useRef, type PointerEvent} from 'react'
import {ArrowRight, ChevronRight, List, Play} from 'lucide-react'
import {Print} from './Print'
import {link, type Progress, type Volume} from './model'

export function Logo({small=false}:{small?:boolean}) {
  return <span className={'wordmark'+(small?' small':'')}>
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect x="1" y="7" width="7" height="26" rx="2.7" fill="#4285f4"/>
      <rect x="10" y="3" width="7" height="30" rx="2.7" fill="#ea4335"/>
      <rect x="19" y="10" width="6" height="23" rx="2.5" fill="#fbbc04"/>
      <rect x="27" y="6" width="6" height="27" rx="2.5" transform="rotate(-12 30 19.5)" fill="#17a05e"/>
    </svg>
    CS Labs
  </span>
}

// Pointer movement changes only transform and specular position, never layout.
function trackLight(e:PointerEvent<HTMLAnchorElement>) {
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const el=e.currentTarget,box=el.getBoundingClientRect()
  const dx=(e.clientX-box.left)/box.width-.5,dy=(e.clientY-box.top)/box.height-.5
  el.style.setProperty('--pitch',(dy*-11).toFixed(2)+'deg')
  el.style.setProperty('--yaw',(6+dx*23).toFixed(2)+'deg')
  el.style.setProperty('--glint',(45+dx*110).toFixed(1)+'%')
}

export function Cover({volume,index}:{volume:Volume,index:number}) {
  const {course}=volume
  const title=course.id==='containers'?'容器与集群':course.name
  const subtitle=course.id==='containers'?'Docker & Kubernetes':course.english
  return <span className="cover-board">
        <span className="imprint">
          <b>{title}</b><span>{subtitle}</span>
        </span>
        <Print id={course.id}/>
        <span className="colophon"><span>CS Labs</span><span>VOL. 0{index+1}</span></span>
        <span className="foil"/>
      </span>
}

function Book({volume,index}:{volume:Volume,index:number}) {
  const {course}=volume
  const anchor=useRef<HTMLAnchorElement>(null)
  const title=course.id==='containers'?'容器与集群':course.name
  return <a className="book-link" ref={anchor} href={link(course)} aria-label={'进入'+course.name+'课程'}
    aria-keyshortcuts={String(index+1)} onPointerMove={trackLight}
    onPointerLeave={()=>{for(const name of ['--pitch','--yaw','--glint'])anchor.current?.style.removeProperty(name)}}>
    <span className="contact" aria-hidden="true"/>
    <span className="binding" aria-hidden="true">
      <span className="back-board"/>
      <span className="paper fore-edge"/><span className="paper upper-edge"/><span className="paper lower-edge"/>
      <span className="spine"><b>{title}</b><span>CS Labs</span></span>
      <Cover volume={volume} index={index}/>
    </span>
  </a>
}

export function Books({records,open}:{records:Progress[],open:(v:Volume)=>void}) {
  return <section className="shelf" aria-label="课程书架">
    {records.map(({volume,recent},i)=>{
      const {course,lessons}=volume
      const last=recent[0]
      return <article key={course.id} className="volume" data-color={course.id}>
        <h2 className="sr-only">{course.name}</h2>
        <Book volume={volume} index={i}/>
        {course.id==='code'&&<a className="book-note" href={link(course)}><strong>编码</strong><span>Charles Petzold</span><p>从莫尔斯电码到图形界面</p></a>}
        <div className="book-controls">
          <button className="catalog" aria-label={course.name+'目录，'+lessons.length+' 小节'} onClick={()=>open(volume)}>
            <List size={18}/><span><b>{lessons.length}</b> 小节</span><ChevronRight size={16}/>
          </button>
          {last ? <a className="resume" title={last.name} href={link(course,last.path)} aria-label={'继续学习'+course.name+'，'+last.name}>
            <Play size={12} fill="currentColor"/>继续
          </a>:<a className="jump" href={link(course)} title={'打开'+course.name} aria-label={'打开'+course.name}><ArrowRight size={19}/></a>}
        </div>
      </article>
    })}
  </section>
}
