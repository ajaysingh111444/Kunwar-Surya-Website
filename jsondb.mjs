// JSON-file store for local use. It answers only the queries this app runs.
// One server process at a time: there is no file locking.
import {readFileSync,writeFileSync,renameSync,existsSync} from 'node:fs'

const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v))
// Same results as SQLite json_extract for the values this app stores
const pick=(doc,...path)=>{
 const v=path.reduce((o,k)=>o?.[k],JSON.parse(doc))
 return v==null?null:typeof v==='object'?JSON.stringify(v):v
}
const edition=(doc,now)=>{
 const d=JSON.parse(doc)
 if(d.scheduled?.when!=null&&d.scheduled.when<=now)return d.scheduled
 if(d.release?.when!=null&&d.release.when<=now)return d.release
 return null
}
const order=(a,b)=>a<b?-1:a>b?1:0
const changed=n=>({changes:n})

function execute(data,sql,a){
 const {items,counts}=data
 const s=sql.replace(/\s+/g,' ').trim()
 const byId=id=>items.find(r=>r.id===id)
 const rows=list=>({rows:copy(list),meta:changed(0)})
 const write=n=>({rows:[],meta:changed(n),dirty:n>0})
 const remove=(list,test)=>{
  let n=0
  for(let i=list.length-1;i>=0;i--)if(test(list[i])){list.splice(i,1);n++}
  return write(n)
 }
 const matches=(r,id,...titles)=>{
  if(r.kind!=='post')return false
  if(r.id===id)return true
  return [['title'],['release','title'],['scheduled','title']].some((p,i)=>
   String(pick(r.doc,...p)??'').trim().toLowerCase()===titles[i])
 }

 if(s==='SELECT * FROM items WHERE id=?')return rows(items.filter(r=>r.id===a[0]))
 if(s==="SELECT * FROM items WHERE id=? AND kind='member'")return rows(items.filter(r=>r.id===a[0]&&r.kind==='member'))
 if(s==='SELECT * FROM items WHERE kind=? ORDER BY at DESC')return rows(items.filter(r=>r.kind===a[0]).sort((x,y)=>y.at-x.at))
 if(s==="SELECT doc FROM items WHERE kind='picture' AND id=?")return rows(items.filter(r=>r.kind==='picture'&&r.id===a[0]).map(r=>({doc:r.doc})))
 if(s==="SELECT 1 AS present FROM items WHERE kind='picture' AND id=?")return rows(items.filter(r=>r.kind==='picture'&&r.id===a[0]).map(()=>({present:1})))
 if(s==="SELECT json_extract(doc,'$.published') as fields FROM items WHERE kind='page' AND id=?")
  return rows(items.filter(r=>r.kind==='page'&&r.id===a[0]).map(r=>({fields:pick(r.doc,'published')})))

 if(s==='INSERT OR IGNORE INTO items VALUES(?,?,?,1,?)'){
  const [id,kind,doc,at]=a
  if(byId(id))return write(0)
  items.push({id,kind,doc,rev:1,at})
  return write(1)
 }
 if(s==='UPDATE items SET doc=?,rev=rev+1,at=? WHERE id=? AND kind=? AND rev=?'){
  const [doc,at,id,kind,rev]=a
  const r=byId(id)
  if(!r||r.kind!==kind||r.rev!==rev)return write(0)
  Object.assign(r,{doc,at,rev:rev+1})
  return write(1)
 }
 if(s==="DELETE FROM items WHERE kind='subscriber' AND id=? AND rev=?")
  return remove(items,r=>r.kind==='subscriber'&&r.id===a[0]&&r.rev===a[1])

 if(/^INSERT INTO counts(\(key,total\))? VALUES\(\?,1\) ON CONFLICT\(key\) DO UPDATE SET total=total\+1( RETURNING total)?$/.test(s)){
  let r=counts.find(c=>c.key===a[0])
  if(r)r.total++
  else counts.push(r={key:a[0],total:1})
  return {rows:[{total:r.total}],meta:changed(1),dirty:true}
 }
 if(s==="DELETE FROM counts WHERE key >= 'limit/' AND key < ?")return remove(counts,c=>c.key>='limit/'&&c.key<a[0])
 if(s==="SELECT * FROM counts WHERE key NOT LIKE 'limit/%'")return rows(counts.filter(c=>!c.key.toLowerCase().startsWith('limit/')))
 if(s==='SELECT id,kind,doc,rev,at FROM items LIMIT 0'||s==='SELECT key,total FROM counts LIMIT 0')return rows([])

 // Published posts for the homepage and Writings page
 if(s.startsWith('WITH editions AS (')){
  const [now,,max,lang,,limit,offset]=a
  const fields=['title','body','photo','alt','appeal','topic','lang','form']
  const posts=items.filter(r=>r.kind==='post').flatMap(r=>{
   const e=edition(r.doc,now)
   if(!e||lang!==''&&e.lang!==lang)return []
   const p={id:r.id,when:e.when}
   for(const k of fields)p[k]=e[k]??null
   if(p.body!==null)p.body=Array.from(p.body).slice(0,max).join('')
   return [p]
  }).sort((x,y)=>y.when-x.when||order(x.id,y.id))
  return rows(posts.slice(offset,limit<0?undefined:offset+limit))
 }
 // One published article
 if(s.startsWith('SELECT CASE WHEN json_extract(doc,')){
  const [now,,id]=a
  return rows(items.filter(r=>r.kind==='post'&&r.id===id).map(r=>{
   const e=edition(r.doc,now)
   return {item:e&&JSON.stringify(e)}
  }))
 }
 // Owner-only restore of the sample article
 if(s.startsWith('INSERT OR IGNORE INTO items (id,kind,doc,rev,at) SELECT')){
  const [id,doc,at,...match]=a
  if(byId(id)||items.some(r=>matches(r,...match)))return write(0)
  items.push({id,kind:'post',doc,rev:1,at})
  return write(1)
 }
 if(s.startsWith("SELECT id FROM items WHERE kind='post' AND (id=?"))
  return rows(items.filter(r=>matches(r,...a)).sort((x,y)=>y.at-x.at).slice(0,1).map(r=>({id:r.id})))

 throw Error('jsondb: unsupported query: '+s)
}

export function database(file=':memory:'){
 const memory=file===':memory:'
 let data={items:[],counts:[]}
 // Re-read each time so seed.mjs and the server see the same data
 const load=()=>{if(!memory&&existsSync(file))data=JSON.parse(readFileSync(file,'utf8'))}
 // Write a temporary file first so a crash cannot leave half a file
 const save=()=>{
  if(memory)return
  writeFileSync(file+'.tmp',JSON.stringify(data,null,1))
  renameSync(file+'.tmp',file)
 }
 const query=(sql,args)=>{
  load()
  const result=execute(data,sql,args)
  if(result.dirty)save()
  return result
 }
 return {close:()=>{},prepare:sql=>({bind:(...args)=>({
  run:()=>({meta:query(sql,args).meta}),
  first:()=>query(sql,args).rows[0],
  all:()=>({results:query(sql,args).rows})
 })})}
}
