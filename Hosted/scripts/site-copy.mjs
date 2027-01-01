// Run after regenerating the static pages. Preserve existing field keys.
import fs from 'node:fs'
import vm from 'node:vm'
const store={},directory='public/'
const dictionary=vm.runInNewContext(fs.readFileSync(directory+'text.js','utf8')+';dictionary')
const catalog=JSON.parse(fs.readFileSync('app/piece/catalog.json','utf8'))
const clean=t=>t.replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&nbsp;',' ').trim()
for(const [lang,v] of Object.entries(catalog)){
 store['connect-'+lang]={intro:{label:'Introduction',original:dictionary[lang][0][4],limit:1000}}
 for(const name of ['home','books','architect','universe','media','writings']){
  const key=name+'-'+lang,fields=store[key]={},suffix=lang==='en'?'':'-'+lang
  const path=directory+(name==='home'?(lang==='en'?'index':lang):name+suffix)+'.html'
  let page=fs.readFileSync(path,'utf8'),counter=0
  page=page.replace(/<main>[\s\S]*?<\/main>/,main=>main.replace(/<(h[123]|p|blockquote)([^>]*)>((?:(?:<br\s*\/?>)|[^<])+)<\/\1>/gi,(tag,type,attrs,body)=>{
   if(name==='writings'&&type!=='h1'||name==='home'&&type==='h1'||/role=|hidden|aria-live/.test(attrs)||!clean(body))return tag
   const id=attrs.match(/data-ks-copy="([\w-]+)"/)?.[1]||'field'+counter
   if(fields[id])throw Error('Duplicate copy id '+key)
   const heading=type.startsWith('h')
   fields[id]={label:(heading?'Heading':type==='blockquote'?'Quote':'Paragraph')+' '+(++counter),original:clean(body),limit:Math.max(clean(body).length,heading?160:2500)}
   return attrs.includes('data-ks-copy')?tag:'<'+type+attrs+' data-ks-copy="'+id+'">'+body+'</'+type+'>'
  }))
  if(name==='writings'){
   for(const item of v.entries){
    fields[item.id+'Title']={label:item.title+' · Title',original:clean(item.title),limit:180}
    fields[item.id+'Body']={label:item.title+' · Passage',original:clean(item.html.replace(/<a .*/s,'').replaceAll('</p>','\n\n')),limit:12000}
    fields[item.id+'Appeal']={label:item.title+' · Sharing message',original:item.invitation||v.l[13],limit:220}
   }
  }
  if(!page.includes('site-copy.js'))page=page.replace('</main>','</main><script defer src="/site-copy.js" data-page="'+name+'"></script>')
  fs.writeFileSync(path,page)
 }
}
fs.writeFileSync('app/api/site-copy.json',JSON.stringify(store))
