export default function ConnectPage() {
  return (
    <html lang="en">
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>Connect | Kunwar Surya</title>
        
        <meta name="description" content="Connect with Kunwar Surya by email, Instagram or Facebook." />
        <meta property={"og:title"} content={"Books · Literary Works | Kunwar Surya"} />
        <meta property={"og:description"} content={"ZERO tells the life stories of hidden heroes. The people whose lives they changed remember them, even as the heroes themselves choose to remain anonymous."} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books.html"} />
        <meta property={"og:type"} content={"website"} />
        
        <link rel={"icon"} href={"silver.webp"} />
        <link rel={"stylesheet"} href={"books.css"} />
        <script dangerouslySetInnerHTML={{__html: "\nconst routes={\"en\": \"books.html\", \"es\": \"books-es.html\", \"fr\": \"books-fr.html\", \"de\": \"books-de.html\", \"it\": \"books-it.html\", \"pt\": \"books-pt.html\", \"hi\": \"books-hi.html\", \"bn\": \"books-bn.html\", \"ar\": \"books-ar.html\", \"zh\": \"books-zh.html\", \"ja\": \"books-ja.html\", \"ko\": \"books-ko.html\", \"ru\": \"books-ru.html\", \"tr\": \"books-tr.html\", \"id\": \"books-id.html\"};\nfunction changeLanguage(l){try{localStorage.setItem('ks-language',l)}catch{}if(l!==document.documentElement.lang)location.replace(routes[l]+(l==='en'?'?lang=en':'')+location.hash)}\nif(document.documentElement.lang==='en'&&new URLSearchParams(location.search).get('lang')!=='en'){let pref;try{pref=localStorage.getItem('ks-language')}catch{}const best=[pref,...navigator.languages.map(l=>l.split('-')[0])].find(l=>Object.hasOwn(routes,l));if(best&&best!=='en')location.replace(routes[best]+location.hash)}\n"}} />{"\n"}
        <link rel={"stylesheet"} href={"layout.css"} />
        <link rel={"stylesheet"} href={"studio.css"} />
        
      </head>
      <body className={"library"}>
        <link rel="stylesheet" href="lit-nav.css" />
        <link rel="stylesheet" href="menus.css?v=84" />
        <header className={"siteHead"}>
          <a className={"brand"} href={"index.html?lang=en#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"index.html?lang=en#home"}>{"Home"}</a>
            <a href={"writings.html"}>{"Writings"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"About"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"index.html?lang=en#author"}>{"About"}</a>
                <a href={"architect.html"}>{"The Architect"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Books"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books.html"}>{"Books"}</a>
                <a href={"universe.html"}>{"The ZERO Universe"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Media"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media.html"}>{"Media & Engagements"}</a>
                <a href={"media.html#coverage"}>{"Featured coverage"}</a>
                <a href={"media.html#themes"}>{"Speaking themes"}</a>
                <a href={"media.html#press"}>{"Press room"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Connect"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=en"}>{"Connect"}</a>
              </div>
            </div>
          </nav>
          <div className={"row"}>
            <a className={"hshare"} href={"connect.html?lang=en#share"} aria-label={"Share"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"index.html?lang=en#book"}>{"Buy ZERO "}</a>
          </div>
          <button className={"menu"} aria-label={"Menu"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main style={{display: 'block', textAlign: 'center', padding: '16vh 24px'}}>
          <div style={{maxWidth: 640, margin: '0 auto'}}>
          <h1>Connect</h1>
          <p>Some conversations begin with a question. Others begin with a sentence that stayed with you.</p>
          <p><a href="mailto:connect@kunwarsurya.com">connect@kunwarsurya.com ↗</a></p>
          <p><a href="https://www.instagram.com/kunwarsuryarana/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></p>
          <p><a href="https://www.facebook.com/share/1DzpQA5oqT/" target="_blank" rel="noopener noreferrer">Facebook ↗</a></p>
          </div>
        </main>
        <footer>{"© 2026 Kunwar Surya"}
          <a href={"#home"}>{"回到顶部 ↑"}</a>
        </footer>
        <script src="layout.js" defer />
        <script src="menus.js" defer />
        <script src="/actions.js" />
      </body>
    </html>
  )
}
