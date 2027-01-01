// Older shared fragments still resolve to the corresponding standalone edition.
;(()=>{
 function open(){
  const id=location.hash.slice(1)
  if(/^(origins|omen|guardians|preface|p-[a-f0-9-]{36})$/.test(id))
    location.replace('/piece?id='+id+'&lang='+document.documentElement.lang)
 }
 open();addEventListener('hashchange',open)
})()
