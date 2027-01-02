(()=>{
const q=s=>document.querySelector(s),dlg=q('dialog'),body=q('#content'),action=q('#action'),copy=q('#copy'),edit=q('#edit')
for(let i=0;i<46;i++){let d=document.createElement('b');d.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*112+'%;width:'+(.6+Math.random()*2)+'px;aspect-ratio:1;animation-delay:-'+Math.random()*10+'s';q('.dust').append(d)}
const date=q('time');date.textContent=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date('2021-05-20'))
const originalLabel=action.textContent
const mail=()=>{location.href='mailto:connect@kunwarsurya.com'}
for(const el of document.querySelectorAll('#requestLink,#invite,#topics button'))el.onclick=mail
function panel(title,text,url,isDraft){action.hidden=copy.hidden=false;action.onclick=null;action.textContent=originalLabel;q('dialog h2').textContent=title;body.textContent=text;action.href=url;edit.hidden=!isDraft;copy.textContent=copy.dataset.label;dlg.showModal()}
q('#share').onclick=()=>panel(q('#share').textContent,q('#story').href,'mailto:?subject=YourStory&body='+encodeURIComponent(q('#story').href),false)
copy.onclick=async()=>{try{await navigator.clipboard.writeText(body.textContent);copy.textContent=copy.dataset.done}catch{window.getSelection().selectAllChildren(body)}}
edit.onclick=q('#close').onclick=()=>dlg.close()
})()
