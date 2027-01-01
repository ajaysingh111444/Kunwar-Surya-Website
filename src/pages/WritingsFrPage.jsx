// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsFrPage() {
  return (
    <html lang={"fr"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Écrits | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"Écrits | Kunwar Surya · Extraits choisis de ZERO"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-fr.html"} />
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
        <meta property={"og:title"} content={"Écrits | Kunwar Surya"} />
        <meta property={"og:description"} content={"Écrits | Kunwar Surya · Extraits choisis de ZERO"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-fr.html"} />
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
          <a className={"brand"} href={"fr.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"fr.html#home"}>{"Accueil"}</a>
            <a aria-current={"page"} href={"writings-fr.html"}>{"Écrits"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"À propos"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"fr.html#author"}>{"À propos"}</a>
                <a href={"architect-fr.html"}>{"L’Architecte"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Livres"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-fr.html"}>{"Livres"}</a>
                <a href={"universe-fr.html"}>{"L’univers de ZERO"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Médias"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-fr.html"}>{"Médias et rencontres"}</a>
                <a href={"media-fr.html#coverage"}>{"Dans la presse"}</a>
                <a href={"media-fr.html#themes"}>{"Thèmes de conférences"}</a>
                <a href={"media-fr.html#press"}>{"Espace presse"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Contact"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=fr"}>{"Contact"}</a>
                <a href={"connect.html?lang=fr#letter"}>{"Écrire une lettre"}</a>
                <a href={"connect.html?lang=fr#professional"}>{"Demandes professionnelles"}</a>
                <a href={"connect.html?lang=fr#spread"}>{"Partager"}</a>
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
              <span>{"Français ▾"}</span>
              <select aria-label={"Langue"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"fr"}>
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
            <a className={"hshare"} href={"connect.html?lang=fr#share"} aria-label={"Partager"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"fr.html#book"}>{"Acheter ZERO "}</a>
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
              <h1 data-ks-copy={"field0"}>{"Écrits"}</h1>
              <div className={"genre"}>{"Extraits choisis de ZERO"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"Rechercher un texte"} placeholder={"Rechercher un texte"} />
              <select aria-label={"Tous les genres"} id={"kind"}>
                <option value={""}>{"Tous les genres"}</option>
                <option>{"Biographie"}</option>
                <option>{"Réflexions"}</option>
              </select>
              <select aria-label={"Tous les thèmes"} id={"theme"}>
                <option value={""}>{"Tous les thèmes"}</option>
                <option>{"Famille"}</option>
                <option>{"Rêves"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"Effacer les filtres"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · Écrits"}</small>
                <button data-key={"origins"} data-form={"Biographie"} data-theme={"Famille"}>
                  <small>{"Biographie · ZERO"}</small>
                  <strong>{"Origines"}</strong>
                </button>
                <button data-key={"omen"} data-form={"Biographie"} data-theme={"Famille"}>
                  <small>{"Biographie · ZERO"}</small>
                  <strong>{"Le présage"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"Biographie"} data-theme={"Rêves"}>
                  <small>{"Biographie · ZERO"}</small>
                  <strong>{"Les gardiennes du ventre maternel"}</strong>
                </button>
                <button data-key={"preface"} data-form={"Réflexions"} data-theme={"ZERO"}>
                  <small>{"Réflexions · ZERO"}</small>
                  <strong>{"Préface"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"Aucun résultat"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"Mode jour"} data-night={"Mode nuit"}>{"Mode nuit"}</button>
                  <button id={"share"} data-label={"Copier le lien"} data-copied={"Copié"}>{"Copier le lien"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"Origines"}</h2>
                    <small>{"Chapitre 01 · Extrait en traduction provisoire"}</small>
                    <p>{"Je suis né dans une famille royale où la tradition, l’héritage et l’honneur étaient l’air même que nous respirions. Au cœur du village, notre demeure montait la garde sur le passé, témoin de tant de générations."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"Extrait complet en anglais"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Le présage"}</h2>
                    <small>{"Chapitre 02 · Extrait en traduction provisoire"}</small>
                    <p>{"Avant même ma conception, des événements étranges et inexplicables commencèrent à se produire autour d’elle, la laissant perplexe et terrifiée. Des murmures parcouraient le village. De vieilles superstitions s’amoncelaient à l’horizon comme des nuages noirs."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"Extrait complet en anglais"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Les gardiennes du ventre maternel"}</h2>
                    <small>{"Chapitre 03 · Extrait en traduction provisoire"}</small>
                    <p>{"Mais à l’approche de minuit, quelque chose d’extraordinaire troubla ma mère, Devika. Son sommeil se fit plus profond et, dans le silence de la nuit, un rêve lui rendit visite. Ce présage allait façonner son destin et le mien."}</p>
                    <p>{"… "}
                      <q>{"Nous te protégerons."}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"Extrait complet en anglais"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Préface"}</h2>
                    <small>{"ZERO · Tome I · Extrait en traduction provisoire"}</small>
                    <p>{"Plus je plongeais dans sa vie, plus une vérité troublante s’imposait à moi. Je n’écrivais pas son histoire. C’était son histoire qui me réécrivait."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"Extrait complet en anglais"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← Précédent"}</button>
                  <button id={"next"}>{"Suivant →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-fr.html"}>{"Livres ↗"}</a>
          <a href={"universe-fr.html"}>{"L’univers de ZERO ↗"}</a>
          <a href={"fr.html#connect"}>{"Contact ↗"}</a>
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
