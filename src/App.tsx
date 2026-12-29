import {ReadingMusic} from './components/ReadingMusic'
import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,BookMarked,BookOpen,FlaskConical,Github,Monitor,Moon,Search,Sun} from 'lucide-react'
import {Toaster,toast} from 'sonner'
import {DropdownMenu,DropdownMenuContent,DropdownMenuRadioGroup,DropdownMenuRadioItem,DropdownMenuTrigger} from './components/ui/dropdown-menu'
import {Books,Logo} from './Books'
import {Directory,Finder} from './Dialogs'
import {Labs,Picks,Study} from './Sections'
import {Tour} from './Tour'
import {experiments,getSetting,lessons,link,courses,parseRoute,source,study,type Volume} from './model'

const nav=[
  {id:'home',href:'#/',label:'课程书架',icon:BookOpen},
  {id:'labs',href:'#/labs',label:'实验室',icon:FlaskConical},
  {id:'study',href:'#/study',label:'我的学习',icon:BookMarked},
] as const
const themes=[['light','浅色',Sun],['dark','深色',Moon],['system','跟随系统',Monitor]] as const
function Theme(){
  const key='cs-labs.theme'
  const [theme,set]=useState(()=>themes.find(t=>getSetting(key)===t[0])?.[0]??'system')
  const [night,shade]=useState(()=>typeof document!=='undefined'&&document.documentElement.classList.contains('dark'))
  useEffect(()=>{
    const os=matchMedia('(prefers-color-scheme:dark)')
    const apply=()=>{
      const dark=theme==='dark'||theme==='system'&&os.matches
      document.documentElement.classList.toggle('dark',dark)
      document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#15171b':'#fbfbfc')
      shade(dark)
    }
    apply()
    os.addEventListener('change',apply)
    return ()=>os.removeEventListener('change',apply)
  },[theme])

  return <>
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="icon-btn" aria-label="选择外观" title="选择外观">
        {night?<Moon/>:<Sun/>}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="theme-menu" align="end" sideOffset={8} aria-labelledby={undefined} aria-label="外观选项">
        <DropdownMenuRadioGroup value={theme} onValueChange={v=>{
          const next=themes.find(t=>t[0]===v)
          if(!next)return
          set(next[0])
          try{localStorage.setItem(key,v)}catch{toast('外观仅在这次访问生效');return}
          toast(v==='system'?'外观已跟随系统':'已切换至'+next[1]+'模式',{duration:1700})
        }}>
          {themes.map(([id,label,Icon])=><DropdownMenuRadioItem key={id} value={id}>
            <Icon size={19}/>{label}
          </DropdownMenuRadioItem>)}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
    <Toaster theme={night?'dark':'light'} position="bottom-center" offset={26}/>
  </>
}

const isMac=typeof navigator!=='undefined'&&/Mac|iPhone|iPad|iPod/i.test(navigator.platform)
function AppHeader({page,search}:{page:string,search:()=>void}){
  return <header className="topbar">
    <div className="header-content">
      <a href="#/" aria-label="CS Labs 首页"><Logo/></a>
      <nav aria-label="站内导航">
        {nav.map(({id,label,icon:Icon,href})=>
          <a key={id} href={href} aria-current={page===id?'page':undefined}><Icon size={19}/><span>{label}</span></a>)}
      </nav>
      <div className="head-tools">
        {page!=='home'&&<button className="icon-btn" title="全站搜索" aria-label="全站搜索" onClick={search}><Search/></button>}
        <ReadingMusic/>
        <Theme/>
        <span className="pipe"/>
        <a className="icon-btn" href={source+'cs-labs'} target="_blank" rel="noreferrer" aria-label="GitHub 项目源码" title="GitHub 项目源码"><Github/></a>
      </div>
    </div>
  </header>
}

export function App(){
  const [route,navigate]=useState(()=>parseRoute(typeof location!=='undefined'?location.hash:''))
  const [dialog,setDialog]=useState<Volume|'search'|null>(null)
  const [records,update]=useState(study)
  const ref=useRef<HTMLElement|null>(null)
  const prev=useRef(route.page)
  function show(d:Volume|'search'){
    ref.current=document.activeElement instanceof HTMLElement?document.activeElement:null
    setDialog(d)
  }
  const close=()=>setDialog(null)
  useEffect(()=>{
    const onHash=()=>{
      close()
      navigate(parseRoute(location.hash))
    }
    const refresh=()=>update(study())
    window.addEventListener('pageshow',refresh)
    window.addEventListener('storage',refresh)
    window.addEventListener('hashchange',onHash)
    return ()=>{
      window.removeEventListener('pageshow',refresh)
      window.removeEventListener('storage',refresh)
      window.removeEventListener('hashchange',onHash)
    }
  },[])
  useEffect(()=>{
    const name=nav.find(n=>n.id===route.page)?.label
    document.title=route.page==='home'?'CS Labs · 计算机科学实验室':name+' · CS Labs'
    if(prev.current!==route.page) {
      window.scrollTo({top:0,behavior:'instant'})
      document.getElementById('main')?.focus({preventScroll:true})
      prev.current=route.page
    }
  },[route.page])
  useEffect(()=>{
    function hotkey(e:KeyboardEvent){
      if(e.defaultPrevented||e.repeat||e.isComposing||e.altKey||dialog||document.querySelector('[role=menu]'))return
      const combo=(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'
      if(!combo&&(e.metaKey||e.ctrlKey||e.shiftKey||(e.target instanceof Element&&e.target.closest('input,textarea,select,[contenteditable=true]'))))return
      if(combo||e.key==='/'){e.preventDefault();show('search');return}
      if(route.page==='home'&&/^[1-5]$/.test(e.key)){
        e.preventDefault()
        location.assign(link(courses[Number(e.key)-1]))
      }
    }
    window.addEventListener('keydown',hotkey)
    return ()=>window.removeEventListener('keydown',hotkey)
  },[dialog,route.page])
  return <>
    <a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus()}}>跳至正文</a>
    <AppHeader page={route.page} search={()=>show('search')}/>
    <main id="main" tabIndex={-1}>
      {route.page==='home'?<>
        <div className="landing enter">
          <div className="masthead">
            <h1>计算机科学实验室</h1>
            <p>从一个比特到云端服务，一步步看懂程序如何运行。</p>
            <button className="search-bar" aria-keyshortcuts="Control+k Meta+k /" onClick={()=>show('search')} aria-haspopup="dialog">
              <Search size={23}/><span>搜索 {lessons.length} 个小节和 {experiments.length} 个实验</span><kbd>{isMac?'⌘':'Ctrl'} K</kbd>
            </button>
          </div>
          <Books records={records} open={show}/>
        </div>
        <Tour/>
        <Picks/>
      </>:route.page==='labs'?<Labs courseId={route.courseId}/>:<Study records={records}/>}
    </main>
    <footer><div>
      <a href="#/" aria-label="返回 CS Labs 首页"><Logo small/></a>
      <div className="footer-links">
        <a href={source.slice(0,-1)} rel="noreferrer" target="_blank">作者 George <ArrowUpRight size={15}/></a>
        <a href={source+'cs-labs'} target="_blank" rel="noreferrer">项目源码 <ArrowUpRight size={15}/></a>
      </div>
    </div></footer>
    {dialog==='search'?<Finder close={close} returnTo={ref.current}/>:dialog&&<Directory volume={dialog} close={close}
      returnTo={ref.current} lastId={records.find(r=>r.volume===dialog)?.recent[0]?.id}/>}
  </>
}
