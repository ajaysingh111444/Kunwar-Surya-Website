// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function OwnerReviewPage() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width,initial-scale=1"} />{"\n"}
        <meta name={"robots"} content={"noindex,nofollow"} />
        <meta name={"referrer"} content={"no-referrer"} />{"\n"}
        <title>{"Owner review | Kunwar Surya"}</title>
        <link rel={"icon"} href={"silver.webp"} />{"\n"}
        <style dangerouslySetInnerHTML={{__html: "\n@font-face{font-family:C;src:url(CormorantGaramond_400Regular.ttf.woff)}\n@font-face{font-family:J;src:url(Jost_400Regular.ttf.woff)}\n*{box-sizing:border-box}body{margin:0;background:#f9f6ee;color:#102f39;font:17px/1.52 J,system-ui,sans-serif}\nheader{color:#fff8ec;background:linear-gradient(90deg,#091a28 3%,#091a28ef 38%,#091a2850),url(desk.png) center 57%/cover;border-bottom:2px solid #bc9356}\n.wrap{width:min(92%,990px);margin:auto}header .wrap{padding-block:42px}header img{width:38px;vertical-align:middle;margin-right:15px}\nsmall{font:13px J,sans-serif;color:#ecc88d;letter-spacing:.16em;text-transform:uppercase}\nh1,h2{margin:0;font:normal 34px/1.15 C,Georgia,serif}h1{font-size:clamp(45px,6vw,74px);margin:22px 0 10px}\np{margin:7px 0 14px}header p{max-width:480px;margin-bottom:0}\nmain{padding-block:28px 54px}section{padding-block:24px;border-bottom:1px solid #dbcdb7}\nsection.intro{padding:24px;background:#fffefa;border:1px solid #dbd4c7;border-radius:10px}\na,button,select{display:inline-block;border-radius:6px;font:inherit;cursor:pointer;padding:8px 14px;margin:3px 6px 3px 0;text-decoration:none;border:1px solid #c5cec8;background:#fffefa;color:#12534c;max-width:100%}\na:hover,button:hover{background:#e1eee6}a.primary,button.primary{color:white;background:#10584f;border-color:#10584f}\n:focus-visible{outline:3px solid #be8833;outline-offset:4px}\n.track{display:flex;gap:20px;align-items:center;justify-content:space-between;padding-top:32px}\nprogress{accent-color:#146057;width:min(42%,390px);height:12px}\n.step{display:grid;grid-template-columns:38px 1fr 155px;align-items:start;gap:14px}\n.num{color:#87602f;margin-top:5px;font-size:17px}\n.step p{max-width:620px}.step select{width:100%;min-height:46px}\nselect[data-state=Pass]{background:#e2eee6;color:#134d44}select[data-state=Issue]{background:#f7e5d8;color:#7f381f}\n#state{color:#12534c;font-weight:bold}#result{width:100%;padding:16px;font:inherit;border:1px solid #c8d3cf;background:#fffefa;border-radius:8px}\nfooter{padding:24px 0;color:#465863}footer h2{margin-top:12px}\n@media(max-width:670px){.step{grid-template-columns:1fr;gap:8px}.step select{width:auto;justify-self:start}.num{font-size:14px}.intro{padding:16px!important}header .wrap{padding-block:28px}header{background-position:37% center}.track{gap:10px}h2{font-size:29px}small{font-size:11px}}\n"}} />
      </head>{"\n"}
      <body>{"\n"}
        <header>
          <div className={"wrap"}>
            <small>
              <img alt={""} src={"silver.webp"} />{"Kunwar Surya · Phase 09B"}
            </small>{"\n"}
            <h1>{"Your final review"}</h1>
            <p>{"Open each test in a new tab. Return here to record what worked. Your choices stay in this browser and do not authorise public release."}</p>
          </div>
        </header>{"\n"}
        <main className={"wrap"}>{"\n"}
          <section className={"intro"}>
            <h2>{"Start with your account"}</h2>{"\n"}
            <p id={"state"} role={"status"}>{"Checking Office access…"}</p>{"\n"}
            <p>{"Open the Office and check the account shown. Only if it is yours, choose "}
              <b>{"Activate my Office"}</b>{" when prompted. If the account is unfamiliar, stop. Return here and check again."}
            </p>{"\n"}
            <a className={"primary"} href={"office.html#inbox"}>{"Open the Office ↗"}</a>
            <button id={"check"} type={"button"}>{"Check access again"}</button>
          </section>{"\n"}
          <div className={"track"}>
            <span id={"summary"} role={"status"} />
            <progress max={"6"} value={"0"} aria-label={"Checks passed"} />
          </div>{"\n"}
          <section className={"step"}>
            <span className={"num"}>{"01"}</span>
            <div>
              <h2>{"Read a passage"}</h2>{"\n"}
              <p>{"Find "}
                <b>{"The Omen"}</b>{" and open its card. The search bar should sit directly below the banner. Choose "}
                <b>{"Copy link"}</b>{" and open it in a new signed-in tab. Look for the same title. Return to Writings. Switch to Hindi and reopen a card. Try the size and day or night controls."}
              </p>
              <a href={"writings.html?lang=en"}>{"Open Writings ↗"}</a>
            </div>
          </section>{"\n"}
          <section className={"step"}>
            <span className={"num"}>{"02"}</span>
            <div>
              <h2>{"Watch the homepage"}</h2>{"\n"}
              <p>{"On your phone, watch for about 20 seconds to see a scene change. Pause and resume. Turn sound on and off. Test portrait and landscape, then open the navigation. If reduced motion is enabled, press Play first."}</p>
              <a href={"index.html?lang=en"}>{"Open homepage ↗"}</a>
            </div>
          </section>{"\n"}
          <section className={"step"}>
            <span className={"num"}>{"03"}</span>
            <div>
              <h2>{"Try the Studio"}</h2>{"\n"}
              <p>{"Start a new writing called "}
                <b>{"Private test"}</b>{" with two short lines. Add a photograph, its description and a short invitation. Adjust the crop. Save the draft, reopen it, and save a quotation image. Check that the downloaded image opens and both lines are readable."}
              </p>{"\n"}
              <p>{"For the full test, publish only to the private preview. Check that the photograph and title appear on the homepage and in Writings. Open the card, review the sharing text and email draft without sending, then withdraw it in the Studio. Refresh the old reader link. It should say the piece is unavailable. A draft remains in the Office."}</p>{"\n"}
              <a href={"office.html#studio"}>{"Open Studio ↗"}</a>
              <a href={"writings.html?lang=en"}>{"Check Writings ↗"}</a>
            </div>
          </section>{"\n"}
          <section className={"step"}>
            <span className={"num"}>{"04"}</span>
            <div>
              <h2>{"Trace a test letter"}</h2>{"\n"}
              <p>{"Use your own email and a fictional message such as "}
                <b>{"Testing my private inbox"}</b>{". Preview and submit once. Compare the receipt with the reference in your inbox. Refresh the inbox if needed. This creates a private test record."}
              </p>{"\n"}
              <a href={"connect.html?lang=en#letter"}>{"Write a letter ↗"}</a>
              <a href={"office.html#inbox"}>{"Open inbox ↗"}</a>
            </div>
          </section>{"\n"}
          <section className={"step"}>
            <span className={"num"}>{"05"}</span>
            <div>
              <h2>{"Review a reply"}</h2>{"\n"}
              <p>{"In that test case, enter "}
                <b>{"Office only"}</b>{" as a private note and "}
                <b>{"Thank you for writing"}</b>{" as the reply. Select Approved after typing, save and confirm. Open your email app. The draft should contain the reply alone, addressed to you."}
              </p>{"\n"}
              <p>{"You can close the draft without sending. For delivery confirmation, send only to yourself and verify receipt. Record "}
                <b>{"Draft only"}</b>{" if you stop at the draft. Mark the case handled once finished."}
              </p>
              <a href={"office.html#inbox"}>{"Review the test case ↗"}</a>
            </div>
          </section>{"\n"}
          <section className={"step"}>
            <span className={"num"}>{"06"}</span>
            <div>
              <h2>{"Confirm the destinations"}</h2>{"\n"}
              <p>{"Check that both listings show ZERO by Kunwar Surya in the correct format. Confirm both social links open your intended profiles. No purchase, follow or post is required. Mark Issue if any link points elsewhere."}</p>
              <p>{"For newsletter testing, subscribe with your own email on Writings. In the Office, open Newsletter and check that you appear once under Awaiting confirmation. No automatic email is sent. Use Prepare confirmation to send a test to yourself, confirm and check your status. Use the unsubscribe link in a new newsletter draft to remove your address or select Remove."}</p>{"\n"}
              <a href={"https://www.amazon.in/ZERO-1-Beginning-Kunwar-Surya/dp/9371395346"}>{"India · paperback ↗"}</a>{"\n"}
              <a href={"https://www.amazon.com/Zero-1-beginning-Kunwar-Surya-ebook/dp/B0G1P8VR9F/"}>{"US · Kindle ↗"}</a>{"\n"}
              <a href={"https://www.instagram.com/kunwarsuryarana/"}>{"Instagram ↗"}</a>
              <a href={"https://www.facebook.com/share/1DzpQA5oqT/"}>{"Facebook ↗"}</a>
            </div>
          </section>{"\n"}
          <footer>
            <h2>{"Your results"}</h2>
            <p>{"Copy the summary into our chat. Add the device, browser and step number for any issue. Leave out passwords, codes, addresses and private correspondence. Nothing is sent automatically."}</p>{"\n"}
            <textarea rows={"9"} readOnly={true} aria-label={"Review summary"} id={"result"} />
            <button className={"primary"} id={"copy"}>{"Copy results"}</button>
            <span id={"feedback"} role={"status"} />{"\n"}
            <p id={"storage"} />
            <p>{"Separate technical checks remain for hosted recovery, account separation and other device combinations. This checklist does not mark them complete."}</p>
          </footer>{"\n"}
        </main>{"\n"}
        <script dangerouslySetInnerHTML={{__html: "\nconst $=s=>document.querySelector(s),key='ks-09b-owner-v2'\ndocument.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})\nconst selects=[],names=[]\nlet auth='Unverified',saved=[]\ntry{saved=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(saved))saved=[]}catch{}\ndocument.querySelectorAll('.step').forEach((s,i)=>{\n const name=s.querySelector('h2').textContent\n const select=document.createElement('select')\n select.setAttribute('aria-label',name+' result')\n const choices=['Untested','Pass','Issue',...(i===4?['Draft only']:[])]\n choices.forEach(c=>select.add(new Option(c,c)))\n if(choices.includes(saved[i]))select.value=saved[i]\n select.onchange=update\n selects.push(select);names.push(name);s.append(select)\n})\nfunction update(){\n const values=selects.map(s=>s.value),passed=values.filter(x=>x==='Pass').length\n selects.forEach(s=>s.dataset.state=s.value)\n $('progress').value=passed\n $('#summary').textContent=passed+' of 6 passed · '+values.filter(x=>x==='Issue').length+' flagged'\n $('#result').value=['Phase 09B · Owner review','Office access · '+auth,...values.map((v,i)=>(i+1)+'. '+names[i]+' · '+v)].join('\\n')\n $('#feedback').textContent=''\n try{localStorage.setItem(key,JSON.stringify(values))}catch{$('#storage').textContent='Keep this tab open. This browser cannot save your choices.'}\n}\nasync function check(){\n $('#check').disabled=true\n try{\n  const res=await fetch('/api',{method:'POST',headers:{'X-Office':'review','Content-Type':'application/json'},body:JSON.stringify({action:'ownerStatus'}),signal:globalThis.AbortSignal?.timeout?.(12000)})\n  if(!res.ok)throw Error()\n  const {state}=await res.json()\n  auth=state==='active'?'Active':state==='activate'?'Activation required':'Owner unconfirmed'\n  $('#state').textContent=state==='active'?'Owner access confirmed. You can begin with Writings.':state==='activate'?'Your designated account can activate the Office.':'This account could not be confirmed as owner. Stop here and check which account you used.'\n }catch{auth='Unverified';$('#state').textContent='Access check unavailable. Open the Office in your signed-in browser, then retry.'}\n finally{$('#check').disabled=false;update()}\n}\n$('#check').onclick=check\n$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#result').value);$('#feedback').textContent='Copied'}catch{$('#result').select();$('#feedback').textContent='Use your device’s copy command.'}}\nupdate();check()\n"}} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
