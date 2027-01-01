(()=>{
const nav=document.querySelector('header nav'),items=[...nav.querySelectorAll('button')]
function hide(except){items.forEach(b=>{if(b!==except){b.nextElementSibling.hidden=true;b.setAttribute('aria-expanded','false')}})}
items.forEach(b=>b.onclick=e=>{e.stopPropagation();hide(b);let panel=b.nextElementSibling;panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',String(!panel.hidden))})
document.addEventListener('click',()=>hide())
nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))hide()})
nav.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=items.find(x=>!x.nextElementSibling.hidden);if(b){e.stopPropagation();hide();b.focus()}}})
})()
