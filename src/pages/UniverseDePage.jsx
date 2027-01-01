// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function UniverseDePage() {
  return (
    <html lang={"de"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Das ZERO-Universum | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"In dem Haus, in dem Rana aufwächst, erzählt jeder eine Geschichte über ihn. Manche beginnen vor seiner Geburt. Welchen wird er glauben?"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-de.html"} />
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
        <meta property={"og:title"} content={"Das ZERO-Universum | Kunwar Surya"} />
        <meta property={"og:description"} content={"In dem Haus, in dem Rana aufwächst, erzählt jeder eine Geschichte über ihn. Manche beginnen vor seiner Geburt. Welchen wird er glauben?"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-de.html"} />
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
          <a className={"brand"} href={"de.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"de.html#home"}>{"Start"}</a>
            <a href={"writings-de.html"}>{"Texte"}</a>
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
                <a aria-current={"page"} href={"universe-de.html"}>{"Das ZERO-Universum"}</a>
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
          <div className={"film"}>
            <video poster={"cinema/0.webp"} muted={true} playsInline={true} loop={true} preload={"none"} aria-hidden={"true"} />
          </div>
          <button className={"motion"} data-pause={"Pause"} data-play={"Abspielen"}>{"Abspielen"}</button>
          <section>
            <small>{"Band I von IV · Der Anfang"}</small>
            <h1>{"Das "}
              <i>{"ZERO"}</i>{"-Universum"}
            </h1>
            <nav>
              <button aria-pressed={"true"}>{"Rana"}</button>
              <button aria-pressed={"false"}>{"Devika"}</button>
              <button aria-pressed={"false"}>{"Hüterinnen"}</button>
            </nav>
            <div aria-live={"polite"}>
              <article>
                <h3 data-ks-copy={"field0"}>{"Das Kind"}</h3>
                <p data-ks-copy={"field1"}>{"In dem Haus, in dem Rana aufwächst, erzählt jeder eine Geschichte über ihn. Manche beginnen vor seiner Geburt. Welchen wird er glauben?"}</p>
                <a href={"de.html#sample0"}>{"Ursprünge ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field2"}>{"Die Mutter"}</h3>
                <p data-ks-copy={"field3"}>{"Devika ist kaum siebzehn, als Lalu im Garten auftaucht. Seine Worte bleiben ihrer Familie jahrelang im Gedächtnis."}</p>
                <a href={"de.html#sample1"}>{"Das Omen ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field4"}>{"Die drei Schlangen"}</h3>
                <p data-ks-copy={"field5"}>{"Drei Besucher versprechen Devika Schutz und verwandeln sich in Schlangen. Beim Erwachen bleibt das Versprechen ebenso lebendig wie die Angst."}</p>
                <a href={"de.html#sample2"}>{"Die Hüterinnen des Mutterleibs ↗"}</a>
              </article>
            </div>
            <a href={"#map"}>{"Alle zwölf Kapitel entdecken ↓"}</a>
          </section>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"universe"} />
        <section id={"map"} className={"map"}>
          <div>
            <small>{"Kapitelübersicht"}</small>
            <h2>{"Der Anfang"}</h2>
            <p>{"Wähle ein Kapitel für einen Einblick in den Anfang. Die ersten drei enthalten Leseproben."}</p>
            <a href={"de.html#sample3"}>{"Vorwort ↗"}</a>
          </div>
          <div>
            <details name={"ch"}>
              <summary>
                <small>{"01"}</small>{"Ursprünge"}
              </summary>
              <div>{"Ein Weg führt am Bach entlang zum Anwesen der Familie. Rana zeigt uns sein Erbe. "}
                <a href={"de.html#sample0"}>{"Leseprobe lesen ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"02"}</small>{"Das Omen"}
              </summary>
              <div>{"Ein Nachmittag im Garten beunruhigt Devika. Das Dorf hat seine eigene Erklärung. "}
                <a href={"de.html#sample1"}>{"Leseprobe lesen ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"03"}</small>{"Die Hüterinnen des Mutterleibs"}
              </summary>
              <div>{"Um Mitternacht erscheinen Devika im Traum drei Wesen. Kann sie ihnen vertrauen? "}
                <a href={"de.html#sample2"}>{"Leseprobe lesen ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"04"}</small>{"Erster Atemzug, erster Kampf"}
              </summary>
              <div>{"An einem kalten Oktobernachmittag wartet die Familie bei Kerzenlicht auf den ersten Atemzug eines Kindes. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"05"}</small>{"Schatten des Schicksals"}
              </summary>
              <div>{"Die Nachricht von der Aufnahme versetzt das Haus in Aufregung. Was nimmt Rana mit? "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"06"}</small>{"Ein neuer Anfang"}
              </summary>
              <div>{"Unter dem kalten Wasser lässt eine Frage Rana nicht los. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"07"}</small>{"Schlangen im Schatten"}
              </summary>
              <div>{"Seine Mutter träumte von Schlangen. Jetzt wacht auch Rana mit diesem Bild auf. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"08"}</small>{"Ein Geschenk aus Liebe und Kunst"}
              </summary>
              <div>{"Mit zwölf erlebt Rana, wie ein Wunsch die Stimmung im ganzen Haus verändern kann. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"09"}</small>{"Wunder und Hölle"}
              </summary>
              <div>{"Tante Damayanti wünscht sich ein Kind. Rana denkt an die Vergangenheit. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"10"}</small>{"Herzen öffnen sich"}
              </summary>
              <div>{"Nach einer Nacht voller Visionen denkt Rana an ein Mädchen. Wo soll er suchen? "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"11"}</small>{"Der Fluch"}
              </summary>
              <div>{"Ein Anruf unterbricht einen Mainachmittag mit Harleen. Die Stimme ist vertraut. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"12"}</small>{"Der Fall"}
              </summary>
              <div>{"Rana erwacht voller Angst. Sein Vater tritt ein, bevor er sich sammeln kann. "}</div>
            </details>
          </div>
        </section>
        <footer>
          <a href={"de.html#home"}>{"Start ↗"}</a>
          <a href={"books-de.html"}>{"Bücher ↗"}</a>
          <a href={"de.html#author"}>{"Über mich ↗"}</a>
          <a href={"de.html#connect"}>{"Kontakt ↗"}</a>
        </footer>
        <script src={"universe.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
