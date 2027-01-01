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
await assert.rejects(a('activate'))
for(let [who,id,role] of [[a,'assistant','Assistant'],[e,'editor','Editor']]){
 await who('request');await o('role',{id:'user/'+id,role,rev:1})
}
let letter={name:'Reader',text:'Sample',subject:'Subject',email:'r@example.org',lang:'es',category:0,token:crypto.randomUUID()}
let personal=await r('submit',letter)
assert.equal((await r('submit',letter)).id,personal.id)
let business=await r('submit',{...letter,category:3,token:crypto.randomUUID()})
assert.equal((await o('load')).letters.length,2)
let edit={...business,status:'In review',assigned:'user/assistant',reply:'Draft',due:'',note:'Note'}
await o('case',edit);await assert.rejects(o('case',edit))
assert.equal((await a('load')).letters.length,1)
await assert.rejects(a('case',{...edit,...personal}))
await assert.rejects(a('case',{...edit,rev:2,status:'Approved'}))
await a('case',{...edit,rev:2,status:'For approval'})
await o('case',{...edit,rev:3,status:'Approved'})
assert.equal((await e('load')).letters.length,0)
await o('role',{id:'user/assistant',role:'Suspended',rev:2})
assert.equal((await a('load')).letters.length,0)
for(let lang of 'en hi es ar bn zh ja ko de it fr ru pt id tr'.split(' ')){
 let w={title:'Test',topic:'Writing',form:0,lang,body:'One\nTwo',mode:'draft'}
 let d=await e('write',w)
 await assert.rejects(e('write',{...w,...d,mode:'publish',when:0}))
 let p=await o('write',{...w,...d,mode:'publish',when:0})
 let v=await e('write',{...w,...p,body:'Hidden'})
 assert.equal((await r('read')).posts[0].body,w.body)
 await r('count',{lang,id:p.id,type:'view'})
 await o('write',{...w,...v,mode:'withdraw'})
 assert.equal((await r('read')).posts.length,0)
}
assert.equal((await o('load')).counts.length,15)
console.log('Role boundaries, deduplication, approvals, stale edits, revocation, 15 editions, counts, published snapshots and withdrawal passed')
