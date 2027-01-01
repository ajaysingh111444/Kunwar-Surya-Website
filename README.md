# Kunwar Surya | React developer handover

Phase 10E • 1 January 2027 • Studio v17 • Frozen development handover. Read START_HERE.md first.

Start at this folder. The main project is React 19 with JavaScript and JSX. The Hosted folder is a complete tracked snapshot of the private website at 5a0e6c5607dc508dae88b1f9151be6383e38d2b8. Its older README describes earlier phases. This guide supersedes it for the React package and WhatsApp cards.

## Run the local rehearsal

Use Node.js 24 and npm. Work in a short local path. Run these commands in the folder containing this file.

```sh
npm ci
npm test
node seed.mjs
npm start
```

Open [Home](http://127.0.0.1:4173/), [Writings](http://127.0.0.1:4173/writings?lang=en) and [Publishing Studio](http://127.0.0.1:4173/office.html#studio). Stop with Ctrl+C. After JSX changes use `npm run dev` to rebuild and start. Node can print an experimental SQLite notice.

The optional seed sets up a simulated local owner and adds The Light in the Window only to an empty local post collection. Omit it to start empty, then open Office and activate the simulated account. The local store is .local/rehearsal.sqlite and persists across restarts. To start again, stop the server and move .local aside. Never put real enquiries or subscriber information here. The demo treats all local visitors as the same owner. Never expose this server, forward its port or use it as a production login. No real account, signing secret, visitor record, hosted database, deployment credential or developer grant is included.

## Code map

| Path | Responsibility |
| --- | --- |
| src/pages and src/routes.jsx | 94 editable React page documents including the translated pages, Office and shared utilities. React DOM creates static markup at build time. |
| src/Writings.jsx and src/Card.jsx | Client React components for the latest posts, archive, language and category filters, article links, pagination and newsletter signup |
| src/actions.js | Event bindings for the converted document controls |
| build.mjs | Builds dist/web and bundles the interactive React feed. The build copies shared media and existing behaviour modules from Hosted/public. |
| Hosted/public | Fonts, author images, covers, videos, styles and JavaScript for cinema, 3D book, page edits, dashboard, image compression and sharing. The baseline HTML and folio.js here are preserved for regression comparisons. Edit the React equivalents under src. |
| Hosted/app/api | Permissions, enquiries, publishing, image storage, readership, subscriptions and page copy |
| Hosted/app/piece | Server-rendered article HTML, dynamic sharing metadata and the 60 translated passages |
| Hosted/drizzle, Hosted/worker | Original schema and hosted runtime |
| local.mjs and server.mjs | Loopback-only rehearsal adapter with Node SQLite |
| verify.mjs and Hosted/tests | Repeatable conversion, editorial, access and regression tests |

This is a hybrid React conversion. The interactive reader feed uses React hooks. Existing cinema, Office, sharing and reading scripts still manipulate the DOM. The dedicated article endpoint returns server HTML for link previews. Keep these scripts and backend routes when integrating. Opening files directly or serving only dist/web loses application functionality. Keep data-ks-copy identifiers, locale keys and cinema filenames stable. The same images and fonts are reused across languages.

## Build the hosting candidate without deploying

After npm test in the root, run the following in a clean working directory. The staging script refuses to overwrite a previous candidate.

```sh
node stage.mjs
cd candidate
npm ci
npx tsc --noEmit
npm run build
```

This combines the React output with the existing Vinext worker, API and original deployment configuration. Use the generated candidate only for a controlled staging environment. Do not publish it to the current project by accident. Check .openai/hosting.json and replace the original project identifier for a separate staging environment. Keep the database binding DB. Apply Hosted/drizzle/0000_funny_adam_destine.sql once on an empty database only. Use an authorised backup and migration process for existing data. Confirm recovery in isolation before switching traffic.

The original runtime uses platform sign-in and a server-side KS_BOOTSTRAP_EMAIL for initial owner activation. On a different host, integrate verified server sessions and a compatible database adapter. Preserve the API permissions and revision checks. Never trust a browser-supplied identity. Configure the final canonical origin and language alternates, clean URL rewrites, article GET /piece, POST /api, media range requests and private cache controls. Use a separate signed-in staging account to check publishing and a signed-out browser to check reader access before launch.

## Access and launch decisions

The author requested technical Super Admin access for the head developer and daily Admin control for the author. The current app calls its sole publisher Owner. Editor can draft. Manager and Assistant handle permitted correspondence. The Office Super Admin role is restricted to technical health checks. No developer has been assigned. Admin · Owner remains the author. Application roles do not grant infrastructure permissions. Keep daily editorial ownership with the author. Provision technical access separately in source control and hosting using named accounts and recovery controls. Test both boundaries before release. Never share the author's login.

The missing rehearsal was reconstructed in private v9. The author confirmed visibility after a fresh browser visit. Midnight and no portrait were verified in storage. The root cause of the original disappearance was not established. Version 9 added server readback and reuses existing records. Retire the private recovery action and rehearsal routes for production. Never seed real production data using the local fixture.

Hosting remains undecided. The hosted Office uses platform sign-in, while the local demo simulates an owner. Confirm the final host and identity adapter, then retest sign-in, sign-out, role assignment and suspension with separate named staging accounts before launch.

Use the per-article Ivory or Midnight design and portrait switch. Card artwork contains the category, title, up to four displayed lines, byline and optional portrait. Read now is a live link on the web preview. On supported phones choose Share full card & link and select WhatsApp. The browser supplies a JPEG and a caption containing the WhatsApp-formatted bold title, author, opening lines, invitation, translated Read more label and direct article URL. Share link on WhatsApp uses the text-only path. On browsers without file sharing, attach the saved card and paste the caption. The private article requires owner access. The URL and personal invitation belong in the caption. A JPEG has no clickable region. Test sharing to your own WhatsApp chat on a phone. Check that the image and caption arrive together and that the link opens the exact article. If text is dropped use Copy caption & link. Public link previews depend on publicly reachable metadata and the recipient's app.

The owner sends individual messages manually. Copy & open Gmail copies only the message and opens Gmail in a separate tab. The recipient and subject remain in the Studio. The mailto alternative is retained. No mailbox integration or automated email is enabled. Confirm the final URLs, outgoing mail, mobile performance, accessibility, privacy notices, backup restoration and asset permissions before launch. Retain the previous release for rollback. No deployment is performed by this package.
