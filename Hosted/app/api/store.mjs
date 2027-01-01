import {publishedCopy,pageEditor} from './pages.mjs'
import {digest,checkPhoto,photograph} from "./editions.mjs"
const languages="en es hi fr de it pt ar zh ja ko ru tr bn id".split(" ")
export async function operate(db,u,b,{bootstrapEmail,bucket,privateStudio=false}={}){
 const q=(sql,...v)=>db.prepare(sql).bind(...v),fail=(t="Access denied",s=403)=>{throw new Response(t,{status:s})},ok=x=>x||fail("Check the required fields.",400)
 const str=(x,n=180)=>{ok(typeof x==="string"&&x.length<=n);return x.trim()},need=(x,n)=>str(x,n)||fail("Please fill in the required fields.",400)
 const now=Date.now(),uid=u?.userId,me="user/"+uid,who=u?.email,action=b.action
 const decode=r=>r&&({...JSON.parse(r.doc),id:r.id,rev:r.rev,at:r.at})
 const get=async id=>decode(await q("SELECT * FROM items WHERE id=?",id).first())
 const all=async kind=>(await q("SELECT * FROM items WHERE kind=? ORDER BY at DESC",kind).all()).results.map(decode)
 async function save(id,k,data,rev=0){
 let doc=JSON.stringify(data)
 let s=rev?q("UPDATE items SET doc=?,rev=rev+1,at=? WHERE id=? AND kind=? AND rev=?",doc,now,id,k,rev):q("INSERT OR IGNORE INTO items VALUES(?,?,?,1,?)",id,k,doc,now)
 if(!(await s.run()).meta.changes)fail("Another session changed this record. Refresh before continuing.",409)
 return {id,rev:rev+1}
 }
 // Support the original schema where a future first edition lived in release.
 function visible(p){
   let release=p.release||null,scheduled=p.scheduled||null
   if(release?.when>now){scheduled=scheduled||release;release=null}
   if(scheduled&&scheduled.when<=now){release=scheduled;scheduled=null}
   return {...p,release,scheduled}
 }
 async function limit(max){
   if(!bucket)return
   const minute=Math.floor(now/60000)
   const key="limit/"+minute+"/"+action+"/"+bucket
   let entry=await q("INSERT INTO counts(key,total) VALUES(?,1) ON CONFLICT(key) DO UPDATE SET total=total+1 RETURNING total",key).first()
   if(entry.total>max)fail("Please wait a minute.",429)
   if(entry.total===1)await q("DELETE FROM counts WHERE key >= 'limit/' AND key < ?","limit/"+(minute-1)+"/").run()
 }
 if(action==="pageRead"){
   ok(typeof b.key==="string"&&b.key.length<40)
   return {values:await publishedCopy(db,b.key)}
 }
 if(action==="submit"){
   const email=need(b.email)
   ok(languages.includes(b.lang)&&Number.isInteger(b.category)&&b.category>=0&&b.category<=10&&/^[^?&<>,;:#%@"\\\s]+@[^?&<>,;:#%@"\\\s]+\.[^?&<>,;:#%@"\\\s]+$/.test(email)&&/^[a-f0-9-]{36}$/.test(b.token))
   let id="KS-"+b.token,prev=await get(id)
   if(prev)return {id}
   await limit(10)
   return save(id,"letter",{by:uid||null,lang:b.lang,category:b.category,subject:need(b.subject),email,name:need(b.name),text:need(b.text,18000),created:now,status:"New",history:[],assigned:"",reply:"",due:""})
 }
 if(action==="join"){
   await limit(5)
   const email=need(b.email).toLowerCase()
   ok(b.consent===true&&languages.includes(b.lang)&&/^[a-z0-9._%+-]+@[a-z0-9.-]+[.][a-z]{2,}$/i.test(email))
   const id="sub-"+await digest(email)
   const item={email,lang:b.lang,joined:now,consent:"writing-updates-v1",state:"pending",token:crypto.randomUUID()}
   await q("INSERT OR IGNORE INTO items VALUES(?,?,?,1,?)",id,"subscriber",JSON.stringify(item),now).run()
   return {received:true}
 }
 if(action==="subscription"){
   await limit(12)
   ok(/^sub-[a-f0-9]{64}$/.test(b.id)&&typeof b.token==="string"&&b.token.length===36)
   const sub=await get(b.id)
   if(!sub||sub.token!==b.token)fail("This link has expired.",410)
   if(b.mode==="confirm"){
     ok(sub.state==="pending")
     await save(b.id,"subscriber",{...sub,confirmed:now,state:"active",token:crypto.randomUUID()},sub.rev)
   }else{
     ok(b.mode==="unsubscribe")
     const deleted=await q("DELETE FROM items WHERE kind='subscriber' AND id=? AND rev=?",b.id,sub.rev).run()
     if(!deleted.meta.changes)fail()
   }
   return {done:true}
 }
 if(action==="read"||action==="cards"){
   if(b.lang)ok(languages.includes(b.lang))
   // Only released fields leave SQLite on the reader path. Legacy future releases stay hidden.
   const {results:posts}=await q(`
    WITH editions AS (
      SELECT id, CASE
       WHEN json_extract(doc, '$.scheduled.when') <= ? THEN json_extract(doc, '$.scheduled')
       WHEN json_extract(doc, '$.release.when') <= ? THEN json_extract(doc, '$.release')
      END AS currentEdition FROM items WHERE kind='post'
    )
    SELECT id,json_extract(currentEdition,'$.when') AS "when",
      json_extract(currentEdition,'$.title') AS title,substr(json_extract(currentEdition,'$.body'),1,?) AS body,
      json_extract(currentEdition,'$.photo') AS photo,json_extract(currentEdition,'$.alt') AS alt,
      json_extract(currentEdition,'$.appeal') AS appeal,
      json_extract(currentEdition,'$.topic') AS topic,json_extract(currentEdition,'$.lang') AS lang,
      json_extract(currentEdition,'$.form') AS form
    FROM editions WHERE currentEdition IS NOT NULL AND (?='' OR json_extract(currentEdition,'$.lang')=?)
    ORDER BY "when" DESC,id ASC LIMIT ? OFFSET ?`,now,now,action==="cards"?200:80000,b.lang||'',b.lang||'',action==="cards"?(b.home?3:24):-1,action==="cards"&&Number.isSafeInteger(b.offset)&&b.offset>0?b.offset:0).all()
   for(const p of posts)for(const k of ['photo','alt','appeal'])if(!p[k]||k==='photo'&&action==='read')delete p[k]
   for(const p of posts)if(p.photo)p.photo=true
   if(action==="cards"&&languages.includes(b.locale))return {posts,passages:await publishedCopy(db,"writings-"+b.locale)}
   return {posts}
 }
 if(action==="count"){
   ok(["view","share"].includes(b.type)&&languages.includes(b.lang)&&/^(origins|omen|guardians|preface|p-[a-f0-9-]{36})$/.test(b.id))
   if(b.id.startsWith("p-"))ok(visible(await get(b.id)||{}).release?.lang===b.lang)
   await limit(120)
   await q("INSERT INTO counts VALUES(?,1) ON CONFLICT(key) DO UPDATE SET total=total+1",[b.lang,b.id,b.type].join("|")).run();return {}
 }
 if(!uid||!who)fail("Please sign in to the Office.",401)
 const owner=await get("owner")
 if(action==="ownerStatus"){
   const eligible=!!bootstrapEmail&&bootstrapEmail.trim().toLowerCase()===who.trim().toLowerCase()
   return {state:owner?(owner.uid===uid?"active":"other"):(eligible?"activate":"other")}
 }
 if(!owner){
 const eligible=!!bootstrapEmail&&bootstrapEmail.trim().toLowerCase()===who.trim().toLowerCase()
 if(eligible&&action==="activate")return save("owner","root",{uid,who})
 if(action==="load")return {role:eligible?"Setup":"Reader",canRequest:false,who}
 fail()
 }
 const root=owner.uid===uid,role=root?"Owner":(await get(me))?.role||"Reader",editor=root||role==="Editor",staff=root||role==="Manager"||role==="Assistant"
 // Explicit, owner-only repair for the private v8 rehearsal. Never replace an existing work.
 if(action==='restoreWindow'){
  if(!root||!privateStudio)fail()
  const id='p-7279fdee-71c9-40bd-994f-cb9ee27fea6d'
  const draft={design:'Midnight',
  title:'The Light in the Window',lang:'en',form:1,topic:'Home',
  body:['On my way home, I noticed a light in the window.','Someone was still awake.','I had spent years calling that place a house.','That night, I understood what made it home.','','I stopped at the gate for a moment. Before I could reach for my keys, I heard the latch turn from the other side.'].join('\n'),
  appeal:'Who used to leave a light on for you? I thought of that small kindness as I wrote this. I’d love to know who comes to mind when you read it.'
  }
  const doc={...draft,release:{...draft,when:now},scheduled:null,history:[{...draft,who,at:now,change:'publish'}]}
  const matches=`kind='post' AND (id=? OR lower(trim(json_extract(doc,'$.title')))=?
    OR lower(trim(json_extract(doc,'$.release.title')))=? OR lower(trim(json_extract(doc,'$.scheduled.title')))=?)`
  const title=draft.title.toLowerCase(),args=[id,title,title,title]
  const result=await q(`INSERT OR IGNORE INTO items (id,kind,doc,rev,at)
    SELECT ?,'post',?,1,? WHERE NOT EXISTS(SELECT 1 FROM items WHERE ${matches})`,
    id,JSON.stringify(doc),now,...args).run()
  const row=await q(`SELECT id FROM items WHERE ${matches} ORDER BY at DESC LIMIT 1`,...args).first()
  if(!row)fail('Restoration could not be verified.',409)
  return {id:row.id,created:!!result.meta.changes}
 }
 if(editor&&["pageEdit","pageSave"].includes(action)){
   ok(typeof b.key==="string"&&b.key.length<40)
   return pageEditor(b,await get("page/"+b.key),root,who,now,save)
 }
 if(action==="subscribers"&&root)return {list:await all("subscriber")}
 if(action==="removeSubscriber"&&root){
   ok(/^sub-[a-f0-9]{64}$/.test(b.id))
   const result=await q("DELETE FROM items WHERE kind='subscriber' AND id=? AND rev=?",b.id,b.rev).run()
   if(!result.meta.changes)fail("Refresh your list.",409)
   return {removed:true}
 }
 if(action==="image"&&editor)return {main:await photograph(db,b.key)}
 if(action==="request"&&!root&&!await get(me))return save(me,"member",{who,role:"Pending",history:[]})
 if(action==='health'){
  if(!root&&role!=='Super Admin')fail()
  // Read schema availability without returning any records or operational identifiers.
  await q('SELECT id,kind,doc,rev,at FROM items LIMIT 0').all()
  await q('SELECT key,total FROM counts LIMIT 0').all()
  return {database:true,languages:languages.length,checkedAt:now}
 }
 if(action==="load"){
 const members=root?await all("member"):[]
 return {me,who,role,members,posts:editor?(await all("post")).map(visible):[],letters:staff?(await all("letter")).filter(x=>root||x.category!==0&&(role==="Manager"||x.assigned===me)):[],counts:editor?(await q("SELECT * FROM counts WHERE key NOT LIKE 'limit/%'").all()).results:[]}
 }
 if(action==="role"&&root){
 ok(typeof b.id==="string"&&b.id.startsWith("user/")&&["Editor","Manager","Assistant","Super Admin","Suspended"].includes(b.role))
 let x=decode(await q("SELECT * FROM items WHERE id=? AND kind='member'",b.id).first());ok(x&&b.id!==me)
 return save(b.id,"member",{who:x.who,role:b.role,history:[...x.history,{at:now,who,change:b.role}]},b.rev)
 }
 if(action==="case"&&staff){
 ok(typeof b.id==="string"&&b.id.startsWith("KS-"));let x=await get(b.id);ok(x)
 if(!root&&(!x.category||role==="Assistant"&&x.assigned!==me))fail()
 ok(["New","In review","Waiting","For approval","Approved","Closed"].includes(b.status))
 if(!root&&(x.assigned!==b.assigned||b.status==="Approved"||x.status==="Approved"||x.status==="Closed"))fail()
 if(b.assigned&&x.assigned!==b.assigned)ok(x.category&&["Manager","Assistant"].includes((await get(b.assigned))?.role))
 if(["Approved","For approval"].includes(b.status))need(b.reply,12000)
 let ev={at:now,who,change:b.status,note:str(b.note,4000),assigned:b.assigned}
 return save(x.id,"letter",{...x,reply:str(b.reply,12000),status:b.status,assigned:b.assigned,due:str(b.due,10),history:[...x.history,ev]},b.rev)
 }
 if(action==="write"&&editor){
 let id=b.id||"p-"+crypto.randomUUID();ok(/^p-[a-f0-9-]{36}$/.test(id))
 let x=await get(id);ok(!b.id||x)
 if(b.mode!=="draft"&&!root)fail()
 let d={title:need(b.title),body:need(b.body,80000),topic:str(b.topic,65),lang:b.lang,form:b.form}
 if(b.upload){
   ok(checkPhoto(b.upload.main,345000,1200,630)&&checkPhoto(b.upload.thumb,62000,600,315))
   d.photo="photo-"+await digest(b.upload.main+b.upload.thumb)
   await q("INSERT OR IGNORE INTO items VALUES(?,?,?,1,?)",d.photo,"picture",JSON.stringify({main:b.upload.main,thumb:b.upload.thumb}),now).run()
 }else if(b.photo){
   ok(typeof b.photo==="string"&&/^photo-[0-9a-f]{64}$/.test(b.photo)&&await q("SELECT 1 AS present FROM items WHERE kind='picture' AND id=?",b.photo).first())
   d.photo=b.photo
 }
 if(d.photo)d.alt=need(b.alt,200)
 if(b.design==='Midnight')d.design='Midnight'
 if(b.portrait===true)d.portrait=true
 if(b.appeal)d.appeal=str(b.appeal,220)
 ok(languages.includes(d.lang)&&[0,1,2,3,4,5].includes(d.form)&&["draft","publish","withdraw","cancel"].includes(b.mode))
 let {release,scheduled}=visible(x||{})
 if(b.mode==="publish"){
   ok(Number.isSafeInteger(b.when)&&b.when>=0&&b.when<8640000000000000)
   if(b.when>now)scheduled={...d,when:b.when}
   else {release={...d,when:now};scheduled=null}
 }
 if(b.mode==="withdraw"){release=null;scheduled=null}
 if(b.mode==="cancel"){
   if(!scheduled)fail("This edition is no longer pending. Refresh before continuing.",409)
   scheduled=null
 }
 let history=[{...d,who,at:now,change:b.mode},...(x?.history||[])].slice(0,5)
 return save(id,"post",{...d,release,scheduled,history},x?b.rev:0)
 }
 fail()
}
