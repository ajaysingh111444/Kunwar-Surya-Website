const $=s=>document.querySelector(s),work=$('#workspace'),dialog=$('dialog'),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),date=t=>new Date(t).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}),opt=(v,label,sel)=>'<option value="'+esc(v)+'" '+(v==sel?'selected':'')+'>'+esc(label)+'</option>',options=(arr,sel)=>arr.map(x=>opt(x,x,sel)).join(''),langs=k=>Object.keys(editions).map(l=>opt(l,dictionary[l][5],k)).join(''),url=l=>'writings'+(l==='en'?'':'-'+l)+'.html?lang='+l
let data,root,page,timer,dirty=false,saving=false,generation=0
function toast(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',4000)}
function modal(title,h){$('dialog h2').textContent=title;$('dialog section').innerHTML=h;dialog.showModal();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close()
$('#info').onclick=()=>modal('A private rehearsal','<p>Write a test letter on Connect. Review it in the inbox. Personal letters are visible only to the owner. Choose Copy &amp; open Gmail to copy an approved reply. The address and subject stay in the Office. Send from connect@kunwarsurya.com, then mark the enquiry handled.</p><p>In Publishing Studio, save a draft or release it to Writings on this private site. A scheduled edition appears on the next page load after its release time. Copies of review links still require access.</p><p>Only invite reviewers after the owner activates this Office. Site access is separate from Office permissions.</p>')
function menu(open){
 document.body.classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',String(open))
 if(open)$('nav a')?.focus()
}
$('#menu').onclick=()=>menu(!document.body.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&document.body.classList.contains('open')){menu(false);$('#menu').focus()}})
window.onbeforeunload=e=>{if(dirty||saving){e.preventDefault();e.returnValue=true}}
window.onhashchange=()=>{if(saving||(dirty&&!confirm('Discard unsaved changes?'))){history.replaceState(null,'','#'+page);return}dirty=false;load()}
const tabs={inbox:['✉','Private inbox'],studio:['✎','Publishing Studio'],content:['¶','Website content'],stats:['▥','Readership'],subscribers:['✉','Newsletter'],access:['◎','Office access'],health:['◇','System health']}
async function load(){
 const current=++generation
 menu(false)
 work.setAttribute('aria-busy','true')
 work.inert=true
 try{
 const restoring=location.hash==='#studio/restore-window'
 const session=await api('load');if(current!==generation)return
 if(restoring&&session.role==='Owner'){
  try{
   const receipt=await api('restoreWindow')
   const checked=await api('load')
   if(current!==generation)return
   const found=checked.posts.find(x=>x.id===receipt.id)
   if(!found)throw Error('Could not verify the saved copy. Reload to check again.')
   session.posts=checked.posts
   history.replaceState(null,'','#studio')
   toast(receipt.created?'Sample restored and verified in private Writings.':'Existing manuscript found. No changes made.')
  }catch(e){
   work.innerHTML='<div class="box" role="alert">'+esc(e.message)+' <a href="#studio">View manuscripts</a></div>'
   return
  }
 }
 data=session;root=data.role==='Owner'
 $('.owner div').innerHTML=esc(data.who)+'<small>'+esc(root?'Admin · Owner':data.role)+'</small>'
 let keys=root?Object.keys(tabs):data.role==='Super Admin'?['health']:data.role==='Editor'?['studio','content','stats']:['Manager','Assistant'].includes(data.role)?['inbox']:[]
 page=location.hash.slice(1)||keys[0]||''
 let tab=page.split('/')[0];if(!keys.includes(tab))tab=keys[0]
 $('nav').innerHTML=keys.map(k=>'<a class="'+(k===tab?'on':'')+'" href="#'+k+'"><span>'+tabs[k][0]+'</span>'+tabs[k][1]+'</a>').join('')+'<hr><a href="writings.html?lang=en" target="_blank" rel="noopener"><span>↗</span>Writings</a><a href="connect.html?lang=en" target="_blank" rel="noopener"><span>↗</span>Connect</a><a href="index.html?lang=en" target="_blank" rel="noopener"><span>↗</span>Homepage</a>'
 if(!['localhost','127.0.0.1'].includes(location.hostname)){
  const leave=document.createElement('a')
  leave.href='/signout-with-chatgpt?return_to=%2F';leave.textContent='Sign out';leave.target='_top'
  $('nav').append(leave)
 }
 $('nav a.on')?.setAttribute('aria-current','page')
 $('h1').textContent=tabs[tab]?.[1]||'The Author’s Office'
 if(current>1)$('h1').focus()
 if(!tab){
 let first=data.role==='Setup'
 work.innerHTML='<div class=hero><small>Kunwar Surya · Private workspace</small><h2>'+(first?'The Author’s Office':esc(data.role))+'</h2>'+(first||(data.role==='Reader'&&data.canRequest!==false)?'<button class=gold id=start>'+(first?'Activate my Office →':'Request Office access')+'</button>':'')+'</div><div class=box><h3>'+esc(data.who)+'</h3><p>'+(first?'Only the designated owner can activate the Office. Check the account above before proceeding. This account will control editorial releases and private correspondence.':'Office permissions are granted by the owner.')+'</p></div>'
 if($('#start'))$('#start').onclick=()=>save(first?'activate':'request',{})
 return
 }
 ;({studio,inbox,stats,content,subscribers,access,health})[tab](page.split('/')[1]);window.scrollTo(0,0)
 }catch(e){
 if(current!==generation)return
 $('nav').innerHTML=''
 const signedOut=e.status===401||e.message==='Please sign in to the Office.'
 $('.owner div').textContent=signedOut?'Signed out':'Office unavailable'
 work.innerHTML=signedOut
  ?'<div class=box><h2>Sign in to your Office</h2><p>Use the account authorised for this workspace.</p><a class="btn primary" target="_top" id=signin href="/signin-with-chatgpt?return_to=%2Foffice.html">Sign in with ChatGPT →</a></div>'
  :'<div class=box role=alert>'+esc(e.message)+' <button onclick="location.reload()">Reload</button></div>'
  if(signedOut)$('#signin').href='/signin-with-chatgpt?return_to='+encodeURIComponent('/office.html'+location.hash)
 }finally{if(current===generation){work.inert=false;work.setAttribute('aria-busy','false')}}
}
async function save(action,obj,go){
 if(saving)return
 saving=true;work.inert=true;work.setAttribute('aria-busy','true')
 try{
  const result=await api(action,obj)
  if(action==='write'){
   const fresh=await api('load')
   const saved=fresh.posts.find(p=>p.id===result.id)
   const edition=obj.mode==='publish'?(saved?.scheduled||saved?.release):saved
   if(!saved||saved.rev!==result.rev||!edition||
      ['title','body','lang','form'].some(k=>edition[k]!== (typeof obj[k]==='string'?obj[k].trim():obj[k]))||
      !!edition.portrait!==!!obj.portrait||(edition.design||'Ivory')!==(obj.design||'Ivory')){
     throw Error('Save could not be verified. Keep this tab open and check Manuscripts in another tab before retrying.')
   }
  }
  dirty=false
  toast(action==='pageSave'?(obj.mode==='publish'?'Page published to the private preview':'Page draft saved'):({draft:'Draft saved',cancel:'Schedule cancelled',withdraw:'Withdrawn from Writings',publish:obj.when>Date.now()?'Release scheduled':'Released to the private preview'})[obj.mode]||'Saved to the private Office')
  const h=go?.(result)
  if(h&&location.hash!=='#'+h)history.replaceState(null,'','#'+h)
  await load()
 }catch(e){alert(e.message)}
 finally{saving=false;work.inert=false;work.setAttribute('aria-busy','false')}
}
const forms=['Poetry','Articles','Letters','Reflections','Stories','Blog'],status=x=>x.scheduled?(x.release?'In Writings · Update scheduled':'Scheduled'):(x.release?'In Writings':'Draft')
function studio(id){
 if(id){
 if(id==='rehearsal'){
  const existing=data.posts.find(x=>x.id==='p-7279fdee-71c9-40bd-994f-cb9ee27fea6d'||x.title.toLowerCase()==='the light in the window')
  if(existing){history.replaceState(null,'','#studio/'+existing.id);page='studio/'+existing.id;return compose(existing)}
  return compose({design:'Midnight',
  title:'The Light in the Window',lang:'en',form:1,topic:'Home',
  body:['On my way home, I noticed a light in the window.','Someone was still awake.','I had spent years calling that place a house.','That night, I understood what made it home.','','I stopped at the gate for a moment. Before I could reach for my keys, I heard the latch turn from the other side.'].join('\n'),
  appeal:'Who used to leave a light on for you? I thought of that small kindness as I wrote this. I’d love to know who comes to mind when you read it.'
  })
 }
 const item=id==='new'?{lang:'en',form:0}:data.posts.find(p=>p.id===id)
 if(item)return compose(item)
 work.innerHTML='<div class=box><h3>Manuscript unavailable</h3><a class=btn href="#studio">Back to manuscripts</a></div>'
 return
 }
 work.innerHTML='<div class=hero><small>Kunwar Surya &nbsp; / &nbsp; Editorial desk</small><h2>Begin a new piece</h2><a class="btn gold" href="#studio/new">＋ New writing</a></div><div class=box><div class=line><h2>Manuscripts</h2><div class=tools><input type=search aria-label="Find a title" placeholder="Find a title" id=q><select id=language aria-label="Filter by language"><option value="">All languages</option>'+langs('')+'</select></div></div><div id=list></div></div>'
 function list(){$('#list').innerHTML=data.posts.filter(p=>(!$('#language').value||p.lang===$('#language').value)&&p.title.toLowerCase().includes($('#q').value.toLowerCase())).map(p=>'<div class=row><div><small>'+forms[p.form]+' · '+dictionary[p.lang][5]+' · '+date(p.at)+'</small><h3>'+esc(p.title)+'</h3></div><div class=tools><span class=tag>'+status(p)+'</span><a class=btn href="#studio/'+p.id+'">Edit →</a></div></div>').join('')||'<p>No matching manuscripts. Your saved work will appear here.</p>'}
 $('#q').value='';$('#language').value=''
 $('#q').oninput=$('#language').onchange=list;list()
}
function publicationControls(p){
 const live=p.release,next=p.scheduled
 let html=''
 if(live)html+='<hr><small>Current release</small><p dir=auto>'+esc(live.title)+'</p><p>'+dictionary[live.lang][5]+' · '+date(live.when)+'</p><a class=btn target=_blank rel=noopener href="/piece?lang='+live.lang+'&amp;id='+p.id+'">Open Writings ↗</a><button type=button id=liveCard>Current WhatsApp card</button>'
 if(next)html+='<hr><small>Scheduled '+(live?'revision':'release')+'</small><p dir=auto>'+esc(next.title)+'</p><p>'+dictionary[next.lang][5]+' · '+date(next.when)+'</p><button type=button id=upcoming>Preview scheduled text</button>'+(root?'<button type=button id=cancel>Cancel schedule</button>':'')
 if(root&&live)html+='<hr><button type=button id=withdraw>Withdraw from Writings</button>'
 return html
}
function readerView(title,p){
 modal(title,'<div class=paper lang="'+p.lang+'" dir="'+(p.lang==='ar'?'rtl':'ltr')+'"><small>'+window.ksEditions[p.lang].forms[p.form]+' · Kunwar Surya</small><h2 dir=auto>'+esc(p.title)+'</h2>\n'+esc(p.body)+'</div>')
 const paper=$('.paper')
 if(p.upload||p.photo){
  const pic=document.createElement('img');pic.alt=p.alt||'';paper.querySelector('h2').after(pic)
  if(p.upload)pic.src='data:image/jpeg;base64,'+p.upload.main
  else api('image',{key:p.photo}).then(r=>{if(r.main)pic.src='data:image/jpeg;base64,'+r.main}).catch(()=>pic.remove())
 }
}
function compose(p){
 work.innerHTML='<form id=edit><div class=line><a href="#studio">← Manuscripts</a><div class=tools><button type=button id=previewCard>Preview WhatsApp card</button><button type=button id=preview>Reader preview</button><button class=primary>Save draft</button></div></div><div class=grid><section class=box><small>Kunwar Surya &nbsp; / &nbsp; '+status(p)+'</small><input id=title aria-label="Title" dir=auto required maxlength=180 placeholder="Title" value="'+esc(p.title)+'"><textarea id=body aria-label="Manuscript" required maxlength=80000 dir=auto placeholder="Start writing…">'+esc(p.body)+'</textarea><div class=line><p id=wc></p><button type=button id=quote>Quotation image ↗</button></div></section><section class=box><h3>Edition</h3><label>Language<select id=lang>'+langs(p.lang)+'</select></label><label>Form<select id=form>'+forms.map((x,i)=>opt(i,x,p.form)).join('')+'</select></label><label>Theme<input id=topic maxlength=65 value="'+esc(p.topic)+'"></label>'+(p.id?'<button type=button id=edition>Duplicate for translation</button>':'')+(root?'<hr><label>Optional release time · device time<input type=datetime-local id=when></label><p>Leave blank to publish now. Saving a draft keeps all existing releases and schedules.</p><button type=button class=primary id=publish>Publish to private preview</button>':'')+publicationControls(p)+(p.history?'<hr><label>Last five versions<select id=history>'+p.history.map((v,i)=>opt(i,v.change+' · '+date(v.at),0)).join('')+'</select></label><button type=button id=restore>Load into editor</button>':'')+'</section></div></form>'
 const media=pictureEditor(p)
 const obj=()=>({...media.values(),id:p.id,rev:p.rev,title:$('#title').value,body:$('#body').value,topic:$('#topic').value,lang:$('#lang').value,form:+$('#form').value})
 const update=()=>{
  const item=obj()
  $('#wc').textContent=Array.from(item.body).length+' characters'
  $('#body').lang=$('#title').lang=item.lang
  if(root)$('#publish').textContent=$('#when').value?'Schedule private release':'Publish to private preview'
 }
 update()
 $('#edit').oninput=e=>{if(e.target.id!=='history')dirty=true;update()}
 $('#edit').onsubmit=e=>{
  e.preventDefault()
  if(root&&$('#when').value&&!confirm('Save only the draft and discard the release time entered here? Existing schedules will stay in place.'))return
  save('write',{...obj(),mode:'draft'},r=>'studio/'+r.id)
 }
 $('#previewCard').onclick=()=>studioCard(obj())
 if($('#liveCard'))$('#liveCard').onclick=()=>studioCard({...p.release,id:p.id},true)
 $('#preview').onclick=()=>readerView('Reader preview',obj())
 if(root)$('#publish').onclick=()=>{
  if(!$('#edit').reportValidity())return
  const entered=$('#when').value,when=entered?new Date(entered).getTime():0
  if(entered&&!(when>Date.now()))return alert('Select a future time or clear the date to publish now.')
  const msg=when?'Schedule this private edition for '+date(when)+' in your device time zone?':'Release this edition to the private preview now?'
  if(confirm(msg+(p.scheduled?' This replaces the existing schedule.':'')))save('write',{...obj(),mode:'publish',when},r=>'studio/'+r.id)
 }
 const change=(mode,message)=>{
  if(dirty)return toast('Save your changes before managing releases.')
  if(confirm(message))save('write',{...obj(),mode})
 }
 if($('#upcoming'))$('#upcoming').onclick=()=>readerView('Scheduled edition',p.scheduled)
 if($('#cancel'))$('#cancel').onclick=()=>change('cancel','Cancel this scheduled release? Your draft and any current release will remain available.')
 if($('#withdraw'))$('#withdraw').onclick=()=>change('withdraw','Remove the current edition from Writings and cancel any planned release? Your draft will remain.')
 if(p.id){
 $('#restore').onclick=()=>{if(dirty&&!confirm('Replace the unsaved text with this version?'))return;let v=p.history[$('#history').value];media.restore(v);for(let k of ['body','title','form','topic','lang'])$('#'+k).value=v[k];dirty=true;update()}
 $('#edition').onclick=()=>{if(dirty)return toast('Save changes before duplicating.');history.pushState(null,'','#studio/new');page='studio/new';compose({...obj(),id:undefined,rev:undefined});dirty=true;toast('Choose the new language and enter your translation.')}
 }
 $('#quote').onclick=()=>{
  const field=$('#body')
  quote(field.value.slice(field.selectionStart,field.selectionEnd)||field.value,obj().lang)
 }
}
function quoteLines(ctx,text,lang){
 const split=window.Intl?.Segmenter?new Intl.Segmenter(lang,{granularity:'grapheme'}):null
 const lines=[]
 for(const paragraph of text.split('\n')){
  let row=''
  for(const word of paragraph.split(/(\s+)/u)){
   if(row&&ctx.measureText(row+word).width>850){lines.push(row.trim());row=''}
   if(ctx.measureText(word).width<=850){row+=word;continue}
   const letters=split?Array.from(split.segment(word),s=>s.segment):Array.from(word)
   for(const g of letters){
    if(row&&ctx.measureText(row+g).width>850){lines.push(row.trim());row=''}
    row+=g
   }
  }
  lines.push(row.trim())
 }
 return lines
}
async function quote(text,lang){
 const sample=Array.from(text.trim()).slice(0,300).join('')
 modal('Quotation image','<label>Quotation · up to 300 characters<textarea rows=3 id=lines dir=auto lang="'+lang+'">'+esc(sample)+'</textarea></label><div class=tools><select aria-label="Image size" id=ratio><option value=1350>Portrait · 4:5</option><option value=1080>Square · 1:1</option><option value=1920>Story · 9:16</option></select><select aria-label="Colour palette" id=paper><option>Midnight</option><option>Ivory</option></select><a class="btn" id=png hidden>Save PNG ↓</a><a class="btn" id=viewPNG target="_blank" rel="noopener" hidden>Open image ↗</a></div><p role=status id=fit></p><canvas aria-label="Quotation image preview" lang="'+lang+'" width=1080></canvas>')
 const c=$('canvas'),ctx=c.getContext('2d'),logo=$('.identity img'),linesInput=$('#lines')
 let generation=0,imageURL
 const png=$('#png'),view=$('#viewPNG')
 dialog.addEventListener("close",()=>{generation++;if(imageURL)URL.revokeObjectURL(imageURL)},{once:true})
 function draw(){
  if(!c.isConnected)return
  const h=c.height=+$('#ratio').value,dark=$('#paper').selectedIndex===0,value=linesInput.value.trim()
  ctx.fillStyle=dark?'#0b2330':'#fcf4df';ctx.fillRect(0,0,1080,h)
  ctx.strokeStyle='#bb955c';ctx.lineWidth=2;ctx.strokeRect(44,44,992,h-88);ctx.fillStyle='#bb955c';ctx.textAlign='center';ctx.font='156px C';ctx.fillText('“',540,220)
  ctx.direction=lang==='ar'?'rtl':'ltr'
  let lines=[],size=80
  let problem=!value?'Enter a quotation.':value.length>800||Array.from(value).length>300?'Shorten the quotation to 300 characters.':''
  if(!problem){
   for(;size>=24;size-=2){
    ctx.font=size+'px C,Local,serif'
    lines=quoteLines(ctx,value,lang)
    if(lines.length*size*1.5<=h-500)break
   }
   if(size<24)problem='Shorten the text, reduce line breaks or choose a taller format.'
  }
  $('#fit').textContent=problem||(text.trim()!==sample&&value===sample?'The first 300 characters are shown. Review the ending before saving.':'')
  const current=++generation;png.hidden=view.hidden=true
  ctx.fillStyle=dark?'#fff5de':'#112633'
  if(!problem)lines.forEach((line,i)=>ctx.fillText(line,540,h/2+size*.3+(i-(lines.length-1)/2)*size*1.5,860))
  if(logo.naturalWidth)ctx.drawImage(logo,504,h-210,72,72)
  ctx.direction='ltr';ctx.font='32px J';ctx.fillText('K U N W A R   S U R Y A',540,h-90)
  if(problem)return
  c.toBlob(blob=>{
   if(current!==generation||!c.isConnected)return
   if(!blob){$('#fit').textContent='Please reopen this quotation to retry.';return}
   if(imageURL)URL.revokeObjectURL(imageURL)
   imageURL=URL.createObjectURL(blob)
   png.href=view.href=imageURL
   png.download='Kunwar-Surya-'+c.height+'.png'
   png.hidden=view.hidden=false
  },'image/png')
 }
 linesInput.oninput=$('#ratio').onchange=$('#paper').onchange=draw
 await document.fonts.ready
 draw()
}
function replyLink(x){
 // Do not include any private Office notes or the incoming letter.
 if(!/^[a-z0-9._+-]+@[a-z0-9.-]+$/i.test(x.email))return ''
 const address=x.email.split('@').map(encodeURIComponent).join('@')
 const subject='Re: '+x.subject.replace(/[\r\n]+/g,' ')
 const link='mailto:'+address+'?subject='+encodeURIComponent(subject.toWellFormed?.()??subject)+'&body='+encodeURIComponent((x.reply.toWellFormed?.()??x.reply).replace(/\r?\n/g,'\r\n'))
 return link.length<=1900?link:''
}
function approvalActions(x,values){
 if(!root||x.status!=='Approved'||!x.reply)return
 const el=document.createElement('section'),link=replyLink(x)
 el.className='handoff'
 el.innerHTML='<h3>Approved reply</h3><p>Send this reply yourself. Opening your email app or copying the text does not send it.</p><div class=tools>'+(link?'<a class=btn id=mail>Open email app ↗</a>':'')+'<button type=button id=copy>Copy reply</button></div><p>After you finish, close the enquiry to record it as handled.</p><button type=button id=handled>Mark handled</button>'
 $('form').append(el)
 el.querySelector('.tools').prepend(gmailButton(x.email,'Re: '+x.subject,x.reply))
 if(link)$('#mail').href=link
 $('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(x.reply);toast('Approved reply copied')}
  catch{$('#reply').select();toast('Use your device’s copy command.')}
 }
 $('#handled').onclick=()=>{
  if(confirm('Mark this enquiry as handled? No email will be sent.'))save('case',{...values(),status:'Closed'})
 }
}
const states=['New','In review','Waiting','For approval','Approved','Closed']
function inbox(id){
 let x=data.letters.find(y=>y.id===id)
 if(x){
 work.innerHTML='<div class=line><a href="#inbox">← All correspondence</a><span class=tag>'+x.id.slice(0,11)+'</span></div><br><div class=grid><section class=box><small>'+esc(x.subject)+' · '+date(x.created)+'</small><h2>'+esc(x.name)+'</h2><p>'+esc(x.email)+'</p><pre dir=auto>'+esc(x.text)+'</pre><hr><h3>Activity</h3>'+x.history.slice().reverse().map(e=>'<div><small>'+date(e.at)+' · '+esc(e.change)+'</small>'+esc(e.who)+'<p>'+esc(e.note)+'</p></div>').join('')+'</section><form class=box><h3>Review</h3><label>Status<select id=status>'+options(states.filter(s=>root||s!=='Approved'),x.status)+'</select></label>'+(root&&x.category?'<label>Assign to<select id=assign><option value="">Unassigned</option>'+data.members.filter(m=>['Manager','Assistant'].includes(m.role)).map(m=>opt(m.id,m.who,x.assigned)).join('')+'</select></label>':!x.category?'<span class=tag>Owner only</span>':'')+'<label>Follow up<input id=due type=date value="'+esc(x.due)+'"></label><label>Private note<textarea id=note maxlength=4000></textarea></label><label>Reply · manual delivery<textarea rows=7 maxlength=12000 id=reply dir=auto>'+esc(x.reply)+'</textarea></label><button class=primary>Save review</button></form></div>'
 const values=()=>({id,rev:x.rev,status:$('#status').value,assigned:$('#assign')?.value??x.assigned,due:$('#due').value,note:$('#note').value,reply:$('#reply').value})
 approvalActions(x,values)
 if(!root&&['Approved','Closed'].includes(x.status)){
  $('form').innerHTML='<h3>'+esc(x.status)+'</h3><p>Only the owner can update this enquiry.</p><pre dir=auto>'+esc(x.reply)+'</pre>'
  return
 }
 $('form').oninput=e=>{
  dirty=true
  if(e.target.id==='reply'&&$('#status').value==='Approved')$('#status').value='In review'
  if($('.handoff'))$('.handoff').hidden=true
 }
 $('form').onsubmit=e=>{
  e.preventDefault()
  const v=values()
  if(['For approval','Approved'].includes(v.status)&&!v.reply.trim())return alert('Write a reply before requesting or recording approval.')
  if(v.status==='Approved'&&(x.status!=='Approved'||x.reply!==v.reply)&&!confirm('Approve this reply for manual sending? No email will be sent.'))return
  save('case',v)
 }
 return
 }
 work.innerHTML='<div class=hero><small>Correspondence · '+data.letters.filter(x=>x.status==='New').length+' new</small><h2>The Author’s Office</h2><a class="btn gold" target=_blank rel=noopener href="connect.html?lang=en#letter">Write a test letter ↗</a></div><div class=box><div class=line><h2>Correspondence</h2><div class=tools><input type=search id=q aria-label="Search correspondence" placeholder="Search correspondence"><select id=filter aria-label="Filter correspondence">'+options(['All',...states,'Follow up','Personal','Professional'])+'</select><button onclick="load()">Refresh</button></div></div><div id=list></div></div>'
 function list(){let f=$('#filter').value;$('#list').innerHTML=data.letters.filter(x=>(f==='All'||x.status===f||f==='Follow up'&&x.due||f==='Personal'&&!x.category||f==='Professional'&&x.category)&&[x.name,x.subject,x.text,x.id].join(' ').toLowerCase().includes($('#q').value.toLowerCase())).map(x=>'<div class=row><div><small>'+esc(x.subject)+' · '+date(x.created)+'</small><h3>'+esc(x.name)+'</h3><p>'+esc(x.text.slice(0,65))+'…</p></div><div class=tools>'+esc(x.due)+'<span class=tag>'+esc(x.status)+'</span><a class=btn href="#inbox/'+x.id+'">Open →</a></div></div>').join('')||'<p>No matching letters. After a test submission, refresh this inbox.</p>'}
 $('#q').oninput=$('#filter').onchange=list;list()
}
function access(){
 work.innerHTML='<section class=box><small>Site membership and Office permissions</small><h2>'+esc(data.who)+'</h2><span class=tag>Admin · Site owner</span><p>Only the owner can read personal letters, approve replies, release editions and change access. Site invitations are separate. A signed-in reviewer can request a role here.</p>'+data.members.map((m,i)=>'<form class=row data-i="'+i+'"><div>'+esc(m.who)+'<small>'+m.role+'</small>'+m.history.map(h=>'<p>'+date(h.at)+' · '+esc(h.change)+'</p>').join('')+'</div><div class=tools><select aria-label="Office role" required><option value="">Choose role</option>'+options(['Manager','Assistant','Editor','Super Admin','Suspended'],m.role)+'</select><button class=primary>Apply</button></div></form>').join('')+'</section><br><div class=box><h3>Permissions</h3><p>Super Admin · Technical checks only. Source control and deployments require separate hosting access. This role cannot read drafts, manage correspondence or publish.</p><p>Manager · All professional enquiries and draft replies.</p><p>Assistant · Assigned professional cases only.</p><p>Editor · Manuscripts, draft changes and readership totals.</p><p>Suspended · No Office access. Remove site access separately to restrict reading.</p></div>'
 document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const {id,rev,who,role:old}=data.members[f.dataset.i],role=f.querySelector('select').value
 if(role===old)return toast('This role is already assigned.')
 if(confirm('Change '+who+' from '+old+' to '+role+'?'))save('role',{id,rev,role})})
}
function stats(){
 const total=k=>data.counts.filter(x=>x.key.endsWith('|'+k)).reduce((s,x)=>s+x.total,0)
 work.innerHTML='<div class="grid two"><div class=box><small>Reading opens</small><h2>'+total('view')+'</h2></div><div class=box><small>Share actions</small><h2>'+total('share')+'</h2></div></div><br><div class=box><h3>Private review activity</h3><p>Opens count after 2.5 seconds on an active reading page. Share actions count clicks, including copy link. These totals include repeat visits and do not confirm delivery.</p>'+data.counts.map(({key,total})=>{let [l,k,type]=key.split('|');return '<div class=row>'+esc(data.posts.find(p=>p.id===k)?.release?.title||k)+' · '+dictionary[l][5]+'<span class=tag>'+type+' · '+total+'</span></div>'}).join('')+'<button onclick="load()">Refresh</button></div>'
}
load()

async function health(){
 const version=generation
 work.innerHTML='<section class="box"><div class="line"><h2>Technical checks</h2><button id="recheck" disabled>Run again</button></div><p>Checks the signed-in session, database and reader pages without opening private records.</p><div id="probes" role="status">Checking…</div><p id="checked"></p></section><section class="box"><h3>Development access</h3><p>Manage code changes through the repository and release them through the hosting provider. These checks do not grant either permission.</p></section>'
 const tasks=[
  ['Account and database',async()=>{const r=await api('health');if(!r.database||r.languages!==15)throw Error();return 'Connected · '+r.languages+' languages'}],
  ...[['Homepage','/index.html?lang=en','latest-writing'],['Writings','/writings?lang=en','collection'],['Book excerpt','/piece?id=omen&lang=en','share-work']].map(([name,url,marker])=>[name,async()=>{
    const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(15000)})
    if(!r.ok||!(await r.text()).includes(marker))throw Error()
    return 'Available'
  }])
 ]
 const rows=await Promise.all(tasks.map(async([name,check])=>{
  try{return [name,await check()]}catch{return [name,'Check failed']}
 }))
 if(generation!==version)return
 $('#probes').innerHTML=rows.map(([name,result])=>'<div class="row"><strong>'+esc(name)+'</strong><span class="tag">'+esc(result)+'</span></div>').join('')
 $('#checked').textContent='Checked '+date(Date.now())
 $('#recheck').disabled=false;$('#recheck').onclick=health
}
