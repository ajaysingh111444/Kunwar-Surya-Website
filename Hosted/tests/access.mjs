import {DatabaseSync} from 'node:sqlite'
import {readFileSync as read,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {operate} from '../app/api/store.mjs'
const sqlite=new DatabaseSync(':memory:')
for(let f of readdirSync('drizzle').filter(x=>x.endsWith('.sql')))sqlite.exec(read('drizzle/'+f,'utf8'))
let db={prepare:s=>({bind:(...a)=>{let q=sqlite.prepare(s);return {run:()=>({meta:q.run(...a)}),first:()=>q.get(...a),all:()=>({results:q.all(...a)})}}})}
let user=id=>(action,b={})=>operate(db,{userId:id,email:id+'@example.org'},{action,...b},{bootstrapEmail:'owner@example.org'})
let o=user('owner'),a=user('assistant'),e=user('editor'),r=user('reader')
await o('activate')
import {handle} from '../app/api/handler.mjs'
const technician=user('tech')
const denied=async fn=>assert.rejects(fn,e=>e.status===403)
const probe=async (identity,fields,headers={})=>handle(new Request('https://test.invalid/api',{method:'POST',headers:{'x-office':'review',...headers},body:JSON.stringify(fields)}),db,identity,'owner@example.org')
for(const action of ['load','health','role','write','subscribers','image','pageEdit']){
 assert.equal((await probe(null,{action,role:'Owner',userId:'owner'})).status,401)
}
assert.equal((await probe({userId:'owner',email:'owner@example.org'},{action:'health'},{'sec-fetch-site':'cross-site'})).status,403)
assert.equal((await probe({userId:'owner'},{action:'load'})).status,401)
assert.equal((await probe({userId:'new',email:'owner@example.org'},{action:'load'})).status,200)
assert.equal((await (await probe({userId:'new',email:'owner@example.org'},{action:'load'})).json()).role,'Reader')
await o('write',{title:'Private',topic:'Notes',form:1,lang:'en',body:'Confidential draft',mode:'draft'})
await r('submit',{name:'Reader',email:'test@example.org',text:'Private message',subject:'Letter',category:0,lang:'en',token:crypto.randomUUID()})
await technician('request')
await denied(()=>technician('health'))
await denied(()=>technician('role',{id:'user/tech',rev:1,role:'Super Admin'}))
await o('role',{id:'user/tech',rev:1,role:'Super Admin'})
const state=await technician('load')
assert.equal(state.role,'Super Admin')
for(const field of ['members','letters','posts','counts'])assert.deepEqual(state[field],[])
const health=await technician('health')
assert.deepEqual(Object.keys(health).sort(),['checkedAt','database','languages'])
assert.equal(health.languages,15)
for(const action of ['write','case','role','image','subscribers','removeSubscriber','pageEdit','pageSave','restoreWindow'])await denied(()=>technician(action))
assert.equal((await o('load')).letters.length,1)
assert.equal((await o('load')).posts.length,1)
assert.equal((await o('health')).database,true)
await o('role',{id:'user/tech',role:'Suspended',rev:2})
await denied(()=>technician('health'))
assert.deepEqual((await o('load')).members[0].history.map(h=>h.change),['Super Admin','Suspended'])
console.log('PASS signed-out, partial identity, changed ID, cross-site denial, technical role, confidentiality and suspension')
