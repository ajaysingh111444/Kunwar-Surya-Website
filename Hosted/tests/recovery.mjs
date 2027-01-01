import {DatabaseSync,backup} from 'node:sqlite'
import {readFileSync, readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {handle} from '../app/api/handler.mjs'
const sqlite=new DatabaseSync(':memory:')
for(const f of readdirSync('drizzle').filter(x=>x.endsWith('.sql')).sort())sqlite.exec(readFileSync('drizzle/'+f,'utf8'))
const wrap=sql=>({prepare:s=>({bind:(...args)=>{const q=sql.prepare(s)
 return {run:()=>({meta:q.run(...args)}),first:()=>q.get(...args),all:()=>({results:q.all(...args)})}
}})})
let db=wrap(sqlite),stamp=Date.UTC(2027,0,1,10)
Date.now=()=>stamp
const owner={userId:'o',email:'writer@example.org'},reviewer={userId:'r',email:'reviewer@example.org'}
async function run(user,body,status=200,extra={},bootstrapEmail='WRITER@example.org'){
 const req=new Request('https://kunwar-surya-private-studio.joviallorikeet2.chatgpt.site/api',{method:'POST',headers:{'x-office':'review',...extra},body:typeof body==='string'?body:JSON.stringify(body)})
 const res=await handle(req,db,user,bootstrapEmail)
 assert.equal(res.status,status,JSON.stringify([body.action,await res.clone().text()].map(x=>String(x).slice(0,70))))
 assert.equal(res.headers.get('cache-control'),'private, no-store')
 return await res.json()
}
import {renderPiece} from '../app/piece/render.mjs'
import {checkPhoto} from '../app/api/editions.mjs'
const catalog=JSON.parse(readFileSync('app/piece/catalog.json','utf8'))
const render=path=>renderPiece(new Request('https://writing.test/piece?'+path),db,catalog)
await run(owner,{action:'activate'})
const repair={action:'restoreWindow'}
await run(null,repair,401)
await run(reviewer,repair,403)
const wrong=await handle(new Request('https://different.invalid/api',{method:'POST',headers:{'x-office':'review'},body:JSON.stringify(repair)}),db,owner)
assert.equal(wrong.status,403)
const another=await run(owner,{action:'write',title:'Another piece',form:0,lang:'en',topic:'Test',body:'Keep this text',mode:'publish',when:0})
const [first,second]=await Promise.all([run(owner,repair),run(owner,repair)])
assert.equal(first.id,second.id)
assert.equal([first,second].filter(r=>r.created).length,1)
const read=async()=> (await run(owner,{action:'load'})).posts
const entries=await read()
assert.equal(entries.length,2)
assert.equal(entries.find(p=>p.id===another.id).release.body,'Keep this text')
const restored=entries.find(p=>p.id===first.id)
assert.equal(restored.release.title,'The Light in the Window')
assert.equal(restored.release.design,'Midnight')
assert.ok(!restored.release.portrait)
for(const home of [true,false])assert.ok((await run(null,{action:'cards',home,locale:'en'})).posts.some(p=>p.id===restored.id))
const link='id='+restored.id+'&lang=en'
const article=await (await render(link)).text()
assert.ok(article.includes('The Light in the Window')&&article.includes('data-design="Midnight"')&&!article.includes('data-portrait="yes"'))
await run(owner,{...restored,title:'Changed title',action:'write',mode:'withdraw'})
assert.equal((await run(owner,repair)).created,false)
assert.equal((await render(link)).status,404)
assert.equal((await read()).length,2)
assert.equal((await read()).find(x=>x.id===first.id).title,'Changed title')
sqlite.prepare("DELETE FROM items WHERE id=?").run(restored.id)
const legacy=await run(owner,{...restored,id:undefined,rev:undefined,action:'write',mode:'draft'})
assert.equal((await run(owner,repair)).id,legacy.id)
assert.equal((await render('id='+legacy.id+'&lang=en')).status,404)
console.log('PASS private recovery, owner access, concurrent requests, preservation, Studio, both feeds, article, withdrawal, same-title draft')
