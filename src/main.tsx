import {createRoot} from 'react-dom/client'
import {App} from './App'
import './styles/base.css'
import './styles/books.css'
import './styles/sections.css'
import './styles/dialogs.css'
import './styles/reading-music.css'

const host=document.getElementById('root')!
if(host.childElementCount)document.documentElement.classList.add('prepainted')
createRoot(host).render(<App/>)
