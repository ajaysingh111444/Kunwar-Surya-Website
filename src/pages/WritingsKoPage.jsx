// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function WritingsKoPage() {
  return (
    <html lang={"ko"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"글 모음 | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"글 모음 | Kunwar Surya · ZERO 발췌문"} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ko.html"} />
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
        <meta property={"og:title"} content={"글 모음 | Kunwar Surya"} />
        <meta property={"og:description"} content={"글 모음 | Kunwar Surya · ZERO 발췌문"} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/desk.png"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/writings-ko.html"} />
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
          <a className={"brand"} href={"ko.html#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"ko.html#home"}>{"홈"}</a>
            <a aria-current={"page"} href={"writings-ko.html"}>{"글 모음"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"작가 소개"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"ko.html#author"}>{"작가 소개"}</a>
                <a href={"architect-ko.html"}>{"설계자"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"도서"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"books-ko.html"}>{"도서"}</a>
                <a href={"universe-ko.html"}>{"ZERO의 세계"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"미디어"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media-ko.html"}>{"미디어 및 강연"}</a>
                <a href={"media-ko.html#coverage"}>{"언론 보도"}</a>
                <a href={"media-ko.html#themes"}>{"강연 주제"}</a>
                <a href={"media-ko.html#press"}>{"보도 자료실"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"소통"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=ko"}>{"소통"}</a>
                <a href={"connect.html?lang=ko#letter"}>{"편지 쓰기"}</a>
                <a href={"connect.html?lang=ko#professional"}>{"업무 문의"}</a>
                <a href={"connect.html?lang=ko#spread"}>{"공유"}</a>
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
              <span>{"한국어 ▾"}</span>
              <select aria-label={"언어"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"ko"}>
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
            <a className={"hshare"} href={"connect.html?lang=ko#share"} aria-label={"공유"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"ko.html#book"}>{"ZERO 구매 "}</a>
          </div>
          <button className={"menu"} aria-label={"메뉴"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>
        <main>
          <section className={"hero"}>
            <div className={"wrap"}>
              <small>{"Kunwar Surya"}</small>
              <h1 data-ks-copy={"field0"}>{"글 모음"}</h1>
              <div className={"genre"}>{"ZERO 발췌문"}</div>
            </div>
          </section>{"\n "}
          <div className={"wrap"}>
            <div className={"filters"}>
              <input type={"search"} aria-label={"글 검색"} placeholder={"글 검색"} />
              <select aria-label={"모든 형식"} id={"kind"}>
                <option value={""}>{"모든 형식"}</option>
                <option>{"전기"}</option>
                <option>{"단상"}</option>
              </select>
              <select aria-label={"모든 주제"} id={"theme"}>
                <option value={""}>{"모든 주제"}</option>
                <option>{"가족"}</option>
                <option>{"꿈"}</option>
                <option>{"ZERO"}</option>
              </select>
              <button id={"clear"}>{"필터 초기화"}</button>
            </div>{"\n "}
            <div id={"collection"} />
            <div className={"reading"}>
              <div className={"list"}>
                <small>{"ZERO · 글 모음"}</small>
                <button data-key={"origins"} data-form={"전기"} data-theme={"가족"}>
                  <small>{"전기 · ZERO"}</small>
                  <strong>{"기원"}</strong>
                </button>
                <button data-key={"omen"} data-form={"전기"} data-theme={"가족"}>
                  <small>{"전기 · ZERO"}</small>
                  <strong>{"징조"}</strong>
                </button>
                <button data-key={"guardians"} data-form={"전기"} data-theme={"꿈"}>
                  <small>{"전기 · ZERO"}</small>
                  <strong>{"태중의 수호자들"}</strong>
                </button>
                <button data-key={"preface"} data-form={"단상"} data-theme={"ZERO"}>
                  <small>{"단상 · ZERO"}</small>
                  <strong>{"서문"}</strong>
                </button>
              </div>
              <p role={"status"} hidden={true} id={"empty"}>{"검색 결과 없음"}</p>
              <section id={"text"}>
                <div className={"tools"}>
                  <small id={"count"} />
                  <button id={"size"}>{"A +"}</button>
                  <button id={"mode"} data-day={"주간 모드"} data-night={"야간 모드"}>{"야간 모드"}</button>
                  <button id={"share"} data-label={"링크 복사"} data-copied={"복사됨"}>{"링크 복사"}</button>
                </div>{"\n "}
                <div aria-live={"polite"}>
                  <article>
                    <h2>{"기원"}</h2>
                    <small>{"장 01 · 발췌문 · 번역 초안"}</small>
                    <p>{"나는 왕가에서 태어났다. 우리에게 전통과 유산과 명예는 숨 쉬는 공기 그 자체였다. 마을 한가운데 우리 저택은 과거의 파수꾼처럼 서서 여러 세대에 걸친 가문의 역사를 증언했다."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample0"}>{"영어 발췌문 전체"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"징조"}</h2>
                    <small>{"장 02 · 발췌문 · 번역 초안"}</small>
                    <p>{"어머니가 나를 갖기도 전부터 주변에 설명할 수 없는 기이한 일들이 벌어져 어머니는 혼란과 깊은 두려움에 휩싸였다. 마을에는 수군거림이 번졌다. 오래된 미신들이 지평선의 먹구름처럼 몰려왔다."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample1"}>{"영어 발췌문 전체"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"태중의 수호자들"}</h2>
                    <small>{"장 03 · 발췌문 · 번역 초안"}</small>
                    <p>{"하지만 자정이 다가오자 평범하지 않은 무언가가 어머니 데비카를 흔들었다. 잠은 한층 깊어졌고 고요한 밤에 꿈이 찾아왔다. 어머니와 내 운명을 빚을 징조였다."}</p>
                    <p>{"… "}
                      <q>{"우리가 지켜 줄게요."}</q>
                    </p>
                    <a className={"enSample"} href={"index.html?lang=en#sample2"}>{"영어 발췌문 전체"}</a>
                  </article>
                  <article hidden={true}>
                    <h2>{"서문"}</h2>
                    <small>{"ZERO · 제1권 · 발췌문 · 번역 초안"}</small>
                    <p>{"그의 삶을 깊이 들여다볼수록 마음을 흔드는 사실이 또렷해졌다. 내가 그의 이야기를 쓰는 게 아니었다. 그의 이야기가 나를 새로 쓰고 있었다."}</p>
                    <a className={"enSample"} href={"index.html?lang=en#sample3"}>{"영어 발췌문 전체"}</a>
                  </article>
                </div>
                <div className={"actions"}>
                  <button id={"prev"}>{"← 이전"}</button>
                  <button id={"next"}>{"다음 →"}</button>
                </div>
              </section>
            </div>
          </div>
        </main>
        <script defer={true} src={"/site-copy.js"} data-page={"writings"} />
        <footer>
          <a href={"books-ko.html"}>{"도서 ↗"}</a>
          <a href={"universe-ko.html"}>{"ZERO의 세계 ↗"}</a>
          <a href={"ko.html#connect"}>{"소통 ↗"}</a>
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
