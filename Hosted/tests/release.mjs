import {DatabaseSync,backup} from 'node:sqlite'
import {readFileSync, readdirSync, mkdtempSync, rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {handle} from '../app/api/handler.mjs'
import {runInNewContext} from 'node:vm'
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
const browse=(lang='en')=>run(null,{action:'read',lang}).then(r=>r.posts)
for (const action of ['ownerStatus','load' ,'activate','write','request','case','role'])await run(null,{action},401)
await run(owner,{action:'read'},403,{'sec-fetch-site':'cross-site'})
await run(owner,'bad input',400)
await run(owner,{action:'read',value:'x'.repeat(125000)},413)
await run(reviewer,{action:'activate'},403)
await run(owner,{action:'activate'},403,{},'')
assert.equal((await run(reviewer,{action:'load'})).canRequest,false)
assert.equal((await run(owner,{action:'load'})).role,'Setup')
assert.deepEqual(await run(owner,{action:'ownerStatus'}),{state:'activate'})
assert.deepEqual(await run(reviewer,{action:'ownerStatus'}),{state:'other'})
await run(owner,{action:'activate'})
assert.deepEqual(await run(owner,{action:'ownerStatus'}),{state:'active'})
assert.deepEqual(await run(reviewer,{action:'ownerStatus'}),{state:'other'})
console.log('PASS read-only owner check before and after activation, no record data returned')
await run({...owner,userId:'changed'},{action:'activate'},403)
assert.equal((await run({...owner,userId:'changed'},{action:'load'})).role,'Reader')
console.log('PASS designated activation, permanent user ID binding, signed-out restrictions and request handling')
const message={action:'submit',lang:'en',category:0,subject:'QA',text:'Private test letter',token:crypto.randomUUID(),name:'Test',email:'reader@example.org'}
const send=()=>run(null,message)
const receipt=await send()
assert.equal((await send()).id,receipt.id)
await run(null,{...message,email:'bad'},400)
await run(null,{...message,token:crypto.randomUUID(),text:' '},400)
for(let i=0;i<8;i++)await run(null,{...message,category:1,token:crypto.randomUUID()})
await run(null,{...message,token:crypto.randomUUID()},429)
assert.equal((await run(owner,{action:'load'})).letters.length,9)
assert.equal((await run(reviewer,{action:'load'})).letters.length,0)
console.log('PASS no-account enquiries, invalid input, retries, request limits and privacy')
const post={action:'write',title:'Schedule test',body:'A',form:0,topic:'Test',lang:'en',when:0,mode:'publish'}
let current=await run(owner,post)
const update=async (mode,body,when=0)=>{current=await run(owner,{...post,...current,mode,body,when})}
await update('publish','B',stamp+5000)
await update('draft','C')
assert.deepEqual((await browse()).map(p=>p.body),['A'])
assert.equal((await browse('es')).length,0)
assert.equal((await run(owner,{action:'load'})).posts[0].scheduled.body,'B')
await update('cancel','C')
stamp+=6000
assert.equal((await browse())[0].body,'A')
await update('publish','B',stamp+1000)
stamp+=999
assert.equal((await browse())[0].body,'A')
stamp++
assert.equal((await browse())[0].body,'B')
assert.deepEqual(Object.keys((await browse())[0]).sort(),['body','form','id','lang','title','topic','when'])
await run(owner,{...post,...current,mode:'cancel'},409)
await update('publish','D',stamp+2000)
await update('withdraw','E')
stamp+=3000
assert.equal((await browse()).length,0)
await update('publish','F',stamp+1000)
assert.equal((await browse()).length,0)
stamp+=1000
assert.equal((await browse())[0].body,'F')
await run(null,{action:'count',lang:'en',id:current.id,type:'view'})
assert.equal((await run(owner,{action:'load'})).counts.length,1)
console.log('PASS published snapshot A → B, exact clock boundary, draft isolation, cancel, withdrawal and readership')
const folder=mkdtempSync(join(tmpdir(),'ks-restore-'))
try{
 const target=join(folder,'backup.sqlite')
 await backup(sqlite,target)
 const restored=new DatabaseSync(target)
 assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
 db=wrap(restored)
 assert.equal((await browse())[0].body,'F')
 assert.equal((await run(owner,{action:'load'})).letters.length,9)
 assert.equal((await run(reviewer,{action:'load'})).letters.length,0)
 restored.close()
 console.log('PASS disposable SQLite recovery and user permissions after restore')
} finally{rmSync(folder,{recursive:true,force:true})}
const cinema=readFileSync('public/cinema.js','utf8')
const first=runInNewContext(cinema.slice(cinema.indexOf('function first('),cinema.indexOf('const home='))+';first')
let seen=new Set()
for(let i=0;i<365;i++){
 const d=new Date(2027,0,i+1),scene=first(d,null,null)
 seen.add(scene)
 assert.equal(first(d,scene,d.toDateString()),(scene+1)%6)
}
assert.equal(seen.size,6)
console.log('PASS 365 daily cinema selections and repeat visits across all six scenes')
