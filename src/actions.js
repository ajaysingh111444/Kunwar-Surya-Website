// Map those controls that were originally inline HTML listeners. Never evaluate strings.
for(const element of document.querySelectorAll('[data-ks-onchange]')){
  element.addEventListener('change',()=>changeLanguage(element.value))
}
for(const element of document.querySelectorAll('[data-ks-onclick]')){
  const action=element.dataset.ksOnclick
  element.addEventListener('click',event=>{
    if(action.includes('close()'))return element.closest('dialog')?.close()
    const match=action.match(/read\(([0-3])\)/)
    if(match){event.preventDefault();read(+match[1])}
  })
}
