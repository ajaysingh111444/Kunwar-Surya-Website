// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function UniverseJaPage() {
  return (
    <html lang={"ja"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"ZERO の世界 | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"ラナの育った家では、誰もが彼にまつわる物語を知っている。生まれる前に始まる話さえある。彼は何を信じるのか。"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ja.html"} />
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
        <meta property={"og:title"} content={"ZERO の世界 | Kunwar Surya"} />
        <meta property={"og:description"} content={"ラナの育った家では、誰もが彼にまつわる物語を知っている。生まれる前に始まる話さえある。彼は何を信じるのか。"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/universe-ja.html"} />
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
          <a className={"brand"} href={"ja.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"ja.html#home"}>{"ホーム"}</a>
            <a href={"writings-ja.html"}>{"作品"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"著者紹介"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"ja.html#author"}>{"著者紹介"}</a>
                <a href={"architect-ja.html"}>{"アーキテクト"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"書籍"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-ja.html"}>{"書籍"}</a>
                <a aria-current={"page"} href={"universe-ja.html"}>{"ZERO の世界"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"メディア"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-ja.html"}>{"メディア と講演"}</a>
                <a href={"media-ja.html#coverage"}>{"掲載記事"}</a>
                <a href={"media-ja.html#themes"}>{"講演テーマ"}</a>
                <a href={"media-ja.html#press"}>{"報道関係の方へ"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"お問い合わせ"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=ja"}>{"お問い合わせ"}</a>
                <a href={"connect.html?lang=ja#letter"}>{"手紙を書く"}</a>
                <a href={"connect.html?lang=ja#professional"}>{"仕事のご依頼"}</a>
                <a href={"connect.html?lang=ja#spread"}>{"共有"}</a>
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
              <span>{"日本語 ▾"}</span>
              <select aria-label={"言語"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"ja"}>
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
            <a className={"hshare"} href={"connect.html?lang=ja#share"} aria-label={"共有"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"ja.html#book"}>{"ZERO を購入 "}</a>
          </div>
          <button className={"menu"} aria-label={"メニュー"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <div className={"film"}>
            <video poster={"cinema/0.webp"} muted={true} playsInline={true} loop={true} preload={"none"} aria-hidden={"true"} />
          </div>
          <button className={"motion"} data-pause={"一時停止"} data-play={"再生"}>{"再生"}</button>
          <section>
            <small>{"全四巻の第一巻 · 始まり"}</small>
            <h1>
              <i>{"ZERO"}</i>{" の世界"}
            </h1>
            <nav>
              <button aria-pressed={"true"}>{"ラナ"}</button>
              <button aria-pressed={"false"}>{"デヴィカ"}</button>
              <button aria-pressed={"false"}>{"守り手"}</button>
            </nav>
            <div aria-live={"polite"}>
              <article>
                <h3 data-ks-copy={"field0"}>{"少年"}</h3>
                <p data-ks-copy={"field1"}>{"ラナの育った家では、誰もが彼にまつわる物語を知っている。生まれる前に始まる話さえある。彼は何を信じるのか。"}</p>
                <a href={"ja.html#sample0"}>{"起源 ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field2"}>{"母"}</h3>
                <p data-ks-copy={"field3"}>{"デヴィカはまだ十七歳。ある午後、庭にラルが現れる。その言葉は長く家族の記憶に残る。"}</p>
                <a href={"ja.html#sample1"}>{"兆し ↗"}</a>
              </article>
              <article hidden={true}>
                <h3 data-ks-copy={"field4"}>{"三匹の蛇"}</h3>
                <p data-ks-copy={"field5"}>{"三人の訪問者はデヴィカを守ると誓い、蛇に姿を変える。目覚めても、誓いと恐怖は同じほど鮮明だった。"}</p>
                <a href={"ja.html#sample2"}>{"胎内の守り手 ↗"}</a>
              </article>
            </div>
            <a href={"#map"}>{"全十二章をたどる ↓"}</a>
          </section>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"universe"} />
        <section id={"map"} className={"map"}>
          <div>
            <small>{"各章の案内"}</small>
            <h2>{"始まり"}</h2>
            <p>{"章を選ぶと冒頭の紹介が開きます。最初の三章は試し読みができます。"}</p>
            <a href={"ja.html#sample3"}>{"序文 ↗"}</a>
          </div>
          <div>
            <details name={"ch"}>
              <summary>
                <small>{"01"}</small>{"起源"}
              </summary>
              <div>{"一族の邸宅のそばを小川沿いの道が走る。ラナは受け継いだ世界を語り始める。 "}
                <a href={"ja.html#sample0"}>{"試し読み ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"02"}</small>{"兆し"}
              </summary>
              <div>{"庭での午後がデヴィカの心を乱す。村人たちには独自の解釈がある。 "}
                <a href={"ja.html#sample1"}>{"試し読み ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"03"}</small>{"胎内の守り手"}
              </summary>
              <div>{"真夜中、夢に三人の客が訪れる。デヴィカは彼らを信じられるだろうか。 "}
                <a href={"ja.html#sample2"}>{"試し読み ↗"}</a>
              </div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"04"}</small>{"最初の息、最初の闘い"}
              </summary>
              <div>{"十月の寒い午後、家族はろうそくの光の中で赤ん坊の最初の息を待つ。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"05"}</small>{"運命の影"}
              </summary>
              <div>{"合格の知らせに家中が沸く。ラナは何を持って旅立つのか。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"06"}</small>{"新たな始まり"}
              </summary>
              <div>{"冷たい水を浴びても、ある問いがラナの心を離れない。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"07"}</small>{"影の中の蛇"}
              </summary>
              <div>{"かつて母は蛇の夢を見た。今、ラナも同じ光景とともに目覚める。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"08"}</small>{"愛と芸術の贈り物"}
              </summary>
              <div>{"十二歳のラナは、一人の願いが家中の空気を変えると知る。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"09"}</small>{"奇跡と地獄"}
              </summary>
              <div>{"ダマヤンティは子を望んでいる。ラナの記憶がよみがえる。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"10"}</small>{"開く心"}
              </summary>
              <div>{"幻に満ちた夜のあと、ラナは一人の少女を思う。どこから探せばいいのか。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"11"}</small>{"呪い"}
              </summary>
              <div>{"五月の午後、ハルリーンと過ごす時間を電話が遮る。聞き覚えのある声だった。 "}</div>
            </details>
            <details name={"ch"}>
              <summary>
                <small>{"12"}</small>{"転落"}
              </summary>
              <div>{"ラナは不安に目覚める。考えがまとまる前に父が入ってくる。 "}</div>
            </details>
          </div>
        </section>
        <footer>
          <a href={"ja.html#home"}>{"ホーム ↗"}</a>
          <a href={"books-ja.html"}>{"書籍 ↗"}</a>
          <a href={"ja.html#author"}>{"著者紹介 ↗"}</a>
          <a href={"ja.html#connect"}>{"お問い合わせ ↗"}</a>
        </footer>
        <script src={"universe.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
