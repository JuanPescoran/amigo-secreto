import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
const V=createHash('sha256').update(JSON.stringify(JSON.parse(readFileSync('./src/data.json','utf8')).blobs)).digest('hex').slice(0,6)
export default defineConfig({base:'./',define:{__V__:JSON.stringify(V)},plugins:[react(),{name:'ver',generateBundle(){this.emitFile({type:'asset',fileName:'version.json',source:JSON.stringify({v:V})})}}],build:{outDir:'docs',emptyOutDir:true,chunkSizeWarningLimit:900}})
