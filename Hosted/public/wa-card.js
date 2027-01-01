;(()=>{
const labels={
 en:'Read now|Share card|Save card|Copy caption & link|Choose WhatsApp, then check the caption before sending. If it is missing, copy and paste the message and link.|This browser needs a manual attachment. Save the card, attach it in WhatsApp and paste the caption and link.|Close',
 es:'Leer ahora|Compartir tarjeta|Guardar tarjeta|Copiar mensaje y enlace|Elige WhatsApp. Si falta el mensaje, pégalo debajo de la imagen.|Guarda la tarjeta, adjúntala en WhatsApp y pega el mensaje con el enlace.|Cerrar',
 hi:'अभी पढ़ें|कार्ड साझा करें|कार्ड सहेजें|संदेश और लिंक कॉपी करें|WhatsApp चुनें। संदेश न दिखे तो तस्वीर के नीचे चिपकाएँ।|कार्ड सहेजें, WhatsApp में जोड़ें और संदेश व लिंक चिपकाएँ।|बंद करें',
 fr:'Lire maintenant|Partager la carte|Enregistrer la carte|Copier le texte et le lien|Choisissez WhatsApp. Si le texte manque, collez-le sous l’image.|Enregistrez la carte, joignez-la dans WhatsApp et collez le texte et le lien.|Fermer',
 de:'Jetzt lesen|Karte teilen|Karte speichern|Text und Link kopieren|Wähle WhatsApp. Fehlt der Text, füge ihn unter dem Bild ein.|Speichere die Karte, hänge sie in WhatsApp an und füge Text und Link ein.|Schließen',
 pt:'Ler agora|Partilhar cartão|Guardar cartão|Copiar texto e ligação|Escolha WhatsApp. Se faltar o texto, cole-o sob a imagem.|Guarde o cartão, anexe-o no WhatsApp e cole o texto e a ligação.|Fechar',
 it:'Leggi ora|Condividi scheda|Salva scheda|Copia messaggio e link|Scegli WhatsApp. Se manca il testo, incollalo sotto la foto.|Salva la scheda, allegala su WhatsApp e incolla messaggio e link.|Chiudi',
 ar:'اقرأ الآن|شارك البطاقة|احفظ البطاقة|انسخ الرسالة والرابط|اختر واتساب. إذا لم تظهر الرسالة فألصقها أسفل الصورة.|احفظ البطاقة وأرفقها في واتساب ثم ألصق الرسالة والرابط.|إغلاق',
 zh:'立即阅读|分享卡片|保存卡片|复制文字和链接|选择 WhatsApp。如未显示文字，请粘贴在图片下方。|保存卡片，在 WhatsApp 中添加图片，再粘贴文字和链接。|关闭',
 ja:'今すぐ読む|カードを共有|カードを保存|本文とリンクをコピー|WhatsApp を選び、説明がなければ画像の下に貼り付けてください。|カードを保存し、WhatsApp で添付して本文とリンクを貼り付けてください。|閉じる',
 ko:'지금 읽기|카드 공유|카드 저장|메시지와 링크 복사|WhatsApp을 선택하세요. 문구가 없으면 사진 아래에 붙여 넣으세요.|카드를 저장해 WhatsApp에 첨부하고 메시지와 링크를 붙여 넣으세요.|닫기',
 ru:'Читать сейчас|Поделиться карточкой|Сохранить карточку|Копировать подпись и ссылку|Выберите WhatsApp. Если подписи нет, вставьте её под фото.|Сохраните карточку, вложите её в WhatsApp и вставьте подпись и ссылку.|Закрыть',
 tr:'Şimdi oku|Kartı paylaş|Kartı kaydet|Mesaj ve bağlantıyı kopyala|WhatsApp’ı seçin. Mesaj eksikse fotoğrafın altına yapıştırın.|Kartı kaydedin, WhatsApp’ta ekleyin ve mesajı bağlantıyla yapıştırın.|Kapat',
 bn:'এখনই পড়ুন|কার্ড শেয়ার করুন|কার্ড সেভ করুন|বার্তা ও লিঙ্ক কপি করুন|WhatsApp বেছে নিন। বার্তা না থাকলে ছবির নিচে পেস্ট করুন।|কার্ড সেভ করে WhatsApp-এ যুক্ত করুন এবং বার্তা ও লিঙ্ক পেস্ট করুন।|বন্ধ করুন',
 id:'Baca sekarang|Bagikan kartu|Simpan kartu|Salin pesan dan tautan|Pilih WhatsApp. Jika pesan tidak muncul, tempel di bawah gambar.|Simpan kartu, lampirkan di WhatsApp lalu tempel pesan dan tautannya.|Tutup'
}
function lines(ctx,str,max,lang){
 const parts=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(lang,{granularity:'grapheme'}).segment(str),v=>v.segment):Array.from(str)
 let row='',result=[]
 for(const p of parts){
  if(row&&ctx.measureText(row+p).width>max){
   let split=row.lastIndexOf(' ')
   if(split>0){result.push(row.slice(0,split));row=row.slice(split+1)}
   if(ctx.measureText(row+p).width>max){result.push(row);row=''}
  }
  row+=p
 }
 if(row.trim())result.push(row.trim())
 return result
}
function paint(canvas,img,logo,{lang,title,body='',category='',design,face}){
 const c=canvas.getContext('2d'),rtl=lang==='ar',dark=design==='Midnight'
 const ink=dark?'#fff6df':'#102c31',paper=dark?'#0a232c':'#fff9ec',gold=dark?'#efc77c':'#885c22'
 const serif=' C, Local, serif',sans=' J, Local, sans-serif'
 let n=106,head
 do{
   c.font=n+'px'+serif
   head=lines(c,title.trim().replace(/\s+/g,' '),1076,lang)
   if(head.length<=2||n<=52)break
   n-=2
 }while(true)
 c.font='60px'+sans
 const rows=[]
 for(const para of body.trim().slice(0,800).split(/\r?\n/)){
   if(para.trim())rows.push(...lines(c,para.trim().replace(/\s+/g,' '),1076,lang))
   if(rows.length>4)break
 }
 if(rows.length>4){
   rows.length=4
   rows[3]=rows[3].trimEnd()+'…'
 }
 const step=Math.ceil(n*1.28),start=dark?660:742
 const rule=start+step*head.length+rows.length*84+86
 canvas.width=1200;canvas.height=rule+209
 c.fillStyle=paper;c.fillRect(0,0,1200,canvas.height)
 const h=dark?650:600,s=Math.max(1200/img.width,h/img.height)
 c.save();c.beginPath();c.rect(0,0,1200,h);c.clip()
 c.drawImage(img,(1200-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s)
 if(dark){
   const g=c.createLinearGradient(0,290,0,h);g.addColorStop(0,'rgba(10,35,44,0)');g.addColorStop(1,paper);c.fillStyle=g;c.fillRect(0,290,1200,h-290)
 }
 c.restore()
 c.direction=rtl?'rtl':'ltr';c.textBaseline='middle'
 c.textAlign=dark?'center':rtl?'right':'left'
 const x=dark?600:rtl?1140:60
 c.fillStyle=gold;c.font='43px'+sans;c.fillText(category.toLocaleUpperCase(lang),x,start-59,1020)
 c.fillStyle=ink;c.font=n+'px'+serif
 head.forEach((v,i)=>c.fillText(v,x,start+step*(i+.5),1076))
 c.font='60px'+sans
 rows.forEach((v,i)=>c.fillText(v,x,start+step*head.length+76+i*84,1076))
 c.fillStyle=gold;c.globalAlpha=.5;c.fillRect(82,rule,1036,2);c.globalAlpha=1
 const y=rule+101
 c.direction='ltr';c.textAlign='left'
 c.font='70px'+serif
 const width=Math.min(730,c.measureText('Kunwar Surya').width)
 const center=600-(width+98)/2
 if(face){
   const side=Math.min(face.width,face.height)
   c.save();c.beginPath();c.arc(center,y,65,0,2*Math.PI);c.clip()
   c.drawImage(face,(face.width-side)/2,0,side,side,center-65,y-65,130,130)
   c.restore();c.strokeStyle=gold;c.lineWidth=3;c.stroke()
 }else {c.save();if(!dark)c.globalCompositeOperation='multiply';c.drawImage(logo,center-77,y-77,154,154);c.restore()}
 c.fillStyle=ink;c.fillText('Kunwar Surya',center+98,y+3,730)
}
async function draw(canvas,info){
 async function image(src){const i=new Image();i.src=src;await i.decode();return i}
 const [img,logo,face]=await Promise.all([image(info.photo),image(info.design==='Midnight'?'/silver.webp':'/gold.webp'),info.portrait?image('/author.webp'):null,...['106px C','60px J','60px Local'].map(f=>document.fonts.load(f,info.title+(info.body||'').slice(0,400)))])
 paint(canvas,img,logo,{...info,face})
}
const actions={
 en:'Share full card & link|Share link on WhatsApp',
 es:'Compartir tarjeta, mensaje y enlace|Solo mensaje y enlace',
 hi:'कार्ड, संदेश और लिंक साझा करें|केवल संदेश और लिंक',
 fr:'Partager la carte, le message et le lien|Message et lien uniquement',
 de:'Karte, Nachricht und Link teilen|Nur Nachricht und Link',
 pt:'Partilhar cartão, mensagem e ligação|Apenas mensagem e ligação',
 it:'Condividi scheda, messaggio e link|Solo messaggio e link',
 ar:'مشاركة البطاقة والرسالة والرابط|الرسالة والرابط فقط',
 zh:'分享卡片、留言和链接|仅分享留言和链接',
 ja:'カード・メッセージ・リンクを共有|メッセージとリンクのみ',
 ko:'카드, 메시지 및 링크 공유|메시지와 링크만',
 ru:'Поделиться карточкой, сообщением и ссылкой|Только сообщение и ссылка',
 tr:'Kartı, mesajı ve bağlantıyı paylaş|Yalnızca mesaj ve bağlantı',
 bn:'কার্ড, বার্তা ও লিঙ্ক শেয়ার করুন|শুধু বার্তা ও লিঙ্ক',
 id:'Bagikan kartu, pesan, dan tautan|Hanya pesan dan tautan'
}
const more={en:'Read more',hi:'आगे पढ़ें',es:'Leer más',fr:'Lire la suite',de:'Weiterlesen',pt:'Ler mais',it:'Leggi di più',ar:'اقرأ المزيد',zh:'阅读更多',ja:'続きを読む',ko:'더 읽기',ru:'Читать дальше',tr:'Devamını oku',bn:'আরও পড়ুন',id:'Baca selengkapnya'}
function excerpt(body='',lang='en'){
 const rows=body.split(/\r\n?|\n|\u2028|\u2029/).map(x=>x.trim()).filter(Boolean).slice(0,4)
 // Keep authored line breaks. Limit long prose so a whole chapter cannot enter the share URL.
 if(rows.length===1 && rows[0].length>150 && typeof Intl.Segmenter==='function'){
  const sentences=Array.from(new Intl.Segmenter(lang,{granularity:'sentence'}).segment(rows[0]),x=>x.segment.trim()).filter(Boolean)
  if(sentences.length>1)rows.splice(0,1,...sentences.slice(0,4))
 }
 return rows.map(row=>{
  const max=rows.length===1?440:150
  if(row.length<=max)return row
  const parts=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(lang,{granularity:'grapheme'}).segment(row.slice(0,max*5)),x=>x.segment):Array.from(row)
  if(parts.length<=max)return row
  const s=parts.slice(0,max).join(''),i=s.lastIndexOf(' ')
  return (i>s.length*.7?s.slice(0,i):s).trimEnd()+'…'
 }).join('\n')
}
function caption({lang,title,body,appeal,url}){
 return ['*'+title.trim().replace(/\s+/g,' ')+'* · Kunwar Surya',excerpt(body,lang),appeal?.trim(),(more[lang]||more.en)+' ↓\n'+url].filter(Boolean).join('\n\n')
}
function whatsappURL(info){return 'https://wa.me/?text='+encodeURIComponent(caption(info).toWellFormed?.() ?? caption(info))}
function open(info,metric){
 const {lang,title,url,appeal}=info,l=labels[lang].split('|'),d=window.ksEditions[lang]
 const dlg=document.createElement('dialog');dlg.className='ks-wa';dlg.setAttribute('aria-label','WhatsApp')
 dlg.innerHTML='<div class="wa-head"><strong>WhatsApp</strong><button type="button">×</button></div><div class="wa-grid"><a class="wa-card" hidden><canvas hidden></canvas><span></span></a><div class="wa-actions"><button type="button" class="wa-send" hidden></button><a class="wa-save" hidden></a><p role="status">…</p><textarea readonly rows="7"></textarea><button class="wa-copy"></button><a class="wa-link" target="_blank" rel="noopener noreferrer"></a></div></div>'
 document.body.append(dlg)
 const find=s=>dlg.querySelector(s),canvas=find('canvas'),send=find('.wa-send'),read=find('.wa-card'),save=find('.wa-save'),copy=find('.wa-copy'),note=find('p'),box=find('textarea'),close=find('button'),share=find('.wa-link')
 read.href=url+'#read'
 read.setAttribute('aria-label',l[0]+' · '+title)
 read.querySelector('span').textContent=l[0]+(lang==='ar'?' ←':' →')
 read.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault();dlg.close()
  const article=document.getElementById('read')
  if(!article){location.href=read.href;return}
  history.replaceState(null,'','#read')
  article.focus({preventScroll:true});article.scrollIntoView({block:'start'})
 }
 const message=caption(info)
 share.href=whatsappURL(info);share.textContent=actions[lang].split('|')[1]+' ↗';share.onclick=()=>metric()
 box.value=message;box.setAttribute('aria-label',l[3]);copy.textContent=l[3];save.textContent=l[2];send.textContent=actions[lang].split('|')[0]+' ↗'
 close.setAttribute('aria-label',l[6]);close.onclick=()=>dlg.close()
 dlg.onclose=()=>{if(save.href)URL.revokeObjectURL(save.href);dlg.remove()}
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(message);copy.textContent=d.copied;setTimeout(()=>copy.textContent=l[3],2000)}catch{box.focus();box.select()}}
 dlg.showModal()
 async function prepare(){
  note.textContent='…'
  try{
   await draw(canvas,info)
   const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.94))
   if(!blob)throw Error()
   if(!dlg.open)return
   canvas.hidden=false;read.hidden=false;save.hidden=false;save.download='Kunwar-Surya-'+info.id+'.jpg';save.href=URL.createObjectURL(blob)
   save.onclick=()=>metric()
   note.textContent=l[5]
   function manual(){
    send.hidden=true;save.classList.add('primary');note.textContent=l[5]
   }
   manual()
   if(navigator.share&&navigator.canShare&&window.File){
    try{
    const file=new File([blob],save.download,{type:'image/jpeg'}),payload={files:[file],text:message}
    if(navigator.canShare(payload)){
      save.classList.remove('primary');copy.after(save)
      note.textContent=l[4];send.hidden=false
      send.onclick=async()=>{try{await navigator.share(payload);metric()}catch(e){if(e.name!=='AbortError'){note.before(save);manual()}}}
    }
    }catch{manual()}
   }
  }catch{
   note.textContent=''
   const retry=document.createElement('button');retry.textContent=d.l[9];retry.onclick=prepare;note.append(retry)
  }
 }
 prepare()
}
window.ksCard={caption,whatsappURL,paint,draw,open,readLabel:lang=>more[lang]}
})()
