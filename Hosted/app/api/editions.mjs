// Only return an effective release. Drafts, pending revisions and editorial history stay in storage.
export async function edition(db,id){
 if(!/^p-[a-f0-9-]{36}$/.test(id))return null
 const now=Date.now()
 const row=await db.prepare(`SELECT CASE
 WHEN json_extract(doc,'$.scheduled.when')<=? THEN json_extract(doc,'$.scheduled')
 WHEN json_extract(doc,'$.release.when')<=? THEN json_extract(doc,'$.release') END AS item
 FROM items WHERE kind='post' AND id=?`).bind(now,now,id).first()
 return row?.item?JSON.parse(row.item):null
}
export async function photograph(db,key,small=false){
 if(!/^photo-[0-9a-f]{64}$/.test(key))return null
 const row=await db.prepare("SELECT doc FROM items WHERE kind='picture' AND id=?").bind(key).first()
 if(!row)return null
 const pic=JSON.parse(row.doc)
 return small?pic.thumb:pic.main
}
export async function digest(value){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
}
export function checkPhoto(source,limit,width,height){
 if(typeof source!=='string'||source.length>limit||!/^\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(source))return false
 try{
 const data=atob(source),num=i=>data.charCodeAt(i)*256+data.charCodeAt(i+1)
 if(num(data.length-2)!==0xffd9)return false
 let pos=2
 while(pos<data.length-8&&data.charCodeAt(pos)===255){
  const tag=data.charCodeAt(pos+1),len=num(pos+2)
  if(len<2||pos+2+len>=data.length)return false
  if(tag===192||tag===194)return num(pos+5)===height&&num(pos+7)===width
  if(tag===225||tag===254)return false
  pos+=len+2
 }
 }catch{}
 return false
}
