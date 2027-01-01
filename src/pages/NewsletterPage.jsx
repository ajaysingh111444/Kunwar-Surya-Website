// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function NewsletterPage() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <meta name={"robots"} content={"noindex"} />
        <meta name={"referrer"} content={"no-referrer"} />
        <title>{"Kunwar Surya"}</title>
        <link rel={"stylesheet"} href={"lit-page.css"} />
        <link rel={"stylesheet"} href={"folio.css"} />
      </head>{"\n"}
      <body>
        <main className={"ks-piece"}>
          <img src={"gold.webp"} width={"48"} alt={""} />
          <p>{"Kunwar Surya"}</p>
          <h1 />
          <div className={"tools"}>
            <button hidden={true} />
          </div>
          <p role={"status"} />
          <a />
        </main>{"\n"}
        <script src={"common.js"} />
        <script src={"folio-data.js"} />
        <script dangerouslySetInnerHTML={{__html: "\nconst code=new URLSearchParams(location.search).get('lang'),lang=Object.hasOwn(ksEditions,code)?code:'en'\ndocument.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'\nconst {l}=ksEditions[lang],button=document.querySelector('button'),statusEl=document.querySelector('[role=status]'),back=document.querySelector('a')\ndocument.querySelector('h1').textContent=l[4];back.textContent=l[1]+' ↗';back.href='/writings'+(lang==='en'?'':'-'+lang)+'?lang='+lang\nconst [mode,id,token]=location.hash.slice(1).split('/')\nif(['confirm','unsubscribe'].includes(mode)&&id&&token){\n button.hidden=false;button.textContent=l[mode==='confirm'?14:15]\n button.onclick=async()=>{button.disabled=true;try{await api('subscription',{mode,id,token});button.hidden=true;statusEl.textContent=l[16];history.replaceState(null,'',location.pathname+location.search)}catch(e){statusEl.textContent=e.status===410?readerNotices[lang][0]:l[9];button.disabled=false}}\n}else statusEl.textContent=readerNotices[lang][0]\n"}} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
