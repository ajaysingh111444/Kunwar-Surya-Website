// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function BooksPage() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />
        <title>{"Books · Literary Works | Kunwar Surya"}</title>
        
        <meta name={"description"} content={"ZERO tells the life stories of hidden heroes. The people whose lives they changed remember them, even as the heroes themselves choose to remain anonymous."} />
        <link rel={"canonical"} href={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books.html"} />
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
        <meta property={"og:title"} content={"Books · Literary Works | Kunwar Surya"} />
        <meta property={"og:description"} content={"ZERO tells the life stories of hidden heroes. The people whose lives they changed remember them, even as the heroes themselves choose to remain anonymous."} />
        <meta property={"og:image"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/sky.webp"} />
        <meta property={"og:url"} content={"https://kunwar-surya-zero.joviallorikeet2.chatgpt.site/books.html"} />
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
          <a className={"brand"} href={"index.html?lang=en#home"}>
            <img src={"silver.webp"} alt={""} />{"Kunwar Surya"}
          </a>{"\n"}
          <nav>
            <a href={"index.html?lang=en#home"}>{"Home"}</a>
            <a href={"writings.html"}>{"Writings"}</a>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"About"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"index.html?lang=en#author"}>{"About"}</a>
                <a href={"architect.html"}>{"The Architect"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Books"}</button>
              <div className={"subnav"} hidden={true}>
                <a aria-current={"page"} href={"books.html"}>{"Books"}</a>
                <a href={"universe.html"}>{"The ZERO Universe"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Media"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"media.html"}>{"Media & Engagements"}</a>
                <a href={"media.html#coverage"}>{"Featured coverage"}</a>
                <a href={"media.html#themes"}>{"Speaking themes"}</a>
                <a href={"media.html#press"}>{"Press room"}</a>
              </div>
            </div>
            <div className={"group"}>
              <button type={"button"} aria-expanded={"false"}>{"Connect"}</button>
              <div className={"subnav"} hidden={true}>
                <a href={"connect.html?lang=en"}>{"Connect"}</a>
                <a href={"connect.html?lang=en#letter"}>{"Write a letter"}</a>
                <a href={"connect.html?lang=en#professional"}>{"Professional enquiries"}</a>
                <a href={"connect.html?lang=en#spread"}>{"Share"}</a>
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
              <span>{"English ▾"}</span>
              <select aria-label={"Language"} data-ks-onchange={"changeLanguage(this.value)"} defaultValue={"en"}>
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
            <a className={"hshare"} href={"connect.html?lang=en#share"} aria-label={"Share"}>
              <svg viewBox={"0 0 24 24"}>
                <circle cx={"6"} cy={"12"} r={"3"} />
                <circle cx={"18"} cy={"5"} r={"3"} />
                <circle cx={"18"} cy={"19"} r={"3"} />
                <path d={"m8.5 10.5 7-4m-7 7 7 4"} />
              </svg>
            </a>
            <a className={"btn"} href={"index.html?lang=en#book"}>{"Buy ZERO "}</a>
          </div>
          <button className={"menu"} aria-label={"Menu"} aria-expanded={"false"}>
            <svg viewBox={"0 0 24 24"}>
              <path d={"M1 6h22M1 12h22M1 18h22"} />
            </svg>
          </button>
        </header>{"\n"}
        <section>
          <small>{"Kunwar Surya · Library"}</small>
          <h1>{"Books "}
            <i>{"& Literary Works"}</i>
          </h1>
          <main>{"\n"}
            <figure>
              <div className={"shelf"}>
                <button className={"tome"} aria-label={"＋ Zoom"}>
                  <img id={"cover"} src={"front.webp"} alt={"ZERO · View front cover"} />
                </button>
              </div>
              <figcaption>
                <button id={"turn"} data-front={"View front cover"} data-back={"View back cover"}>{"View back cover ↻"}</button>
                <button className={"magnify"}>{"＋ Zoom"}</button>
              </figcaption>
            </figure>{"\n"}
            <div>
              <small>{"ZERO · Volume I"}</small>
              <h2>{"ZERO"}
                <br />
                <i>{"The Beginning"}</i>
              </h2>
              <p data-ks-copy={"field0"}>{"ZERO tells the life stories of hidden heroes. The people whose lives they changed remember them, even as the heroes themselves choose to remain anonymous."}</p>
              <p data-ks-copy={"field1"}>{"What if humanity was never an accident?"}</p>
              <p data-ks-copy={"field2"}>{"Rana grows up in a house where his family’s past is everywhere, from the stones beneath his feet to the stories told about his birth. One story belongs to his mother. Before he was born, three strangers came to her in a dream, promised to protect him and turned into serpents."}</p>
              <p data-ks-copy={"field3"}>{"When the same serpents begin to appear in his own dreams, Rana must decide how much of the future his family imagined for him he is willing to accept."}</p>{"\n"}
              <div className={"choices"}>
                <button className={"primary"} data-ks-onclick={"read(0)"}>{"Read the opening"}</button>
                <a href={"universe.html"}>{"The ZERO Universe ↗"}</a>
              </div>{"\n"}
              <details open={true}>
                <summary>{"Choose an edition"}</summary>
                <p data-ks-copy={"field4"}>{"Both editions are in English. Select a store to check the price and availability in your region."}</p>
                <div className={"choices"}>
                  <a href={"https://www.amazon.in/ZERO-1-Beginning-Kunwar-Surya/dp/9371395346"} target={"_blank"} rel={"noopener noreferrer"}>{"Paperback · Amazon.in ↗"}</a>
                  <a href={"https://www.amazon.com/Zero-1-beginning-Kunwar-Surya-ebook/dp/B0G1P8VR9F/"} target={"_blank"} rel={"noopener noreferrer"} dir={"ltr"}>{"Kindle · Amazon.com ↗"}</a>
                </div>
              </details>{"\n"}
              <details>
                <summary>{"Publication details"}</summary>
                <p>{"BlueRose Publishers · English paperback · 12 chapters"}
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
            <small>{"Selected passages · ZERO"}</small>
            <nav>
              <button aria-pressed={"true"}>{"Inheritance"}</button>
              <button aria-pressed={"false"}>{"Omens"}</button>
              <button aria-pressed={"false"}>{"Dreams"}</button>
            </nav>
            <div aria-live={"polite"}>
              <div>
                <blockquote data-no={"0"}>{"“I was born into a royal family, where tradition, legacy, and honor were not just values, but the very air we breathed.”"}</blockquote>
                <button data-ks-onclick={"read(0)"}>{"Chapter 01 · Excerpt · Origins →"}</button>
              </div>
              <div hidden={true}>
                <blockquote data-no={"1"}>{"“Even before I was conceived, strange and inexplicable events began to unfold around her, leaving her confused and deeply frightened.”"}</blockquote>
                <button data-ks-onclick={"read(1)"}>{"Chapter 02 · Excerpt · The Omen →"}</button>
              </div>
              <div hidden={true}>
                <blockquote data-no={"2"}>{"“But as the midnight hour crept in, my mother, Devika, was stirred by something far beyond the ordinary.”"}</blockquote>
                <button data-ks-onclick={"read(2)"}>{"Chapter 03 · Excerpt · The Womb’s Guardians →"}</button>
              </div>
            </div>
          </section>
        </aside>
        <footer>
          <a href={"index.html?lang=en#author"}>{"About Me ↗"}</a>
          <button data-ks-onclick={"read(3)"}>{"Read my preface   →"}</button>
        </footer>{"\n"}
        <dialog aria-label={"Selected passages"}>
          <header>
            <select aria-label={"Selected passages"}>
              <option>{"Origins"}</option>
              <option>{"The Omen"}</option>
              <option>{"The Womb’s Guardians"}</option>
              <option>{"Preface"}</option>
            </select>
            <button data-ks-onclick={"this.closest('dialog').close()"}>{"Close ×"}</button>
          </header>
          <article />
        </dialog>{"\n"}
        <dialog id={"zoom"}>
          <button aria-label={"Close ×"}>{"×"}</button>
          <img alt={"ZERO"} />
        </dialog>
        <script dangerouslySetInnerHTML={{__html: "const chapters=[[\"Chapter 01 · Excerpt\", \"Origins\", \"<p>I was born into a royal family, where tradition, legacy, and honor were not just values, but the very air we breathed. Our mansion, in the very heart of the village stood like a sentinel of the past, a testament to generations of our family. The ancient stones whispered stories of the legacy we carried, and the massive pillars held up the weight of history itself. Time had barely touched the grand structure, its arched doorways and wide corridors bearing witness to an era long gone, yet alive within us.</p><p>The mansion was surrounded by expansive gardens, thick with wild, fragrant flowers, their scent hanging in the air. A towering iron gate stood at the entrance, creaking as it swung open to reveal the grand walkway, paved with stones that had been laid centuries before. The estate sat in isolation, atop a raised plateau, as though it were a kingdom unto itself. Dense forests surrounded it, with towering hills casting their shadows over us, giving the landscape a ghostly feel. At night, the wind howled through the trees, and the villagers whispered tales of spirits that wandered the hills, guarding the estate from unseen dangers.</p><p>A thin stream wound its way along the road that led out of the village, its gentle gurgle the only sound that broke the stillness. Eight kilometers away, a larger village thrived, connected to the world by a network of dirt roads, pathways worn down by generations of travelers, traders, and farmers. The road itself was a lifeline, weaving a network of stories and lives.</p><p>My family had lived in this small village for centuries, but after India gained independence, the ancestral property had begun to feel like a relic of a time gone by. My grandfather made the difficult decision to move our family to the larger village, where our family name and influence continued to grow. The new estate was vast, covering agricultural lands that stretched endlessly into the horizon. Two grand houses stood facing each other, separated by a wide expanse of open land. This space was more than just land; it was a symbol of our family’s generosity, a space where villagers would gather  and a common ground for the community.</p><p>The houses were imposing, built with the same care and precision as the mansion. Arched doorways led into vast rooms decorated with intricately carved furniture, vibrant tapestries, and walls painted with bold colors.  Each room is a reflection of the person who inhabited it. Outside, the walls were white and grey, simple yet elegant, and inside, the rooms came alive with color, their vibrancy in stark contrast to the solemn facade.</p><p>In this larger village, our family’s presence was felt everywhere. We were respected, even revered, not just for our royal lineage, but for the kindness and generosity that my grandparents embodied. My grandfather, Raja Bhaiya, Shri Virendra Singh, was the kind of man whose very presence commanded respect. He stood tall, his broad shoulders and thick moustache adding to his lion-like appearance. He was a freedom fighter, a man who had fought for India’s independence, his name forever etched in the history of the struggle. His voice was deep and powerful, echoing in the halls of our estate and in the hearts of those who followed him.</p>\"], [\"Chapter 02 · Excerpt\", \"The Omen\", \"<p>My mother’s pregnancy was filled with challenges far beyond what anyone could have anticipated. The only thing certain was that she was expecting; everything else was a whirlwind of events, a storm swirling around her,  almost as though the forces of the universe themselves were conspiring. I, the child destined for something greater, was meant to make my way into this world, but she would not face this journey alone.</p><p>Even before I was conceived, strange and inexplicable events began to unfold around her, leaving her confused and deeply frightened. Whispers spread through the village—old superstitions gathering like dark clouds on the horizon. </p><p>One such incident, involving a local madman, would forever be remembered by our family. It was an ordinary afternoon when my mother, barely 17 years old, still newly married and full of youthful innocence, sat in the garden of the estate with her attendants. The sun was casting its warm glow across the lawns, dappling the ground with patches of light and shade. </p><p>My mother and her attendants chatted casually, laughter flowing through the air, when suddenly, a figure appeared, moving erratically, like a shadow out of place.</p><p>“What is that?” one of the attendants gasped, her eyes wide with fear.</p><p>The figure drew closer, and they could see it was the local madman, known throughout the village as Lalu, a man who had wandered aimlessly for years, speaking in nonsensical murmurs, his mind long lost to the winds. But today, something about him was different. His movements were wild, but  his eyes—they were fixed, unwavering, staring at my mother with an intensity that made the attendants’ hearts race.</p><p>“Lalu! Stay back!” one of the attendants shouted, stepping in front of my mother  in an attempt to shield her from the approaching man. “Go away!” But the madman did not stop. He approached the boundary of the estate, his arms flailing, and then, to everyone’s shock, he stood frozen, his body stiff, as though the very ground beneath him had bound his feet.</p><p>He stared at my mother, and then, after what felt like an eternity of silence, he spoke—clear, coherent words that no one had heard from him in years.</p><p>&quot;Mother, bless me!&quot; he cried out, his voice trembling with devotion. “Bless me, for you will give birth to the son of heaven! He is coming to this earth through you!”</p><p>The attendants froze, horror and disbelief etched across their faces. Lalu, the man who had roamed the village for as long as anyone could remember, had not uttered a single understandable sentence in all these years. And yet, here he was, shouting, dancing with joy, as though possessed by a force beyond human comprehension.</p>\"], [\"Chapter 03 · Excerpt\", \"The Womb’s Guardians\", \"<p>One night, four months after the visit to the ancient temple, the air around our family home was still with a palpable anticipation. The village lay quiet under a canopy of stars, with only the occasional rustle of leaves breaking the silence. In the darkness of the house, my parents lay fast asleep, the day’s worries tucked away, replaced by the quiet rhythm of their breaths.</p><p>But as the midnight hour crept in, my mother, Devika, was stirred by something far beyond the ordinary. Her sleep shifted into something deeper, and in the silence of the night, she was visited by a dream—an omen that would shape her destiny and mine.</p><p>In the dream, celestial beings descended, their forms bathed in radiant light, with an aura of peace and divine power surrounding them. Their faces were soft, calm, but their presence carried the weight of something profound.</p><p>“Devika,” they spoke in unison, their voices a harmonious blend of warmth and authority, “You will soon carry a great responsibility. A boy will be born from you, one who will rise and make even heaven proud.”</p><p>As the words rose into the quiet, their ethereal forms began to shift and change. Their serene, human-like shapes transformed into three large, majestic snakes, their scales shimmering in the moonlight like liquid gold. The snakes coiled around my mother, their eyes glowing with a mystical light, both soothing and unsettling.</p><p>“We will protect you,” they hissed softly, their voices now echoing like whispers from the divine. “Fear not, for your child is chosen. We will guard him, as we guard you.”</p><p>The scene was both beautiful and terrifying—a promise of protection wrapped in the mystery of serpents. And then, as quickly as they had appeared, The celestial beings-turned-serpents faded into the shadows of the dream, leaving my mother with a sense of reverence and dread.</p><p>Unconsciously, my mother began to whisper in her sleep, her lips moving in silent conversation with unseen figures. It wasn’t long before my father, sleeping beside her, stirred from his rest. Though soft, the whispers carried a strange intensity—enough to wake him instantly.</p><p>“Devika, Devika!” my father said urgently, reaching for her shoulder. He shook her gently, his voice edged with concern. “What’s happening? Are you alright?”</p>\"], [\"ZERO · Volume I\", \"Preface\", \"<p>Some stories are not meant to be told. They wait, hidden in the silence of time, until the right moment arrives—until someone dares to bring them to light. ZERO: The Beginning is one such story. It is not merely a tale, nor just a journey. It is a force—something that came uninvited into my life, reshaping every belief I once held about fate, destiny, and the unseen threads that weave our lives.</p><p>At first, I thought I was writing about a person. A mysterious person named Rana. But soon I understood that Rana is not just the subject of this book—he is its heartbeat. A being whose life defies explanation. From the day he was born, he has been surrounded by the unexplainable events that challenge the boundaries of what we call “real.” His story doesn’t simply bend the rules of logic—it tears them apart.</p><p>The deeper I ventured into his life, the more I realized something unsettling: I was not writing his story. His story was rewriting me. Every revelation, every truth he shared opened a door to something larger—something I could neither ignore nor fully comprehend. This is not just a biography. It is a map, a whisper, and perhaps even a warning.</p><p>Who is Rana? A messenger from realms we have long forgotten? I cannot give you answers—not yet. But I can promise you this: once you step into these pages, you will no longer be the same. There is something alive here, something that breathes between the words, waiting for you to find it.</p><p>This book is only the beginning of a saga that will span across volumes, each one revealing a layer of truths hidden beneath centuries of silence. As I wrote, I began to feel as if the story itself was guiding me—showing me glimpses of the future, testing my faith, and daring me to keep going. Perhaps it will do the same to you.</p><p>Be warned: these pages may awaken something inside you. You might start seeing patterns where none existed before, or feel a presence you can’t explain. You may even wonder if you chose this book—or if this book has chosen you.</p><p>ZERO: The Beginning is not just meant to be read. It is meant to be experienced. To be whispered about. To be passed on, because the deeper you go, the more you’ll realize that this isn’t just a story—it’s something beyond explanation. .</p><p>Welcome to the world of ZERO - You’ve just taken the first step into a mystery that will follow you long after you close this book.</p>\"]]"}} />
        <script src={"books.js"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
