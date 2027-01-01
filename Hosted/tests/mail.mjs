import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const script=readFileSync('public/press.js','utf8')
for(const allow of [true,false]){
 const opened=[],copies=[],fields=Array.from({length:3},()=>({focus(){},select(){this.selected=true}})),note={},button={}
 const panel={querySelectorAll:()=>fields,querySelector:x=>x==='button'?button:note}
 const context={document:{createElement:type=>type==='div'?panel:{}},
  navigator:{clipboard:{writeText:async v=>{if(!allow)throw Error();copies.push(v)}}},
  window:{open:(...args)=>opened.push(args)},modal:()=>{},dialog:{querySelector:()=>({append(){}}),addEventListener(){}}}
 const create=runInNewContext(script+';gmailButton',context)
 const body='Message with a personal confirmation link #private'
 const trigger=create('reader@example.invalid','Subject\nTest',body)
 assert.equal(opened.length,0)
 trigger.onclick()
 await new Promise(resolve=>setImmediate(resolve))
 assert.deepEqual(opened,[['https://mail.google.com/','_blank','noopener,noreferrer']])
 assert.deepEqual(fields.map(x=>x.value),['reader@example.invalid','Subject Test',body])
 if(allow)assert.deepEqual(copies,[body])
 else assert.ok(fields[2].selected)
}
console.log('PASS manual handoff, isolated URL, draft only, clipboard and manual fallback')
