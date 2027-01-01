// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsDePage() {
  return (
    <html lang={"de"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Texte | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"Texte | Kunwar Surya · Ausgewählte Auszüge aus ZERO"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-de.html"} />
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
        <meta property={"og:title"} content={"Texte | Kunwar Surya"} />
        <meta property={"og:description"} content={"Texte | Kunwar Surya · Ausgewählte Auszüge aus ZERO"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-de.html"} />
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
          <a className={"brand"} href={"de.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"de.html#home"}>{"Start"}</a>
            <a aria-current={"page"} href={"writings-de.html"}>{"Texte"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Über mich"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"de.html#author"}>{"Über mich"}</a>
                <a href={"architect-de.html"}>{"Der Architekt"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Bücher"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-de.html"}>{"Bücher"}</a>
                <a href={"universe-de.html"}>{"Das ZERO-Universum"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Medien"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-de.html"}>{"Medien und Auftritte"}</a>
                <a href={"media-de.html#coverage"}>{"Im Gespräch"}</a>
                <a href={"media-de.html#themes"}>{"Vortragsthemen"}</a>
                <a href={"media-de.html#press"}>{"Pressebereich"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Kontakt"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=de"}>{"Kontakt"}</a>
                <a href={"connect.html?lang=de#letter"}>{"Brief schreiben"}</a>
                <a href={"connect.html?lang=de#professional"}>{"Berufliche Anfragen"}</a>
                <a href={"connect.html?lang=de#spread"}>{"Teilen"}</a>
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
              <span>{"Deutsch ▾"}</span>
              <select aria-label={"Sprache"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"de"}>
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
            <a className={"hshare"} href={"connect.html?lang=de#share"} aria-label={"Teilen"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"de.html#book"}>{"ZERO kaufen "}</a>
          </div>
          <button className={"menu"} aria-label={"Menü"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <section className={"hero"}>
            <div className={"wrap"}>
              <small>{"Kunwar Surya"}</small>
              <h1 data-ks-copy={"field0"}>{"Texte"}</h1>
              <div className={"genre"}>{"Ausgewählte Auszüge aus ZERO"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"Texte suchen"} placeholder={"Texte suchen"} />
              <select aria-label={"Alle Gattungen"} id={"kind"}>
                <option value={""}>{"Alle Gattungen"}</option>
                <option>{"Biografie"}</option>
                <option>{"Gedanken"}</option>
              </select>
              <select aria-label={"Alle Themen"} id={"theme"}>
                <option value={""}>{"Alle Themen"}</option>
                <option>{"Familie"}</option>
                <option>{"Träume"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"Filter löschen"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · Texte"}</small>
                <button data-key={"origins"} data-form={"Biografie"} data-theme={"Familie"}>
                  <small>{"Biografie · ZERO"}</small>
                  <strong>{"Ursprünge"}</strong>
                </button>
                <button data-key={"omen"} data-form={"Biografie"} data-theme={"Familie"}>
                  <small>{"Biografie · ZERO"}</small>
                  <strong>{"Das Omen"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"Biografie"} data-theme={"Träume"}>
                  <small>{"Biografie · ZERO"}</small>
                  <strong>{"Die Hüterinnen des Mutterleibs"}</strong>
                </button>
                <button data-key={"preface"} data-form={"Gedanken"} data-theme={"ZERO"}>
                  <small>{"Gedanken · ZERO"}</small>
                  <strong>{"Vorwort"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"Keine Treffer"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"Tagmodus"} data-night={"Nachtmodus"}>{"Nachtmodus"}</button>
                  <button id={"share"} data-label={"Link kopieren"} data-copied={"Kopiert"}>{"Link kopieren"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"Ursprünge"}</h2>
                    <small>{"Kapitel 01 · Auszug · vorläufige Übersetzung"}</small>
                    <p>{"Ich wurde in eine königliche Familie hineingeboren. Tradition, Erbe und Ehre waren für uns wie die Luft zum Atmen. Mitten im Dorf stand unser Herrenhaus wie ein Wächter der Vergangenheit, ein Zeugnis vieler Generationen."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"Ganze Leseprobe auf Englisch"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Das Omen"}</h2>
                    <small>{"Kapitel 02 · Auszug · vorläufige Übersetzung"}</small>
                    <p>{"Schon vor meiner Zeugung ereigneten sich um sie herum seltsame, unerklärliche Dinge, die sie verwirrten und zutiefst ängstigten. Im Dorf begann ein Raunen. Alter Aberglaube zog wie dunkle Wolken am Horizont auf."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"Ganze Leseprobe auf Englisch"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Die Hüterinnen des Mutterleibs"}</h2>
                    <small>{"Kapitel 03 · Auszug · vorläufige Übersetzung"}</small>
                    <p>{"Doch gegen Mitternacht regte sich in meiner Mutter Devika etwas völlig Ungewöhnliches. Ihr Schlaf wurde tiefer, und in der Stille der Nacht suchte sie ein Traum heim. Ein Vorzeichen, das ihr Schicksal und meines prägen sollte."}</p>
                    <p>{"… "}
                      <q>{"Wir werden dich beschützen."}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"Ganze Leseprobe auf Englisch"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Vorwort"}</h2>
                    <small>{"ZERO · Band I · Auszug · vorläufige Übersetzung"}</small>
                    <p>{"Je tiefer ich in sein Leben eintauchte, desto deutlicher wurde mir etwas Beunruhigendes. Ich schrieb nicht seine Geschichte. Seine Geschichte schrieb mich neu."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"Ganze Leseprobe auf Englisch"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← Zurück"}</button>
                  <button id={"next"}>{"Weiter →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-de.html"}>{"Bücher ↗"}</a>
          <a href={"universe-de.html"}>{"Das ZERO-Universum ↗"}</a>
          <a href={"de.html#connect"}>{"Kontakt ↗"}</a>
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
