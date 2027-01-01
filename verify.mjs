import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Script,runInNewContext} from 'node:vm'
import {author,database,respond} from './local.mjs'
const db=database(),request=(path,init={},user=null)=>respond(new Request('http://localhost:4173'+path,init),db,user)
const post=(fields,user=author)=>request('/api',{method:'POST',headers:{'x-office':'review'},body:JSON.stringify(fields)},user)
async function call(fields,user){const res=await post(fields,user);assert.equal(res.status,200,fields.action);return res.json()}
const pages=readdirSync('Hosted/public').filter(p=>p.endsWith('.html'))
assert.equal(pages.length,94)
for(const name of pages){
 const original=readFileSync('Hosted/public/'+name,'utf8')
 const res=await request('/'+name);assert.equal(res.status,200)
 const html=await res.text()
 assert.ok(html.includes('</body>'),name)
 for(const key of ['script','video','dialog','canvas','article','section','form','select','input','img','option','h1']){
  const n=str=>(str.match(new RegExp('<'+key+'(?: |>|/)','gi'))||[]).length
  if(key==='script')assert.equal(n(html),n(original)+1,name+' '+key)
  else assert.equal(n(html),n(original),name+' '+key)
 }
 for(const [,code] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))if(code.trim())new Script(code,{filename:name})
}
console.log('PASS 94 React pages, control counts and inline script syntax')
const clip=await request('/cinema/3.mp4',{headers:{range:'bytes=0-15'}})
assert.equal(clip.status,206);assert.equal((await clip.arrayBuffer()).byteLength,16)
const src=readFileSync('Hosted/public/office.js','utf8')
const sample=runInNewContext(src.slice(src.indexOf('function studio('),src.indexOf('function publicationControls'))+';studio("rehearsal")',{compose:x=>x,data:{posts:[]}})
assert.equal((await post({action:'load'},null)).status,401)
await call({action:'activate'})
const fields={...sample,action:'write',design:'Midnight',portrait:false}
const draft=await call({...fields,mode:'draft'})
const link='/piece?id='+draft.id+'&lang=en'
assert.equal((await request(link)).status,404)
const cards=home=>call({action:'cards',locale:'en',home},null)
assert.equal((await cards(true)).posts.length,0)
const released=await call({...fields,...draft,mode:'publish',when:0})
for(const home of [true,false]){
 const path=home?'/':'/writings'
 const html=await (await request(path)).text()
 assert.ok(html.includes(home?'id="latest-writing"':'id="collection"'))
 const [first]=(await cards(home)).posts
 assert.equal(first.title,sample.title);assert.equal(first.id,draft.id)
}
const detail=await (await request(link)).text()
assert.ok(detail.includes('data-design="Midnight"')&&!detail.includes('data-portrait="yes"')&&detail.includes(sample.title)&&detail.includes(sample.appeal))
await call({...fields,...released,mode:'withdraw'})
assert.equal((await request(link)).status,404)
assert.equal((await cards(true)).posts.length,0)
console.log('PASS local sample draft, release, homepage and archive API, Midnight without portrait, withdrawal, media ranges and signed-out access')
db.close()
