// Re-run with KS_PUBLIC_ORIGIN set to the approved canonical origin on a domain move.
import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const base=new URL(process.env.KS_PUBLIC_ORIGIN||'https://kunwar-surya-zero.joviallorikeet2.chatgpt.site');
const dict=runInNewContext(readFileSync('public/text.js','utf8')+';dictionary');
const langs=Object.keys(dict);
function file(k,l){
 if(k==='connect')return 'connect.html';
 return (k==='home'?l==='en'?'index':l:k+(l==='en'?'':'-'+l))+'.html'
}
function url(k,l){return new URL(file(k,l)+(k==='connect'?'?lang='+l:''),base).href}
function clean(s){return s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().replaceAll('"','&quot;')}
for(const k of ['home','books','writings','architect','media','universe','connect']){
 for(const l of k==='connect'?['en']:langs){
  const path='public/'+file(k,l);
  let s=readFileSync(path,'utf8').replace(/<!-- start metadata -->[\s\S]*?<!-- end metadata -->/,'');
  const title=clean(s.match(/<title>(.*?)<\/title>/)[1]);
  const paras=Array.from(s.split('<main').pop().matchAll(/<p(?: [^>]+)?>([\s\S]*?)<\/p>/g),m=>clean(m[1]));
  let desc=k==='connect'?dict.en[0][4]:k==='writings'?title+' · '+clean(s.match(/class="genre">([^<]+)/)?.[1]||'ZERO'):k==='media'?paras[2]:paras[0];
  if(!desc)desc=title;
  if(desc.length>185)desc=Array.from(desc).slice(0,176).join('').replace(/\s+\S{0,15}$/,'')+'…';
  let meta=['<!-- start metadata -->','<meta name="description" content="'+desc+'">','<link rel="canonical" href="'+url(k,l)+'">',
   ...[...langs,'x-default'].map(lang=>'<link rel="alternate" hreflang="'+lang+'" href="'+url(k,lang==='x-default'?'en':lang)+'">'),
   '<meta property="og:title" content="'+title+'">','<meta property="og:description" content="'+desc+'">',
   '<meta property="og:image" content="'+new URL(['media','connect','writings'].includes(k)?'desk.png':'sky.webp',base).href+'">',
   '<meta property="og:url" content="'+url(k,l)+'">','<meta property="og:type" content="website">',
   ...(s.includes('rel="icon"')||s.includes('rel=icon')?[]:['<link rel="icon" href="silver.webp">']),'<!-- end metadata -->'].join('');
  writeFileSync(path,s.replace('</title>','</title>'+meta));
 }
}
