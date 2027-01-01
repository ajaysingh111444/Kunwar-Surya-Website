// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsZhPage() {
  return (
    <html lang={"zh"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"作品 | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"作品 | Kunwar Surya · ZERO 精选片段"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-zh.html"} />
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
        <meta property={"og:title"} content={"作品 | Kunwar Surya"} />
        <meta property={"og:description"} content={"作品 | Kunwar Surya · ZERO 精选片段"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-zh.html"} />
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
          <a className={"brand"} href={"zh.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"zh.html#home"}>{"首页"}</a>
            <a aria-current={"page"} href={"writings-zh.html"}>{"作品"}</a>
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
                <a href={"universe-zh.html"}>{"ZERO 的世界"}</a>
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
          <section className={"hero"}>
            <div className={"wrap"}>
              <small>{"Kunwar Surya"}</small>
              <h1 data-ks-copy={"field0"}>{"作品"}</h1>
              <div className={"genre"}>{"ZERO 精选片段"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"搜索作品"} placeholder={"搜索作品"} />
              <select aria-label={"全部体裁"} id={"kind"}>
                <option value={""}>{"全部体裁"}</option>
                <option>{"传记"}</option>
                <option>{"随笔"}</option>
              </select>
              <select aria-label={"全部主题"} id={"theme"}>
                <option value={""}>{"全部主题"}</option>
                <option>{"家庭"}</option>
                <option>{"梦境"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"清除筛选"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · 作品"}</small>
                <button data-key={"origins"} data-form={"传记"} data-theme={"家庭"}>
                  <small>{"传记 · ZERO"}</small>
                  <strong>{"起源"}</strong>
                </button>
                <button data-key={"omen"} data-form={"传记"} data-theme={"家庭"}>
                  <small>{"传记 · ZERO"}</small>
                  <strong>{"预兆"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"传记"} data-theme={"梦境"}>
                  <small>{"传记 · ZERO"}</small>
                  <strong>{"胎儿的守护者"}</strong>
                </button>
                <button data-key={"preface"} data-form={"随笔"} data-theme={"ZERO"}>
                  <small>{"随笔 · ZERO"}</small>
                  <strong>{"序言"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"没有匹配的作品"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"日间模式"} data-night={"夜间模式"}>{"夜间模式"}</button>
                  <button id={"share"} data-label={"复制链接"} data-copied={"已复制"}>{"复制链接"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"起源"}</h2>
                    <small>{"章节 01 · 节选 · 翻译初稿"}</small>
                    <p>{"我出生在一个王族之家。传统、传承与荣誉，就是我们呼吸的空气。村子正中央，我们的宅邸如同守望往昔的卫士，见证着家族世世代代的生活。"}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"阅读完整英文选段"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"预兆"}</h2>
                    <small>{"章节 02 · 节选 · 翻译初稿"}</small>
                    <p>{"母亲还没怀上我时，身边就开始发生一些无法解释的怪事，让她既困惑又恐惧。村里渐渐有了窃窃私语，古老的迷信如天边的乌云般聚拢。"}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"阅读完整英文选段"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"胎儿的守护者"}</h2>
                    <small>{"章节 03 · 节选 · 翻译初稿"}</small>
                    <p>{"可就在午夜将至时，某种非同寻常的力量触动了我的母亲德维卡。她沉入更深的睡眠。寂静的夜里，一个梦来访了。那是一个将改变她和我命运的预兆。"}</p>
                    <p>{"… "}
                      <q>{"我们会保护你。"}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"阅读完整英文选段"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"序言"}</h2>
                    <small>{"ZERO · 第一卷 · 节选 · 翻译初稿"}</small>
                    <p>{"我越深入他的生活，就越清楚地意识到一件令人不安的事。并不是我在书写他的故事。是他的故事在改写我。"}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"阅读完整英文选段"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← 上一篇"}</button>
                  <button id={"next"}>{"下一篇 →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-zh.html"}>{"图书 ↗"}</a>
          <a href={"universe-zh.html"}>{"ZERO 的世界 ↗"}</a>
          <a href={"zh.html#connect"}>{"联系 ↗"}</a>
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
