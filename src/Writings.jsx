import {useState,useEffect,useMemo} from 'react'
import {createRoot} from 'react-dom/client'
import {WritingCard} from './Card.jsx'
const $=s=>document.querySelector(s),lang=document.documentElement.lang,D=window.ksEditions[lang],{l}=D
const home=$('#latest-writing'),grid=$('#collection')
const readLabels={"en":"Read now","es":"Leer ahora","hi":"अभी पढ़ें","fr":"Lire maintenant","de":"Jetzt lesen","pt":"Ler agora","it":"Leggi ora","ar":"اقرأ الآن","zh":"立即阅读","ja":"今すぐ読む","ko":"지금 읽기","ru":"Читать сейчас","tr":"Şimdi oku","bn":"এখনই পড়ুন","id":"Baca sekarang"}
const archive='/writings'+(lang==='en'?'':'-'+lang)+'?lang='+lang
const call=async(action,data)=>{
 const res=await fetch('/api',{method:'POST',headers:{'X-Office':'review','Content-Type':'application/json'},body:JSON.stringify({...data,action}),signal:window.AbortSignal?.timeout?.(18000)})
 if(!res.ok)throw Error()
 return res.json()
}
function Newsletter(){
 const [state,setState]=useState('idle')
 async function subscribe(event){
  event.preventDefault()
  const form=event.currentTarget
  setState('working')
  try{
   await call('join',{lang,email:form.elements.email.value.trim(),consent:form.elements.agree.checked})
   form.reset();setState('done')
  }catch{setState('retry')}
 }
 return <div className="ks-letter"><h2>{l[4]}</h2><form onSubmit={subscribe}>
  <div hidden={state==='done'}><input name="email" type="email" autoComplete="email" maxLength={180} required placeholder={l[6]} aria-label={l[6]}/><button disabled={state==='working'}>{l[7]}</button></div>
  <label hidden={state==='done'}><input name="agree" type="checkbox" required/>{l[5]}</label>
  <span role="status">{state==='done'?l[8]:state==='retry'?l[9]:''}</span>
 </form></div>
}
const norm=s=>s.normalize('NFC').toLocaleLowerCase(lang)
const inputs=['.filters input','#kind','#theme']
function Writings(){
 const [articles,setArticles]=useState(D.entries),[error,setError]=useState(false)
 const [limit,setLimit]=useState(12),[filter,setFilter]=useState(['','','',''])
 async function populate(){
  setError(false)
  try{
   const all=[],entries=D.entries.map((p,i)=>({...p,search:document.querySelectorAll('#text article')[i]?.textContent}))
   for(;;){
    const {posts,passages}=await call('cards',{home:!!home,offset:all.length,locale:all.length?'':lang})
    if(passages){
     for(const p of entries){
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
   if(grid&&published.length)$('.genre').textContent=[...new Set(published.map(p=>p.form)),'ZERO'].join(' · ')
   setArticles([...published,...entries])
  }catch{setError(true)}
 }
 useEffect(()=>{populate()},[])
 useEffect(()=>{
   if(!grid)return
   const fields=inputs.map($),language=document.createElement('select')
   fields[2].after(language);language.setAttribute('aria-label',l[17]);fields.push(language)
   for(const [index,name] of ['form','topic','lang'].entries()){
    const sel=fields[index+1],options=[...new Set(articles.map(p=>p[name]).filter(Boolean))]
    sel.replaceChildren(new Option(name==='lang'?l[17]:sel.options[0].text,''))
    for(const o of options)sel.add(new Option(name==='lang'?new Intl.DisplayNames([lang],{type:'language'}).of(o):o,o))
    if(options.includes(filter[index+1]))sel.value=filter[index+1]
   }
   language.hidden=language.options.length<3
   const change=()=>{setLimit(12);setFilter(fields.map(f=>f.value))}
   fields.forEach(f=>f.addEventListener('input',change))
   const clear=()=>{fields.forEach(f=>f.value='');change();fields[0].focus()}
   $('#clear').addEventListener('click',clear)
   return ()=>{language.remove();fields.forEach(f=>f.removeEventListener('input',change));$('#clear').removeEventListener('click',clear)}
 },[articles])
 const chosen=useMemo(()=>{
  const [q,kind,theme,language]=filter
  return home?articles.slice(0,3):articles.filter(p=>(!kind||p.form===kind)&&(!theme||p.topic===theme)&&(!language||p.lang===language)&&norm([p.title,p.body,p.topic,p.search].join(' ')).includes(norm(q.trim())))
 },[articles,filter])
 return <div className="ks-folio">
  {home&&<div className="ks-heading"><h2>{articles[0]?.when?l[0]:D.archive}</h2><a href={archive}>{l[1]} ↗</a></div>}
  <div className="ks-cards">{chosen.slice(0,limit).map(p=><WritingCard key={p.id} article={p} lang={lang} label={readLabels[lang]}/>)}</div>
  <button className="ks-more" hidden={chosen.length<=limit} onClick={()=>{setLimit(limit+12);requestAnimationFrame(()=>$('.ks-cards').children[limit]?.focus())}}>{l[19]} ↓</button>
  <p className="ks-message" hidden={!!chosen.length} role="status">{chosen.length?'':D.none}</p>
  <button className="ks-more" hidden={!error} onClick={populate}>{l[9]}</button>
  <Newsletter/>
 </div>
}
const root=home||grid||$('#piece-end')
if(root)createRoot(root).render(home||grid?<Writings/>:<Newsletter/>)
