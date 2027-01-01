const sitePages={home:'Homepage',books:'Books',universe:'The ZERO Universe',architect:'The Architect',media:'Media & Engagements',writings:'Writings & ZERO passages',connect:'Connect'}
async function officeCard(info,live=false,apply){
 const designs=apply?['Ivory','Midnight']:[info.design||'Ivory']
 modal('WhatsApp card','<div class="officeCard"><p role="status">Preparing preview…</p>'+(apply?'<label class="portraitOption"><input type="checkbox">Show author portrait</label>':'')+'<div class="proofGrid">'+designs.map(name=>'<div><canvas hidden></canvas><button type="button" disabled>'+name+'</button></div>').join('')+'</div><h3>Caption</h3><p></p></div>')
 const target=$('.officeCard'),toggle=target.querySelector('input'),status=target.firstChild
 let rev=0
 if(toggle){toggle.checked=!!info.portrait;toggle.disabled=true}
 const captionText=window.ksCard.caption({...info,url:info.url||'[article link after publishing]'})
 const heading=document.createElement('strong')
 heading.textContent=info.title.trim().replace(/\s+/g,' ')
 target.lastChild.replaceChildren(heading,captionText.slice(heading.textContent.length+2))
 const fail=()=>status.textContent='Could not prepare the card. Check the photograph and try again.'
 async function render(){
  const token=++rev,portrait=toggle?toggle.checked:info.portrait
  const views=[...target.querySelectorAll('canvas')]
  views.forEach(c=>c.nextSibling.disabled=true)
  try{
   const results=await Promise.all(designs.map(async design=>{
    const temp=document.createElement('canvas')
    await window.ksCard.draw(temp,{...info,portrait,design})
    return temp
   }))
   if(token!==rev)return
   views.forEach((canvas,i)=>{
    const src=results[i],btn=canvas.nextSibling,name=designs[i]
    canvas.width=src.width;canvas.height=src.height;canvas.getContext('2d').drawImage(src,0,0);canvas.hidden=false
    btn.textContent=apply?'Use '+name:name
    btn.disabled=!apply
    btn.className=(info.design||'Ivory')===name?'primary':''
    if(apply)btn.onclick=()=>{apply(name,portrait);dialog.close();toast('Card selected. Save your draft or publish to keep it.')}
   })
   status.textContent=apply?'Compare both designs. Choose one to apply it to this draft. Closing leaves your settings unchanged.':'Current release'
  }catch{if(token===rev)fail()}
 }
 try{
  if(info.photoKey){const {main}=await api('image',{key:info.photoKey});if(!main)throw Error();info.photo='data:image/jpeg;base64,'+main}
  if(toggle){toggle.disabled=false;toggle.onchange=render}
  await render()
 }catch{fail()}
}
function studioCard(item,live=false){
 if(!item.title?.trim())return toast('Enter a title to preview your card.')
 const {lang,id}=item,title=item.title.trim()
 officeCard({title,appeal:item.appeal?.trim()||window.ksEditions[lang].l[13],lang,
   body:item.body,category:window.ksEditions[lang].forms[item.form],design:item.design,portrait:item.portrait,photoKey:item.photo,photo:item.upload?'data:image/jpeg;base64,'+item.upload.main:'/cinema/'+title.length%5+'.webp',
   url:live?location.origin+'/piece?id='+id+'&lang='+lang:''},live,live?null:(design,portrait)=>{
    $('#cardDesign').value=design;$('#showPortrait').checked=portrait;dirty=true
   })
}
async function content(key='home-en'){
 const [section,lang]=key.split('-')
 if(!Object.hasOwn(sitePages,section)||!Object.hasOwn(window.ksEditions,lang)){location.hash='content/home-en';return}
 const stamp=generation
 work.innerHTML='<div class="box">Loading your page…</div>'
 try{
 const result=await api('pageEdit',{key})
 if(generation!==stamp)return
 const {fields,draft,published,previous,canRestore,rev}=result
 const file=(section==='home'?(lang==='en'?'index':lang):section+(lang==='en'||section==='connect'?'':'-'+lang))+'.html?lang='+lang
 work.innerHTML='<div class="box copyTop"><div class="line"><div class="tools"><label>Page<select id="whichPage">'+Object.entries(sitePages).map(([id,label])=>opt(id,label,section)).join('')+'</select></label><label>Edition<select id="whichLang">'+langs(lang)+'</select></label></div><a class="btn" target="_blank" rel="noopener" href="'+file+'">View current page ↗</a></div><p>Change a heading or paragraph, then preview the text. Each page and language has its own draft. Publishing here updates this private website only.</p><div class="tools"><button id="inspect">Preview changes</button><button id="keep">Save draft</button>'+(root?'<button class="primary" id="releasePage">Publish to private preview</button>':'')+'</div><p role="status" id="copyState"></p></div><div class="box"><div class="line"><h2>'+sitePages[section]+'</h2><div class="tools"><button id="loadLive">Load current text</button>'+(canRestore?'<button id="previous">Restore previous version</button>':'')+'<button id="resetCopy">Load originals</button></div></div><div id="paragraphs"></div></div>'
 const choose=()=>{if(dirty&&!confirm('Discard unsaved edits on this page?')){$('#whichPage').value=section;$('#whichLang').value=lang;return}
  dirty=false;location.hash='content/'+$('#whichPage').value+'-'+$('#whichLang').value}
 $('#whichPage').onchange=$('#whichLang').onchange=choose
 const boxes={},values=()=>Object.fromEntries(Object.entries(boxes).map(([k,x])=>[k,fields[k].toggle?(x.checked?'On':'Off'):x.value.trim()]))
 const compare=(v,reference)=>Object.keys(fields).filter(k=>v[k]!== (reference[k]??fields[k].original))
 const status=()=>{
  const v=values(),n=compare(v,published).length
  dirty=compare(v,draft).length>0
  $('#copyState').textContent=(dirty?'Unsaved edits':n?'Saved draft':'Up to date')+' · '+n+(n===1?' change':' changes')+' from the current page'
  $('#keep').disabled=!dirty
  if(root)$('#releasePage').disabled=!n
 }
 for(const [k,f] of Object.entries(fields)){
  if(f.design){
   const row=document.createElement('label')
   row.innerHTML='WhatsApp card design<select><option>Ivory</option><option>Midnight</option></select>'
   const select=row.lastChild;select.value=draft[k]||f.original;select.onchange=status;boxes[k]=select
   $('#paragraphs').lastElementChild.before(row)
   continue
  }
  if(f.toggle){
   const row=document.createElement('label')
   row.className='portraitOption'
   row.innerHTML='<input type="checkbox"><img src="/author.webp" alt="">Show author portrait on WhatsApp card'
   const check=row.firstChild
   check.checked=draft[k]==='On';check.oninput=status;boxes[k]=check
   $('#paragraphs').lastElementChild.before(row)
   continue
  }
  const label=document.createElement('label'),area=document.createElement('textarea')
  area.lang=lang;area.dir='auto';area.value=draft[k]??f.original;area.required=true;area.maxLength=f.limit;area.rows=Math.min(14,Math.max(2,Math.ceil(area.value.length/85)+1));area.oninput=status
  label.append(f.label,area);$('#paragraphs').append(label);boxes[k]=area
  if(k.endsWith('Appeal')){
   const id=k.slice(0,-6),btn=document.createElement('button')
   btn.textContent='Preview WhatsApp card'
   btn.onclick=()=>{
    const entry=window.ksEditions[lang].entries.find(x=>x.id===id),v=values()
    const current=!compare(v,published).some(x=>x.startsWith(id))
    officeCard({category:'ZERO',body:v[id+'Body'],design:v[id+'Design'],portrait:v[id+'Portrait']==='On',title:v[id+'Title'],appeal:v[k],lang,photo:'/cinema/'+entry.art+'.webp',url:current?location.origin+'/piece?id='+id+'&lang='+lang:''},current,(design,portrait)=>{
     boxes[id+'Design'].value=design;boxes[id+'Portrait'].checked=portrait;status()
    })
   }
   label.after(btn)
  }
 }
 status()
 const fill=source=>{if(dirty&&!confirm('Replace the unsaved edits?'))return;for(const [k,x] of Object.entries(boxes)){if(fields[k].toggle)x.checked=source[k]==='On';else x.value=source[k]??fields[k].original};status();toast('Loaded into the editor. Review before publishing.')}
 $('#loadLive').onclick=()=>fill(published);$('#resetCopy').onclick=()=>fill({})
 if(canRestore)$('#previous').onclick=()=>fill(previous)
 function preview(release){
  const v=values(),changes=compare(v,published)
  for(const [k,x] of Object.entries(boxes))if(!v[k]){x.focus();return toast('Each field needs text.')}
  const show=changes.length?changes:Object.keys(fields)
  const rows=show.map(k=>'<small>'+esc(fields[k].label)+'</small><p dir="auto">'+esc(v[k])+'</p>').join('')
  modal(sitePages[section]+' · '+lang.toUpperCase(),'<div class="pageProof" lang="'+lang+'">'+rows+'</div>'+(release?'<button class="primary" id="confirmCopy">Confirm publication · private preview</button>':''))
  if(release)$('#confirmCopy').onclick=()=>{dialog.close();save('pageSave',{mode:'publish',key,rev,values:v})}
 }
 $('#inspect').onclick=()=>preview(false)
 if(root)$('#releasePage').onclick=()=>preview(true)
 $('#keep').onclick=()=>{
  for(const x of Object.values(boxes))if(!x.value.trim()){x.focus();return toast('Each field needs text.')}
  save('pageSave',{key,rev,mode:'draft',values:values()})
 }
 }catch{if(generation===stamp)work.textContent='Unable to open this page. Reload and try again.'}
}
