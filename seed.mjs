// Deliberate demonstration seed for an empty, local-only rehearsal.
import {readFileSync,mkdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {database,author,respond} from './local.mjs'
mkdirSync('.local',{recursive:true})
const db=database('.local/rehearsal.sqlite')
async function send(payload){
 const res=await respond(new Request('http://localhost:4173/api',{method:'POST',headers:{'X-Office':'review'},body:JSON.stringify(payload)}),db,author)
 if(!res.ok)throw Error('Local setup failed: '+res.status)
 return res.json()
}
const src=readFileSync('Hosted/public/office.js','utf8')
const article=runInNewContext(src.slice(src.indexOf('function studio('),src.indexOf('function publicationControls'))+';studio("rehearsal")',{compose:x=>x,data:{posts:[]}})
if((await send({action:'load'})).role==='Setup')await send({action:'activate'})
if(!(await send({action:'load'})).posts.length)await send({...article,action:'write',design:'Midnight',portrait:false,mode:'publish',when:0})
db.close()
