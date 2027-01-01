import {build} from 'esbuild'
import {cpSync,rmSync,mkdirSync,writeFileSync} from 'node:fs'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/web',{recursive:true})
cpSync('Hosted/public','dist/web',{recursive:true,filter:file=>!file.endsWith('.html')})
cpSync('src/actions.js','dist/web/actions.js')
await build({entryPoints:['src/routes.jsx'],bundle:true,platform:'node',format:'esm',packages:'external',jsx:'automatic',outfile:'dist/pages.mjs'})
const {routes}=await import('./dist/pages.mjs')
for(const [name,Component] of Object.entries(routes)){
 const html=renderToStaticMarkup(createElement(Component))
 writeFileSync('dist/web/'+name,'<!doctype html>'+html)
}
await build({entryPoints:['src/Writings.jsx'],bundle:true,jsx:'automatic',minify:true,outfile:'dist/web/folio.js'})
console.log('Built',Object.keys(routes).length,'React documents and the interactive writing feed')
