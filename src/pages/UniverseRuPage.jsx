// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function UniverseRuPage() {
  return (
    <html lang={"ru"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Вселенная ZERO | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"В доме, где растёт Рана, у каждого есть история о нём. Некоторые начинаются ещё до его рождения. Каким он поверит?"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ru.html"} />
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
        <meta property={"og:title"} content={"Вселенная ZERO | Kunwar Surya"} />
        <meta property={"og:description"} content={"В доме, где растёт Рана, у каждого есть история о нём. Некоторые начинаются ещё до его рождения. Каким он поверит?"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ru.html"} />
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
          <a className={"brand"} href={"ru.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"ru.html#home"}>{"Главная"}</a>
            <a href={"writings-ru.html"}>{"Тексты"}</a>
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
                <a aria-current={"page"} href={"universe-ru.html"}>{"Вселенная ZERO"}</a>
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
          <div className={"film"}>
            <video poster={"cinema/0.webp"} muted={true} playsInline={true} loop={true} preload={"none"} aria-hidden={"true"} />
          </div>
          <button className={"motion"} data-pause={"Пауза"} data-play={"Смотреть"}>{"Смотреть"}</button>
          <section>
            <small>{"Том I из IV · Начало"}</small>
            <h1>{"Вселенная "}
              <i>{"ZERO"}</i>
            </h1>
            <nav>
              <button aria-pressed={"true"}>{"Рана"}</button>
              <button aria-pressed={"false"}>{"Девика"}</button>
              <button aria-pressed={"false"}>{"Хранительницы"}</button>
            </nav>
            <div aria-live={"polite"}>
              <article>
                <h3 data-ks-copy={"field0"}>{"Ребёнок"}</h3>
                <p data-ks-copy={"field1"}>{"В доме, где растёт Рана, у каждого есть история о нём. Некоторые начинаются ещё до его рождения. Каким он поверит?"}</p>
                <a href={"ru.html#sample0"}>{"Истоки ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field2"}>{"Мать"}</h3>
                <p data-ks-copy={"field3"}>{"Девике едва семнадцать, когда однажды днём в саду появляется Лалу. Его слова семья запомнит на долгие годы."}</p>
                <a href={"ru.html#sample1"}>{"Предзнаменование ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field4"}>{"Три змеи"}</h3>
                <p data-ks-copy={"field5"}>{"Трое гостей обещают Девике защиту и превращаются в змей. Когда она просыпается, обещание и страх одинаково реальны."}</p>
                <a href={"ru.html#sample2"}>{"Хранительницы чрева ↗"}</a>
              </article>
            </div>
            <a href={"#map"}>{"Все двенадцать глав ↓"}</a>
          </section>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"universe"} />
        <section id={"map"} className={"map"}>
          <div>
            <small>{"Путеводитель по главам"}</small>
            <h2>{"Начало"}</h2>
            <p>{"Выберите главу, чтобы узнать, как она начинается. К первым трём главам даны отрывки."}</p>
            <a href={"ru.html#sample3"}>{"Предисловие ↗"}</a>
          </div>
          <div>
            <details name={"ch"}>
              <summary>
                <small>{"01"}</small>{"Истоки"}
              </summary>
              <div>{"У родового дома вдоль ручья вьётся дорога. Рана рассказывает о мире, который он унаследовал. "}
                <a href={"ru.html#sample0"}>{"Читать отрывок ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"02"}</small>{"Предзнаменование"}
              </summary>
              <div>{"После встречи в саду Девике неспокойно. В деревне этому есть своё объяснение. "}
                <a href={"ru.html#sample1"}>{"Читать отрывок ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"03"}</small>{"Хранительницы чрева"}
              </summary>
              <div>{"В полночь Девика видит во сне троих гостей. Можно ли им доверять? "}
                <a href={"ru.html#sample2"}>{"Читать отрывок ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"04"}</small>{"Первый вдох, первая борьба"}
              </summary>
              <div>{"Холодным октябрьским днём при свете свечей семья ждёт первого вдоха ребёнка. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"05"}</small>{"Тени судьбы"}
              </summary>
              <div>{"Весть о зачислении взбудоражила весь дом. Что Рана возьмёт с собой? "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"06"}</small>{"Новое начало"}
              </summary>
              <div>{"Даже под холодным душем один вопрос не даёт Ране покоя. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"07"}</small>{"Змеи в тени"}
              </summary>
              <div>{"Его матери снились змеи. Теперь и Рана просыпается с тем же видением. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"08"}</small>{"Дар любви и искусства"}
              </summary>
              <div>{"В двенадцать лет Рана замечает, как желание одного человека меняет настроение всей семьи. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"09"}</small>{"Чудо и ад"}
              </summary>
              <div>{"Тётя Дамаянти мечтает о ребёнке. Рана вспоминает прошлое. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"10"}</small>{"Сердца открываются"}
              </summary>
              <div>{"После ночи видений Рана думает о девушке. Где её искать? "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"11"}</small>{"Проклятие"}
              </summary>
              <div>{"Майский день с Харлин прерывает звонок. В трубке знакомый голос. "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"12"}</small>{"Падение"}
              </summary>
              <div>{"Рана просыпается в тревоге. Прежде чем он успевает собраться с мыслями, входит отец. "}</div>
            </details>
          </div>
        </section>
        <footer>
          <a href={"ru.html#home"}>{"Главная ↗"}</a>
          <a href={"books-ru.html"}>{"Книги ↗"}</a>
          <a href={"ru.html#author"}>{"Обо мне ↗"}</a>
          <a href={"ru.html#connect"}>{"Связь ↗"}</a>
        </footer>
        <script src={"universe.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
