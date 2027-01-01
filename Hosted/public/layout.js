(()=>{
const menu=document.querySelector('.siteHead .menu'),nav=document.querySelector('.siteHead nav')
const toggle=state=>{nav.classList.toggle('open',state);menu.setAttribute('aria-expanded',String(state))}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
const zoom=document.querySelector('#zoom')
if(zoom){
document.querySelector('.tome').onclick=()=>{const c=document.querySelector('#cover'),pic=zoom.querySelector('img');pic.src=c.src;pic.alt=c.alt;zoom.showModal()}
zoom.onclick=()=>zoom.close()
return
}
const v=document.querySelector('.film video'),ctrl=document.querySelector('.motion'),pref=matchMedia('(prefers-reduced-motion: reduce)')
if(!v)return
let on=!pref.matches,visible=true
function update(){
 ctrl.textContent=on?ctrl.dataset.pause:ctrl.dataset.play
 if(!on||document.hidden||!visible){v.pause();return}
 if(!v.getAttribute('src'))v.src='cinema/0.mp4'
 v.muted=true;v.playbackRate=.8
 v.play().catch(e=>{if(e.name!=='AbortError'){on=false;ctrl.textContent=ctrl.dataset.play}})
}
v.onerror=()=>{ctrl.hidden=true}
ctrl.onclick=()=>{on=!on;update()}
pref.onchange=()=>{on=!pref.matches;update()}
document.addEventListener('visibilitychange',update)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(v)
update()
})()
