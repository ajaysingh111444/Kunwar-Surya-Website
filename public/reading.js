(()=>{
function get(k){try{return JSON.parse(localStorage.getItem('zero-book-'+k))}catch{return null}}
function save(k,x){try{localStorage.setItem('zero-book-'+k,JSON.stringify(x))}catch{}}
let chapter=0
const code=document.documentElement.lang
const T={"en": ["English paperback", "12 chapters", "338 pages", "Resume reading"], "es": ["Tapa blanda en inglés", "12 capítulos", "338 páginas", "Continuar leyendo"], "hi": ["अंग्रेज़ी पेपरबैक", "12 अध्याय", "338 पृष्ठ", "आगे पढ़ें"], "fr": ["Broché en anglais", "12 chapitres", "338 pages", "Reprendre la lecture"], "de": ["Englisches Taschenbuch", "12 Kapitel", "338 Seiten", "Weiterlesen"], "pt": ["Brochura em inglês", "12 capítulos", "338 páginas", "Continuar lendo"], "it": ["Edizione inglese in brossura", "12 capitoli", "338 pagine", "Riprendi la lettura"], "ar": ["نسخة ورقية بالإنجليزية", "١٢ فصلًا", "٣٣٨ صفحة", "متابعة القراءة"], "zh": ["英文平装版", "12 章", "338 页", "继续阅读"], "ja": ["英語ペーパーバック版", "全12章", "338ページ", "続きを読む"], "ko": ["영어 페이퍼백", "12장", "338쪽", "계속 읽기"], "ru": ["На английском, мягкая обложка", "12 глав", "338 страниц", "Продолжить чтение"], "tr": ["İngilizce karton kapak", "12 bölüm", "338 sayfa", "Okumaya devam et"], "bn": ["ইংরেজি পেপারব্যাক", "১২টি অধ্যায়", "৩৩৮ পৃষ্ঠা", "পড়া চালিয়ে যান"], "id": ["Edisi bahasa Inggris, sampul lunak", "12 bab", "338 halaman", "Lanjutkan membaca"]}[code]
const day=document.querySelector('#theme').dataset.day
const copy=$('#book .copy'),row=copy.querySelector('.stores'),amazon=row.outerHTML
 row.insertAdjacentHTML('beforebegin','<div class="facts">'+T.slice(0,3).map(x=>'<span>'+x+'</span>').join('')+'</div>')
 const art=$('article'),theme=$('#theme'),size=$('#size'),night=theme.textContent
 const resume=document.createElement('button');resume.id='resume';copy.append(resume)
 function refresh(){let saved=get(code);if(!data[saved?.n])saved=null;resume.hidden=!saved;if(saved)resume.textContent=T[3]+' · '+data[saved.n][1]}
 refresh();resume.onclick=()=>{const saved=get(code);read(saved.n,saved.y)}
 let restoring=false,epoch=0
 function record(){if(!restoring&&d.open){save(code,{n:chapter,y:art.scrollTop/Math.max(1,art.scrollHeight-art.clientHeight)});refresh()}}
 const picker=document.createElement('select')
 picker.setAttribute('aria-label',$('#chapters h2').textContent)
 data.forEach((item,i)=>picker.add(new Option(item[1],i)))
 d.querySelector('.bar').prepend(picker)
 d.querySelector('.bar').insertAdjacentHTML('beforeend','<div class="meter"><i></i></div>')
 picker.onchange=()=>read(+picker.value)
 function meter(){const range=art.scrollHeight-art.clientHeight;$('.meter i').style.width=(range<=1?100:Math.min(100,100*art.scrollTop/range))+'%'}
 let pending;art.onscroll=()=>{clearTimeout(pending);pending=setTimeout(record,150);meter()};d.oncancel=record
 d.querySelector("button[data-ks-onclick]").onclick=()=>{record();d.close()};d.onclose=refresh
 function prefs(){d.classList.toggle('night',!!get('night'));theme.textContent=get('night')?day:night;art.style.fontSize=(get('big')?21:17)+'px';size.textContent=get('big')?'A −':'A +';meter()}
 theme.onclick=()=>{save('night',!get('night'));prefs()}
 size.onclick=()=>{save('big',!get('big'));prefs()}
 window.read=(n,y=0)=>{clearTimeout(pending);
 const check=++epoch;restoring=true;chapter=n;picker.value=n
 const [label,name,body]=data[n]
 art.innerHTML='<div>'+label+'</div><h2 id="heading" tabindex="-1">'+name+'</h2>'+body+'<div class="row">'+(n>0?'<button onclick="read('+(n-1)+')">'+data[n-1][1]+'</button>':'')+(n<3?'<button class="btn" onclick="read('+(n+1)+')">'+data[n+1][1]+'</button>':'')+'</div>'+amazon

 if(!d.open)d.showModal()
 prefs();$('#heading').focus({preventScroll:true});const restore=()=>{art.scrollTop=y*(art.scrollHeight-art.clientHeight);meter()};restore();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(check===epoch&&d.open){restore();restoring=false;record()}}))
 }

 art.tabIndex=0
 if(/^#sample[0-3]$/.test(location.hash))read(+location.hash.at(-1))
})()
