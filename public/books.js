const one=q=>document.querySelector(q),book=one('#cover'),front=book.src,back='back.webp',turn=one('#turn')
turn.onclick=()=>{const flip=book.src===front;book.src=flip?back:front;book.alt='ZERO · '+(flip?turn.dataset.back:turn.dataset.front);turn.textContent=(flip?turn.dataset.front:turn.dataset.back)+' ↻'}
const tabs=document.querySelectorAll('aside nav button'),texts=document.querySelectorAll('aside section>div>div')
tabs.forEach((b,i)=>b.onclick=()=>tabs.forEach((x,j)=>{x.setAttribute('aria-pressed',String(i===j));texts[j].hidden=i!==j}))
const dialog=one('dialog'),picker=one('dialog select')
function read(i){picker.selectedIndex=i;one('article').innerHTML='<small>'+chapters[i][0]+'</small><h2>'+chapters[i][1]+'</h2>'+chapters[i][2];if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
picker.onchange=()=>read(picker.selectedIndex)

one('.magnify').onclick=()=>one('.tome').click()
texts.forEach((panel,i)=>{panel.dataset.index='0'+(i+1)+'  /  03';tabs[i].addEventListener('click',()=>one('aside').dataset.scene=i)})
