# Kunwar Surya | Phase 10E frozen handover

1 January 2027 • Studio v17 • Ready for developer staging. Production launch requires owner approval.

## Scope and evidence

This package supersedes the earlier Phase 10E archive. Keep it as an immutable baseline and make future changes on a new branch. Verify the extracted files from the project root with `sha256sum -c SHA256SUMS`. Read README.md for setup and the hybrid React architecture. Do not deploy the local owner simulator.

- Private Studio source commit 5a0e6c5607dc508dae88b1f9151be6383e38d2b8. The hosted application and the React conversion are distinct builds.
- Standalone public test page v4, commit c7d0c83c4e226025974cf7d29503d945c47d34c8. Its English sample is outside the delivery tree. Keep that test URL out of production links.
- Owner confirmed receipt of the full card, four-line caption and URL on mobile. The final change adds WhatsApp bold markup around the title alone and matches the two English action labels. Confirm the visual result on a phone before launch.
- Node 24 clean install, React build, regression tests, candidate type check and candidate build passed. See QA. Re-run npm test and node QA/language-check.mjs after installing dependencies.
- All 60 ZERO passage captions and language-specific destinations passed offline checks. Both card designs encoded for all 60 passages. File generation does not verify every glyph on each device. Test Arabic direction, Indic scripts, CJK fonts, mobile line wrapping and both major mobile operating systems.
- The published edition controls the language. Publish a separate reviewed edition per language, including any custom invitation. Changing a menu language does not translate a manuscript. The full-card action depends on browser file sharing. Keep the text link and manual fallback.

## Owner before transfer

1. Keep this ZIP and name one technical lead. Share the ZIP privately. Retain control of the domain, mailbox and daily publishing account. No credentials or live data are needed to run the demonstration.
2. Confirm who owns hosting, backup storage and billing. Ask the lead to propose a staging host if undecided. Use separate named accounts for the author and the technical lead.
3. Decide when to remove the public sample. Only the sample should be public for this test.

## Developer before launch

1. Build locally, then stage on a separate project. Replace the original project ID and use separate storage and authentication. Disable rehearsal recovery and seed routes. No production writes or DNS changes during testing.
2. Verify real sign-in, sign-out, recovery, revoked sessions, account separation and denied access for visitors. Author controls publishing. Technical administration must be tested independently. Confirm private enquiries and subscriber data remain restricted.
3. Verify database migrations on a copy, restart persistence, backup restoration, withdrawal, scheduling, consent and unsubscribe. Use test addresses for manual mail delivery. No Gmail inbox integration is required.
4. Validate official-domain canonical links, article previews, separate sharing actions, mobile cinema loading and multilingual navigation. Check the large third cinema video on a slow connection. Return staging links, test evidence and rollback steps to the owner.
5. Obtain separate approval for cutover. Preserve existing domain mail records. Verify the live site and restore the previous release if critical checks fail.
