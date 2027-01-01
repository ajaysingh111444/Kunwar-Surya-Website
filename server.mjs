import {createServer} from 'node:http'
import {Readable} from 'node:stream'
import {mkdirSync} from 'node:fs'
import {author,database,respond} from './local.mjs'
if(process.env.NODE_ENV==='production')throw Error('Local rehearsal only. Connect a verified identity provider for deployment.')
const port=Number(process.env.PORT || (process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port')+1] : 4173))
mkdirSync('.local',{recursive:true})
const db=database('.local/rehearsal.sqlite')
createServer(async(req,res)=>{
 try{
  const host=req.headers.host
  if(!['localhost:'+port,'127.0.0.1:'+port,'127.0.0.1:4173','localhost:4173'].includes(host)||req.headers.origin&&req.headers.origin!=='http://'+host){res.writeHead(403).end();return}
  const init={method:req.method,headers:req.headers}
  if(req.method==='POST'){
   const chunks=[];let n=0
   for await(const c of req){if((n+=c.length)>750000){res.writeHead(413).end();return}chunks.push(c)}
   init.body=Buffer.concat(chunks)
  }
  const reply=await respond(new Request('http://'+host+req.url,init),db,author)
  res.writeHead(reply.status,Object.fromEntries(reply.headers))
  if(!reply.body||req.method==='HEAD')return res.end()
  const stream=Readable.fromWeb(reply.body)
  res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res)
 }catch{if(!res.headersSent)res.writeHead(500);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('Local demo with simulated owner at http://127.0.0.1:'+port))
