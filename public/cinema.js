(()=>{
const words={"en": ["en", "English", "", "", "", "", "", "We will guard him, as we guard you.", "Above me, stars—thousands of them—began to shower down gently.", "The air was thick with destiny, and it had only just begun to reveal itself.", "The harder the universe pressed against me, the fiercer my resolve grew.", "At that moment, I realized that this was only the beginning.", "", "", "", "", "Sound", "Pause", "Play", "", "Let’s call them the Matrikas. Our guardians, the protectors of mothers.", "The Matrikas were watching.", "Touch a guardian", "Volume I", "The Beginning"], "es": ["es", "Español", "", "", "", "", "", "Lo protegeremos como te protegemos a ti.", "Sobre mí, miles de estrellas empezaron a caer como una lluvia suave.", "El destino impregnaba el aire y apenas empezaba a revelarse.", "Cuanto más me oprimía el universo, más firme era mi determinación.", "En ese instante comprendí que aquello era solo el comienzo.", "", "", "", "", "Sonido", "Pausa", "Reproducir", "", "Llamémoslas las Matrikas. Nuestras guardianas, las protectoras de las madres.", "Las Matrikas velaban.", "Toca un guardián", "Volumen I", "El comienzo"], "hi": ["hi", "हिन्दी", "", "", "", "", "", "जैसे हम तुम्हारी रक्षा करते हैं, वैसे ही उसकी भी करेंगे।", "मेरे ऊपर हज़ारों तारे धीरे-धीरे बरसने लगे।", "हवा में नियति घुली थी और उसने अभी अपना रूप दिखाना शुरू ही किया था।", "ब्रह्मांड ने मुझ पर जितना दबाव डाला, मेरा संकल्प उतना ही दृढ़ होता गया।", "उस पल मुझे एहसास हुआ कि यह तो बस शुरुआत थी।", "", "", "", "", "ध्वनि", "रोकें", "चलाएँ", "", "इन्हें मातृकाएँ कहें। हमारी रक्षक, माताओं की संरक्षक।", "मातृकाएँ पहरा दे रही थीं।", "किसी रक्षक को छुएँ", "खंड १", "आरंभ"], "fr": ["fr", "Français", "", "", "", "", "", "Nous veillerons sur lui comme nous veillons sur toi.", "Au-dessus de moi, des milliers d’étoiles se mirent à tomber en pluie fine.", "L’air était chargé de destin, et celui-ci commençait à peine à se dévoiler.", "Plus l’univers pesait sur moi, plus ma détermination grandissait.", "À cet instant, je compris que ce n’était que le commencement.", "", "", "", "", "Son", "Pause", "Lecture", "", "Appelons-les les Matrikas. Nos gardiennes, les protectrices des mères.", "Les Matrikas veillaient.", "Touchez un gardien", "Tome I", "Le commencement"], "de": ["de", "Deutsch", "", "", "", "", "", "Wir werden über ihn wachen, wie wir über dich wachen.", "Über mir begannen Tausende von Sternen sanft herabzuregnen.", "Schicksal lag schwer in der Luft, und es begann gerade erst, sich zu zeigen.", "Je mehr das Universum mich bedrängte, desto stärker wurde meine Entschlossenheit.", "In diesem Augenblick begriff ich, dass dies erst der Anfang war.", "", "", "", "", "Ton", "Pause", "Abspielen", "", "Nennen wir sie die Matrikas. Unsere Wächterinnen, die Beschützerinnen der Mütter.", "Die Matrikas hielten Wache.", "Wächter antippen", "Band I", "Der Anfang"], "pt": ["pt", "Português", "", "", "", "", "", "Vamos protegê-lo como protegemos você.", "Acima de mim, milhares de estrelas começaram a cair como uma chuva suave.", "O ar estava carregado de destino, que mal começava a se revelar.", "Quanto mais o universo me oprimia, mais forte ficava minha determinação.", "Naquele instante, percebi que aquilo era apenas o começo.", "", "", "", "", "Som", "Pausar", "Reproduzir", "", "Vamos chamá-las de Matrikas. Nossas guardiãs, as protetoras das mães.", "As Matrikas vigiavam.", "Toque em um guardião", "Volume I", "O começo"], "it": ["it", "Italiano", "", "", "", "", "", "Veglieremo su di lui come vegliamo su di te.", "Sopra di me, migliaia di stelle cominciarono a piovere dolcemente.", "L’aria era carica di destino, e il destino aveva appena iniziato a rivelarsi.", "Più l’universo mi opprimeva, più cresceva la mia determinazione.", "In quel momento capii che quello era solo l’inizio.", "", "", "", "", "Audio", "Pausa", "Riproduci", "", "Chiamiamole Matrikas. Le nostre custodi, le protettrici delle madri.", "Le Matrikas vegliavano.", "Tocca un custode", "Volume I", "L’inizio"], "ar": ["ar", "العربية", "", "", "", "", "", "سنحرسه كما نحرسك.", "فوقي، بدأت آلاف النجوم تتساقط برفق كالمطر.", "كان الهواء مثقلاً بالقدر، ولم يكن القدر قد بدأ إلا للتو يكشف عن نفسه.", "كلما اشتد ضغط الكون عليّ، ازداد عزمي قوة.", "في تلك اللحظة أدركت أن هذه لم تكن سوى البداية.", "", "", "", "", "الصوت", "إيقاف مؤقت", "تشغيل", "", "لنسميهن ماتريكا. حارساتنا وحاميات الأمهات.", "كانت الماتريكا تراقب.", "المس أحد الحراس", "المجلد الأول", "البداية"], "zh": ["zh", "简体中文", "", "", "", "", "", "我们会像守护你一样守护他。", "在我头顶，成千上万颗星星开始如细雨般轻轻洒落。", "空气中弥漫着命运的气息，而命运才刚刚揭开面纱。", "宇宙越是向我施压，我的决心就越坚定。", "那一刻，我意识到这仅仅是个开始。", "", "", "", "", "声音", "暂停", "播放", "", "就叫她们玛特里卡吧。她们守护我们，保护母亲。", "玛特里卡们在守望。", "轻触守护者", "第一卷", "开端"], "ja": ["ja", "日本語", "", "", "", "", "", "あなたを守るように、あの子も守りましょう。", "頭上から、幾千もの星が静かに降り注ぎ始めた。", "運命が空気を満たし、ようやくその姿を現し始めていた。", "宇宙が僕を押しつぶそうとするほど、僕の決意は固くなった。", "その時、これはまだ始まりにすぎないと悟った。", "", "", "", "", "音声", "一時停止", "再生", "", "マートリカーと呼びましょう。私たちの守護者、母たちを守る存在です。", "マートリカーたちは見守っていた。", "守護者に触れる", "第1巻", "始まり"], "ko": ["ko", "한국어", "", "", "", "", "", "너를 지키듯 그 아이도 지킬 것이다.", "머리 위에서 수천 개의 별이 부드러운 비처럼 쏟아지기 시작했다.", "공기에는 운명이 짙게 배어 있었고, 이제 막 그 모습을 드러내기 시작했다.", "우주가 나를 짓누를수록 내 결심은 더욱 굳건해졌다.", "그 순간 나는 이것이 시작에 불과하다는 것을 깨달았다.", "", "", "", "", "소리", "일시 정지", "재생", "", "마트리카라고 부르자. 우리를 지켜 주는 이들, 어머니들의 수호자야.", "마트리카들이 지켜보고 있었다.", "수호자를 터치하세요", "제1권", "시작"], "ru": ["ru", "Русский", "", "", "", "", "", "Мы будем оберегать его, как оберегаем тебя.", "Надо мной мягким дождём посыпались тысячи звёзд.", "Воздух был пропитан судьбой, и она лишь начинала открываться.", "Чем сильнее вселенная давила на меня, тем крепче становилась моя решимость.", "В тот миг я понял, что это лишь начало.", "", "", "", "", "Звук", "Пауза", "Смотреть", "", "Назовём их Матриками. Наши хранительницы, защитницы матерей.", "Матрики стояли на страже.", "Коснитесь хранителя", "Том I", "Начало"], "tr": ["tr", "Türkçe", "", "", "", "", "", "Seni koruduğumuz gibi onu da koruyacağız.", "Üzerime binlerce yıldız usulca yağmaya başladı.", "Hava kaderle yüklüydü ve kader kendini daha yeni göstermeye başlamıştı.", "Evren üzerime geldikçe kararlılığım daha da güçlendi.", "O an bunun daha başlangıç olduğunu anladım.", "", "", "", "", "Ses", "Duraklat", "Oynat", "", "Onlara Matrikalar diyelim. Bizim muhafızlarımız, annelerin koruyucuları.", "Matrikalar nöbet tutuyordu.", "Bir muhafıza dokun", "Cilt I", "Başlangıç"], "bn": ["bn", "বাংলা", "", "", "", "", "", "তোমাকে যেমন রক্ষা করি, তেমনই তাকেও রক্ষা করব।", "আমার মাথার ওপর হাজার হাজার তারা বৃষ্টির মতো আলতো করে ঝরে পড়তে লাগল।", "বাতাসে ভাগ্যের ভার ছিল, আর সেই ভাগ্য সবে নিজেকে প্রকাশ করতে শুরু করেছিল।", "মহাবিশ্ব যতই আমাকে চেপে ধরছিল, আমার সংকল্প ততই দৃঢ় হচ্ছিল।", "সেই মুহূর্তে বুঝলাম, এ তো সবে শুরু।", "", "", "", "", "শব্দ", "বিরতি", "চালান", "", "এঁদের নাম দেওয়া যাক মাতৃকা। আমাদের রক্ষক, মায়েদের রক্ষাকর্ত্রী।", "মাতৃকারা পাহারা দিচ্ছিলেন।", "একজন রক্ষককে ছুঁয়ে দেখুন", "প্রথম খণ্ড", "সূচনা"], "id": ["id", "Bahasa Indonesia", "", "", "", "", "", "Kami akan menjaganya sebagaimana kami menjagamu.", "Di atasku, ribuan bintang mulai turun perlahan bagai hujan.", "Udara sarat dengan takdir yang baru mulai menampakkan diri.", "Semakin kuat semesta menekanku, semakin teguh tekadku.", "Saat itu aku sadar bahwa ini baru permulaan.", "", "", "", "", "Suara", "Jeda", "Putar", "", "Mari kita sebut mereka Matrika. Penjaga kita, pelindung para ibu.", "Para Matrika berjaga.", "Sentuh penjaga", "Jilid I", "Awal mula"]};
const icons={play:'M6 4L20 12L6 20Z',pause:'M8 4V20M16 4V20',sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',wide:'M3 9V4H9M15 4H21V9M21 15V20H15M9 20H3V15'}
function icon(i){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'}
function get(k){try{return localStorage.getItem('ks-cinema-'+k)}catch{return null}}
function set(k,z){try{localStorage.setItem('ks-cinema-'+k,z)}catch{}}
function first(d,last,today,visits){
 const offset=((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000-20818)%6+6)%6
 return String(d.toDateString())===today&&last!=null?(Number(last)+1)%6:offset===Number(last)&&last!=null?(offset+1)%6:offset
}
const home=document.getElementById('home'), $=s=>home.querySelector(s)
const clips=[...home.querySelectorAll('video')],ctx=$('canvas').getContext('2d'),audio=$('audio')
const L=words[document.documentElement.lang]||words.en
const heads=[...home.querySelectorAll('.guardian')],language=document.querySelector('header select')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let current=first(new Date(),get('last'),get('day')),playing=!reduced.matches,listen=false,visible=true,guard=-1
let slot=0,elapsed=0,request=0,last=0,standby=false,manual=false,sequence=0
const original=$('.hook').innerHTML
try{
 const carry=JSON.parse(sessionStorage.getItem('ks-transfer'))
 sessionStorage.removeItem('ks-transfer')
 if(carry?.lang===L[0]&&Date.now()-carry.time<30000){current=carry.scene;playing=carry.playing??playing}
}catch{}
language.addEventListener('change',()=>{try{sessionStorage.setItem('ks-transfer',JSON.stringify({lang:language.value,scene:current,playing,time:Date.now()}))}catch{}},true)
function active(){return playing&&visible&&!document.hidden&&!document.querySelector('dialog[open]')}
function button(selector,svg,label){
 const b=$(selector);b.title=label;b.setAttribute('aria-label',label);b.innerHTML=icon(svg)
}
function controls(){
 button('.pause',playing?'pause':'play',L[playing?17:18])
 button('.sound',listen?'sound':'mute',L[16]);$('.sound').setAttribute('aria-pressed',listen)
}
function quote(){
 const el=$('.hook')
 if(current===5)el.innerHTML=original
 else el.textContent='“'+L[guard>0?19+guard:7+current]+'”'
 if(!reduced.matches&&el.animate)el.animate([{opacity:0},{opacity:1}],700)
 heads.forEach((h,i)=>{h.setAttribute('aria-pressed',guard===i);h.setAttribute('aria-label',L[22]+' '+(i+1))})
}
heads.forEach((h,i)=>h.onclick=()=>{guard=guard===i?-1:i;quote()})
function sound(){
 if(!listen||!active()){audio.pause();return}
 const id=sequence
 if(audio.dataset.track!==String(current)){audio.src='cinema/'+(current===5?1:current)+'.mp3';audio.dataset.track=current}
 try{audio.currentTime=elapsed}catch{}
 audio.play().catch(e=>{if(id===sequence&&e.name!=='AbortError'){listen=false;controls()}})
}
function load(v,i){
 v.poster=i===5?'sky.webp':'cinema/'+i+'.webp'
 v.muted=true
 const lite=i===3&&(matchMedia('(max-width: 820px)').matches||navigator.connection?.saveData)
 v.preload=reduced.matches&&!playing?'none':'auto'
 v.src=lite?'cinema/cosmic-mobile.mp4':'cinema/'+i+'.mp4'
 v.load()
}
function run(){
 const v=clips[slot],id=sequence
 cancelAnimationFrame(request);last=0
 if(active()){
  v.play().catch(e=>{if(id===sequence&&e.name!=='AbortError')manual=true})
  request=requestAnimationFrame(tick)
 }else v.pause()
 sound();controls()
}
function show(index,initial=false){
 sequence++;current=index;guard=-1;elapsed=0;manual=false
 if(!initial){clips[slot].pause();clips[slot].classList.remove('on');slot=1-slot}
 const v=clips[slot]
 if(!standby)load(v,current)
 standby=false
 v.classList.add('on')
 $('.guards').hidden=current!==0
 quote();set('day',new Date().toDateString());set('last',current)
 run()
}
function tick(now){
 if(!active())return
 if(last&&now-last<31){request=requestAnimationFrame(tick);return}
 const v=clips[slot],dt=last?(now-last)/1000:0;last=now
 if(manual||v.error||v.readyState<2)elapsed+=dt
 else elapsed=v.currentTime
 if(elapsed>=12&&!standby){load(clips[1-slot],(current+1)%6);standby=true}
 if(v.ended||elapsed>=16){show((current+1)%6);return}
 draw(elapsed)
 request=requestAnimationFrame(tick)
}
$('.pause').onclick=()=>{playing=!playing;run()}
$('.sound').onclick=()=>{listen=!listen;if(listen)playing=true;run()}
reduced.addEventListener('change',()=>{playing=!reduced.matches;run()})
new IntersectionObserver(([e])=>{if(visible!==e.isIntersecting){visible=e.isIntersecting;run()}}).observe(home)
const observer=new MutationObserver(run)
document.querySelectorAll('dialog').forEach(d=>observer.observe(d,{attributes:true,attributeFilter:['open']}))
document.addEventListener('visibilitychange',run)
const tau=2*Math.PI,{sin,cos,abs}=Math
const rnd=n=>{let x=sin(n*13.65+1.85)*63578.77;return x-Math.floor(x)}
const pts=Array.from({length:1150},(_,i)=>[rnd(i),rnd(i+2500),rnd(i+4300),rnd(i+9101)])
function glow(x,y,r,col,op){
 if(op<.001)return;let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ctx.globalAlpha=Math.min(1,op);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function dot(x,y,r,op,col='#ffdfa0'){ctx.globalAlpha=Math.max(0,Math.min(1,op));ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
function ring(x,y,r,h,op,col='#ffdfab'){ctx.globalAlpha=Math.max(0,op);ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,y,r,h,0,0,tau);ctx.stroke()}
function draw(sec){
 let t=sec*tau/16;ctx.setTransform(1504/1881,0,0,668/836,0,0);ctx.clearRect(0,0,1881,836);ctx.globalCompositeOperation='lighter'
 if(current===1||current===5){
 for(let i=0;i<300;i++){let [x,y,z,q]=pts[i];x=x*1650+231;y=y*423;if(Math.hypot(x-1334,y-278)<155)continue
 dot(x,y,z*1.3,.38+.33*sin(t*(3+i%6)+q*30),'#a6d6ff')}
 for(let i=0;i<4;i++){let f=(sec/4+i*.25)%1;ring(1332,698,62+f*210,5+f*16,.33*sin(Math.PI*f))}
 for(let i=0;i<3;i++){const u=(sec/16+i/3)%1;if(u<.084){const f=u/.084,x=1780-230*f-80*i,y=30+113*f+39*i;for(let j=0;j<55;j++)dot(x+j*1.8,y-j*.88,1.1,(1-j/55)*sin(Math.PI*f),'#cbe9ff')}}
 }
 if(current===2){
 ctx.strokeStyle='#d8dcec'
 for(let i=0;i<900;i++){let [x,y,z,q]=pts[i],p=(y+sec/16*(9+Math.floor(z*16)))%1;let X=x*2090-p*154,Y=p*912-37;ctx.lineWidth=.48+z;ctx.globalAlpha=(.024+.115*z*z)*sin(Math.PI*p);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X-2*z,Y+4+24*z);ctx.stroke()}
 for(let i=0;i<43;i++){let [x,y,z,q]=pts[i],u=(z+sec*.75)%1;ring(880+x*905,712+y*110,u*20,3*u,.24*(1-u))}
 for(let i=0;i<105;i++){let [x,y,z,q]=pts[i],u=(z+sec/16*(2+i%4))%1;dot(1493+175*(x-.5)+31*sin(u*4+q*9),560-330*u,1.6*y+.32,.9*sin(u*Math.PI),'#ff9032')}
 }
 if(current===4||current===1){
 for(let i=0;i<31;i++){let [x,y,z,q]=pts[i];ctx.save();ctx.translate(400+x*1350+99*sin(t+q*4),current===4?410+y*247:542+y*68);ctx.scale(1,.115+.1*q);glow(0,0,125+165*z,current===4?'#ffd7ba':'#c0d8fa',current===4?.044:.03);ctx.restore()}
 }
 if(current===4){
 ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#3e261b'
 for(let i=0;i<13;i++){const [a,b,c,d]=pts[i],u=(sec/16+i*.023)%1,x=630+1080*u,y=310-80*u+80*b+17*sin(tau*u+a),w=5+6*c,h=sin(t*(27+i%4)+a*7)*w*.64;ctx.lineWidth=1+c;ctx.globalAlpha=.75*sin(Math.PI*u);ctx.beginPath();ctx.moveTo(x-w,y-h);ctx.quadraticCurveTo(x-w*.36,y-h*.86-2,x,y);ctx.quadraticCurveTo(x+w*.36,y-h*.86-2,x+w,y-h);ctx.stroke()}
 ctx.globalCompositeOperation='lighter';glow(1369,336,185,'#ffd579',.23+.19*sin(t*2))
 }
}
show(current,true)
})();