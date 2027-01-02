import {writeFileSync,rmSync} from 'node:fs'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {routes} from './.ssr/routes.js'
for(const [name,Page] of Object.entries(routes))writeFileSync('dist/'+name,'<!doctype html>'+renderToStaticMarkup(createElement(Page)))
rmSync('.ssr',{recursive:true})
console.log('Built',Object.keys(routes).length,'pages')
