import fs from 'node:fs'
const all={},labels={}
for(const row of fs.readFileSync('scripts/folio.txt','utf8').trim().split('\n')){
 const [lang,...l]=row.split('|')
 if(l.length!==20)throw Error(lang)
 const suffix=lang==='en'?'':'-'+lang
 const path='public/writings'+suffix+'.html',home='public/'+(suffix?lang:'index')+'.html'
 let doc=fs.readFileSync(path,'utf8'),intro=fs.readFileSync(home,'utf8')
 const match=r=>doc.match(r)[1]
 const common=fs.readFileSync('public/common.js','utf8')
 const forms=common.match(new RegExp('^'+lang+':"([^"]+)','m'))[1].split('|').slice(0,4).concat(l.slice(2,4))
 const keys=['origins','omen','guardians','preface']
 const entries=Array.from(doc.matchAll(/<article[^>]*><h2>(.*?)<\/h2><small>(.*?)<\/small>([\s\S]*?)<\/article>/g),([_,title,meta,html],i)=>({
   id:keys[i],title,meta,html,art:[1,3,0,4][i],lang,form:match(new RegExp('data-key="'+keys[i]+'" data-form="([^"]+)')),topic:match(new RegExp('data-key="'+keys[i]+'" data-form="[^"]+" data-theme="([^"]+)'))
 }))
 if(entries.length!==4)throw Error(lang)
 if(lang==='en'){const inv={origins:'What part of your family’s story did you inherit before you knew it was yours?',omen:'What would you believe if the first sign came before you were born?',guardians:'Have you ever felt protected by someone you couldn’t see?',preface:'Before you begin ZERO, I’d like to share the question behind it.'};for(const item of entries)item.invitation=inv[item.id]}
 const info={l,forms,archive:match(/<h1[^>]*>(.*?)<\/h1>/),copy:match(/data-label="([^"]+)"/),copied:match(/data-copied="([^"]+)"/),day:match(/data-day="([^"]+)"/),night:match(/data-night="([^"]+)"/),none:match(/id=empty>(.*?)<\/p>/)}
 const header=match(/(<header[\s\S]*?<\/header>)/).replace('onchange="changeLanguage(this.value)"','onchange="location.href=\'/writings\'+(this.value===\'en\'?\'\':\'-\'+this.value)+\'?lang=\'+this.value"').replace(/href="connect.html\?lang=\w+#share"/,'href="#share-work"')
 all[lang]={...info,header,entries}
 labels[lang]={...info,entries:entries.map(({html,...x})=>({...x,body:html.replace(/<a [\s\S]*$/,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,190)}))}
 if(!doc.includes('folio.css')){
 doc=doc.replace('<body class=archive>', '<link rel="stylesheet" href="folio.css"><body class=archive>').replace('<div class=reading>','<div id="collection"></div><div class=reading>').replace('<script src="lit-reader.js">','<script src="folio-data.js"></script><script src="folio.js"></script><script src="lit-reader.js">')
 fs.writeFileSync(path,doc)
 }
 if(!intro.includes('folio.css')){
 intro=intro.replace('<header>', '<link rel="stylesheet" href="folio.css"><header>').replace('<section id=book>', '<div id="latest-writing"></div><section id=book>').replace('<script src="cinema.js"></script>','<script src="cinema.js"></script><script src="folio-data.js"></script><script src="folio.js"></script>')
 if(!intro.includes('latest-writing')||!intro.includes('folio.js'))throw Error(home)
 fs.writeFileSync(home,intro)
 }
}
fs.writeFileSync('app/piece/catalog.json',JSON.stringify(all))
fs.writeFileSync('public/folio-data.js','window.ksEditions='+JSON.stringify(labels).replaceAll('<','\\u003c'))
