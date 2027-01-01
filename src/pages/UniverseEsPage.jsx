// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function UniverseEsPage() {
  return (
    <html lang={"es"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"El universo de ZERO | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"Rana crece en una casa donde todos cuentan historias sobre él. Algunas empiezan antes de que naciera. ¿Cuáles creerá?"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-es.html"} />
        <link rel={"alternate"} hrefLang={"en"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe.html"} />
        <link rel={"alternate"} hrefLang={"es"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-es.html"} />
        <link rel={"alternate"} hrefLang={"hi"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-hi.html"} />
        <link rel={"alternate"} hrefLang={"fr"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-fr.html"} />
        <link rel={"alternate"} hrefLang={"de"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-de.html"} />
        <link rel={"alternate"} hrefLang={"pt"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-pt.html"} />
        <link rel={"alternate"} hrefLang={"it"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-it.html"} />
        <link rel={"alternate"} hrefLang={"ar"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ar.html"} />
        <link rel={"alternate"} hrefLang={"zh"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-zh.html"} />
        <link rel={"alternate"} hrefLang={"ja"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ja.html"} />
        <link rel={"alternate"} hrefLang={"ko"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ko.html"} />
        <link rel={"alternate"} hrefLang={"ru"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ru.html"} />
        <link rel={"alternate"} hrefLang={"tr"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-tr.html"} />
        <link rel={"alternate"} hrefLang={"bn"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-bn.html"} />
        <link rel={"alternate"} hrefLang={"id"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-id.html"} />
        <link rel={"alternate"} hrefLang={"x-default"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe.html"} />
        <meta property={"og:title"} content={"El universo de ZERO | Kunwar Surya"} />
        <meta property={"og:description"} content={"Rana crece en una casa donde todos cuentan historias sobre él. Algunas empiezan antes de que naciera. ¿Cuáles creerá?"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-es.html"} />
        <meta property={"og:type"} content={"website"} />
        
        <script dangerouslySetInnerHTML={{__html: "\nconst routes={\"en\": \"universe.html\", \"es\": \"universe-es.html\", \"fr\": \"universe-fr.html\", \"de\": \"universe-de.html\", \"it\": \"universe-it.html\", \"pt\": \"universe-pt.html\", \"hi\": \"universe-hi.html\", \"bn\": \"universe-bn.html\", \"ar\": \"universe-ar.html\", \"zh\": \"universe-zh.html\", \"ja\": \"universe-ja.html\", \"ko\": \"universe-ko.html\", \"ru\": \"universe-ru.html\", \"tr\": \"universe-tr.html\", \"id\": \"universe-id.html\"};\nfunction changeLanguage(l){try{localStorage.setItem('ks-language',l)}catch{}if(l!==document.documentElement.lang)location.replace(routes[l]+(l==='en'?'?lang=en':'')+location.hash)}\nif(document.documentElement.lang==='en'&&new URLSearchParams(location.search).get('lang')!=='en'){let pref;try{pref=localStorage.getItem('ks-language')}catch{}const best=[pref,...navigator.languages.map(l=>l.split('-')[0])].find(l=>Object.hasOwn(routes,l));if(best&&best!=='en')location.replace(routes[best]+location.hash)}\n"}} />
        <link rel={"icon"} href={"silver.webp"} />
        <link rel={"stylesheet"} href={"universe.css"} />
        <link rel={"stylesheet"} href={"layout.css"} />
        <script defer={true} src={"layout.js"} />
      </head>
      <body className={"realm"}>
        <link rel={"stylesheet"} href={"lit-nav.css"} />
        <link rel={"stylesheet"} href={"menus.css?v=84"} />
        <script defer={true} src={"menus.js"} />
        <header className={"siteHead"}>
          <a className={"brand"} href={"es.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"es.html#home"}>{"Inicio"}</a>
            <a href={"writings-es.html"}>{"Escritos"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Sobre mí"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"es.html#author"}>{"Sobre mí"}</a>
                <a href={"architect-es.html"}>{"El Arquitecto"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Libros"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-es.html"}>{"Libros"}</a>
                <a aria-current={"page"} href={"universe-es.html"}>{"El universo de ZERO"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Prensa"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-es.html"}>{"Prensa y encuentros"}</a>
                <a href={"media-es.html#coverage"}>{"En los medios"}</a>
                <a href={"media-es.html#themes"}>{"Temas de conferencias"}</a>
                <a href={"media-es.html#press"}>{"Sala de prensa"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Contacto"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=es"}>{"Contacto"}</a>
                <a href={"connect.html?lang=es#letter"}>{"Escribir una carta"}</a>
                <a href={"connect.html?lang=es#professional"}>{"Consultas profesionales"}</a>
                <a href={"connect.html?lang=es#spread"}>{"Compartir"}</a>
              </div>
            </div>
          </nav>
          <div className={"row"}>
            <label className={"hlang"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"12"} cy={"12"} r={"10"} />
                <ellipse cx={"12"} cy={"12"} rx={"4"} ry={"10"} />
                <path d={"M2 12h20"} />
              </svg>
              <span>{"Español ▾"}</span>
              <select aria-label={"Idioma"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"es"}>
                <option value={"en"}>{"English"}</option>
                <option value={"es"}>{"Español"}</option>
                <option value={"hi"}>{"हिन्दी"}</option>
                <option value={"fr"}>{"Français"}</option>
                <option value={"de"}>{"Deutsch"}</option>
                <option value={"pt"}>{"Português"}</option>
                <option value={"it"}>{"Italiano"}</option>
                <option value={"ar"}>{"العربية"}</option>
                <option value={"zh"}>{"简体中文"}</option>
                <option value={"ja"}>{"日本語"}</option>
                <option value={"ko"}>{"한국어"}</option>
                <option value={"ru"}>{"Русский"}</option>
                <option value={"tr"}>{"Türkçe"}</option>
                <option value={"bn"}>{"বাংলা"}</option>
                <option value={"id"}>{"Bahasa Indonesia"}</option>
              </select>
            </label>
            <a className={"hshare"} href={"connect.html?lang=es#share"} aria-label={"Compartir"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"es.html#book"}>{"Comprar ZERO "}</a>
          </div>
          <button className={"menu"} aria-label={"Menú"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <div className={"film"}>
            <video poster={"cinema/0.webp"} muted={true} playsInline={true} loop={true} preload={"none"} aria-hidden={"true"} />
          </div>
          <button className={"motion"} data-pause={"Pausa"} data-play={"Reproducir"}>{"Reproducir"}</button>
          <section>
            <small>{"Volumen I de IV · El comienzo"}</small>
            <h1>{"El universo de "}
              <i>{"ZERO"}</i>
            </h1>
            <nav>
              <button aria-pressed={"true"}>{"Rana"}</button>
              <button aria-pressed={"false"}>{"Devika"}</button>
              <button aria-pressed={"false"}>{"Las guardianas"}</button>
            </nav>
            <div aria-live={"polite"}>
              <article>
                <h3 data-ks-copy={"field0"}>{"El niño"}</h3>
                <p data-ks-copy={"field1"}>{"Rana crece en una casa donde todos cuentan historias sobre él. Algunas empiezan antes de que naciera. ¿Cuáles creerá?"}</p>
                <a href={"es.html#sample0"}>{"Orígenes ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field2"}>{"La madre"}</h3>
                <p data-ks-copy={"field3"}>{"Devika apenas tiene diecisiete años cuando Lalu aparece en el jardín. Su familia recordará sus palabras durante años."}</p>
                <a href={"es.html#sample1"}>{"El presagio ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field4"}>{"Las tres serpientes"}</h3>
                <p data-ks-copy={"field5"}>{"Tres visitantes prometen proteger a Devika y se transforman en serpientes. Al despertar, tanto la promesa como el miedo siguen vivos."}</p>
                <a href={"es.html#sample2"}>{"Las guardianas del vientre materno ↗"}</a>
              </article>
            </div>
            <a href={"#map"}>{"Explora los doce capítulos ↓"}</a>
          </section>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"universe"} />
        <section id={"map"} className={"map"}>
          <div>
            <small>{"Guía de capítulos"}</small>
            <h2>{"El comienzo"}</h2>
            <p>{"Elige un capítulo para descubrir cómo empieza. Los tres primeros incluyen fragmentos."}</p>
            <a href={"es.html#sample3"}>{"Prefacio ↗"}</a>
          </div>
          <div>
            <details name={"ch"}>
              <summary>
                <small>{"01"}</small>{"Orígenes"}
              </summary>
              <div>{"Un camino bordea el arroyo junto a la mansión familiar. Rana nos muestra el mundo que heredó. "}
                <a href={"es.html#sample0"}>{"Leer un fragmento ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"02"}</small>{"El presagio"}
              </summary>
              <div>{"Una tarde en el jardín inquieta a Devika. El pueblo tiene su propia explicación. "}
                <a href={"es.html#sample1"}>{"Leer un fragmento ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"03"}</small>{"Las guardianas del vientre materno"}
              </summary>
              <div>{"A medianoche, tres seres visitan a Devika en sueños. ¿Qué la llevaría a confiar en ellos? "}
                <a href={"es.html#sample2"}>{"Leer un fragmento ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"04"}</small>{"Primer aliento, primera lucha"}
              </summary>
              <div>{"Una tarde fría de octubre, a la luz de las velas, la familia espera que un niño respire. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"05"}</small>{"Sombras del destino"}
              </summary>
              <div>{"La noticia de la admisión agita la casa. ¿Qué se llevará Rana al partir? "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"06"}</small>{"Un nuevo comienzo"}
              </summary>
              <div>{"Bajo el agua fría, una pregunta persigue a Rana. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"07"}</small>{"Serpientes entre las sombras"}
              </summary>
              <div>{"Su madre soñaba con serpientes. Ahora Rana también despierta con esa imagen. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"08"}</small>{"Un regalo de amor y arte"}
              </summary>
              <div>{"A los doce años, Rana descubre cómo un anhelo puede cambiar el ánimo de toda una casa. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"09"}</small>{"Milagro e infierno"}
              </summary>
              <div>{"La tía Damayanti desea un hijo. Rana recuerda su pasado. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"10"}</small>{"Corazones que se abren"}
              </summary>
              <div>{"Tras una noche de visiones, Rana despierta pensando en alguien. ¿Dónde la buscará? "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"11"}</small>{"La maldición"}
              </summary>
              <div>{"Una voz familiar al teléfono interrumpe una tarde de mayo con Harleen. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"12"}</small>{"La caída"}
              </summary>
              <div>{"Rana despierta angustiado. Antes de que pueda ordenar sus ideas, entra su padre. "}</div>
            </details>
          </div>
        </section>
        <footer>
          <a href={"es.html#home"}>{"Inicio ↗"}</a>
          <a href={"books-es.html"}>{"Libros ↗"}</a>
          <a href={"es.html#author"}>{"Sobre mí ↗"}</a>
          <a href={"es.html#connect"}>{"Contacto ↗"}</a>
        </footer>
        <script src={"universe.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
