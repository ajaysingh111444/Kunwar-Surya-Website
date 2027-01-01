;(()=>{
 const page=document.currentScript.dataset.page
 async function apply(){
  const code=document.documentElement.lang
  try{
   const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json','X-Office':'review'},body:JSON.stringify({action:'pageRead',key:page+'-'+code})})
   if(!res.ok)return
   const {values}=await res.json()
   if(document.documentElement.lang!==code||!values)return
   if(page==='connect'&&values.intro){const p=document.querySelector('.intro p');if(p)p.textContent=values.intro}
   document.querySelectorAll('[data-ks-copy]').forEach(el=>{
    if(values[el.dataset.ksCopy]){
     el.textContent=values[el.dataset.ksCopy]
     el.style.whiteSpace='pre-line';el.style.overflowWrap='anywhere'
    }
   })
  }catch{/* The shipped edition remains readable during connection problems. */}
 }
 if(page==='connect')window.applySiteCopy=apply
 else apply()
})()
