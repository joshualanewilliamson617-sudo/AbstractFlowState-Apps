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
- **Phase 2 — done.** Leads: the 90 research leads ship in `data/spartanburg-leads.csv` (copy of the research file; a unit test checks they match) and load with one tap through an import preview. Filters (category, area, status, score range, gaps, follow-up, search by name/phone/notes), 6 sorts, status pipeline with history, notes autosave, follow-ups with date + optional time, quick-set buttons, Done. Reminders (overdue / today / this week) on Home and Leads, count badge on the Leads nav item. Calendar: Google Calendar link + .ics file per lead, and "Add all to calendar". Re-import matches by business name + first town (falls back to the name alone when unique), previews every change, keeps Lane's fields, flags rows missing from the file, never brings back deleted leads, snapshots first. Add/edit by hand, delete with undo, Deleted view with restore. Export CSV (research columns + Lane's columns, formula-safe). Start project from lead (public info, gaps saved on the project as `leadInfo`, ratings never copied into the site, status only changes if Lane ticks it). Outreach draft from the lead's gaps (template, or Claude with a key).
- **Phase 3, editor: mostly done (Dec 14, 2026).** Pages tab, Sections tab, tap-to-edit text, section settings, undo and redo.
- **Phase 4, templates and export: mostly done (Dec 15, 2026).** Multi-page sites, ZIP export with 404, robots and sitemap, site health check, store with cart, booking, blog, cookie notice. Not done: menu ordering, favicon and share image makers, Google Business helper.
- **Also built Dec 15, 2026:** Core 12 (Glyphora), Core 17 (Print Press), # Generate website, photo Library. On GitHub since 2027-01-02.
- Waiting on: Lane's logo file (emblem is an original stand-in until then).

## Decisions made by Lane
- Look: C, Chrome Blueprint.
- Follow-up reminders: inside Core 43 AND addable to the phone calendar (free: Google Calendar link + .ics file). Lane answered "Yes" to the either/or question; read as both.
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
- The bundled `data/spartanburg-leads.csv` is a copy. If the research file changes, copy it over (the unit test fails until they match).
- Imported projects drop custom CSS and the form endpoint on purpose (safety) until those editors exist (Phase 3 / Phase 8).
- GitHub Pages status could not be checked from the build environment (network blocks github.io and the Pages API). Lane checks the link; steps to turn Pages on are in the Phase 0 message.

## Next
- Phase 3: Editor (PLAN.md). Ask Lane the Phase 3 question first.
- Before Phase 11: ask whether clients use analytics themselves or only Lane.
