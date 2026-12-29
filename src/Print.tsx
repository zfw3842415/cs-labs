import type {CourseId} from './model'

function Star({x,y,s=1,fill='#fff8d9'}:{x:number,y:number,s?:number,fill?:string}) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} fill={fill}
    d="M0 -12C2 -3 3 -2 11 0C3 2 2 3 0 12C-2 3 -3 2 -11 0C-3 -2 -2 -3 0 -12Z"/>
}

// A folded dragon. The inside of the wing, the neck and the tail share one fold line.
function Dragon() {
  return <>
    <g stroke="#75c5ff" fill="none" opacity=".68" strokeWidth="1.2">
      <circle cx="173" cy="157" r="117" strokeDasharray="3 6"/>
      <circle cx="173" cy="157" r="101" opacity=".6"/>
      <path d="M27 179L263 18M44 229L299 56M173 5V284" opacity=".54"/>
    </g>
    <g className="print-stars">
      <Star x={51} y={112} s={.82}/><Star x={250} y={24} s={.76}/>
      <Star x={271} y={197} s={1.1}/><Star x={65} y={226} s={.45}/>
      <circle cx="43" cy="188" r="3" fill="#fff1a2"/><circle cx="296" cy="124" r="2.7" fill="#9fdbff"/>
    </g>
    <g fill="#0d3189">
      <path d="M105 220 60 177l33-39L48 40l103 43 34 60 3-35 46-49-2 28 36 24-10 25-33-1-25 25-7 39-33 39 67-18-28 45L86 272l44-30Z"/>
      <path d="m73 204 41-34 93-22-51 79-30-9-36 13Z"/>
    </g>
    {/* Two wings with contrasting paper faces */}
    <path fill="#67cbff" d="M174 163 114 12l75 63 9 31Z"/>
    <path fill="#e4f5ff" d="m114 12 75 63-25 8Z"/>
    <path fill="#2249ae" d="m114 12 50 71 10 80Z"/>
    <path fill="#a5ddff" d="m46 35 118 48 21 81-71-51Z"/>
    <path fill="#fcf8e7" d="m46 35 118 48-27 23-28-4Z"/>
    <path fill="#5db4f7" d="m46 35 91 71-22 34-22-11Z"/>
    <path fill="#97dcff" d="m46 35 69 105-26-30-4 28Z"/>
    <path fill="#fdf9e8" d="m85 138 4-28 26 30-23 19Zm52-32 45 60-67-26Z"/>
    <path fill="#3268dd" d="m137 106 27-23 18 83Z"/>
    {/* Tail and haunches */}
    <path fill="#7acfff" d="m109 135-55 36 45 46 76 23 44-22-28 41-112 8 51-27-55-29-24-33 16-31Z"/>
    <path fill="#fff8e7" d="m78 267 52-27 45 0 44-22-28 41Z"/>
    <path fill="#99d8fd" d="m78 267 97-27 16 19Z"/>
    <path fill="#4c97e9" d="m130 240-55-29 100 29Z"/>
    <path fill="#fdf9e8" d="m51 178 16-31 42-12-44 35 17 24 48 18-22 12-33-13Z"/>
    <path fill="#3265c8" d="m65 170 44-35 38 45-26 28-39-14Z"/>
    <path fill="#a2e1ff" d="m89 159 58 21-32 36 29 12-56-2 22-31Z"/>
    <path fill="#fdf8e6" d="m89 159 58 21-37 15Z"/>
    {/* Folded breast and crested head */}
    <path fill="#e3f6ff" d="m120 148 60 17 12-63 38-42-25 99-33 46-38-1 10-18Z"/>
    <path fill="#6ebcfc" d="m120 148 60 17-36 21Z"/>
    <path fill="#fffbeb" d="m144 186 36-21-8 40-38-1Zm36-21 12-63 38-42-14 55Z"/>
    <path fill="#91d7ff" d="m180 165 36-50-11 44-33 46Z"/>
    <path fill="#e4f4ff" d="m192 102-15 3 23-28-13-1 43-16-17 30Z"/>
    <path fill="#b0e5ff" d="m197 84 3-54 22 36L240 34l-2 44Z"/>
    <path fill="#fff9e5" d="m200 30 22 36-6 15Z"/>
    <path fill="#fdf7df" d="m207 81 25-14 15 19 27 14-7 16-33-8-20 15Z"/>
    <path fill="#83c8ff" d="m207 81 27 27-20 15Zm27 27 40-8-7 16Z"/>
    <path fill="#153487" d="m221 82 21 7-10 6Zm38 17 7-1-3 5Z"/>
    <path fill="#ffcf5a" d="m248 120 21 13-14-3 28 30-8-19 19 8-21-28 5 11Z"/>
    <path fill="#fff4bd" d="m255 121 22 18-2-9 10 9-9-15 2 10Z"/>
    <path fill="#a8e3ff" d="m186 162 24 25 18-13-10 28-36-11Z"/>
    <path fill="#fff5df" d="m186 162 17 18 7 7-28 4Z"/>
  </>
}

function Chip(){
  const traces=[
    'M140 102 89 53H46L22 29H-2','M156 102 90 36V10L63 -17','M166 82 130 46V20L98 -12',
    'M191 106 159 74V-6','M191 81 212 60V24L243 -7','M202 92 258 36h62',
    'M222 100 271 51h50','M247 113 276 84h16l28-28','M232 135 274 115H330',
    'M241 157 306 191h23','M230 169 289 200v26l37 37','M211 177 268 211v68',
    'M198 179 242 214v36l55 55','M183 202 215 234v28l25 25','M170 190v114',
    'M148 190v45l-43 43v19','M136 198l-55 55H28L-2 283','M117 185l-53 53h-82',
    'M112 168l-51 35H-7','M99 160l-40 21H-1','M95 145H-8',
    'M91 125 57 105H17L-8 80','M104 110 61 83H-8','M120 107 78 66H21L0 45',
  ]
  return <>
    <g fill="none" stroke="#ffd9be" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      {traces.map((d,i)=><path key={i} d={d} opacity={i%3===0?.95:.64}/>)}
      <g fill="#f64d36" strokeWidth="2.5">
        {[[46,53],[58,105],[90,35],[212,24],[259,36],[273,115],[289,214],[215,260],[80,253],[35,181],[103,272],[57,203],[160,28],[268,241]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4"/>)}
      </g>
    </g>
    <g className="chip-pulse" fill="#fff5ac">
      <circle cx="23" cy="145" r="4.5"/><circle cx="287" cy="51" r="4.5"/>
      <circle cx="170" cy="263" r="4.5"/><circle cx="308" cy="191" r="3.5"/>
    </g>
    <path fill="#ac251e" d="m56 157 119-67 117 66-4 37-112 61-120-69Z"/>
    <g fill="#172d4c">
      <path d="m60 117 107-61 107 61v42l-107 62-107-62Z"/>
      <path d="m60 117 107 61v43l-107-62Z" fill="#102038"/>
    </g>
    <g stroke="#162039" strokeWidth="1.4" strokeLinejoin="round">
      {[1,-1].map(m=><g key={m} transform={`translate(167 175) scale(${m} 1)`}>
        {Array.from({length:10},(_,i)=><g key={i} transform={`translate(${8+i*9.8} ${-5-i*5.6})`}>
          <path d="M0 20v10l-12 7v14l-8 5 7 4 10-6V41l10-6V18Z" transform="scale(1 1)" fill="#efab43"/>
          <path d="m0 30 7 5-10 6-9-4Z" fill="#fff5ce"/>
          <path d="m-12 51 9 3-10 6-7-4Z" fill="#ffe7ad"/>
        </g>)}
      </g>)}
    </g>
    <path d="m60 117 107-61 107 61-107 61Z" fill="#344560" stroke="#16253e" strokeWidth="2.5"/>
    <path d="m60 117 107 61 107-61" stroke="#7187a6" strokeWidth="2" fill="none"/>
    <path d="m78 114 89-50 89 50-89 51Z" fill="#101f38"/>
    <g className="chip-die">
      <path d="m83 100 84-48 84 48v13l-84 48-84-48Z" fill="#98b2cc"/>
      <path d="m83 100 84 48 84-48v13l-84 48v-13Z" fill="#647f9a"/>
      <path d="m83 100 84-48 84 48-84 48Z" fill="#fff0da"/>
      <path d="m95 100 72-41 72 41-72 41Z" fill="#e6d3ba"/>
      <g transform="matrix(.89 .51 -.89 .51 167 60)">
        <rect width="78" height="78" rx="4" fill="#122742" stroke="#fff8ea" strokeWidth="2"/>
        <path d="M5 6h33v30H5zM42 6h30v30H42zM5 40h32v32H5zM42 40h30v32H42z" fill="#f95239"/>
        {Array.from({length:6},(_,i)=><path key={i} d={`M9 ${10+i*4}h25 M46 ${45+i*4}h23 M${47+i*4} 10v22 M${10+i*4} 44v24`} stroke="#ffc18e" strokeWidth="2"/>)}
        <path d="M30 30h18v18H30z" fill="#ffedbf" stroke="#16283e" strokeWidth="3"/>
      </g>
    </g>
    <ellipse cx="167" cy="169" fill="#ffb54c" rx="4" ry="2.5"/>
    <Star x={257} y={70} s={.83}/><Star x={49} y={126} s={.65}/>
  </>
}
function Penguin() {
  return <>
    <g stroke="#fff0a6" fill="none">
      {[62,76,90,104,118,132].map((r,i)=><circle key={r} cx="175" cy="151" r={r} opacity={1-i*.09} strokeWidth={2.2-i*.22}/>)}
      <path d="M52 64h32M68 48v32M265 191h35M282 174v35" strokeWidth="1.5"/>
    </g>
    <Star x={68} y={64} s={1.25}/><Star x={282} y={191} s={1.1}/>
    <Star x={261} y={51} s={.58} fill="#25283c"/><Star x={48} y={184} s={.52} fill="#25283c"/>
    <circle cx={89} cy={122} r="4" fill="#fff4b6"/><circle cx="275" cy="109" r="5" fill="#ff9736"/>
    <ellipse fill="#f49d20" cx="173" cy="247" rx="111" ry="14"/>
    <g className="penguin">
      <path fill="#151d31" d="M155 30c-32 6-43 32-43 71 0 22-38 46-47 85-5 21 7 23 25 10l12-12c-2 43 17 65 69 65s74-24 72-70c8 9 21 24 32 24 16 0 3-34-12-54-16-22-29-32-31-60-3-41-33-68-77-59Z"/>
      <path fill="#263757" d="M120 90c0-33 13-51 44-54 26-3 44 7 53 25-19-16-42-10-53 3-10-11-32-13-44 26Z"/>
      <path fill="#fffbeb" d="M158 84c-18-33-43-12-40 26 1 25-26 42-18 87 6 32 30 44 65 44 36 0 63-21 63-58 0-31-22-50-21-79 0-41-35-51-49-20Z"/>
      <path fill="#f2dcb4" d="M105 209c42 39 110 17 118-58 16 51-4 91-57 91-30 0-52-12-61-33Z"/>
      <g fill="#131d32" className="penguin-eyes">
        <ellipse cx="138" cy="98" rx="6" ry="10"/><ellipse cx="178" cy="98" rx="6" ry="10"/>
        <circle cx="136" cy="94" r="2" fill="white"/><circle cx="176" cy="94" r="2" fill="white"/>
      </g>
      <path fill="#f4871b" d="M131 114q26-20 53 0-20 31-53 0Z"/>
      <path fill="#ffc126" d="M131 114q26-21 53 0-29 9-53 0Z"/>
      <path fill="#ff8a20" stroke="#172034" strokeWidth="4" strokeLinejoin="round" d="M89 211q8-22 29-4c13 11 31 43 12 43-47 0-63-13-55-24Zm157 0q-10-21-28-4c-17 16-28 43-11 43 47 0 63-13 55-24Z"/>
      <path fill="#ffb42a" d="M87 221q18-36 42 16l-14-9-5 9Z"/>
      <path fill="#ffb42a" d="M250 221q-18-36-42 16l14-9 5 9Z"/>
    </g>
    <g className="terminal-print" transform="rotate(-7 160 180)">
      <rect x="106" y="143" width="108" height="70" rx="9" fill="#14213a"/>
      <rect x="110" y="146" width="100" height="61" rx="6" fill="#26385a" stroke="#fff3cd" strokeWidth="2"/>
      <path stroke="#fff3cd" strokeWidth="1.7" d="M111 160h97"/>
      {[120,128,136].map(x=><circle key={x} fill="#ffce36" cx={x} cy="154" r="2.3"/>)}
      <path d="m130 172 12 10-12 10" stroke="#fcfae8" strokeWidth="6" fill="none"/>
      <path d="M150 193h21" stroke="#ffcd38" strokeWidth="5" className="terminal-cursor"/>
    </g>
  </>
}

function Cargo({x,y,variant}:{x:number,y:number,variant:number}) {
  const [face,top,edge] = [
    ['#b2f3d7','#e7fff0','#6dbfb2'], ['#ffb63f','#ffe07d','#ef842c'],
    ['#2189cf','#98dcff','#165392'], ['#f86c4c','#ffb18f','#bf4336'],
  ][variant]
  return <g transform={`translate(${x} ${y})`} stroke="#053e45" strokeWidth="2.2" strokeLinejoin="round">
    <path d="m0 0 15-7h43L43 0Z" fill={top}/>
    <path d="M43 0l15-7v29l-15 7Z" fill={edge}/>
    <path d="M0 0h43v29H0z" fill={face}/>
    {[7,13,19,25,31,37].map(n=><path stroke={edge} strokeWidth="3" d={`M${n} 5v19`} key={n}/>)}
    <path d="M48 1v22m5-24v21" opacity=".48"/>
  </g>
}
function Containers() {
  return <>
    <g fill="#a2efd7" opacity=".82">
      <path d="M20 90h85c0-9-8-14-17-13 1-23-29-29-36-8-11-4-20 4-20 12-6-1-12 3-12 9Z"/>
      <path d="M239 45h87q-3-17-21-16c-2-21-26-24-33-6-12-3-22 4-23 13-6-1-10 4-10 9Z"/>
    </g>
    <g fill="none" stroke="#a2efd7" strokeWidth="1.7" opacity=".64">
      <path d="M44 98h39m122-45h87M16 112h17m247-42h60M185 36h43M7 131h27"/>
    </g>
    <g className="helm-print" transform="translate(152 79)">
      <circle r="44" fill="#136a77" stroke="#cbffef" strokeWidth="6"/>
      {[0,1,2,3,4,5,6].map(i=><g key={i} transform={`rotate(${i*360/7})`}>
        <path fill="#eaffed" d="m-5-4 2-41-1-8q4-12 8 0l-1 8 2 41Z"/>
      </g>)}
      <circle r="14" fill="#eaffed"/><circle r="7" fill="#126360"/>
    </g>
    <g className="ship-print">
      <path fill="#0a3e46" d="M64 179v-80h78v81Z"/>
      <path d="M65 100V71h6v25h14v-9h8v16ZM60 67h16v6H60Z" fill="#063e49"/>
      <path fill="#ffbc41" stroke="#083a46" strokeWidth="2" d="M77 85h13v21H77z"/>
      <path fill="#e2fff3" stroke="#083d49" strokeWidth="2.5" d="M49 96h58v26H49zM57 121h43v59H57z"/>
      <path fill="#113f50" d="M56 102h10v11H56zM72 102h10v11H72zM88 102h11v11H88zM63 131h24v6H63zM63 144h13v6H63z"/>
      <Cargo x={96} y={117} variant={1}/><Cargo x={141} y={117} variant={0}/>
      <Cargo x={186} y={117} variant={3}/><Cargo x={186} y={87} variant={1}/>
      <Cargo x={96} y={147} variant={2}/><Cargo x={141} y={147} variant={3}/>
      <Cargo x={186} y={147} variant={1}/><Cargo x={231} y={147} variant={0}/>
      <path d="M36 165h175l14-10h81l-36 60H62Z" fill="#073647"/>
      <path d="m49 191 234 2-13 22H62Z" fill="#ffbd44"/>
      <path d="M50 174h119M242 164h49" stroke="#ddffee" strokeWidth="3"/>
      {[218,230,242,254].map(x=><circle key={x} cx={x} cy="179" r="3" fill="#e8fff7"/>)}
    </g>
    <g className="waves-print">
      <path d="M-40 199q19-20 38 0t38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0v49H-40Z" fill="#93ead8"/>
      <path d="M-21 209q19-19 38 0t38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0v42H-21Z" fill="#057e86"/>
      <path d="M-40 220q19-20 38 0t38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0v80H-40Z" fill="#07515c"/>
      <path d="M-15 236q19-19 38 0t38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0 38 0M53 247q19 18 38 0t38 0 38 0M228 250q19-18 38 0t38 0" stroke="#77d9c7" strokeWidth="2.2" fill="none"/>
    </g>
    <path fill="none" d="m83 33 10 5 9-8m153 64 11 6 12-8m-9 25 8 4 9-7" stroke="#003c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </>
}

function Telegraph(){
 return <>
 <g fill="none" stroke="#64c5b1" strokeWidth="2.5">
  {[0,1,2,3,4].map(i=><path key={i} d={'M-8 '+(90+18*i)+'h'+(41+12*i)+'l25 25H125 M329 '+(34+19*i)+'h-'+(54+7*i)+'l-24 24H204'}/>)}
  <path d="M9 59h73l33 33M202 172h48l32 -32h54M12 234h69l26 -26h28m38 0h34l25 24h114M218 259h103"/>
 </g>
 <g fill="#fcdb66">{[[57,59],[57,150],[64,223],[255,50],[272,151],[219,259],[242,210],[87,75]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="5.5"/>)}</g>
 <g transform="translate(163 119)">
  <g stroke="#f9d65e" strokeWidth="5" strokeLinecap="round" className="code-rays">
   {Array.from({length:13},(_,i)=><path key={i} transform={'rotate('+(i*21-126)+')'} d={i%2?'M0 -69v-8':'M0 -69v-19'}/>)}
  </g>
  <path d="M-26 77C-26 46 -57 43 -57 0a57 57 0 1 1 114 0C57 43 26 46 26 77Z" fill="#ffcb46" stroke="#112d35" strokeWidth="6"/>
  <path d="M-31 -15q5 -15 21 -19" fill="none" stroke="#fff1b2" strokeLinecap="round" strokeWidth="10"/>
  <path d="M-10 78l-12 -81 15 15 8 -15 9 15 13 -15 -12 81" fill="none" stroke="#663e1e" strokeWidth="4" strokeLinejoin="round"/>
  <path d="M-22 84v21l12 12h20l12 -12V84" fill="#ff8a55" stroke="#112d35" strokeWidth="4"/>
  {[74,86,98].map(y=><rect x="-30" y={y} rx="6" width="60" height="12" key={y} fill="#fff5dc" stroke="#112d35" strokeWidth="3"/>)}
 </g>
 </>
}
const plates={compilers:Dragon,systems:Chip,kernel:Penguin,containers:Containers,code:Telegraph}
export function Print({id}:{id:CourseId}) {
  const Plate=plates[id]
  return <svg viewBox="0 0 320 300" className="print" aria-hidden="true">
    <Plate/>
  </svg>
}
