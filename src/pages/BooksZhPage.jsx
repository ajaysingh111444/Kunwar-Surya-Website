// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function BooksZhPage() {
  return (
    <html lang={"zh"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"图书 · 文学作品 | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"ZERO 是一套传记作品，记录那些改变他人人生轨迹却选择隐姓埋名的英雄。作品尊重他们的意愿，不公开他们的身份。"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-zh.html"} />
        <link rel={"alternate"} hrefLang={"en"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books.html"} />
        <link rel={"alternate"} hrefLang={"es"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-es.html"} />
        <link rel={"alternate"} hrefLang={"hi"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-hi.html"} />
        <link rel={"alternate"} hrefLang={"fr"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-fr.html"} />
        <link rel={"alternate"} hrefLang={"de"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-de.html"} />
        <link rel={"alternate"} hrefLang={"pt"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-pt.html"} />
        <link rel={"alternate"} hrefLang={"it"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-it.html"} />
        <link rel={"alternate"} hrefLang={"ar"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-ar.html"} />
        <link rel={"alternate"} hrefLang={"zh"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-zh.html"} />
        <link rel={"alternate"} hrefLang={"ja"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-ja.html"} />
        <link rel={"alternate"} hrefLang={"ko"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-ko.html"} />
        <link rel={"alternate"} hrefLang={"ru"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-ru.html"} />
        <link rel={"alternate"} hrefLang={"tr"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-tr.html"} />
        <link rel={"alternate"} hrefLang={"bn"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-bn.html"} />
        <link rel={"alternate"} hrefLang={"id"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-id.html"} />
        <link rel={"alternate"} hrefLang={"x-default"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books.html"} />
        <meta property={"og:title"} content={"图书 · 文学作品 | Kunwar Surya"} />
        <meta property={"og:description"} content={"ZERO 是一套传记作品，记录那些改变他人人生轨迹却选择隐姓埋名的英雄。作品尊重他们的意愿，不公开他们的身份。"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books-zh.html"} />
        <meta property={"og:type"} content={"website"} />
        
        <link rel={"icon"} href={"silver.webp"} />
        <link rel={"stylesheet"} href={"books.css"} />
        <script dangerouslySetInnerHTML={{__html: "\nconst routes={\"en\": \"books.html\", \"es\": \"books-es.html\", \"fr\": \"books-fr.html\", \"de\": \"books-de.html\", \"it\": \"books-it.html\", \"pt\": \"books-pt.html\", \"hi\": \"books-hi.html\", \"bn\": \"books-bn.html\", \"ar\": \"books-ar.html\", \"zh\": \"books-zh.html\", \"ja\": \"books-ja.html\", \"ko\": \"books-ko.html\", \"ru\": \"books-ru.html\", \"tr\": \"books-tr.html\", \"id\": \"books-id.html\"};\nfunction changeLanguage(l){try{localStorage.setItem('ks-language',l)}catch{}if(l!==document.documentElement.lang)location.replace(routes[l]+(l==='en'?'?lang=en':'')+location.hash)}\nif(document.documentElement.lang==='en'&&new URLSearchParams(location.search).get('lang')!=='en'){let pref;try{pref=localStorage.getItem('ks-language')}catch{}const best=[pref,...navigator.languages.map(l=>l.split('-')[0])].find(l=>Object.hasOwn(routes,l));if(best&&best!=='en')location.replace(routes[best]+location.hash)}\n"}} />{"\n"}
        <link rel={"stylesheet"} href={"layout.css"} />
        <link rel={"stylesheet"} href={"studio.css"} />
        <script defer={true} src={"layout.js"} />
      </head>
      <body className={"library"}>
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
                <a aria-current={"page"} href={"books-zh.html"}>{"图书"}</a>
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
        </header>{"\n"}
        <section>
          <small>{"Kunwar Surya · 藏书阁"}</small>
          <h1>{"图书 "}
            <i>{"· 文学作品"}</i>
          </h1>
          <main>{"\n"}
            <figure>
              <div className={"shelf"}>
                <button className={"tome"} aria-label={"＋ 放大"}>
                  <img id={"cover"} src={"front.webp"} alt={"ZERO · 封面"} />
                </button>
              </div>
              <figcaption>
                <button id={"turn"} data-front={"封面"} data-back={"封底"}>{"封底 ↻"}</button>
                <button className={"magnify"}>{"＋ 放大"}</button>
              </figcaption>
            </figure>{"\n"}
            <div>
              <small>{"ZERO · 第一卷"}</small>
              <h2>{"ZERO"}
                <br />
                <i>{"开端"}</i>
              </h2>
              <p data-ks-copy={"field0"}>{"ZERO 是一套传记作品，记录那些改变他人人生轨迹却选择隐姓埋名的英雄。作品尊重他们的意愿，不公开他们的身份。"}</p>
              <p data-ks-copy={"field1"}>{"拉纳出生前，母亲梦见三个陌生人前来保护她。随后，他们变成了蛇。"}</p>
              <p data-ks-copy={"field2"}>{"多年后，拉纳也开始做梦。面对一个在自己学会说话前就已许下的承诺，一个孩子该怎么办？"}</p>{"\n"}
              <div className={"choices"}>
                <button className={"primary"} data-ks-onclick={"read(0)"}>{"阅读开篇"}</button>
                <a href={"universe-zh.html"}>{"ZERO 的世界 ↗"}</a>
              </div>{"\n"}
              <details open={true}>
                <summary>{"选择版本"}</summary>
                <p data-ks-copy={"field3"}>{"两个版本均为英文。请选择商店查看当地价格及供应情况。"}</p>
                <div className={"choices"}>
                  <a href={"https://www.amazon.in/ZERO-1-Beginning-Kunwar-Surya/dp/9371395346"} target={"_blank"} rel={"noopener noreferrer"}>{"平装书 · Amazon.in ↗"}</a>
                  <a href={"https://www.amazon.com/Zero-1-beginning-Kunwar-Surya-ebook/dp/B0G1P8VR9F/"} target={"_blank"} rel={"noopener noreferrer"} dir={"ltr"}>{"Kindle · Amazon.com ↗"}</a>
                </div>
              </details>{"\n"}
              <details>
                <summary>{"出版信息"}</summary>
                <p>{"BlueRose Publishers · 英文平装版 · 12 章"}
                  <br />
                  <bdi>{"ISBN 978-93-7139-534-2"}</bdi>
                </p>
              </details>
            </div>
          </main>
          <script defer={true} src={"/site-copy.js"} data-page={"books"} />
        </section>{"\n"}
        <aside id={"lines"}>
          <section>
            <small>{"精选片段 · ZERO"}</small>
            <nav>
              <button aria-pressed={"true"}>{"传承"}</button>
              <button aria-pressed={"false"}>{"预兆"}</button>
              <button aria-pressed={"false"}>{"梦境"}</button>
            </nav>
            <div aria-live={"polite"}>
              <div>
                <blockquote data-no={"0"}>{"“我出生在一个王族之家。”"}</blockquote>
                <button data-ks-onclick={"read(0)"}>{"章节 01 · 节选 · 翻译初稿 · 起源 →"}</button>
              </div>
              <div hidden={true}>
                <blockquote data-no={"1"}>{"“母亲还没怀上我时，身边就开始发生一些无法解释的怪事，让她既困惑又恐惧。”"}</blockquote>
                <button data-ks-onclick={"read(1)"}>{"章节 02 · 节选 · 翻译初稿 · 预兆 →"}</button>
              </div>
              <div hidden={true}>
                <blockquote data-no={"2"}>{"“可就在午夜将至时，某种非同寻常的力量触动了我的母亲德维卡。”"}</blockquote>
                <button data-ks-onclick={"read(2)"}>{"章节 03 · 节选 · 翻译初稿 · 胎儿的守护者 →"}</button>
              </div>
            </div>
          </section>
        </aside>
        <footer>
          <a href={"zh.html#author"}>{"关于我 ↗"}</a>
          <button data-ks-onclick={"read(3)"}>{"阅读我的序言   →"}</button>
        </footer>{"\n"}
        <dialog aria-label={"精选片段"}>
          <header>
            <select aria-label={"精选片段"}>
              <option>{"起源"}</option>
              <option>{"预兆"}</option>
              <option>{"胎儿的守护者"}</option>
              <option>{"序言"}</option>
            </select>
            <button data-ks-onclick={"this.closest('dialog').close()"}>{"关闭 ×"}</button>
          </header>
          <article />
        </dialog>{"\n"}
        <dialog id={"zoom"}>
          <button aria-label={"关闭 ×"}>{"×"}</button>
          <img alt={"ZERO"} />
        </dialog>
        <script dangerouslySetInnerHTML={{__html: "const chapters=[[\"章节 01 · 节选 · 翻译初稿\", \"起源\", \"<p>我出生在一个王族之家。传统、传承与荣誉，就是我们呼吸的空气。村子正中央，我们的宅邸如同守望往昔的卫士，见证着家族世世代代的生活。</p><a class=enSample href=\\\"index.html?lang=en#sample0\\\">阅读完整英文选段</a>\"], [\"章节 02 · 节选 · 翻译初稿\", \"预兆\", \"<p>母亲还没怀上我时，身边就开始发生一些无法解释的怪事，让她既困惑又恐惧。村里渐渐有了窃窃私语，古老的迷信如天边的乌云般聚拢。</p><a class=enSample href=\\\"index.html?lang=en#sample1\\\">阅读完整英文选段</a>\"], [\"章节 03 · 节选 · 翻译初稿\", \"胎儿的守护者\", \"<p>可就在午夜将至时，某种非同寻常的力量触动了我的母亲德维卡。她沉入更深的睡眠。寂静的夜里，一个梦来访了。那是一个将改变她和我命运的预兆。</p><p>… <q>我们会保护你。</q></p><a class=enSample href=\\\"index.html?lang=en#sample2\\\">阅读完整英文选段</a>\"], [\"ZERO · 第一卷 · 节选 · 翻译初稿\", \"序言\", \"<p>我越深入他的生活，就越清楚地意识到一件令人不安的事。并不是我在书写他的故事。是他的故事在改写我。</p><a class=enSample href=\\\"index.html?lang=en#sample3\\\">阅读完整英文选段</a>\"]]"}} />
        <script src={"books.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
