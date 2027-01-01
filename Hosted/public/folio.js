;(()=>{
const $=s=>document.querySelector(s),lang=document.documentElement.lang,D=window.ksEditions[lang],{l}=D
const home=$('#latest-writing'),grid=$('#collection')
const readLabels={"en":"Read now","es":"Leer ahora","hi":"अभी पढ़ें","fr":"Lire maintenant","de":"Jetzt lesen","pt":"Ler agora","it":"Leggi ora","ar":"اقرأ الآن","zh":"立即阅读","ja":"今すぐ読む","ko":"지금 읽기","ru":"Читать сейчас","tr":"Şimdi oku","bn":"এখনই পড়ুন","id":"Baca sekarang"}
const archive='/writings'+(lang==='en'?'':'-'+lang)+'?lang='+lang
const el=(tag,cls='',text='')=>{const a=document.createElement(tag);a.className=cls;a.textContent=text;return a}
const call=async(action,data)=>{
 const res=await fetch('/api',{method:'POST',headers:{'X-Office':'review','Content-Type':'application/json'},body:JSON.stringify({...data,action}),signal:window.AbortSignal?.timeout?.(18000)})
 if(!res.ok)throw Error()
 return res.json()
}
const root=home||grid||$('#piece-end')
if(!root)return
function signup(parent){
 const wrap=el('div','ks-letter'),title=el('h2','',l[4]),form=el('form'),line=el('div'),consent=el('label')
 const input=el('input'),agree=el('input'),send=el('button','',l[7]),result=el('span')
 input.type='email';input.autocomplete='email';input.maxLength=180;input.required=true;input.placeholder=l[6];input.setAttribute('aria-label',l[6])
 agree.type='checkbox';agree.required=true
 consent.append(agree,l[5]);result.setAttribute('role','status')
 line.append(input,send);form.append(line,consent,result)
 form.onsubmit=async e=>{
  e.preventDefault();send.disabled=true
  try{await call('join',{lang,email:input.value.trim(),consent:agree.checked});line.hidden=consent.hidden=true;result.textContent=l[8];form.reset()}
  catch{result.textContent=l[9];send.disabled=false}
 }
 wrap.append(title,form);parent.append(wrap)
}
if($('#piece-end')){signup(root);return}
let articles=D.entries,limit=12
const frame=el('div','ks-folio'),head=el('div','ks-heading'),tray=el('div','ks-cards'),more=el('button','ks-more',l[19]+' ↓'),message=el('p','ks-message'),retry=el('button','ks-more',l[9])
message.setAttribute('role','status');retry.hidden=true;retry.onclick=()=>populate()
if(home){
 const link=el('a','',l[1]+' ↗');link.href=archive
 head.append(el('h2','',l[0]),link);frame.append(head)
}
frame.append(tray,more,message,retry);root.append(frame);signup(frame)
const query=$('.filters input'),kind=$('#kind'),theme=$('#theme'),language=el('select')
function filters(){
 for(const [sel,name] of [[kind,'form'],[theme,'topic'],[language,'lang']]){
  const active=sel.value
  const opts=Array.from(new Set(articles.map(p=>p[name]).filter(Boolean)))
  sel.replaceChildren(new Option(name==='lang'?l[17]:sel.options[0].text,''))
  for(const o of opts)sel.add(new Option(name==='lang'?new Intl.DisplayNames([lang],{type:'language'}).of(o):o,o))
  if(opts.includes(active))sel.value=active
 }
 language.hidden=language.options.length<3
}
if(grid){
 language.setAttribute('aria-label',l[17]);theme.after(language)
 for(const e of [query,kind,theme,language])e.oninput=()=>{limit=12;draw()}
 $('#clear').onclick=()=>{query.value=kind.value=theme.value=language.value='';limit=12;draw();query.focus()}
 filters()
}
const norm=s=>s.normalize('NFC').toLocaleLowerCase(lang)
function draw(){
 const chosen=home?articles.slice(0,3):articles.filter(p=>(!kind.value||p.form===kind.value)&&(!language.value||p.lang===language.value)&&(!theme.value||p.topic===theme.value)&&norm([p.title,p.body,p.topic,p.search].join(' ')).includes(norm(query.value.trim())))
 if(home)head.firstChild.textContent=articles[0].when?l[0]:D.archive
 message.textContent=chosen.length?'':D.none;message.hidden=!!chosen.length
 tray.replaceChildren()
 for(const p of chosen.slice(0,limit)){
   const card=el('a','ks-card'),photo=el('div'),img=el('img'),title=el('h3','',p.title),tease=el('p','',p.appeal||p.body)
   card.href='/piece?id='+p.id+'&lang='+p.lang
   title.lang=tease.lang=p.lang;title.dir=tease.dir='auto'
   const series=p.when?new Date(p.when).toLocaleDateString(lang,{year:'numeric',month:'short',day:'numeric'}):'ZERO'
   const info=el('small','',[p.form,series,p.lang===lang?'':new Intl.DisplayNames([lang],{type:'language'}).of(p.lang)].filter(Boolean).join('  ·  '))
   img.loading='lazy';img.alt=p.alt||'';img.src=p.photo?card.href+'&image=small&v='+p.when:'/cinema/'+(p.art??(p.title.length%5))+'.webp'
   photo.append(img);const action=el('span','ks-read',readLabels[lang]+(lang==='ar'?'  ←':'  →'))
   card.append(photo,info,title,tease,action);tray.append(card)
 }
 more.hidden=chosen.length<=limit
}
more.onclick=()=>{const i=limit;limit+=12;draw();tray.children[i]?.focus()}
async function populate(){
 retry.hidden=true
 try{
  const all=[]
  for(;;){
   const {posts,passages}=await call('cards',{home:!!home,offset:all.length,locale:all.length?'':lang})
   if(passages){
    for(const p of D.entries){
     if(passages[p.id+'Title'])p.title=passages[p.id+'Title']
     if(passages[p.id+'Body']){p.search=passages[p.id+'Body'];p.body=p.search.slice(0,190)}
    }
    if(home&&passages.field0)D.archive=passages.field0
   }
   all.push(...posts)
   if(home||posts.length<24)break
  }
  const known=new Set()
  const published=all.filter(p=>!known.has(p.id)&&known.add(p.id)).map(p=>({...p,form:D.forms[p.form]}))
  articles=published.concat(D.entries)
  if(grid){
    filters()
    if(published.length)$('.genre').textContent=[...new Set(published.map(p=>p.form)),'ZERO'].join(' · ')
  }
  draw()
 }catch{retry.hidden=false}
}
if(grid)D.entries.forEach((p,i)=>p.search=document.querySelectorAll('#text article')[i]?.textContent)
draw();populate()
})()
