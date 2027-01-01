# Kunwar Surya · Phase 09

Private release candidate for the author's website. The public website operates separately. This repository contains the website, Office and editorial workflow. No private letters, live database backup or sign-in credentials are distributed.

## Local development

Use Node 24 with npm and start in the project root. The three Node tests below require no additional packages. They use synthetic records only.

```sh
node tests/office.mjs
node tests/release.mjs
node tests/website.mjs
npm ci
node node_modules/typescript/bin/tsc --noEmit
npm run build
```

The Worker is built under `dist/server` and the browser assets under `dist/client`. A static upload of the public folder alone will omit the API. Keep the D1 binding named `DB`. Start with an empty local database. Apply the migration once, after building the server.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_funny_adam_destine.sql
npm run dev
```

Use the development server address it prints. Check /index.html, /writings.html?lang=en, /connect.html?lang=en and /office.html. On a portable development machine the bundled local sign-in simulator uses seedy@sites.test. For that isolated environment only, put KS_BOOTSTRAP_EMAIL=seedy@sites.test in an ignored .dev.vars file before starting the development server. Keep the development server local. Never publish its mock identity or reuse this sample address in hosting. The production build requires the hosting provider’s identity layer.

## Application map

- `public/` contains 15 language versions of the homepage, Books, Universe, Writings, The Architect and Media. Connect renders its language from text.js. Office administration is in English.
- `app/api/route.ts` reads the hosted identity. `app/api/handler.mjs` validates requests. `app/api/store.mjs` manages the database operations. The server chooses a visible release on each read. Dates are Unix milliseconds and schedule input uses the editor’s local timezone.
- `db/schema.ts` is the source schema. `drizzle/` contains ordered migrations. Never modify applied migrations. For new schema changes run npm run db:generate, review the SQL and apply pending changes in order.
- `scripts/metadata.mjs` writes canonical and alternate links. Run with the approved KS_PUBLIC_ORIGIN if the public domain changes. The default is the current public site. Check the rendered source before release.
- `tests/` contains the repeatable regression checks. The site audit tests source references and selectors. A video warning relates to the original desktop cosmic film. Its mobile alternative is under 2 MB.

## Operations

Use the associated handover notes for acceptance, release and recovery. The Sites source identity belongs to the author. A portable export omits that identity. Use a separate staging site for any independent installation and bind its own database and secrets. The protected Office depends on authenticated platform identity. Keep access restricted until the owner has activated the Office and reviewed the results.

No automated email service is configured. An approved reply can be opened in the owner's email application or copied. Marking a case handled records a workflow decision only.

## Writings and newsletter · private revision 4

Use Node 24. Run `node tests/writing.mjs` in addition to the original checks. Rebuild the derived passage data with `node scripts/folio.mjs` after editing any of the existing passage texts, translated navigation or scripts/folio.txt. Review the generated catalog and rerun all tests. The Worker serves /piece and both image sizes. Preserve query strings and forward the canonical origin. Never cache withdrawn editions or administrative responses publicly.

Homepage cards show the latest three effective releases in any language. Approved ZERO passages fill spare positions. The Writings page searches titles, topics, published summaries and embedded passages. Languages are labelled and filterable. Individual pages use the original language of the post. The existing catalogue has longer selections in English, Hindi and Spanish and shorter selections in the remaining languages. Titles and publication times come from the live snapshot. The Studio also supports stories and blog posts. Write a short personal question that belongs to the piece. Preview the photo and crop before release.

The browser makes two JPEGs, 1200 by 630 and 600 by 315, from an accepted photo. No original is sent. Allow long enough for a phone to decode the image. A 20 MB local input limit and adaptive size budgets apply. Photo records are shared by content digest, referenced by drafts, history and editions. Base64 adds storage overhead. Images can persist after withdrawal for editing and historical revisions. Audit unused pictures under the retention plan before any cleanup. New item kinds use the existing items schema. Only editors and the owner can fetch unpublished photos. Public images must match the effective post and its release timestamp.

Subscription requests require explicit consent. The owner opens each confirmation in the local mail client. The recipient must use a personal link and press confirm. Confirmation rotates that link. A newsletter draft includes a personal unsubscribe link. The recipient must confirm removal. The owner may also remove an address. Never forward, group, log or expose personal links. No automated email provider is connected. Use only the owner's test address on the restricted preview. Production requires a tested public confirmation route, a sending process, a retention policy, consent text and delivery tests. Never migrate private test addresses.

The preview sign-in gate prevents outside social platforms from fetching cards. Test external embeds after the owner authorises public access. Mail drafts include text and a URL. Native photo sharing depends on browser and receiving app support. Retest links, cached images and confirmations when changing domains. Keep QA pages and synthetic identities out of public deployment.

## Page editing and WhatsApp · private revision 5

The Office's Website content section exposes selected plain-text fields in seven page families across fifteen languages. Editors can save drafts. Owners can publish a whole page-language pair after seeing the changed text and restore the previous version into the editor. Update each translation separately. Role checks are server-side. The page item holds the current draft, published changes and one previous publication. Optimistic revision checks reject stale writes. Page copy is applied on load. Baseline HTML remains the offline fallback. Writings passage changes are also applied by the individual page renderer. Static text embedded in older book dialogs, artwork, navigation, forms, structured data and videos is outside this editor.

Keep the field identifiers stable when changing templates. After regenerating static content run node scripts/folio.mjs and node scripts/site-copy.mjs in that order, inspect the field mapping against existing overrides, then run the four test suites. Regeneration is unnecessary for routine dashboard edits. Review reader and page content in each language in staging before public release.

The article WhatsApp button prepares a JPEG using the cover, headline, author, invitation and current canonical URL, with a locally generated QR code. The caption includes the link. Studio drafts show a placeholder until published. Article pages offer the native file share sheet on compatible devices. Otherwise the reader can save the image and copy the caption. The receiving application may omit captions. Confirm image, caption and link in a self-chat on a real phone. Private links still require access. Avoid distributing preview URLs. The original QR library and MIT notice are in public/qr.js.
