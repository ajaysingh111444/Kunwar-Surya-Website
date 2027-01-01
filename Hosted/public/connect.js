const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>',root=new URL('./',location.href).href,buy=['https://www.amazon.in/ZERO-1-Beginning-Kunwar-Surya/dp/9371395346','https://www.amazon.com/Zero-1-beginning-Kunwar-Surya-ebook/dp/B0G1P8VR9F/'],dlg=$('dialog'),localKey='ks-letter-draft'
let l=new URLSearchParams(location.search).get('lang')
if(!l)try{l=localStorage.getItem('ks-language')}catch{}
if(!l)l=navigator.languages.map(x=>x.split('-')[0]).find(x=>Object.hasOwn(dictionary,x))||'en'
if(!Object.hasOwn(dictionary,l))l='en'
let v,a,t,f,n,home,groups,mode=0,drafts={},pending={},sending=false
try{const s=localStorage.getItem(localKey);if(s)drafts[0]=JSON.parse(s)}catch{}
const opt=(xs,empty=false)=>(empty?'<option value="">–</option>':'')+xs.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')
function render(){
 ;[v,a,t,f,n]=dictionary[l]
 f[22]=words(l)[5];v[43]=f[23]=words(l)[4];document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';document.title=n[13]+' | Kunwar Surya'
 const suffix=(l=='en'?'':'-'+l)+'.html?lang='+l, page=x=>x+suffix
 home=(l=='en'?'index':l)+'.html?lang='+l
 const link=(name,url)=>'<a href="'+url+'">'+name+'</a>'
 const drop=(i,arr)=>'<div class="group"><button aria-expanded="false">'+n[i]+svg('down')+'</button><div hidden>'+arr.map(x=>link(...x)).join('')+'</div></div>'
 $('header').innerHTML='<a class="brand" dir="ltr" href="'+home+'"><img src="silver.webp" alt="">Kunwar Surya</a><nav id="nav">'+link(n[0],home)+link(n[7],page('writings'))+drop(1,[[n[2],home+'#author'],[n[3],page('architect')]])+drop(4,[[n[5],page('books')],[n[6],page('universe')]])+drop(8,[[n[9],page('media')],[a[6],page('media')+'#coverage'],[a[11],page('media')+'#themes'],[a[5],'#press']])+drop(13,[[v[5],'#letter'],[v[6],'#professional'],[a[10],'#spread']])+'</nav><div class="tools"><label class="lang">'+svg('world')+'<span>'+dictionary[l][5]+'</span>'+svg('down')+'<select aria-label="'+v[29]+'">'+Object.keys(dictionary).map(k=>'<option value="'+k+'" '+(k==l?'selected':'')+'>'+dictionary[k][5]+'</option>').join('')+'</select></label><button class="share" aria-label="'+a[10]+'" title="'+a[10]+'">'+svg('share')+'</button><button id="menu" aria-controls="nav" aria-expanded="false" aria-label="'+n[13]+' · '+n[0]+'">'+svg('hamb')+'</button></div>'
 $('.lang select').onchange=e=>{capture();l=e.target.value;try{localStorage.setItem("ks-language",l)}catch{}history.replaceState(null,'','?lang='+l+location.hash);render()}
 $('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
 $$('.group button').forEach(b=>b.onclick=()=>{const open=b.nextElementSibling.hidden;closeDrops();b.nextElementSibling.hidden=!open;b.setAttribute('aria-expanded',open)})
 $('.share').onclick=()=>share(0)
 $('#hero').innerHTML='<div class="intro"><div class="eyebrow">'+v[1]+'</div><h1>'+v[2]+'<br><i>'+v[3]+'</i></h1><p>'+v[4]+'</p><div class="actions"><a class="gold" href="#letter">'+svg('mail')+v[5]+'</a><a class="ghost" href="#professional">'+v[6]+' <span>↓</span></a></div></div>'
 groups=[v[5],f[5],a[5],f[2],f[3],f[1],f[4],f[6],v[21],v[22],v[23]]
 $('#spread').innerHTML='<div><img src="front.webp" alt="ZERO"><div><h2>'+a[10]+'</h2><div class="actions">'+[v[36],v[37]+' · Amazon.in',v[38]+' · Amazon.com'].map((s,i)=>'<button data-share="'+i+'">'+svg('share')+s+'</button>').join('')+'</div></div></div>'
 $$('[data-share]').forEach(b=>b.onclick=()=>share(+b.dataset.share))
 $('footer').innerHTML='<span>© Kunwar Surya</span><a href="mailto:connect@kunwarsurya.com">connect@kunwarsurya.com</a><a href="#hero">'+f[25]+' ↑</a>'
 $('.x').setAttribute('aria-label',f[24]);$('.x').onclick=()=>dlg.close()
 dlg.oncancel=e=>{if(sending)e.preventDefault()}
 $('nav').onfocusout=e=>{if(!$('nav').contains(e.relatedTarget)&&e.relatedTarget!==$('#menu'))closeNav()}
 editor()
 window.applySiteCopy?.()
}
function closeDrops(){for(const b of $$('.group button')){b.nextElementSibling.hidden=true;b.setAttribute('aria-expanded',false)}}
function closeNav(){closeDrops();$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}
document.addEventListener('click',e=>{if(!e.target.closest('.group button'))closeDrops();if(!e.target.closest('nav,#menu')||e.target.closest('a'))closeNav()
 const a=e.target.closest('a');if(!a||!a.getAttribute('href')?.startsWith('#'))return
 e.preventDefault();const hash=a.hash;history.pushState(null,'',hash);route()
})
function route(){
 if(sending)return
 if(dlg.open)dlg.close()
 let h=location.hash
 if(h==='#share')return share(0)
 if(['#professional','#letter','#press'].includes(h))choose(h=='#letter'?0:h=='#press'?2:5);else if(h=='#spread')$('#spread').scrollIntoView();else window.scrollTo(0,0)}
window.onpopstate=()=>{
 const next=new URLSearchParams(location.search).get('lang')
 if(!sending&&next&&next!==l&&Object.hasOwn(dictionary,next)){capture();l=next;render()}
 route()
}
document.onkeydown=e=>{if(e.key=='Escape'&&!dlg.open){const opener=$('.group button[aria-expanded=true]')||$('#menu[aria-expanded=true]')
 closeNav();if(opener)opener.focus();if(document.body.classList.contains('focus'))focusMode()}}
function capture(){if($('form'))drafts[mode]=Object.fromEntries(new FormData($('form')))}
function choose(i){capture();mode=i;document.body.classList.remove('focus');editor();const heading=$('#office h2');heading.tabIndex=-1;heading.focus({preventScroll:true});$('#work').scrollIntoView()}
function focusMode(){const on=document.body.classList.toggle('focus');$('#focus').setAttribute('aria-pressed',on);$('#focus span').textContent=on?f[24]:v[15];$('#work').scrollIntoView();if(on)$('textarea').focus({preventScroll:true})}
function editor(){
 const list=[1,2,3,4,5,6,7,8,9,10],icons=['book','pen','mic','mic','mic','book','case','pen','heart','mail']
 $('aside').innerHTML='<h2>'+v[6]+'</h2>'+list.map((k,i)=>'<button class="'+(mode==k?'active':'')+'" data-i="'+k+'">'+svg(icons[i])+groups[k]+'<span>↗</span></button>').join('')+(mode?'<button data-i="0">'+svg('mail')+v[5]+'<span>↗</span></button>':'')
 $$('[data-i]').forEach(b=>b.onclick=()=>choose(+b.dataset.i))
 let letters=!mode
 const input=(id,s,type='text',req=false,extra='')=>'<label>'+s+(req?' *':'')+'<input name="'+id+'" type="'+type+'" '+(req?'required ':'')+extra+' maxlength="145"></label>'
 const pick=(id,s,x,blank=false)=>'<label>'+s+'<select name="'+id+'">'+opt(x,blank)+'</select></label>'
 const area='<textarea name="message" required aria-label="'+f[17]+'" placeholder="'+v[8]+'" rows="5" maxlength="6000" dir="auto"></textarea>'
 let inner=''
 if(letters)inner='<div class="page"><div class="topline"><div class="salute">'+v[7]+'</div><button id="focus" type="button" aria-pressed="false">'+svg('expand')+'<span>'+v[15]+'</span></button></div>'+area+'<div class="topline"><input aria-label="'+v[9]+'" name="signature" placeholder="'+v[9]+'" maxlength="100" required><small id="count"></small></div></div><div class="grid">'+pick('intent',v[35],v.slice(10,14))+input('email',f[10],'email',true,'autocomplete="email"')+'</div><div class="draft"><button type="button" id="save">'+v[16]+'</button><button type="button" id="remove">'+v[18]+'</button><span role="status"></span></div>'
 else{
 let org=![1,10].includes(mode),event=[3,4,5,6].includes(mode),press=[2,3,4].includes(mode)
 inner='<div class="grid"><label class="full">'+v[20]+'<select id="category">'+opt(groups.slice(1))+'</select></label>'+input('name',f[8],'text',true)+input('email',f[10],'email',true)+(org?input('org',f[9])+input('website',v[24],'url',false,'placeholder="https://"'):'')
 if(mode==2)inner+='<p class="full">'+a[14]+'</p>'+input('deadline',v[25],'date')+input('use',v[35],'text',mode==2)
 if(mode==3||mode==4)inner+=input('deadline',v[25],'date')+input('use',v[35]);if(event)inner+=input('date',f[11],'datetime-local')+input('zone',v[27])+pick('format',f[13],f.slice(14,17),true)+input('location',f[12])+input('audience',v[26])+pick('theme',a[11],t.filter((_,i)=>!(i%2)),true)
 if(mode==8)inner+=input('work',n[4],'text',true)+pick('rights',v[30],v.slice(31,35))+input('region',v[28],'text',true)+input('language',v[29],'text',true)
 if([7,9].includes(mode))inner+=input('purpose',v[35],'text',true)+input('region',f[12])
 if(mode==1)inner+='<label class="full">'+n[4]+'<input name="book" value="ZERO Volume 1" maxlength="120"></label>'
 inner+='<label class="full">'+f[17]+' *'+area+'</label></div>'
 }
 $('#office').innerHTML='<div class="title">'+svg(letters?'pen':'case')+'<h2>'+groups[mode]+'</h2></div><form>'+inner+'<button class="dark">'+(letters?v[19]:f[18])+' →</button><p class="muted">'+f[23]+'</p></form>'
 const form=$('form')
 const email=form.elements.namedItem('email')
 email.pattern='[^@ ]+@[^@ ]+[.][^@ ]+'
 for(const field of form.querySelectorAll('[required]')){
  field.addEventListener('input',()=>field.setCustomValidity(''))
 }
 for(const el of form.elements)if(el.name&&drafts[mode]?.[el.name]!=null)el.value=drafts[mode][el.name]
 if(mode){$('#category').selectedIndex=mode-1;$('#category').onchange=e=>choose(e.target.selectedIndex+1)}
 else{
 const count=()=>{let x=$('textarea').value;$('#count').textContent=(Intl.Segmenter?[...new Intl.Segmenter(l,{granularity:'word'}).segment(x)].filter(y=>y.isWordLike).length:x.trim().split(/\s+/).filter(Boolean).length)+' '+v[14]}
 count();$('textarea').oninput=count
 $('#focus').onclick=focusMode
 $('#save').onclick=()=>{capture();try{localStorage.setItem(localKey,JSON.stringify(drafts[0]));$('[role=status]').textContent=v[17]}catch{$('[role=status]').textContent=v[41]}}
 form.oninput=()=>$('[role=status]').textContent=''
 $('#remove').onclick=()=>{if(confirm(v[40])){try{localStorage.removeItem(localKey)}catch{$('[role=status]').textContent=v[41];return}delete drafts[0];delete pending[0];document.body.classList.remove('focus');editor()}}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(sending)return
  for(const field of form.querySelectorAll('[required]')){
   if(!field.value.trim()){field.setCustomValidity(readerNotices[l][2]);field.reportValidity();return}
  }
  if(/[?&<>,;:#%"\\]/.test(email.value)){
   email.setCustomValidity(f[10]+' · name@example.org');email.reportValidity();return
  }
  capture()
  const d=drafts[mode],category=mode,lang=l
  const text=mode?[...form.elements].filter(el=>el.name&&el.value)
   .map(el=>el.parentElement.firstChild.textContent.replace(' *','')+' · '+(el.tagName=='SELECT'?el.selectedOptions[0].text:el.value)).join('\n\n')
   :[v[7],d.message,d.signature,v[10+Number(d.intent)]+'\n'+d.email].join('\n\n')
  panel(groups[mode],'<div class="letterText" tabindex="0" dir="auto"></div><p class="muted" role="status">'+f[23]+'</p><div class="actions"><button id="edit">'+f[19]+'</button><button class="copy">'+f[20]+'</button><button type="button" class="dark" id="send">'+f[22]+' →</button></div>')
  $('.letterText').textContent=text
  $('#edit').onclick=()=>dlg.close()
  copy(text)
  // Reuse the token if an acknowledgement is lost, including after closing and reopening review.
  if(pending[category]?.text!==text||pending[category]?.lang!==lang)
   pending[category]={text,lang,token:crypto.randomUUID()}
  const payload={...pending[category],category,subject:groups[category],name:(d.name||d.signature).trim(),email:d.email.trim()}
  const send=$('#send')
  send.onclick=async()=>{
   if(sending)return
   sending=true
   const controls=[$('.x'),send,$('#edit')]
   controls.forEach(b=>b.disabled=true)
   send.textContent='…'
   try{
    const r=await api('submit',payload)
    $('#dt').textContent=words(lang)[6]
    $('#modal').textContent=words(lang)[4]+' · '+r.id.slice(0,11)
    delete pending[category];delete drafts[category]
    if(!category){
     try{localStorage.removeItem(localKey)}catch{}
     document.body.classList.remove('focus')
    }
    editor()
   }catch{
    $('#modal [role=status]').textContent=readerNotices[lang][1]
    send.textContent=words(lang)[7]
   }finally{
    sending=false
    controls.forEach(b=>b.disabled=false)
    if(!send.isConnected){$('#modal').tabIndex=-1;$('#modal').focus()}else send.focus()
   }
  }
 }
}
function panel(title,html){$('#modal').removeAttribute('tabindex');$('#dt').textContent=title;$('#modal').innerHTML=html;dlg.showModal();dlg.scrollTop=0}
function copy(text){$('.copy').onclick=async e=>{let b=e.currentTarget;try{await navigator.clipboard.writeText(text);b.textContent=f[21]}catch{window.getSelection().selectAllChildren($('.letterText'))}}}
function share(i){
 panel(a[10],'<select aria-label="'+v[39]+'">'+opt([v[36],v[37]+' · Amazon.in',v[38]+' · Amazon.com'])+'</select><div class="channels"></div><div class="letterText" dir="ltr"></div><button class="copy">'+f[20]+' · '+v[39]+'</button>')
 const s=$('#modal select');s.selectedIndex=i;s.onchange=()=>{
 const url=[root+home,...buy][s.selectedIndex],u=encodeURIComponent(url),name=s.selectedIndex?'ZERO Volume 1 · Kunwar Surya':'Kunwar Surya'
 $('.channels').innerHTML=['WhatsApp','Facebook','Telegram'].map((x,i)=>'<a target="_blank" rel="noopener noreferrer" href="'+['https://wa.me/?text='+encodeURIComponent(name+' '+url),'https://www.facebook.com/sharer/sharer.php?u='+u,'https://t.me/share/url?url='+u+'&text='+encodeURIComponent(name)][i]+'">'+x+' ↗</a>').join('')
 $('.letterText').textContent=url;$('.copy').textContent=f[20]+' · '+v[39];copy(url)
 };s.onchange()
}
render();if(location.hash)route()
