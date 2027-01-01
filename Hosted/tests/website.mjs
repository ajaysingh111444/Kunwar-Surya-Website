// Run with node tests/website.mjs. Static contract checks only, no network or database.
// Markup parsing targets this project's flat, generated files. Use a browser for
// computed visibility, behavior, translation quality and assistive technology tests.
import {readFileSync, readdirSync, statSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Script} from 'node:vm'

const root = fileURLToPath(new URL('../public/', import.meta.url))
const locales = 'en es hi fr de it pt ar zh ja ko ru tr bn id'.split(' ')
const sections = ['home', 'writings', 'architect', 'books', 'universe', 'media']
function filename(section, lang) {
  if (section === 'home') return (lang === 'en' ? 'index' : lang) + '.html'
  return section + (lang === 'en' ? '' : '-' + lang) + '.html'
}
const issues = {fail:new Map(), warn:new Map()}
let checks = 0
function check(ok, where, message, level='fail') {
  checks++
  if (!ok) {
    const group = issues[level]
    if (!group.has(message)) group.set(message, new Set())
    group.get(message).add(where)
  }
}
const warn = (ok, where, message) => check(ok, where, message, 'warn')
const files = new Set(readdirSync(root, {recursive:true,encoding:'utf8'}).map(f=>f.replaceAll('\\','/')))
function read(f) {
  check(files.has(f),f,'Missing file')
  return files.has(f) ? readFileSync(join(root,f),'utf8') : ''
}
const pages = new Map([...files].filter(f=>f.endsWith('.html')).map(f=>[f,read(f)]))
const scripts = new Map([...files].filter(f=>f.endsWith('.js')).map(f=>[f,read(f)]))
const syntax = (code,where) => {
  try { new Script(code, {filename:where}); check(true) }
  catch(e) {check(false,where,'Script parse error: '+e.message)}
}
for (const [name,code] of scripts) syntax(code,name)
const cinema = scripts.get('cinema.js')||''
const connect = scripts.get('connect.js')||''
function table(text, variable, file) {
  const line = text.split('\n').find(l=>l.startsWith('const '+variable+'='))
  try { return JSON.parse(line.slice(line.indexOf('=')+1).replace(/;\s*$/, '')) }
  catch {check(false,file,'Unreadable '+variable+' locale table'); return {}}
}
const words = table(cinema,'words','cinema.js')
const dictionary = table(scripts.get('text.js')||'','dictionary','text.js')
const labels = scripts.get('common.js')||''
function attrs(tag) {
  return Object.fromEntries(Array.from(tag.matchAll(/\s([a-z][\w:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/gi),
      ([,key,a,b,c])=>[key.toLowerCase(),a??b??c??'']))
}
function tags(html, tag) {
  return Array.from(html.matchAll(new RegExp('<(?:'+tag+')\\b(?:"[^"]*"|\'[^\']*\'|[^>\'"])*>', 'gi')),m=>attrs(m[0]))
}
const ids = new Map()
const markup = new Map()
for (const [file,html] of pages) {
  const clean = html.replace(/<!--[\s\S]*?-->/g,'').replace(/(<script\b[^>]*>)([\s\S]*?)<\/script>/gi,(_,opening,body)=>{
    if(body.trim() && !opening.includes('application/'))syntax(body,file)
    return opening+'</script>'
  })
  markup.set(file,clean)
  const idsHere=tags(clean,'[a-z][a-z0-9-]*').map(t=>t.id).filter(Boolean)
  ids.set(file,new Set(idsHere))
  check(idsHere.length===ids.get(file).size,file,'Duplicate element IDs')
}
const base = 'https://audit.invalid/'
const external = new Set()
const local = new Set()
const scriptRoutes = new Set()
function fragmentOK(file,hash,element) {
  if(ids.get(file)?.has(hash)) return true
  if(file==='office.html'&&['inbox','studio'].includes(hash))return scripts.get('office.js')?.includes(hash+':[')&&scripts.get('office.js')?.includes('location.hash')
  if(file==='connect.html' && ['professional','press','letter','share'].includes(hash)) return connect.includes('#'+hash)
  if(file.startsWith('media')&&hash==='request')return scripts.get('media.js')?.includes('#request')
  if(!markup.get(file)?.includes('reading.js'))return false
  if(hash==='preface')return element.onclick?.includes('read(3)')||scripts.get('reading.js')?.includes('#preface')
  return /^sample[0-3]$/.test(hash)&&scripts.get('reading.js')?.includes('#sample')
}
function ref(file,value,element={}) {
  if(!value || value.startsWith('data:')) return
  try {
    const target=new URL(value.replaceAll('&amp;','&'),base+file)
    if(target.origin!=='https://audit.invalid'){
      check(['https:','mailto:','tel:'].includes(target.protocol),file,'Unexpected link scheme '+target.protocol)
      external.add(target.href);return
    }
    const path=decodeURIComponent(target.pathname.slice(1))||'index.html'
    local.add(path)
    check(files.has(path),file,'Missing reference '+path)
    if (target.hash) {
      const id=decodeURIComponent(target.hash.slice(1))
      if(!ids.get(path)?.has(id))scriptRoutes.add(path+'#'+id)
      check(fragmentOK(path,id,element),file,'Unknown fragment '+path+'#'+id)
    }
  } catch {check(false,file,'Unparseable link '+value)}
}
for (const css of [...files].filter(f=>f.endsWith('.css'))) {
  for(const m of read(css).matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g))ref(css,m[1])
}
for(const [file,html] of markup){
  const meta=tags(html,'meta')
  check(/<title>[^<]+<\/title>/i.test(html),file,'Missing page title')
  check(meta.some(m=>m.charset?.toLowerCase()==='utf-8'),file,'Missing UTF-8')
  check(meta.some(m=>m.name==='viewport'&&m.content?.includes('device-width')),file,'Missing mobile viewport')
  if(['office.html','owner-review.html','newsletter.html'].includes(file))check(meta.some(m=>m.name==='robots'&&m.content?.includes('noindex')),file,'Office should be noindex')
  else {
    warn(meta.some(m=>m.name==='description'&&m.content?.trim()),file,'No static meta description')
    warn(tags(html,'link').some(t=>t.rel==='canonical'&&t.href),file,'No static canonical link')
    if(file!=='connect.html')warn(locales.every(l=>tags(html,'link').some(t=>t.hreflang===l&&t.href)),file,'No full set of alternate language links')
  }
  for(const t of tags(html,'a|link|script|img|source|video|audio|use|iframe|track')) {
    for(const attr of ['src','href','poster'])ref(file,t[attr],t)
  }
  for(const t of tags(html,'img'))check('alt' in t,file,'Image without alt attribute')
  check(tags(html,'main').length===1,file,'Missing or duplicate main landmark')
  if(file!=='connect.html')check(tags(html,'h1').length===1,file,'Missing or duplicate h1')
  for(const t of tags(html,'button|select|input')) {
    if(t['aria-controls'])for(const id of t['aria-controls'].split(/\s+/))check(ids.get(file).has(id),file,'Missing controlled element '+id)
  }
}
for (const lang of locales) {
  const d=dictionary[lang]
  check(d?.length===6 && d[0]?.[0]===lang && d[5] && [44,16,12,26,17].every((min,i)=>Array.isArray(d[i]) && d[i].length>=min && d[i].every(v=>typeof v==='string' && v.trim())),lang,'Missing Connect translation')
  const edition=labels.match(new RegExp('^\\s*'+lang+':"([^"]+)"','m'))?.[1].split('|')
  check(edition?.length>=8&&edition.every(Boolean),lang,'Missing Studio/reader labels')
  check([7,8,9,10,11,16,17,18,22].every(i=>words[lang]?.[i]?.trim()),lang,'Missing cinema captions or control labels')
  for(const section of sections) {
    const file=filename(section,lang), html=markup.get(file)||''
    check(pages.has(file),file,'Missing localized page')
    const doc=tags(html,'html')[0]
    check(doc?.lang===lang,file,'Language mismatch')
    if(lang==='ar')check(doc?.dir==='rtl',file,'Missing Arabic RTL')
    const header=html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i)?.[1]||''
    const options=tags(header,'option')
    check(options.length===15 && locales.every(l=>options.some(o=>o.value===l)),file,'Incomplete language menu')
    check(options.some(o=>o.value===lang&&'selected' in o),file,'Current language not selected')
    check(tags(header,'select').some(t=>t['aria-label']||t['aria-labelledby']),file,'Language control lacks label')
    const raw=pages.get(file)?.match(/const routes\s*=\s*(\{[^;]+?\});/)?.[1]
    try {
      const routes=JSON.parse(raw)
      for(const l of locales)check(routes[l]===filename(section,l),file,'Bad language route to '+l)
    }catch{check(false,file,'Missing language route map')}
    const links=tags(header,'a').filter(a=>a.href&&URL.canParse(a.href,base+file)).map(a=>new URL(a.href,base+file))
    const paths=links.map(l=>l.pathname.slice(1))
    for(const s of sections)check(paths.includes(filename(s,lang)),file,'Missing localized header destination '+s)
    for(const h of ['#letter','#professional','#spread','#share'])check(links.some(l=>l.pathname==='/connect.html'&&l.hash===h&&l.searchParams.get('lang')===lang),file,'Missing localized Connect link '+h)
    check(paths.indexOf(filename('writings',lang))<paths.indexOf(filename('architect',lang)),file,'Writings should precede dropdowns')
    if(section==='home'){
      check(tags(html,'video').filter(t=>'muted' in t&&'playsinline' in t).length===2,file,'Missing inline cinema layers')
      check(tags(html,'button').filter(t=>t.class==='guardian').length===3&&html.includes('cinema.js'),file,'Missing cinematic controls')
    }
    if(section==='writings'){
      check(html.includes('lit-reader.js')&&html.indexOf('lit-reader.js')<html.indexOf('journal.js'),file,'Reader should initialise before the network feed')
      check(!html.includes('class="shelf"')&&!scripts.get('journal.js').includes("className='shelf'"),file,'Unexpected book display on reading page')
      check(pages.get(file).includes('Object.hasOwn(routes,explicit)'),file,'Missing explicit language selection')

      check(html.includes('journal.js')&&html.includes('common.js'),file,'Missing reader scripts')
      check(['origins','omen','guardians','preface'].every(id=>tags(html,'button').some(t=>t['data-key']===id)),file,'Missing passage')
    }
    if(['home','books'].includes(section))check(html.includes('9371395346')&&html.includes('B0G1P8VR9F'),file,'Missing India or US Amazon book link')
  }
}
for(const [f,src] of [['connect.html','connect.js'],['office.html','office.js']]){
  const html=markup.get(f)||''
  check(html.includes('text.js')&&html.includes('common.js')&&html.includes(src),f,'Missing runtime script')
}
for(const f of ['lit-reader.js','common.js','journal.js','connect.js','office.js','cinema.js'])check(files.has(f),f,'Required client module missing')
check(cinema.includes('prefers-reduced-motion')&&cinema.includes('aria-label'),'cinema.js','Missing motion preference or accessible names')
for (let i=0;i<6;i++) {
  const video='cinema/'+i+'.mp4'
  const poster=i===5?'sky.webp':'cinema/'+i+'.webp'
  const track='cinema/'+(i===5?1:i)+'.mp3'
  for(const f of [video,poster,track]){
    if(!files.has(f)){check(false,f,'Missing cinema asset');continue}
    const bytes=readFileSync(join(root,f))
    const ascii=(a,b)=>bytes.toString('ascii',a,b)
    const magic=f===video?ascii(4,8)==='ftyp'&&bytes.includes('moov')&&bytes.includes('mdat'):
      f===poster?ascii(0,4)==='RIFF'&&ascii(8,12)==='WEBP':ascii(0,3)==='ID3'||(bytes[0]===255&&(bytes[1]&224)===224)
    check(magic&&bytes.length>4096,f,'Unexpected cinema container')
    if(f===video)warn(statSync(join(root,f)).size<=8*1024*1024,f,'Video above 8 MiB, check mobile transfer')
  }
}
console.log('Static contract · '+locales.length+' locales × '+sections.length+' page families · '+pages.size+' HTML · '+scripts.size+' scripts')
console.log(local.size+' distinct local references · '+scriptRoutes.size+' dynamic fragment destinations · '+external.size+' external URLs (no network requests)')
for(const [level,group] of Object.entries(issues)){
  for(const [message,where] of group)console.log(level.toUpperCase(), message, '('+where.size+')', [...where].slice(0,4).join(', '))
}
console.log(checks+' checks · '+issues.fail.size+' failure groups · '+issues.warn.size+' warning groups')
if(issues.fail.size)process.exitCode=1
