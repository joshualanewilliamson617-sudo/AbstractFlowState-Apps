# Core 43 — Progress

A new session must be able to continue from this file.

## Where things are
- Repo: `joshualanewilliamson617-sudo/AbstractFlowState-Apps`, branch `main`. Only `core-43/` and `spartanburg-ai-sites-research/` are ours. Never touch other apps (Core 83 etc.).
- Live link (GitHub Pages, once on): `https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/core-43/`
- Full request and rules: see SPEC.md (features) and PLAN.md (architecture, data model, phase checklists).

## Status
- **Phase 0 — done.** Lane picked Look C (Chrome Blueprint) and approved the plan.
- **Phase 1 — done.** App shell (Look C, dark/light, PWA, offline), profile + signature + packages + settings + services list, project manager (create, duplicate, archive, trash with undo, search), guided intake, paste sorter with review, image pipeline, 21 style kits + kit editor + contrast fixes, single-page site renderer, device preview, single-file HTML export, copy section HTML, JSON/CSV project export/import, backups, AI assist (device key, no-key fallbacks), Google search preview.
- Tests: `npm test` (56 unit), `npm run e2e` (390/768/1024/1440, portrait + landscape, 0 console errors), `npm run lighthouse` (3 sample sites, 99–100 in all four, mobile + desktop), `npm run contrast` (252/252 axe passes).
- Reviewer pass done; all findings fixed (imports sanitized so files can't carry code, unused photos cleaned up, 3 signature styles, package reorder, service status, accessibility fixes). See SERVICES.md for service costs.
- Waiting on: Lane's logo file (emblem is an original stand-in until then).

## Decisions made by Lane
- Look: C, Chrome Blueprint.
- Repo: AbstractFlowState-Apps (public repo, so the bundled leads file is public business info only).
- Core 43 is standalone. Do not read, change or link Core 83 or other apps.

## Decisions made in planning (Lane can override)
- Backend: Cloudflare Workers + D1 + R2 (one account with Pages, DNS, Turnstile; free tier; deployable from a tablet via Workers Builds).
- Libraries vendored (JSZip, mammoth, PptxGenJS, pdf-lib); own SVG charts.
- Chat widget model default `claude-haiku-5-5` (cheap); Lane's AI assist default `claude-opus-5-5`. Both switchable.

## Phase 0 review
- Independent reviewer findings were all fixed (see PLAN.md section 8).
- Biggest decision from it: before Phase 6 (logins and client data), Core 43 moves to its own web address, because github.io storage is shared with Lane's other apps.

## Known issues
- Imported projects drop custom CSS and the form endpoint on purpose (safety) until those editors exist (Phase 3 / Phase 8).
- GitHub Pages status could not be checked from the build environment (network blocks github.io and the Pages API). Lane checks the link; steps to turn Pages on are in the Phase 0 message.

## Next
- Phase 2: Leads panel (PLAN.md checklist). Ask Lane the Phase 2 question first.
- Before Phase 11: ask whether clients use analytics themselves or only Lane.
