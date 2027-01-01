// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsPtPage() {
  return (
    <html lang={"pt"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Escritos | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"Escritos | Kunwar Surya · Trechos selecionados de ZERO"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-pt.html"} />
        <link rel={"alternate"} hrefLang={"en"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings.html"} />
        <link rel={"alternate"} hrefLang={"es"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-es.html"} />
        <link rel={"alternate"} hrefLang={"hi"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-hi.html"} />
        <link rel={"alternate"} hrefLang={"fr"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-fr.html"} />
        <link rel={"alternate"} hrefLang={"de"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-de.html"} />
        <link rel={"alternate"} hrefLang={"pt"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-pt.html"} />
        <link rel={"alternate"} hrefLang={"it"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-it.html"} />
        <link rel={"alternate"} hrefLang={"ar"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ar.html"} />
        <link rel={"alternate"} hrefLang={"zh"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-zh.html"} />
        <link rel={"alternate"} hrefLang={"ja"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ja.html"} />
        <link rel={"alternate"} hrefLang={"ko"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ko.html"} />
        <link rel={"alternate"} hrefLang={"ru"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ru.html"} />
        <link rel={"alternate"} hrefLang={"tr"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-tr.html"} />
        <link rel={"alternate"} hrefLang={"bn"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-bn.html"} />
        <link rel={"alternate"} hrefLang={"id"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-id.html"} />
        <link rel={"alternate"} hrefLang={"x-default"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings.html"} />
        <meta property={"og:title"} content={"Escritos | Kunwar Surya"} />
        <meta property={"og:description"} content={"Escritos | Kunwar Surya · Trechos selecionados de ZERO"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-pt.html"} />
        <meta property={"og:type"} content={"website"} />
        
        <script dangerouslySetInnerHTML={{__html: "\nconst routes={\"en\": \"writings.html\", \"es\": \"writings-es.html\", \"hi\": \"writings-hi.html\", \"fr\": \"writings-fr.html\", \"de\": \"writings-de.html\", \"it\": \"writings-it.html\", \"pt\": \"writings-pt.html\", \"ar\": \"writings-ar.html\", \"zh\": \"writings-zh.html\", \"ja\": \"writings-ja.html\", \"ko\": \"writings-ko.html\", \"ru\": \"writings-ru.html\", \"tr\": \"writings-tr.html\", \"bn\": \"writings-bn.html\", \"id\": \"writings-id.html\"};\nfunction changeLanguage(l){try{localStorage.setItem('ks-language',l)}catch{}if(l!==document.documentElement.lang)location.replace(routes[l]+(l==='en'?'?lang=en':'')+location.hash)}\nconst explicit=new URLSearchParams(location.search).get('lang')\nif(explicit&&Object.hasOwn(routes,explicit)){\n if(explicit!==document.documentElement.lang)changeLanguage(explicit)\n}else if(document.documentElement.lang==='en'){\n let pref;try{pref=localStorage.getItem('ks-language')}catch{}\n const best=[pref,...(navigator.languages||[]).map(l=>l.split('-')[0])].find(l=>Object.hasOwn(routes,l));if(best&&best!=='en')location.replace(routes[best]+location.hash)\n}\n"}} />
        <link rel={"icon"} href={"silver.webp"} />
        <link rel={"stylesheet"} href={"layout.css"} />
        <link rel={"stylesheet"} href={"lit-page.css"} />
        <link rel={"stylesheet"} href={"lit-nav.css"} />
        <script defer={true} src={"layout.js"} />
        <link rel={"stylesheet"} href={"folio.css"} />
      </head>
      <body className={"archive"}>
        <link rel={"stylesheet"} href={"menus.css?v=84"} />
        <script defer={true} src={"menus.js"} />
        <header className={"siteHead"}>
          <a className={"brand"} href={"pt.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"pt.html#home"}>{"Início"}</a>
            <a aria-current={"page"} href={"writings-pt.html"}>{"Escritos"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Sobre mim"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"pt.html#author"}>{"Sobre mim"}</a>
                <a href={"architect-pt.html"}>{"O Arquiteto"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Livros"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-pt.html"}>{"Livros"}</a>
                <a href={"universe-pt.html"}>{"O universo de ZERO"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Imprensa"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-pt.html"}>{"Imprensa e encontros"}</a>
                <a href={"media-pt.html#coverage"}>{"Na imprensa"}</a>
                <a href={"media-pt.html#themes"}>{"Temas de palestras"}</a>
                <a href={"media-pt.html#press"}>{"Sala de imprensa"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Contato"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=pt"}>{"Contato"}</a>
                <a href={"connect.html?lang=pt#letter"}>{"Escrever uma carta"}</a>
                <a href={"connect.html?lang=pt#professional"}>{"Contato profissional"}</a>
                <a href={"connect.html?lang=pt#spread"}>{"Compartilhar"}</a>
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
              <span>{"Português ▾"}</span>
              <select aria-label={"Idioma"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"pt"}>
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
            <a className={"hshare"} href={"connect.html?lang=pt#share"} aria-label={"Compartilhar"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"pt.html#book"}>{"Comprar ZERO "}</a>
          </div>
          <button className={"menu"} aria-label={"Menu"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <section className={"hero"}>
            <div className={"wrap"}>
              <small>{"Kunwar Surya"}</small>
              <h1 data-ks-copy={"field0"}>{"Escritos"}</h1>
              <div className={"genre"}>{"Trechos selecionados de ZERO"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"Buscar textos"} placeholder={"Buscar textos"} />
              <select aria-label={"Todos os gêneros"} id={"kind"}>
                <option value={""}>{"Todos os gêneros"}</option>
                <option>{"Biografia"}</option>
                <option>{"Reflexões"}</option>
              </select>
              <select aria-label={"Todos os temas"} id={"theme"}>
                <option value={""}>{"Todos os temas"}</option>
                <option>{"Família"}</option>
                <option>{"Sonhos"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"Limpar filtros"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · Escritos"}</small>
                <button data-key={"origins"} data-form={"Biografia"} data-theme={"Família"}>
                  <small>{"Biografia · ZERO"}</small>
                  <strong>{"Origens"}</strong>
                </button>
                <button data-key={"omen"} data-form={"Biografia"} data-theme={"Família"}>
                  <small>{"Biografia · ZERO"}</small>
                  <strong>{"O presságio"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"Biografia"} data-theme={"Sonhos"}>
                  <small>{"Biografia · ZERO"}</small>
                  <strong>{"As guardiãs do ventre"}</strong>
                </button>
                <button data-key={"preface"} data-form={"Reflexões"} data-theme={"ZERO"}>
                  <small>{"Reflexões · ZERO"}</small>
                  <strong>{"Prefácio"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"Nenhum resultado"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"Modo diurno"} data-night={"Modo noturno"}>{"Modo noturno"}</button>
                  <button id={"share"} data-label={"Copiar link"} data-copied={"Copiado"}>{"Copiar link"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"Origens"}</h2>
                    <small>{"Capítulo 01 · Trecho em tradução preliminar"}</small>
                    <p>{"Nasci em uma família real em que a tradição, o legado e a honra eram o próprio ar que respirávamos. Bem no coração da aldeia, nossa mansão se erguia como uma sentinela do passado, testemunha de gerações da nossa família."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"Trecho completo em inglês"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"O presságio"}</h2>
                    <small>{"Capítulo 02 · Trecho em tradução preliminar"}</small>
                    <p>{"Antes mesmo de eu ser concebido, acontecimentos estranhos e inexplicáveis começaram a ocorrer ao redor dela, deixando-a confusa e profundamente assustada. Rumores correram pela aldeia. Velhas superstições se juntavam como nuvens escuras no horizonte."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"Trecho completo em inglês"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"As guardiãs do ventre"}</h2>
                    <small>{"Capítulo 03 · Trecho em tradução preliminar"}</small>
                    <p>{"Mas, perto da meia-noite, algo extraordinário inquietou minha mãe, Devika. Seu sono ficou mais profundo e, no silêncio da noite, um sonho a visitou. Um presságio que moldaria o destino dela e o meu."}</p>
                    <p>{"… "}
                      <q>{"Vamos proteger você."}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"Trecho completo em inglês"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Prefácio"}</h2>
                    <small>{"ZERO · Volume I · Trecho em tradução preliminar"}</small>
                    <p>{"Quanto mais mergulhava em sua vida, mais percebia algo inquietante. Eu não estava escrevendo a história dele. Era a história dele que me reescrevia."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"Trecho completo em inglês"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← Anterior"}</button>
                  <button id={"next"}>{"Próximo →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-pt.html"}>{"Livros ↗"}</a>
          <a href={"universe-pt.html"}>{"O universo de ZERO ↗"}</a>
          <a href={"pt.html#connect"}>{"Contato ↗"}</a>
        </footer>
        <script src={"common.js"} />
        <script src={"folio-data.js"} />
        <script src={"folio.js"} />
        <script src={"lit-reader.js"} />
        <script src={"journal.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
