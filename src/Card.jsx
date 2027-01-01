export function WritingCard({article:p,lang,label}){
 const href='/piece?id='+p.id+'&lang='+p.lang
 const image=p.photo?href+'&image=small&v='+p.when:'/cinema/'+(p.art??p.title.length%5)+'.webp'
 const series=p.when?new Date(p.when).toLocaleDateString(lang,{year:'numeric',month:'short',day:'numeric'}):'ZERO'
 const language=p.lang===lang?'':new Intl.DisplayNames([lang],{type:'language'}).of(p.lang)
 return <a className="ks-card" href={href}>
   <div><img loading="lazy" src={image} alt={p.alt||''}/></div>
   <small>{[p.form,series,language].filter(Boolean).join('  ·  ')}</small>
   <h3 lang={p.lang} dir="auto">{p.title}</h3>
   <p lang={p.lang} dir="auto">{p.appeal||p.body}</p>
   <span className="ks-read">{label}{lang==='ar'?'  ←':'  →'}</span>
 </a>
}
