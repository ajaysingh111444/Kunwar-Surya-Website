import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
const env={window:{}}
runInNewContext(readFileSync('public/wa-card.js','utf8'),env)
const {whatsappURL,caption,readLabel}=env.window.ksCard
for(const lang of 'en es hi fr de it pt ar zh ja ko ru tr bn id'.split(' ')){
 const url='https://example.org/piece?id=omen&lang='+lang,info={lang,title:'Me & you #1',appeal:'Who? + 你好',url}
 const link=new URL(whatsappURL(info))
 assert.equal(caption(info).split('\n')[0],'*Me & you #1* · Kunwar Surya')
 assert.equal(link.origin,'https://wa.me')
 assert.equal(link.searchParams.get('text'),caption(info))
 assert.equal(caption(info).split('\n').at(-1),url)
 for (const part of [readLabel(lang),info.title,info.appeal]) assert.ok(caption(info).includes(part))
}
console.log('PASS WhatsApp invitation and intact article URL in 15 languages')
import { File } from 'node:buffer'
for (const mode of ['native','unsupported','rejected','cancel']){
 const elements={}
 function element(sel){
  return elements[sel]??={hidden:true,classList:{add(){},remove(){}},setAttribute(){},after(){},before(){},querySelector:element,showModal(){this.open=true},toBlob(cb){cb(new Blob(['photo'],{type:'image/jpeg'}))}}
 }
 let received
 const ctx={URL,File,window:{File,ksEditions:{en:{}}},document:{createElement:element,body:{append(){}}},
 navigator:{canShare:()=>mode!=='unsupported',async share(payload){
  received=payload
  if(mode==='cancel')throw {name:'AbortError'}
  if(mode==='rejected')throw {name:'NotAllowedError'}
 }}}
 runInNewContext(readFileSync('public/wa-card.js','utf8').replace('await draw(canvas,info)','await Promise.resolve()'),ctx)
 const info={lang:'en',id:'test',title:'Light',appeal:'For you',url:'https://example.org/piece?id=test&lang=en'}
 ctx.window.ksCard.open(info,()=>{})
 await new Promise(r=>setImmediate(r))
 const send=element('.wa-send')
 assert.equal(send.hidden,mode==='unsupported')
 assert.equal(element('.wa-save').hidden,false)
 if(!send.hidden){
  await send.onclick()
  assert.equal(received.files.length,1)
  assert.equal(received.files[0].type,'image/jpeg')
  assert.equal(received.text,caption(info))
  assert.ok(received.text.startsWith('*Light* · Kunwar Surya'))
  assert.equal(send.hidden,mode==='rejected')
 }
 URL.revokeObjectURL(element('.wa-save').href)
}
console.log('PASS simulated combined photo, invitation and link, unsupported device, failure and cancellation')
const sample={"design":"Midnight","title":"The Light in the Window","lang":"en","form":1,"topic":"Home","body":"On my way home, I noticed a light in the window.\nSomeone was still awake.\nI had spent years calling that place a house.\nThat night, I understood what made it home.\n\nI stopped at the gate for a moment. Before I could reach for my keys, I heard the latch turn from the other side.","appeal":"Who used to leave a light on for you? I thought of that small kindness as I wrote this. I’d love to know who comes to mind when you read it.","when":1798803986211}
assert.equal(caption({...sample,url:'https://the-light-in-the-window.joviallorikeet2.chatgpt.site/?v=3'}),"*The Light in the Window* · Kunwar Surya\n\nOn my way home, I noticed a light in the window.\nSomeone was still awake.\nI had spent years calling that place a house.\nThat night, I understood what made it home.\n\nWho used to leave a light on for you? I thought of that small kindness as I wrote this. I’d love to know who comes to mind when you read it.\n\nRead more ↓\nhttps://the-light-in-the-window.joviallorikeet2.chatgpt.site/?v=3")
for (const lang of 'en es hi fr de it pt ar zh ja ko ru tr bn id'.split(' ')){
 const input={...sample,lang,body:'One\r\n  \r\n二\nतीन\nرابع\nFIFTH',url:'https://example.org/?lang='+lang}
 const result=new URL(whatsappURL(input)).searchParams.get('text')
 assert.ok(result.includes('One\n二\nतीन\nرابع'))
 assert.ok(!result.includes('FIFTH'))
 assert.ok(result.endsWith(readLabel(lang)+' ↓\n'+input.url))
 assert.ok(caption({...input,body:'word '.repeat(1000)}).length<850)
}
console.log('PASS sample title, four manuscript lines, invitation, localised Read more and dedicated URL')
