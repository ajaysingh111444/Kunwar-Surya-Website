import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {renderPiece} from '../Hosted/app/piece/render.mjs'
const env={window:{}}
runInNewContext(readFileSync('Hosted/public/wa-card.js','utf8'),env)
const {caption,readLabel,whatsappURL}=env.window.ksCard
const catalog=JSON.parse(readFileSync('Hosted/app/piece/catalog.json','utf8'))
const db={prepare:()=>({bind:()=>({first:()=>null})})}
assert.equal(Object.keys(catalog).length,15)
for(const [lang,c] of Object.entries(catalog)){
 assert.equal(c.entries.length,4)
 for(const e of c.entries){
 const url='https://writing.test/piece?id='+e.id+'&lang='+lang
 const response=await renderPiece(new Request(url),db,catalog)
 assert.equal(response.status,200)
 const html=await response.text()
 assert.ok(html.includes('lang="'+lang+'"'))
 assert.ok(html.includes('rel="canonical" href="'+url.replace('&','&amp;')+'"'))
 const appeal=e.appeal||e.invitation||c.l[13]
 const body=e.html.replace(/<[^>]*>/g,' ').trim()
 const i={lang,url,title:e.title,body,appeal}
 const message=new URL(whatsappURL(i)).searchParams.get('text')
 assert.equal(message,caption(i))
 assert.ok(message.startsWith('*'+e.title+'* · Kunwar Surya'))
 assert.ok(message.includes(body.slice(0,12)))
 assert.ok(message.includes(appeal))
 assert.ok(message.endsWith(readLabel(lang)+' ↓\n'+url))
 }
 console.log('PASS',lang,readLabel(lang),c.entries.length,'passages')
}
