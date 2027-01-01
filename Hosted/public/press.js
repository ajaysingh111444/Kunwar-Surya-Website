function pictureEditor(post){
 const fields=document.createElement('div')
 fields.className='picture'
 fields.innerHTML='<h3>Cover photograph</h3><p>Choose a JPEG, PNG or WebP up to 20 MB. Keep the subject near the centre. We save a wide cover and a smaller card image, without the original file.</p><input id="photofile" type="file" aria-label="Upload cover photograph" accept="image/jpeg,image/png,image/webp"><div id="artwork" hidden><img alt=""><label id="focus" hidden>Adjust crop<input type="range" min="0" max="100" value="50"></label><p role="status" id="space"></p><label>Describe the photograph for readers<input id="alternative" maxlength="200" dir="auto"></label><button type="button" id="removePic">Remove photograph</button></div><h3>Invitation to read</h3><label>Personal message for sharing<textarea dir="auto" rows="3" maxlength="220" id="invitation" placeholder="What would you like the reader to notice?"></textarea></label><small>In the reader’s language unless you write your own. No need to include a link.</small><label>WhatsApp card design<select id="cardDesign"><option>Ivory</option><option>Midnight</option></select></label><label class="portraitOption"><input type="checkbox" id="showPortrait"><img src="/author.webp" alt="">Show author portrait on WhatsApp card</label><div class="shareSample"><small>Sharing preview</small><strong dir="auto"></strong><span>Kunwar Surya</span><p dir="auto"></p></div><p id="photo-error" role="alert"></p>'
 $('#topic').parentElement.after(fields)
 const input=$('#photofile'),holder=$('#artwork'),img=holder.querySelector('img'),alt=$('#alternative'),msg=$('#invitation'),range=$('#focus input'),notice=$('#photo-error')
 let photo='',upload,bitmap,version=0
 function refresh(){
  const fallback=window.ksEditions[$('#lang').value].l[13]
  $('.shareSample strong').textContent=$('#title').value||'…'
  $('.shareSample p').textContent=msg.value.trim()||fallback
  img.alt=alt.value
  alt.required=!holder.hidden
 }
 function restore(item){
  version++;bitmap?.close();bitmap=null;upload=null;photo=item.photo||'';input.value='';range.value=50
  $('#cardDesign').value=item.design||'Ivory'
  $('#showPortrait').checked=item.portrait===true
  alt.value=item.alt||'';msg.value=item.appeal||'';holder.hidden=!photo;$('#focus').hidden=true
  img.removeAttribute('src');notice.textContent='';$('#space').textContent=''
  if(photo){
    const rev=version
    api('image',{key:photo}).then(r=>{if(rev===version&&r.main)img.src='data:image/jpeg;base64,'+r.main}).catch(()=>{notice.textContent='Could not preview the saved cover. Reload before replacing it.'})
  }
  refresh()
 }
 function encode(w,h,max){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
  const ctx=canvas.getContext('2d'),s=Math.min(bitmap.width/w,bitmap.height/h),t=+range.value/100
  ctx.fillStyle='#f9f4e9';ctx.fillRect(0,0,w,h);ctx.imageSmoothingQuality='high'
  ctx.drawImage(bitmap,(bitmap.width-w*s)*t,(bitmap.height-h*s)*t,w*s,h*s,0,0,w,h)
  for(const quality of [.93,.9,.86,.81,.76,.7,.62,.54,.46]){
   const src=canvas.toDataURL('image/jpeg',quality).split(',')[1]
   if(src?.length<=max)return src
  }
  throw Error()
 }
 function crop(){
  const main=encode(1200,630,330000),thumb=encode(600,315,60000)
  upload={main,thumb};photo='';img.src='data:image/jpeg;base64,'+main
  holder.hidden=false;$('#focus').hidden=false;notice.textContent=''
  $('#space').textContent='1200 × 630 + 600 × 315 · '+Math.ceil((main.length+thumb.length)*.75/1024)+' KB combined'+(bitmap.width<1200||bitmap.height<630?' · A larger original would look sharper.':'')
  dirty=true;refresh()
 }
 input.onchange=async()=>{
  const file=input.files[0];if(!file)return
  const rev=++version
  fields.closest('form').inert=true
  try{
   if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>20971520)throw Error()
   const next=await createImageBitmap(file,{imageOrientation:'from-image'})
   if(rev!==version||!fields.isConnected){next.close();return}
   bitmap?.close();bitmap=next;range.value=50;crop()
  }catch{input.value='';notice.textContent='This photograph could not be prepared. Choose a smaller JPEG, PNG or WebP.'}
  finally{fields.closest('form').inert=false}
 }
 range.oninput=()=>{try{crop()}catch{notice.textContent='Crop could not be saved. Previous crop retained.'}}
 $('#removePic').onclick=()=>{restore({appeal:msg.value,design:$('#cardDesign').value,portrait:$('#showPortrait').checked});dirty=true}
 $('#edit').addEventListener('input',refresh)
 restore(post)
 return {restore,values:()=>({photo,upload,design:$('#cardDesign').value,portrait:$('#showPortrait').checked,alt:alt.value.trim(),appeal:msg.value.trim()})}
}
// Open Gmail separately. Keep the recipient, personal links and message out of the browser URL.
function gmailButton(address,subject,body){
 const button=document.createElement('button')
 button.type='button'
 button.textContent='Copy & open Gmail ↗'
 button.onclick=()=>{
  const panel=document.createElement('div')
  panel.innerHTML='<p>Compose in Gmail from <strong>connect@kunwarsurya.com</strong>. Check the recipient and paste the message before sending.</p><label>To<input readonly></label><label>Subject<input readonly></label><label>Message<textarea dir="auto" readonly rows="6"></textarea></label><p role="status">Copying message…</p><div class="tools"><button type="button">Copy message</button><a class="btn" href="https://mail.google.com/" target="_blank" rel="noopener noreferrer">Open Gmail ↗</a></div>'
  const [to,title,text]=panel.querySelectorAll('input,textarea')
  to.value=address;title.value=subject.replace(/[\r\n]+/g,' ');text.value=body
  for(const field of [to,title,text])field.onclick=()=>field.select()
  const note=panel.querySelector('[role=status]')
  async function copy(){
   try{await navigator.clipboard.writeText(body);note.textContent='Message copied. Paste it into Gmail.'}
   catch{text.focus();text.select();note.textContent='Select and copy the message manually.'}
  }
  panel.querySelector('button').onclick=copy
  modal('Send with Gmail','')
  dialog.querySelector('section').append(panel)
  dialog.addEventListener('close',()=>panel.remove(),{once:true})
  copy()
  window.open('https://mail.google.com/','_blank','noopener,noreferrer')
 }
 return button
}
async function subscribers(){
 const g=generation
 work.innerHTML='<div class=box><h2>Newsletter</h2><p>Loading…</p></div>'
 try{
 const {list}=await api('subscribers')
 if(g!==generation)return
 work.innerHTML='<div class=box><small>Owner only · Email subscriptions</small><h2>Letters from Kunwar</h2><p>Choose a writing for confirmed readers. Send each message yourself from connect@kunwarsurya.com. The site cannot read your inbox. Private links require site access.</p><div id="audience"></div></div>'
 const target=$('#audience')
 const published=data.posts.filter(p=>p.release)
 const pick=document.createElement('select');pick.setAttribute('aria-label','Choose a published writing');pick.add(new Option('Choose a published writing',''))
 for(const p of published)pick.add(new Option(p.release.title+' · '+p.release.lang,p.id))
 target.before(pick)
 function draw(){
  target.replaceChildren()
  for(const state of ['pending','active']){
   const group=list.filter(p=>p.state===state),h=document.createElement('h3')
   h.textContent=(state==='active'?'Confirmed':'Awaiting confirmation')+' · '+group.length;target.append(h)
   for(const s of group){
    const row=document.createElement('div');row.className='row'
    const pending=state==='pending',l=window.ksEditions[s.lang].l
    row.innerHTML='<div><small>'+esc(s.lang)+' · '+esc(date(s.joined))+'</small><strong>'+esc(s.email)+'</strong></div><div class=tools></div>'
    const tools=row.lastChild,post=published.find(p=>p.id===pick.value),r=post?.release
    const link=mode=>location.origin+'/newsletter.html?lang='+s.lang+'#'+mode+'/'+s.id+'/'+s.token
    const stop=l[15]+'\n'+link('unsubscribe')
    let subject,body
    if(pending){subject=l[14]+' · Kunwar Surya';body=l[4]+'\n\n'+l[14]+'\n'+link('confirm')+'\n\n'+stop}
    else if(r){subject=r.title+' · Kunwar Surya';body=subject+'\n\n'+(r.appeal||l[13])+'\n'+location.origin+'/piece?id='+post.id+'&lang='+r.lang+'\n\n'+stop}
    if(body){
     const a=document.createElement('a');a.className='btn';a.textContent=pending?'Prepare confirmation':'Prepare newsletter'
     a.href='mailto:'+encodeURIComponent(s.email).replace('%40','@')+'?subject='+encodeURIComponent(subject.replace(/[\r\n]/g,' '))+'&body='+encodeURIComponent(body)
     tools.append(gmailButton(s.email,subject,body),a)
    }
    const remove=document.createElement('button');remove.textContent='Remove';remove.onclick=()=>{if(confirm('Remove this subscription and invalidate its personal links?'))save('removeSubscriber',{id:s.id,rev:s.rev})}
    tools.append(remove);target.append(row)
   }
  }
 }
 pick.onchange=draw;draw()
 }catch{if(g===generation)work.textContent='Could not load subscribers. Please reload.'}
}
