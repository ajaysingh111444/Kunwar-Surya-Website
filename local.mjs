// Isolated local rehearsal only. Hosted authentication remains in Hosted/app/api/route.ts.
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,statSync,createReadStream} from 'node:fs'
import {resolve,sep,extname} from 'node:path'
import {Readable} from 'node:stream'
import {handle} from './Hosted/app/api/handler.mjs'
import {renderPiece} from './Hosted/app/piece/render.mjs'
import catalog from './Hosted/app/piece/catalog.json' with {type:'json'}
const web=resolve('dist/web')
const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',mp4:'video/mp4',mp3:'audio/mpeg',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff:'font/woff',ttf:'font/ttf',json:'application/json'}
export const author={userId:'offline-owner',email:'writer@example.invalid'}
export function database(file=':memory:'){
 const sql=new DatabaseSync(file)
 if(!sql.prepare("SELECT name FROM sqlite_master WHERE name='items'").get())sql.exec(readFileSync('Hosted/drizzle/0000_funny_adam_destine.sql','utf8'))
 return {close:()=>sql.close(),prepare:s=>({bind:(...args)=>{
  const q=sql.prepare(s)
  return {run:()=>({meta:q.run(...args)}),first:()=>q.get(...args),all:()=>({results:q.all(...args)})}
 }})}
}
export async function respond(req,db,identity=null){
 const url=new URL(req.url),path=url.pathname
 if(path==='/api'&&req.method==='POST')return handle(req,db,identity,author.email)
 if(!['HEAD','GET'].includes(req.method))return new Response(null,{status:405})
 if(path==='/piece'||path==='/piece/')return renderPiece(req,db,catalog)
 let name=path==='/'?'index.html':decodeURIComponent(path.slice(1))
 if(!extname(name))name+='.html'
 const file=resolve(web,name),type=mime[extname(file).slice(1)]
 if(!file.startsWith(web+sep)||!type||!statSync(file,{throwIfNoEntry:false})?.isFile())return new Response('Page not found',{status:404})
 const size=statSync(file).size,headers={'Content-Type':type,'Accept-Ranges':'bytes','Cache-Control':'no-store'}
 let start=0,end=size-1,status=200
 const range=req.headers.get('range')
 if(range){
  const parts=range.match(/^bytes=(\d+)-(\d*)$/)
  if(!parts||+parts[1]>=size||parts[2]&&+parts[2]<+parts[1])return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
  start=+parts[1];if(parts[2])end=Math.min(end,+parts[2])
  headers['Content-Range']='bytes '+start+'-'+end+'/'+size;status=206
 }
 headers['Content-Length']=String(end-start+1)
 return new Response(req.method==='HEAD'?null:Readable.toWeb(createReadStream(file,{start,end})),{headers,status})
}
