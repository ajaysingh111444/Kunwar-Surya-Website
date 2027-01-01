// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function UniverseZhPage() {
  return (
    <html lang={"zh"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"ZERO 的世界 | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"在拉纳长大的家里，每个人都能讲一段关于他的故事。有些故事在他出生前就开始了。他会相信哪些？"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-zh.html"} />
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
        <meta property={"og:title"} content={"ZERO 的世界 | Kunwar Surya"} />
        <meta property={"og:description"} content={"在拉纳长大的家里，每个人都能讲一段关于他的故事。有些故事在他出生前就开始了。他会相信哪些？"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-zh.html"} />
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
          <a className={"brand"} href={"zh.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"zh.html#home"}>{"首页"}</a>
            <a href={"writings-zh.html"}>{"作品"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"关于我"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"zh.html#author"}>{"关于我"}</a>
                <a href={"architect-zh.html"}>{"架构师"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"图书"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-zh.html"}>{"图书"}</a>
                <a aria-current={"page"} href={"universe-zh.html"}>{"ZERO 的世界"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"媒体"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-zh.html"}>{"媒体 与交流"}</a>
                <a href={"media-zh.html#coverage"}>{"媒体报道"}</a>
                <a href={"media-zh.html#themes"}>{"演讲主题"}</a>
                <a href={"media-zh.html#press"}>{"媒体资料"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"联系"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=zh"}>{"联系"}</a>
                <a href={"connect.html?lang=zh#letter"}>{"写一封信"}</a>
                <a href={"connect.html?lang=zh#professional"}>{"工作咨询"}</a>
                <a href={"connect.html?lang=zh#spread"}>{"分享"}</a>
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
              <span>{"简体中文 ▾"}</span>
              <select aria-label={"语言"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"zh"}>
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
            <a className={"hshare"} href={"connect.html?lang=zh#share"} aria-label={"分享"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"zh.html#book"}>{"购买 ZERO "}</a>
          </div>
          <button className={"menu"} aria-label={"菜单"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <div className={"film"}>
            <video poster={"cinema/0.webp"} muted={true} playsInline={true} loop={true} preload={"none"} aria-hidden={"true"} />
          </div>
          <button className={"motion"} data-pause={"暂停"} data-play={"播放"}>{"播放"}</button>
          <section>
            <small>{"全四卷 · 第一卷 · 开端"}</small>
            <h1>
              <i>{"ZERO"}</i>{" 的世界"}
            </h1>
            <nav>
              <button aria-pressed={"true"}>{"拉纳"}</button>
              <button aria-pressed={"false"}>{"德维卡"}</button>
              <button aria-pressed={"false"}>{"守护者"}</button>
            </nav>
            <div aria-live={"polite"}>
              <article>
                <h3 data-ks-copy={"field0"}>{"孩子"}</h3>
                <p data-ks-copy={"field1"}>{"在拉纳长大的家里，每个人都能讲一段关于他的故事。有些故事在他出生前就开始了。他会相信哪些？"}</p>
                <a href={"zh.html#sample0"}>{"起源 ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field2"}>{"母亲"}</h3>
                <p data-ks-copy={"field3"}>{"德维卡才十七岁。一个午后，拉鲁出现在花园里。他的话让全家人多年难忘。"}</p>
                <a href={"zh.html#sample1"}>{"预兆 ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field4"}>{"三条蛇"}</h3>
                <p data-ks-copy={"field5"}>{"三位来客许诺保护德维卡，随即化作三条蛇。醒来时，承诺与恐惧都同样真切。"}</p>
                <a href={"zh.html#sample2"}>{"胎儿的守护者 ↗"}</a>
              </article>
            </div>
            <a href={"#map"}>{"探索全部十二章 ↓"}</a>
          </section>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"universe"} />
        <section id={"map"} className={"map"}>
          <div>
            <small>{"章节导览"}</small>
            <h2>{"开端"}</h2>
            <p>{"选择一章，看看故事如何展开。前三章附有试读链接。"}</p>
            <a href={"zh.html#sample3"}>{"序言 ↗"}</a>
          </div>
          <div>
            <details name={"ch"}>
              <summary>
                <small>{"01"}</small>{"起源"}
              </summary>
              <div>{"小路沿溪流经过家族宅邸。拉纳从他继承的世界讲起。 "}
                <a href={"zh.html#sample0"}>{"阅读节选 ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"02"}</small>{"预兆"}
              </summary>
              <div>{"花园里的那个午后令德维卡不安。村民们有自己的解释。 "}
                <a href={"zh.html#sample1"}>{"阅读节选 ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"03"}</small>{"胎儿的守护者"}
              </summary>
              <div>{"午夜，三位来客走进德维卡的梦。她能相信他们吗？ "}
                <a href={"zh.html#sample2"}>{"阅读节选 ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"04"}</small>{"第一次呼吸，第一次挣扎"}
              </summary>
              <div>{"十月一个寒冷的下午，家人在烛光下等待婴儿第一次呼吸。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"05"}</small>{"命运的阴影"}
              </summary>
              <div>{"录取的消息让家里热闹起来。拉纳离开时会带上什么？ "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"06"}</small>{"新的开始"}
              </summary>
              <div>{"冷水淋下，一个问题仍缠绕着拉纳。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"07"}</small>{"暗影中的蛇"}
              </summary>
              <div>{"母亲曾经梦见蛇。如今拉纳醒来时眼前也浮现同样的画面。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"08"}</small>{"爱与艺术的礼物"}
              </summary>
              <div>{"十二岁的拉纳开始懂得，一个人的愿望能改变全家的心情。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"09"}</small>{"奇迹与地狱"}
              </summary>
              <div>{"达玛扬蒂姑姑渴望有个孩子。拉纳想起往事。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"10"}</small>{"敞开心扉"}
              </summary>
              <div>{"一夜幻象过后，拉纳醒来，心里想着一个女孩。该去哪里找她？ "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"11"}</small>{"诅咒"}
              </summary>
              <div>{"五月的午后，他正和哈琳在一起，电话里传来熟悉的声音。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"12"}</small>{"坠落"}
              </summary>
              <div>{"拉纳在恐惧中醒来。还没理清思绪，父亲便走了进来。 "}</div>
            </details>
          </div>
        </section>
        <footer>
          <a href={"zh.html#home"}>{"首页 ↗"}</a>
          <a href={"books-zh.html"}>{"图书 ↗"}</a>
          <a href={"zh.html#author"}>{"关于我 ↗"}</a>
          <a href={"zh.html#connect"}>{"联系 ↗"}</a>
        </footer>
        <script src={"universe.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
