// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsJaPage() {
  return (
    <html lang={"ja"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"作品 | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"作品 | Kunwar Surya · ZERO からの抜粋"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ja.html"} />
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
        <meta property={"og:description"} content={"作品 | Kunwar Surya · ZERO からの抜粋"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ja.html"} />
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
          <a className={"brand"} href={"ja.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"ja.html#home"}>{"ホーム"}</a>
            <a aria-current={"page"} href={"writings-ja.html"}>{"作品"}</a>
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
                <a href={"universe-ja.html"}>{"ZERO の世界"}</a>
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
          <section className={"hero"}>
            <div className={"wrap"}>
              <small>{"Kunwar Surya"}</small>
              <h1 data-ks-copy={"field0"}>{"作品"}</h1>
              <div className={"genre"}>{"ZERO からの抜粋"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"作品を検索"} placeholder={"作品を検索"} />
              <select aria-label={"すべての形式"} id={"kind"}>
                <option value={""}>{"すべての形式"}</option>
                <option>{"伝記"}</option>
                <option>{"随想"}</option>
              </select>
              <select aria-label={"すべてのテーマ"} id={"theme"}>
                <option value={""}>{"すべてのテーマ"}</option>
                <option>{"家族"}</option>
                <option>{"夢"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"絞り込みを解除"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · 作品"}</small>
                <button data-key={"origins"} data-form={"伝記"} data-theme={"家族"}>
                  <small>{"伝記 · ZERO"}</small>
                  <strong>{"起源"}</strong>
                </button>
                <button data-key={"omen"} data-form={"伝記"} data-theme={"家族"}>
                  <small>{"伝記 · ZERO"}</small>
                  <strong>{"兆し"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"伝記"} data-theme={"夢"}>
                  <small>{"伝記 · ZERO"}</small>
                  <strong>{"胎内の守り手"}</strong>
                </button>
                <button data-key={"preface"} data-form={"随想"} data-theme={"ZERO"}>
                  <small>{"随想 · ZERO"}</small>
                  <strong>{"序文"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"該当する作品はありません"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"昼間表示"} data-night={"夜間表示"}>{"夜間表示"}</button>
                  <button id={"share"} data-label={"リンクをコピー"} data-copied={"コピーしました"}>{"リンクをコピー"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"起源"}</h2>
                    <small>{"章 01 · 抜粋・試訳"}</small>
                    <p>{"私は王家に生まれた。伝統も家の誇りも名誉も、私たちにとっては吸い込む空気そのものだった。村の真ん中に、過去を見守る番人のように私たちの屋敷が立ち、一族の幾世代もの歩みを物語っていた。"}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"英語の抜粋全文"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"兆し"}</h2>
                    <small>{"章 02 · 抜粋・試訳"}</small>
                    <p>{"母が私を身ごもる前から、その身辺では説明のつかない奇妙な出来事が起こり始めた。母は戸惑い、ひどく怯えた。村には噂が広まり、古い迷信が地平線の暗雲のように集まった。"}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"英語の抜粋全文"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"胎内の守り手"}</h2>
                    <small>{"章 03 · 抜粋・試訳"}</small>
                    <p>{"だが真夜中が近づく頃、何か尋常でないものが母デーヴィカーの心を揺らした。眠りはいっそう深まり、夜の静寂の中で一つの夢が母を訪れた。母と私の運命を形づくる兆しだった。"}</p>
                    <p>{"… "}
                      <q>{"あなたを守ります。"}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"英語の抜粋全文"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"序文"}</h2>
                    <small>{"ZERO · 第1巻 · 抜粋・試訳"}</small>
                    <p>{"彼の人生に深く踏み込むほど、心をざわつかせることに気づいた。私が彼の物語を書いているのではなかった。彼の物語が私を書き換えていたのだ。"}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"英語の抜粋全文"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← 前へ"}</button>
                  <button id={"next"}>{"次へ →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-ja.html"}>{"書籍 ↗"}</a>
          <a href={"universe-ja.html"}>{"ZERO の世界 ↗"}</a>
          <a href={"ja.html#connect"}>{"お問い合わせ ↗"}</a>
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
