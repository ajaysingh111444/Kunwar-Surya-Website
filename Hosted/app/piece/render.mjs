import {publishedCopy} from '../api/pages.mjs'
import {edition,photograph} from '../api/editions.mjs'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}
export async function renderPiece(request,db,collection){
 const u=new URL(request.url),id=u.searchParams.get('id')||'',locale=u.searchParams.get('lang')
 const staticPiece=!id.startsWith('p-')
 const live=staticPiece?null:await edition(db,id)
 const lang=live?.lang||(Object.hasOwn(collection,locale)?locale:'en')
 const c=collection[lang],l=c.l
 let record=live||c.entries.find(x=>x.id===id)
 if(record&&!live){
   const copy=await publishedCopy(db,'writings-'+lang)
   const body=copy[id+'Body'],end=record.html.match(/<a class=enSample[\s\S]*$/)?.[0]||''
   record={...record,design:copy[id+'Design'],portrait:copy[id+'Portrait']==='On',title:copy[id+'Title']||record.title,appeal:copy[id+'Appeal']||record.invitation,html:body?'<p style="white-space:pre-wrap">'+esc(body)+'</p>'+end:record.html}
 }
 const library='/writings'+(lang==='en'?'':'-'+lang)+'?lang='+lang
 const sheet='<link rel="stylesheet" href="/layout.css"><link rel="stylesheet" href="/lit-page.css"><link rel="stylesheet" href="/lit-nav.css"><link rel="stylesheet" href="/menus.css"><link rel="stylesheet" href="/folio.css"><link rel="stylesheet" href="/wa-card.css?v=15">'
 const start='<!doctype html><html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/silver.webp">'+sheet
 const back='<a href="'+library+'">← '+esc(l[1])+'</a>'
 const html=(str,status=200)=>new Response(str,{status,headers:{...headers,'Content-Type':'text/html;charset=UTF-8'}})
 if(!record){
   return html(start+'<title>'+esc(c.archive)+'</title></head><body><main class="ks-piece">'+back+'<h1>'+esc(c.none)+'</h1><p id="missing"></p></main><script src="/common.js"></script><script src="/qr.js"></script><script src="/wa-card.js?v=17"></script><script src="/piece.js"></script></body></html>',404)
 }
 const base=u.origin+'/piece?id='+id+'&lang='+lang,art=record.art??record.title.length%5
 const pic=live?.photo?base+'&image=large&v='+live.when:u.origin+'/cinema/'+art+'.webp'
 if(u.searchParams.has('image')){
   if(!live?.photo||String(live.when)!==u.searchParams.get('v'))return new Response(null,{status:404,headers})
   const data=await photograph(db,live.photo,u.searchParams.get('image')==='small')
   if(!data)return new Response(null,{status:404,headers})
   return new Response(Uint8Array.from(atob(data),char=>char.charCodeAt(0)),{headers:{...headers,'Content-Type':'image/jpeg','Content-Disposition':'inline; filename="Kunwar-Surya.jpg"'}})
 }
 const text=(live?live.body:record.html.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim()
 const invitation=record.appeal||record.invitation||l[13]
 const title=esc(record.title),appeal=esc(invitation)
 const description=esc(invitation+' '+text.slice(0,130)+(text.length>130?'…':''))
 const titleTag=title+' · Kunwar Surya',img=esc(pic),link=esc(base),alt=esc(record.alt||record.title)
 const type=live?c.forms[live.form]:'ZERO',byline=live?new Date(live.when).toLocaleDateString(lang,{dateStyle:'long'}):record.meta
 const meta='<title>'+titleTag+'</title><link rel="canonical" href="'+link+'"><meta name="description" content="'+description+'"><meta name="author" content="Kunwar Surya">'+
 Object.entries({'og:type':'article','og:site_name':'Kunwar Surya','og:title':titleTag,'og:description':description,'og:url':link,'og:image':img,'og:image:alt':alt,'article:section':esc(type),...(live?{'article:published_time':new Date(live.when).toISOString()}:{}),...(live?.photo?{'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630'}:{})}).map(([key,v])=>'<meta property="'+key+'" content="'+v+'">').join('')+
 Object.entries({card:'summary_large_image',image:img,'image:alt':alt,title:titleTag,description}).map(([key,v])=>'<meta name="twitter:'+key+'" content="'+v+'">').join('')
 const manuscript=live?'<div class="manuscript" dir="auto">'+esc(live.body)+'</div>':record.html
 return html(start+meta+'</head><body>'+c.header+'<main class="ks-piece" data-work="'+id+'">'+back+
 '<div class="ks-title"><small>'+esc(type)+' · '+esc(byline)+'</small><h1 dir="auto">'+title+'</h1>Kunwar Surya</div><img class="ks-cover" src="'+img+'" alt="'+alt+'">'+
 '<div class="tools"><button id="size">A +</button><button id="mode">'+esc(c.night)+'</button><button id="copy">'+esc(c.copy)+'</button></div><article id="read" tabindex="-1">'+manuscript+'</article>'+
 '<div id="share-work" data-category="'+esc(type)+'" data-design="'+(record.design==='Midnight'?'Midnight':'Ivory')+'" '+(record.portrait?'data-portrait="yes" ':'')+'class="ks-share"><small>'+esc(l[10])+'</small><p dir="auto">'+appeal+'</p><div></div><span role="status"></span></div>'+back+'<div id="piece-end"></div></main>'+
 '<script src="/layout.js"></script><script src="/menus.js"></script><script src="/common.js"></script><script src="/folio-data.js"></script><script src="/folio.js"></script><script src="/qr.js"></script><script src="/wa-card.js?v=17"></script><script src="/piece.js"></script></body></html>')
}
