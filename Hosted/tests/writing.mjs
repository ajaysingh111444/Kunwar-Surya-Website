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
 const req=new Request('https://testing.invalid/api',{method:'POST',headers:{'x-office':'review',...extra},body:typeof body==='string'?body:JSON.stringify(body)})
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
for(const [lang,c] of Object.entries(catalog)){
 assert.equal(c.entries.length,4)
 assert.equal(c.l.length,20)
 for(const entry of c.entries){
  const r=await render('lang='+lang+'&id='+entry.id)
  assert.equal(r.status,200)
  const h=await r.text()
  assert.ok(h.includes('<article id="read"'))
  assert.ok(h.includes('og:image')&&h.includes('twitter:card')&&h.includes(entry.html)&&h.includes('lang="'+lang+'"'))
 }
}
console.log('PASS standalone pages for 60 ZERO excerpts with server-generated metadata')
const join={action:'join',email:'Reading@example.org',lang:'hi',consent:true}
await run(null,{...join,consent:false},400)
await run(null,{...join,email:'wrong'},400)
await run(null,join)
await run(null,{...join,email:join.email.toLowerCase()})
await run(reviewer,{action:'subscribers'},403)
await run(null,{action:'subscribers'},401)
const members=async()=> (await run(owner,{action:'subscribers'})).list
const first=(await members())[0]
assert.equal((await members()).length,1)
assert.equal(first.state,'pending')
const confirm={action:'subscription',mode:'confirm',id:first.id,token:first.token}
await run(null,{...confirm,token:crypto.randomUUID()},410)
await run(null,confirm)
await run(null,confirm,410)
const active=(await members())[0]
assert.equal(active.state,'active')
assert.notEqual(first.token,active.token)
await run(reviewer,{action:'removeSubscriber',id:first.id,rev:active.rev},403)
await run(null,{...confirm,mode:'unsubscribe',token:active.token})
assert.equal((await members()).length,0)
await run(null,{...join,email:'other@example.org'})
const second=(await members())[0]
await run(owner,{action:'removeSubscriber',id:second.id,rev:second.rev})
assert.equal((await members()).length,0)
console.log('PASS email consent, duplicates, privacy, token lifecycle, unsubscribe and owner removal')
const base={action:'write',title:'<Test> & title',topic:'notes',body:'line one\n\n<script>bad()</script>',lang:'en',form:4,mode:'draft',appeal:'What would you say?',alt:'A test image'}
await run(owner,{...base,upload:{main:'not an image',thumb:'no'}},400)
const upload=JSON.parse(readFileSync('tests/test-cover.json','utf8'))
assert.equal(checkPhoto(upload.main,340000,600,315),false)
const saved=await run(owner,{...base,upload})
const page='id='+saved.id+'&lang=en'
assert.equal((await render(page)).status,404)
const picture=(await run(owner,{action:'load'})).posts[0].photo
await run(reviewer,{action:'image',key:picture},403)
assert.equal((await run(owner,{action:'image',key:picture})).main,upload.main)
let live=await run(owner,{...base,...saved,design:'Midnight',portrait:true,photo:picture,mode:'publish',when:0})
const card=(await run(null,{action:'cards',home:true})).posts[0]
assert.equal(card.photo,true)
assert.ok(!JSON.stringify(card).includes(picture))
const h=await (await render(page)).text()
assert.ok(h.includes('data-design="Midnight"'))
assert.ok(h.includes('data-portrait="yes"'))
assert.ok(h.includes('&lt;Test&gt;')&&h.includes('What would you say?')&&!h.includes('<script>bad()'))
assert.ok(h.includes('og:image:width')&&h.includes('image=large'))
for(const [size,expected] of [['large',upload.main],['small',upload.thumb]]){
 const r=await render(page+'&image='+size+'&v='+stamp)
 assert.equal(r.headers.get('Content-Type'),'image/jpeg')
 assert.equal(Buffer.from(await r.arrayBuffer()).toString('base64'),expected)
}
live=await run(owner,{...base,...live,mode:'publish',when:stamp+20,form:5,title:'Scheduled'})
assert.equal((await render(page+'&image=large&v='+stamp)).status,200)
stamp+=25
assert.ok((await (await render(page)).text()).includes('Scheduled'))
assert.equal((await render(page+'&image=large&v='+(stamp-25))).status,404)
live=await run(owner,{...base,...live,mode:'withdraw'})
assert.equal((await render(page)).status,404)
assert.equal((await run(null,{action:'cards'})).posts.length,0)
console.log('PASS photo validation, draft privacy, card metadata, escaped output, both JPEGs, blog and story release scheduling, withdrawal')
const key='writings-en',editPage={action:'pageEdit',key},readPage={action:'pageRead',key}
await run(null,editPage,401)
await run(reviewer,editPage,403)
await run(owner,{...editPage,key:'owner'},400)
const originalPage=await run(owner,editPage)
const values=Object.fromEntries(Object.entries(originalPage.fields).map(([k,f])=>[k,f.original]))
values.omenDesign='Midnight'
values.omenPortrait='On'
values.omenTitle='Test invitation'
values.omenAppeal='A private <appeal>'
values.omenBody='This is only a test.\n<script>not markup</script>'
const change={key,action:'pageSave',mode:'draft',values,rev:0}
await run(reviewer,change,403)
await run(owner,{...change,values:{...values,unexpected:'x'}},400)
await run(owner,change)
assert.deepEqual(await run(null,readPage),{values:{}})
const bodyOf=async()=> (await render('id=omen&lang=en')).text()
assert.ok(!(await bodyOf()).includes("data-portrait"))
assert.equal((await run(owner,editPage)).draft.omenPortrait,"On")
assert.ok(!(await bodyOf()).includes('Test invitation'))
await run(owner,change,409)
await run(reviewer,{action:'request'})
await run(owner,{action:'role',id:'user/r',rev:1,role:'Editor'})
await run(reviewer,{...change,mode:'publish',rev:1},403)
await run(owner,{...change,mode:'publish',rev:1})
const pageContent=await bodyOf()
assert.ok(pageContent.includes('data-design="Midnight"'))
assert.ok(pageContent.includes('data-portrait="yes"'))
assert.ok(pageContent.includes('Test invitation')&&pageContent.includes('A private &lt;appeal&gt;')&&pageContent.includes('&lt;script&gt;not markup'))
assert.ok(pageContent.includes('/wa-card.js')&&pageContent.includes('/qr.js'))
assert.equal((await run(null,{action:'cards',locale:'en'})).passages.omenTitle,values.omenTitle)
assert.deepEqual(await run(null,{...readPage,key:'writings-hi'}),{values:{}})
await run(reviewer,{...change,values:{...values,omenAppeal:'Another draft'},rev:2})
assert.ok(!(await bodyOf()).includes('Another draft'))
const previous=(await run(owner,editPage)).previous
assert.deepEqual(previous,{})
await run(owner,{...change,mode:'publish',rev:3,values:Object.fromEntries(Object.entries(originalPage.fields).map(([k,f])=>[k,f.original]))})
assert.ok(!(await bodyOf()).includes('Test invitation'))
assert.ok((await bodyOf()).includes('data-design="Ivory"'))
assert.ok(!(await bodyOf()).includes('data-portrait'))
for(const suffix of Object.keys(catalog)){
 for(const pageName of ['home','books','architect','media','universe','writings','connect']){
 const {fields}=await run(owner,{...editPage,key:pageName+'-'+suffix})
 assert.ok(Object.keys(fields).length)
 for(const field of Object.values(fields))assert.ok(field.original.trim()&&field.original.length<=field.limit)
 }
}
console.log('PASS all 105 page editors, draft isolation, permissions, conflicts, safe text, QR scripts, publish and restore')
