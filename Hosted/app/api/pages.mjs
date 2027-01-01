import templates from './site-copy.json' with {type:'json'}
export async function publishedCopy(db,key){
 if(!Object.hasOwn(templates,key))return {}
 const row=await db.prepare("SELECT json_extract(doc,'$.published') as fields FROM items WHERE kind='page' AND id=?").bind('page/'+key).first()
 return row?.fields?JSON.parse(row.fields):{}
}
export function pageEditor(b,record,root,who,now,save){
 const invalid=()=>{throw new Response('Check the page and required fields.',{status:400})}
 const key=b.key
 if(typeof key!=='string'||!Object.hasOwn(templates,key))invalid()
 const fields={}
 for(const [name,f] of Object.entries(templates[key])){
  fields[name]=f
  if(key.startsWith('writings-')&&name.endsWith('Appeal')){
   const id=name.slice(0,-6)
   fields[id+'Design']={label:templates[key][id+'Title'].original+' · Card design',original:'Ivory',limit:8,design:true}
   fields[id+'Portrait']={label:templates[key][id+'Title'].original+' · Show author portrait',original:'Off',limit:3,toggle:true}
  }
 }
 const previous=record?.previous||{},published=record?.published||{},draft=record?.draft||{}
 if(b.action==='pageEdit')return {fields,previous,published,draft,rev:record?.rev||0,at:record?.at,canRestore:!!record?.canRestore}
 if(!root&&b.mode!=='draft')throw new Response('Owner approval required.',{status:403})
 if(!['draft','publish'].includes(b.mode)||!b.values||typeof b.values!=='object'||!Number.isSafeInteger(b.rev)||b.rev<0)invalid()
 const changes={}
 if(Object.keys(b.values).length!==Object.keys(fields).length)invalid()
 for(const [name,f] of Object.entries(fields)){
  const val=b.values[name]
  if(f.design&&!['Ivory','Midnight'].includes(val))invalid()
  if(f.toggle&&!['On','Off'].includes(val))invalid()
  if(typeof val!=='string'||!val.trim()||val.length>f.limit)invalid()
  if(val.trim()!==f.original)changes[name]=val.trim()
 }
 const release=b.mode==='publish'
 return save('page/'+key,'page',{draft:changes,published:release?changes:published,previous:release?published:previous,canRestore:release||!!record?.canRestore,who,changed:now},b.rev)
}
