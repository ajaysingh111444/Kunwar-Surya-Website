(()=>{
const q=s=>document.querySelector(s),form=q('form'),dlg=q('dialog'),msg=q('textarea'),type=form.elements[0],events=q('#event'),topic=q('#topic'),body=q('#content'),action=q('#action'),copy=q('#copy'),edit=q('#edit')
for(let i=0;i<46;i++){let d=document.createElement('b');d.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*112+'%;width:'+(.6+Math.random()*2)+'px;aspect-ratio:1;animation-delay:-'+Math.random()*10+'s';q('.dust').append(d)}
const date=q('time');date.textContent=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date('2021-05-20'))
type.onchange=()=>{events.hidden=type.selectedIndex>3;events.querySelectorAll('input,select').forEach(x=>x.disabled=events.hidden);topic.hidden=type.selectedIndex!==0;topic.querySelector('select').disabled=topic.hidden;q('#hint').hidden=type.selectedIndex!==7}
function choose(index,theme=0){type.selectedIndex=index;type.onchange();topic.querySelector('select').selectedIndex=theme}
function jump(){if(location.hash==='#reader'||location.hash==='#request'){choose(location.hash==='#reader'?6:7);q('#enquiry').scrollIntoView()}}
window.addEventListener('hashchange',jump);type.onchange();jump()
q('#requestLink').onclick=()=>{choose(7);q('#enquiry').scrollIntoView()}
document.querySelectorAll('#topics button').forEach((btn,i)=>btn.onclick=()=>{choose(0,i+1);location.hash='enquiry';q('#enquiry').scrollIntoView()})
q('#invite').onclick=()=>choose(0)
const originalLabel=action.textContent,lang=document.documentElement.lang,labels=words(lang)
function panel(title,text,url,isDraft){action.hidden=copy.hidden=false;action.onclick=null;action.textContent=originalLabel;q('dialog h2').textContent=title;body.textContent=text;action.href=url;edit.hidden=!isDraft;copy.textContent=copy.dataset.label;dlg.showModal()}
q('#share').onclick=()=>panel(q('#share').textContent,q('#story').href,'mailto:?subject=YourStory&body='+encodeURIComponent(q('#story').href),false)
copy.onclick=async()=>{try{await navigator.clipboard.writeText(body.textContent);copy.textContent=copy.dataset.done}catch{window.getSelection().selectAllChildren(body)}}
edit.onclick=q('#close').onclick=()=>dlg.close()
let lastText,token,busy=false
const note=q('#enquiry h2 + p')
if(note)note.textContent=labels[4]+' · '+labels[5]
for(const el of form.querySelectorAll('input, textarea')){
 if(el.type==='email')el.maxLength=180
 if(el.maxLength<0)el.maxLength=160
 el.oninput=()=>el.setCustomValidity('')
}
form.onsubmit=e=>{
 e.preventDefault()
 if(busy)return
 for(const el of form.querySelectorAll('[required]')){
  if(!el.value.trim()){el.setCustomValidity(readerNotices[lang][2]);el.reportValidity();return}
 }
 const text=Array.from(new FormData(form)).filter(x=>x[1].trim()).map(([k,v])=>k+' · '+v).join('\n\n')
 if(lastText!==text){lastText=text;token=crypto.randomUUID()}
 const payload={text,token,lang,category:[5,3,4,6,1,7,0,2][type.selectedIndex],subject:type.value,
 name:form.querySelector('[autocomplete=name]').value,email:form.querySelector('input[type=email]').value.trim()}
 panel(q('form button').textContent,text,'#',true)
 action.textContent=labels[5]+' →'
 action.onclick=async ev=>{
  ev.preventDefault()
  if(busy)return
  busy=true;action.textContent='…';edit.disabled=true
  try{
   const r=await api('submit',payload)
   action.hidden=edit.hidden=copy.hidden=true
   q('dialog h2').textContent=labels[6]
   body.textContent=labels[4]+' · '+r.id.slice(0,11)
   lastText=null;form.reset();type.onchange()
  }catch{
   action.textContent=labels[7];q('dialog h2').textContent=readerNotices[lang][1]
  }finally{busy=false;edit.disabled=false}
 }
}
})()
