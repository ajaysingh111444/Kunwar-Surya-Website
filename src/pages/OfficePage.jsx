// Server-rendered React document. Inline scripts and styles are trusted, fixed source literals.
export default function OfficePage() {
  return (
    <html lang={"en"}>
      <head>
        <meta charSet={"utf-8"} />
        <meta name={"viewport"} content={"width=device-width, initial-scale=1"} />
        <meta name={"robots"} content={"noindex"} />
        <title>{"The Author’s Office · Kunwar Surya"}</title>
        <link rel={"icon"} href={"silver.webp"} />
        <link rel={"stylesheet"} href={"office.css?v=14"} />
      </head>{"\n"}
      <body>
        <aside id={"sidebar"}>
          <div className={"identity"}>
            <img src={"silver.webp"} alt={""} />
            <span>{"Kunwar Surya"}
              <small>{"THE AUTHOR’S OFFICE"}</small>
            </span>
          </div>
          <nav aria-label={"Office sections"} />
          <div className={"owner"}>
            <strong>{"KS"}</strong>
            <div>{"Signing in…"}</div>
          </div>
        </aside>{"\n"}
        <main>
          <header>
            <button id={"menu"} aria-controls={"sidebar"} aria-expanded={"false"} aria-label={"Toggle menu"}>{"☰"}</button>
            <h1 tabIndex={"-1"}>{"The Author’s Office"}</h1>
            <span className={"demo"}>{"Private preview"}</span>
            <button id={"info"}>{"Guide"}</button>
          </header>
          <div className={"notice"}>{"Private review · No outgoing email or public releases."}</div>
          <div id={"workspace"} aria-busy={"true"}>{"Connecting…"}</div>
        </main>{"\n"}
        <dialog aria-labelledby={"dialog-title"}>
          <button id={"close"} aria-label={"Close"}>{"×"}</button>
          <h2 id={"dialog-title"} />
          <section />
        </dialog>
        <div id={"toast"} role={"status"} />{"\n"}
        <script src={"text.js"} />
        <script src={"common.js"} />
        <script src={"folio-data.js"} />
        <script src={"press.js?v=13"} />
        <script src={"qr.js"} />
        <script src={"wa-card.js?v=17"} />
        <script src={"page-editor.js?v=17"} />
        <script src={"office.js?v=13"} />
        <script src={"/actions.js"} />
      </body>
    </html>
  )
}
