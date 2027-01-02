import {defineConfig} from 'vite'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'

// Serves each React page while developing (npm run dev)
const pages={
 name:'pages',
 configureServer(server){
  server.middlewares.use(async(req,res,next)=>{
   try{
    const path=req.url.split('?')[0].slice(1)||'index'
    const name=path.endsWith('.html')?path:path+'.html'
    const {routes}=await server.ssrLoadModule('/src/routes.jsx')
    if(!Object.hasOwn(routes,name))return next()
    const html=renderToStaticMarkup(createElement(routes[name]))
     .replace(/<script src="\/?folio\.js[^"]*"><\/script>/,'<script type="module" src="/src/Writings.jsx"></script>')
    res.setHeader('Content-Type','text/html; charset=utf-8')
    res.end('<!doctype html>'+html)
   }catch(error){next(error)}
  })
 }
}

export default defineConfig(({isSsrBuild})=>({
 appType:'mpa',
 plugins:[pages],
 esbuild:{jsx:'automatic'},
 build:isSsrBuild?{}:{rollupOptions:{input:'src/Writings.jsx',output:{format:'iife',entryFileNames:'folio.js'}}}
}))
