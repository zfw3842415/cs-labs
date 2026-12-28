import {fileURLToPath} from 'node:url'
import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({mode})=>({
  base:'./',
  plugins:[react()],
  resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}},
  server:{fs:{deny:['.env','.env.*','*.{crt,pem,key,pfx,pdf,zip}','**/.git/**','**/tmp/**']},watch:{ignored:['**/tmp/**']}},
  build:{
    outDir:mode==='offline'?'tmp/standalone':'dist',
    target:'es2022',assetsInlineLimit:120000,
    cssCodeSplit:false,modulePreload:mode==='offline'?false:{polyfill:false},
    chunkSizeWarningLimit:mode==='offline'?700:450,
    rollupOptions:{output:mode==='offline'?{inlineDynamicImports:true}:{
      manualChunks(id) {
        if(/node_modules[/\\](react|react-dom|scheduler)[/\\]/.test(id))return 'react'
        if(id.endsWith('/catalog.json'))return 'catalog'
      },
    }},
  },
}))
