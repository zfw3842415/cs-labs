import {useEffect,useState} from 'react'
import {ArrowRight, Binary, Boxes, ChevronLeft, ChevronRight, CodeXml, Cpu, Minus, Plus, RotateCcw, Terminal} from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import {library,link} from './model'

const order=[0,1,4,2,3]
const stages=[
  {icon:CodeXml,title:'把表达式翻译成指令',copy:'一个计数服务每次返回传入值加一。编译器先理解表达式的结构，再把它拆成简单的中间指令。',label:'查看三地址代码实验',route:'labs/6.2/demo'},
  {icon:Cpu,title:'在寄存器里完成加法',copy:'以 x86-64 的一种编译结果为例。参数放在 EDI 中，LEA 把加一后的值写入 EAX。这里没有读取内存。',label:'查看算术指令',route:'learn/3.5'},
  {icon:Binary,title:'把加一拆成逐位进位',copy:'把这次运算缩小到八位。最低位加一，遇到 1 就写回 0 并向左进位。试试把输入调成 63，观察有多少位翻转。',label:'打开八位加法器',route:'lab/12'},
  {icon:Terminal,title:'让内核送出响应',copy:'服务把返回值转为文本，写入已连接的套接字。内核接管后续的 TCP 传输、确认和重传。',label:'打开 TCP 可靠传输实验',route:'lab/tcp'},
  {icon:Boxes,title:'把服务交给集群',copy:'把这个程序装进镜像并创建多个副本。客户端只需访问一个 Service，由集群把连接送到就绪的 Pod。',label:'部署并访问 Kubernetes 服务',route:'workbench/kube/deploy'},
]
function Scene({index,n}:{index:number,n:number}) {
  const [now,after]=[n,n+1]
  const lines=[
    <><span className="syntax">int</span> next(<span className="syntax">int</span> n) {'{'}<br/>  <span className="keyword">return</span> n + <b>1</b>;<br/>{'}'}</>,
    <><span className="keyword">next:</span><br/>  <span className="syntax">leal</span>  <b>1</b>(%rdi), %eax<br/>  <span className="syntax">ret</span></>,
    <>  {now.toString(2).padStart(8,'0')}<br/><span className="syntax">+</span> 00000001<br/>  ────────<br/>  <b>{after.toString(2).padStart(8,'0')}</b></>,
    <><span className="keyword">char</span> body[8];<br/>sprintf(body, <b>"%d"</b>, {after});<br/><span className="syntax">write</span>(fd, body, {String(after).length});</>,
    <><span className="syntax">kind:</span> Service<br/><span className="syntax">spec:</span><br/>  <span className="syntax">ports:</span><br/>  - <span className="keyword">port:</span> <b>80</b><br/>    <span className="keyword">targetPort:</span> <b>8080</b></>,
  ]
  const steps=[
    ['return','n + 1','t = n + 1'],
    ['EDI = '+now,'+ 1','EAX = '+after],
    ['位 0','进位 × '+((now.toString(2).match(/1+$/)?.[0].length)??0),'和 '+after],
    ['"'+after+'"','TCP','客户端'],
    ['GET /?n='+now,'Pod','200 · '+after],
  ][index]
  return <div className="runbook">
    <div className="code-bar" aria-hidden="true"><i/><i/><i/><span>{['next.c','next.s','adder.bits','response.c','service.yaml'][index]}</span></div>
    <pre><code>{lines[index]}</code></pre>
    <div className="run-trace" key={n}>
      {steps.map((s,i)=><span key={i}>{s}</span>)}
    </div>
  </div>
}

export function Tour(){
  const [page,set]=useState(0)
  const [n,input]=useState(41)
  const [ref,api]=useEmblaCarousel({duration:29,watchFocus:false,breakpoints:{'(prefers-reduced-motion: reduce)':{duration:0}}})
  useEffect(()=>{
    if(!api)return
    const select=()=>set(api.selectedScrollSnap())
    api.on('select',select)
    api.on('reInit',select)
    return ()=>{api.off('select',select);api.off('reInit',select)}
  },[api])
  function go(i:number) {api?.scrollTo(i)}
  return <section className="tour" aria-labelledby="tour-title">
    <div className="section-top">
      <h2 id="tour-title">一个程序，五个视角</h2>
      <div className="tour-arrows">
        <span aria-live="polite">{page+1} / {stages.length}</span>
        <button className="icon-btn" onClick={()=>go(page-1)} disabled={page===0} aria-label="上一步"><ChevronLeft/></button>
        <button className="icon-btn" onClick={()=>go((page+1)%stages.length)} aria-label={page===stages.length-1?'从头演示':'下一步'}>{page===stages.length-1?<RotateCcw size={20}/>:<ChevronRight/>}</button>
      </div>
    </div>
    <div className="walk" data-color={library[order[page]].course.id}>
      <div className="stages" role="group" aria-label="选择程序的运行阶段">
        {stages.map(({icon:Icon},index)=>
          <button key={index} aria-pressed={page===index} onClick={()=>go(index)}><Icon size={20}/><span>{['编译','执行','电路','传输','部署'][index]}</span></button>)}
      </div>
      <div className="tour-view" ref={ref}>
        <div className="tour-track">
          {stages.map(({title,copy,label,route},i)=><div key={i} className="frame" aria-hidden={i!==page} inert={i!==page}>
            <div className="frame-copy"><h3>{title}</h3><p>{copy}</p>
              <a href={link(library[order[i]].course,route)}>{label}<ArrowRight size={18}/></a>
            </div>
            <Scene n={n} index={i}/>
          </div>)}
        </div>
      </div>
      <div className="tour-dial">
        <span>输入值</span>
        <button className="icon-btn" aria-label="减小输入值" disabled={n<=0} onClick={()=>input(n-1)}><Minus size={16}/></button>
        <output aria-live="polite">{n}</output>
        <button className="icon-btn" aria-label="增大输入值" disabled={n>=98} onClick={()=>input(n+1)}><Plus size={16}/></button>
        <ArrowRight size={16}/><span>返回值</span><output>{n+1}</output>
      </div>
    </div>
  </section>
}
