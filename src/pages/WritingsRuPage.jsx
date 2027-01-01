// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsRuPage() {
  return (
    <html lang={"ru"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Тексты | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"Тексты | Kunwar Surya · Избранные отрывки из ZERO"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ru.html"} />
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
        <meta property={"og:title"} content={"Тексты | Kunwar Surya"} />
        <meta property={"og:description"} content={"Тексты | Kunwar Surya · Избранные отрывки из ZERO"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ru.html"} />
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
          <a className={"brand"} href={"ru.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"ru.html#home"}>{"Главная"}</a>
            <a aria-current={"page"} href={"writings-ru.html"}>{"Тексты"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Обо мне"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"ru.html#author"}>{"Обо мне"}</a>
                <a href={"architect-ru.html"}>{"Архитектор"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Книги"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-ru.html"}>{"Книги"}</a>
                <a href={"universe-ru.html"}>{"Вселенная ZERO"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Пресса"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-ru.html"}>{"Пресса и встречи"}</a>
                <a href={"media-ru.html#coverage"}>{"В прессе"}</a>
                <a href={"media-ru.html#themes"}>{"Темы выступлений"}</a>
                <a href={"media-ru.html#press"}>{"Для прессы"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Связь"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=ru"}>{"Связь"}</a>
                <a href={"connect.html?lang=ru#letter"}>{"Написать письмо"}</a>
                <a href={"connect.html?lang=ru#professional"}>{"Деловые запросы"}</a>
                <a href={"connect.html?lang=ru#spread"}>{"Поделиться"}</a>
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
              <span>{"Русский ▾"}</span>
              <select aria-label={"Язык"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"ru"}>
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
            <a className={"hshare"} href={"connect.html?lang=ru#share"} aria-label={"Поделиться"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"ru.html#book"}>{"Купить ZERO "}</a>
          </div>
          <button className={"menu"} aria-label={"Меню"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <section className={"hero"}>
            <div className={"wrap"}>
              <small>{"Kunwar Surya"}</small>
              <h1 data-ks-copy={"field0"}>{"Тексты"}</h1>
              <div className={"genre"}>{"Избранные отрывки из ZERO"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"Поиск по текстам"} placeholder={"Поиск по текстам"} />
              <select aria-label={"Все жанры"} id={"kind"}>
                <option value={""}>{"Все жанры"}</option>
                <option>{"Биография"}</option>
                <option>{"Размышления"}</option>
              </select>
              <select aria-label={"Все темы"} id={"theme"}>
                <option value={""}>{"Все темы"}</option>
                <option>{"Семья"}</option>
                <option>{"Сны"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"Сбросить фильтры"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · Тексты"}</small>
                <button data-key={"origins"} data-form={"Биография"} data-theme={"Семья"}>
                  <small>{"Биография · ZERO"}</small>
                  <strong>{"Истоки"}</strong>
                </button>
                <button data-key={"omen"} data-form={"Биография"} data-theme={"Семья"}>
                  <small>{"Биография · ZERO"}</small>
                  <strong>{"Предзнаменование"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"Биография"} data-theme={"Сны"}>
                  <small>{"Биография · ZERO"}</small>
                  <strong>{"Хранительницы чрева"}</strong>
                </button>
                <button data-key={"preface"} data-form={"Размышления"} data-theme={"ZERO"}>
                  <small>{"Размышления · ZERO"}</small>
                  <strong>{"Предисловие"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"Ничего не найдено"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"Дневной режим"} data-night={"Ночной режим"}>{"Ночной режим"}</button>
                  <button id={"share"} data-label={"Копировать ссылку"} data-copied={"Скопировано"}>{"Копировать ссылку"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"Истоки"}</h2>
                    <small>{"Глава 01 · Отрывок · черновой перевод"}</small>
                    <p>{"Я родился в царской семье, где традиции, наследие и честь были самим воздухом, которым мы дышали. В самом сердце деревни, словно страж прошлого, стоял наш особняк, свидетель жизни многих поколений нашей семьи."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"Весь отрывок на английском"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Предзнаменование"}</h2>
                    <small>{"Глава 02 · Отрывок · черновой перевод"}</small>
                    <p>{"Ещё до моего зачатия вокруг матери начали происходить странные и необъяснимые вещи. Она растерялась и была глубоко напугана. По деревне поползли слухи. Старые суеверия сгущались, словно тучи на горизонте."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"Весь отрывок на английском"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Хранительницы чрева"}</h2>
                    <small>{"Глава 03 · Отрывок · черновой перевод"}</small>
                    <p>{"Но ближе к полуночи что-то необыкновенное потревожило мою мать Девику. Она погрузилась в ещё более глубокий сон, и в ночной тишине ей явилось видение, предвестие её и моей судьбы."}</p>
                    <p>{"… "}
                      <q>{"Мы защитим тебя."}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"Весь отрывок на английском"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"Предисловие"}</h2>
                    <small>{"ZERO · Том I · Отрывок · черновой перевод"}</small>
                    <p>{"Чем глубже я погружался в его жизнь, тем яснее осознавал нечто тревожное. Не я писал его историю. Его история переписывала меня."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"Весь отрывок на английском"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← Назад"}</button>
                  <button id={"next"}>{"Далее →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-ru.html"}>{"Книги ↗"}</a>
          <a href={"universe-ru.html"}>{"Вселенная ZERO ↗"}</a>
          <a href={"ru.html#connect"}>{"Связь ↗"}</a>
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
