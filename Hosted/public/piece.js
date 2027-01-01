;(()=>{
 const $=q=>document.querySelector(q),lang=document.documentElement.lang
 if($('#missing')){$('h1').textContent=readerNotices[lang][0];return}
 const d=window.ksEditions[lang],l=d.l,id=$('main').dataset.work
 const title=$('h1').textContent,appeal=$('.ks-share p').textContent,url=$('link[rel=canonical]').href
 const photo=$('.ks-cover').src,author=title+' · Kunwar Surya',text=author+'\n'+appeal,full=text+'\n'+url
 const chooser=$('.hlang select')
 if(chooser&&!id.startsWith('p-'))chooser.onchange=()=>{
  const next=chooser.value
  try{localStorage.setItem('ks-language',next)}catch{}
  location.href='/piece?id='+id+'&lang='+next
 }
 const enc=encodeURIComponent,links=$('.ks-share>div'),notice=$('.ks-share span')
 function metric(type='share'){api('count',{id,lang,type}).catch(()=>{})}
 let seen=false,timer
 function observe(){
  clearTimeout(timer)
  const rect=$('article').getBoundingClientRect()
  if(!seen&&!document.hidden&&rect.top<innerHeight-36&&rect.bottom>36)timer=setTimeout(()=>{seen=true;metric('view')},2500)
 }
 addEventListener('scroll',observe,{passive:true});document.addEventListener('visibilitychange',observe);observe()
 const share=(label,href)=>{
   const a=document.createElement('a');a.href=href;a.textContent=label;a.rel='noopener noreferrer'
   if(!href.startsWith('mailto:'))a.target='_blank'
   a.onclick=()=>metric();links.append(a);return a
 }
 function button(label,handler){
  const b=document.createElement('button');b.textContent=label;b.onclick=handler;links.append(b);return b
 }
 const copy=async(value,element)=>{
  const start=element.textContent
  try{await navigator.clipboard.writeText(value);element.textContent=d.copied;setTimeout(()=>element.textContent=start,1600);metric()}
  catch{prompt(d.copy,value)}
 }
 $('#copy').onclick=e=>copy(url,e.currentTarget)
 const card=()=>window.ksCard.open({title,appeal,url,lang,id,photo,body:$('#read .manuscript')?.textContent||$('#read').innerText,category:$('.ks-share').dataset.category,design:$('.ks-share').dataset.design,portrait:$('.ks-share').dataset.portrait==='yes'},metric)
 button('WhatsApp',card).className='wa-start'
 if(location.hash==='#whatsapp-card')card()
 share('Facebook','https://www.facebook.com/sharer/sharer.php?u='+enc(url))
 share('LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+enc(url))
 share('X','https://twitter.com/intent/tweet?text='+enc(Array.from(text).slice(0,120).join(''))+'&url='+enc(url))
 share('Telegram','https://t.me/share/url?url='+enc(url)+'&text='+enc(text))
 share('Pinterest','https://www.pinterest.com/pin/create/button/?url='+enc(url)+'&media='+enc(photo)+'&description='+enc(text))
 share(l[12],'mailto:?subject='+enc(author.replace(/[\r\n]/g,' '))+'&body='+enc(full))
 button(d.copy,e=>copy(url,e.currentTarget))
 button(lang==='en'?'Copy message & link':l[10]+' · '+d.copy,e=>copy(full,e.currentTarget))
 const save=share(l[18],photo);save.download='Kunwar-Surya.'+(photo.includes('image=')?'jpg':'webp');save.onclick=null
 if(navigator.share){
  button(l[10],async()=>{try{await navigator.share({title:author,text,url});metric()}catch(e){if(e.name!=='AbortError')notice.textContent=l[9]}})
 }
 for(const [name,control] of [['night',$('#mode')],['large',$('#size')]]){
  function toggle(on){
   control.setAttribute('aria-pressed',String(on))
   if(name==='night'){document.body.classList.toggle('night',on);control.textContent=on?d.day:d.night}
   else{document.body.style.setProperty('--ks-size',on?'33px':'');control.textContent=on?'A −':'A +'}
  }
  try{toggle(localStorage.getItem('ks-'+name)==='true')}catch{toggle(false)}
  control.onclick=()=>{const next=control.getAttribute('aria-pressed')!=='true';toggle(next);try{localStorage.setItem('ks-'+name,String(next))}catch{}}
 }
})()
