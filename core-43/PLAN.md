# Core 43 — Build Plan

## 1. Architecture at a glance

```
 ┌───────────────────────────── GitHub Pages (free) ─────────────────────────────┐
 │  core-43/  plain HTML + CSS + JS modules, no build step                       │
 │   • App (Lane)  index.html       • Client portal  portal/index.html            │
 │   • Signing page sign/index.html • Offline: service worker + IndexedDB        │
 └───────────────▲───────────────────────────────────────────────▲───────────────┘
                 │ HTTPS + bearer token                            │
 ┌───────────────┴─────────── Cloudflare (free tier first) ─────────┴─────────────┐
 │  Worker  core43-api   REST API, auth, Claude proxy, publish, Stripe/Resend/    │
 │                        Twilio calls, webhooks, cron (follow-ups, backups,      │
 │                        overdue invoices)                                       │
 │  D1      core43       relational data      R2  core43-files  images, PDFs,     │
 │                                                               site versions,   │
 │                                                               DB backups       │
 └───────────────▲──────────────────────────────────────────────────────────────┘
                 │ form posts, chat, visit pings (public endpoints, site key + Turnstile)
 ┌───────────────┴─────────── Client sites (Cloudflare Pages / Netlify / any host) ┐
 │  Static HTML exported by Core 43. No secrets. Work without the backend.        │
 └───────────────────────────────────────────────────────────────────────────────┘
```

- **Local-first.** The app keeps everything in IndexedDB (`navigator.storage.persist()` requested) and works fully offline. When a backend URL and login are set, a sync layer pushes and pulls changes. Sync uses the server's `rev` counter, not device clocks. Pages and sections sync as their own records, so two devices editing different sections don't overwrite each other. A true conflict saves the losing copy to `syncConflict` so nothing is lost.
- **Own origin before any secrets.** Browser storage is shared by everything on `joshualanewilliamson617-sudo.github.io`: every app in that repo and every other Pages repo. That's fine for Phases 1–5, where the only secret is Lane's optional device AI key, and the key screen says so. Before Phase 6 adds login tokens and client data, Core 43 moves to its own origin. The free option is a Cloudflare Pages project connected to this repo (for example `core43.pages.dev`, or `app.` on Lane's domain). GitHub Pages stays as a mirror.
- **Untrusted HTML never runs in the app.** Site previews, custom HTML blocks, imported .html and .docx output all render inside `<iframe sandbox="allow-scripts">` without `allow-same-origin`, so they can't read app storage. The app sets a strict meta CSP (GitHub Pages can't send headers).
- **Why a backend at all.** Secrets (Claude, Stripe, Resend, Twilio, Cloudflare tokens), client logins, public form endpoints, signatures with audit trails, webhooks and scheduled jobs can't live safely in a static site.

### Why Cloudflare Workers + D1 + R2 (not Supabase)
- Everything is on one account and one dashboard, which Lane already needs for Pages, DNS, Turnstile and Registrar.
- Free tier covers launch:
  - Workers: 100k requests/day.
  - D1: 5M reads/day, 100k writes/day, 5GB.
  - R2: 10GB, no egress fees.
  - Turnstile: free.
  - Cron triggers: included.
- Supabase free projects pause after a week of no activity, and its Postgres/RLS model is more to learn than a single Worker.
- Paid step, only if ever needed: Workers Paid $5/mo, which raises the limits a lot.
- Deploy from a tablet: Cloudflare dashboard → Workers → "Import a repository" (Workers Builds). It builds `core-43/backend` from GitHub on every push, so no terminal is needed. A wrangler CLI path is also documented.

### Monthly cost summary (free first)

| Service | Free option | Paid when needed |
|---|---|---|
| GitHub Pages (app) | Free | — |
| Cloudflare Workers / D1 / R2 / Pages / Turnstile / Web Analytics | Free tiers (Workers Free: 10ms CPU and 50 subrequests per request; D1: 500MB per database, 5GB per account) | Workers Paid $5/mo: recommended once real clients go live, because password hashing and batch cron jobs need more CPU and subrequests |
| Resend (email) | 3,000/mo, 100/day, 1 verified sending domain (Lane's: replies say "Business name via AbstractFlowState" with Reply-To set to the client) | Pro $20/mo when clients want mail sent from their own domain |
| Twilio (text) | none (each client business needs its own A2P 10DLC brand + campaign under Lane's account as an ISV; never one shared number) | about $1.15/mo number + $0.0083/segment + carrier fees + A2P 10DLC registration ($4.50 one-time brand, $15 vetting, $1.50–$10/mo campaign) |
| Stripe | no monthly fee | 2.9% + 30¢ per card, Billing 0.7% of subscription volume |
| Claude API | — | Haiku 5.5 $0.10/$0.50 per M tokens (chat widget), Opus 5.5 $4/$20 (best quality, default for Lane's AI assist). Lane picks. Estimate: a 10-message chat on Haiku 5.5 costs well under 1¢. |
| Zoho Mail | Free plan (up to 5 users, 1 domain) | Google Workspace from about $7/user/mo |
| Domain | — | about $10–$20/yr (estimate from the research; .com at Cloudflare Registrar is sold at cost) |

All prices will be re-checked against official pages at the phase where each service is added (rule: check docs, don't guess).

## 2. Folder layout (everything inside `core-43/`)

```
core-43/
  index.html              App shell (Lane). Loads css/ and js/app.js
  manifest.webmanifest    Installable app (Android "Add to Home screen")
  sw.js                   Service worker: offline cache for app + vendor + fonts
  SPEC.md PLAN.md PROGRESS.md
  BACKEND-SETUP.md PUBLISHING.md GOOGLE-BUSINESS-SETUP.md API.md BACKUPS.md
  .env.example            Names of every backend secret (no values)
  assets/
    emblem.svg  icons/ (192, 512, maskable)
    fonts/                Self-hosted OFL fonts for the app (no Google request needed)
  css/
    tokens.css            Brand colors, silver gradients, type scale, spacing (chosen look)
    base.css              Reset, typography, grid backgrounds, focus rings
    components.css        Panels with brackets, buttons, inputs, tables, tabs, sheets, toasts
    motion.css            Layer-slide transitions, grid-light activity, reduced-motion fallbacks
    print.css             Proposal, contract, invoice, report, flyer print layouts
  js/
    app.js                Boot: open DB, load settings, router, register service worker
    core/
      db.js               IndexedDB wrapper (stores, indexes, versioned migrations)
      store.js            In-memory state + change events + autosave queue
      router.js           Hash router (#/projects/:id/edit …) with forward/back slide motion
      history.js          Undo/redo (command pattern, 200 steps)
      ids.js util.js      IDs, dates, money in integer cents, escaping, debounce
      csv.js              RFC 4180 CSV parse/write
      sync.js api.js      Backend client + sync queue (Phase 6+)
      sanitize.js         HTML sanitizer for custom blocks and imports
    ui/                   Shell, nav, dialogs, toasts, sheets, forms, drag-sort, emblem loader
    profile/              Profile, signature pad, packages, settings, services
    leads/                Leads table, filters, statuses, reminders, CSV import/merge
    intake/               Guided intake, paste sorter, file import, image pipeline
    kits/                 Kit editor, starter kits, palette extraction, contrast + fixes
    editor/               Page list, section list, inspector, inline edit, form builder, nav/footer editors
    templates/            Section blocks (each: schema, defaults, variants, render) + format templates
    render/               Site renderer (shared by preview + export), SEO/schema, health check
    slideshow/            Deck builder, presenter mode, pptx export
    proposals/ contracts/ billing/ reports/ analytics/
    publish/              Publish flow, domain helper, DNS/email record generator, site status
    clients/              Client accounts, permissions, approvals (owner side)
    export/               HTML, ZIP, JSON, CSV, print-to-PDF helpers
    ai/                   AI assist (backend route or device key), no-key fallbacks
  site-runtime/           Tiny scripts embedded in exported client sites
    chat.js forms.js cart.js counter.js consent.js   (each < 10KB, no dependencies)
  portal/                 Client login area (separate page, same css/ and core/)
  sign/                   Public signing page for contracts
  vendor/                 Pinned copies: jszip, mammoth, pptxgenjs, pdf-lib (+ LICENSE files)
  data/
    spartanburg-leads.csv starter-kits.json packages.json (from research)
  backend/
    package.json wrangler.toml.example
    src/ index.js router.js auth.js db.js validate.js ratelimit.js
         routes/ (leads, projects, forms, chat, ai, publish, contracts, billing, stripe-webhook,
                  followups, reviews, reports, analytics, apikeys, webhooks, backups, portal)
         lib/ (claude.js resend.js twilio.js stripe.js cloudflare.js netlify.js pdf.js crypto.js)
    migrations/ 0001_init.sql …
    test/                 Vitest + @cloudflare/vitest-pool-workers (real Workers runtime)
  tests/
    unit/                 node --test for pure logic (csv, money, analytics, contrast, merge, health)
    e2e/                  Playwright: every screen at 1440, 1024 (both orientations), 768 (both), 390
  preview/looks.html      Phase 0 look options
```

Pages URL: `https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/core-43/`

## 3. Data model

All records have `id` (ULID string), `createdAt`, `updatedAt` (ISO), `deletedAt` (soft delete, null), and `rev` (number, for sync). Money is **integer cents**. Dates are ISO strings. The same shapes are used in IndexedDB stores and D1 tables (JSON columns hold nested arrays).

**Owner and settings**
- `profile`: name, businessName, logoAssetId, phone, email, serviceArea, website, signature {type: typed|drawn, text, font, svg, pngAssetId}, payment {payToName, mailingAddress, stripeNote, zelle, cashApp, checkInstructions, termsText}.
- `settings`: theme (dark|light|system), look (A|B|C), autosave (bool), backupFrequency, backendUrl, aiRoute (backend|device), aiModel, deviceAiKey (device-only, never synced), creditLinkDefault (bool), followupDefaults, analyticsAccess (owner|client; Phase 11 decision).
- `package`: name, slug, source (research|lane), category tags, setupMinCents, setupMaxCents, setupDefaultCents, monthlyMinCents, monthlyMaxCents, monthlyDefaultCents, termMonths, included [str], notIncluded [str], addOns [{name, setupCents, monthlyCents}], order, archived.

**Leads and clients**
- `lead`:
  - Research fields (match the CSV header exactly): businessName, category, area, publicPhoneOrContact, sourceUrl, hasWebsite (yes|no|facebook), mobileFriendly, hasChat, hasBookingOrdering, hasLeadForm, ratingText, lastSiteUpdate, score, scoreReason.
  - Lane's fields: website, email (public business contact only), status, notes, followUpAt, history [{at, from, to, note}], importKey (normalized name|area), inLatestImport (bool), projectId.
- `client`: leadId, businessName, contactName (business contact role only), email, phone, postalAddress (CAN-SPAM), timezone, sendingDomain, twilioMessagingServiceSid, twilioNumber, reviewLink, status (active|paused|ended), packageId, setupCents, monthlyCents, startDate, launchDate, creditLink (bool), publishMode (instant|approval), editPermissions [hours, specials, prices, menu, photos, announcements], googlePlaceId, stripeCustomerId.
- `user` (backend): email, passwordHash, salt, role (owner|client|staff), clientId, lastLoginAt, disabled. **Client** can edit what Lane allows and see invoices. **Staff** can edit the same content and see leads, orders and bookings, but not invoices, contracts or user management.
- `session` (backend): userId, tokenHash, createdAt, lastSeenAt, expiresAt, userAgent.
- `magicLink` (backend): userId, tokenHash, expiresAt, usedAt.
- `rateCounter` (backend): key (ip|site|apikey + route + window), count, windowStart.
- `syncConflict` (local): entityType, entityId, localCopy, serverCopy, at, resolved.

**Projects and content**
- `project`:
  - Identity: name, archived, clientId, leadId, category, format (single|multi|menu|booking|concept|proposal|datasheet|custom:<templateId>), kitId, status (draft|concept|live).
  - Business info: business {name, tagline, about, phone, email, address {street, city, state, zip}, geo {lat, lng}, serviceArea [str], hours [{day, open, close, closed}], hoursNote, social {facebook, instagram, tiktok, youtube, google, yelp, nextdoor}, team [{name, role, bio, photoAssetId}], faqs [{q, a}], testimonials [{text, author, source, approved}], needs {booking, ordering, quotes, store, emergency}}.
  - Content lists: services [{name, description, priceCents, priceText, unit, photoAssetId, featured}], menu [{category, items [{name, description, priceCents, tags, photoAssetId, available}]}], products [{name, priceCents, options, photoAssetId, description, inStock}], posts [{title, date, bodyHtml, coverAssetId, slug}], events [{title, date, time, place, description}], coupons [{title, details, code, expires}].
  - Pages: pages [{id, name, slug, inNav, seo {title, description, ogImageAssetId}, sections [section]}].
  - Site chrome: header {layout, sticky, mobileMenu}, footer {columns, showCredit, copyright}, nav [{label, pageId|url, children}].
  - Google: gbp {description, primaryCategory, secondaryCategories, services, posts [{text}]}.
  - Site settings: site {faviconAssetId, shareImageAssetId, cookieNotice, privacyPage, notFoundPage, customCss, chat {mode: rules|ai, greeting}, formsEndpoint, siteKey}.
- `section`: id, type, variant, hidden, data {…type-specific…}, style {bg, bgAssetId, pad, align, textRole}, overrides {elementPath: {size, weight, colorRole}}.
- `form`: projectId, name, fields [{id, type, label, help, required, options, step}], sendTo, smsConsent (bool), successMessage.
- `kit`: name, category, builtIn (bool), palette {primary, secondary, accent, bg, surface, text, muted, dark {…same keys}}, fonts {heading, body, headingWeight}, spacing (compact|normal|airy), radius (px), button (solid|outline|pill|sharp), shadow (0–3), imageTreatment (none|rounded|duotone|frame).
- `asset`: projectId, kind (logo|photo|gallery|og|favicon|signature|doc), mime, width, height, bytes, blob (local) / r2Key (backend), alt, originalBytes.
- `template`: name, kind (format|section-set), pages [{name, slug, sections [{type, variant}]}].

**Selling**
- `deck`: projectId, slides [{id, type (cover|gaps|concept|features|packages|results|next|closing|title|bullets|image|live|compare|prices), hidden, data, notes}].
- `proposal`: projectId, clientId, packageId, scope, priceSetupCents, priceMonthlyCents, timeline, included, notIncluded, validUntil, status.
- `contract`: clientId, templateKey, title, bodyHtml (merged), status (draft|sent|viewed|signed|declined), sentAt, viewedAt, signedAt, declinedAt, signToken (hashed), docHash (SHA-256), signedPdfR2Key, ownerSignature.
- `signature` (audit): contractId, signerName, signerEmail, method (typed|drawn), svg, ip, userAgent, at, docHash.
- `auditEvent`: entityType, entityId, action, actor, ip, userAgent, at, detail.

**Billing**
- `invoice`: clientId, number (C43-YYYY-NNNN), currency (usd), publicToken (hashed, for the pay page), checkoutSessionId, kind (setup|monthly|other), lineItems [{description, qty, unitCents, discountCents}], taxRateBps, subtotalCents, taxCents, totalCents, issueDate, dueDate, status (draft|sent|paid|overdue|void), sentAt, paidAt, checkoutUrl, stripeInvoiceId, remindersSent [dates], notes.
- `payment`: invoiceId, clientId, amountCents, method (stripe|cash|check|other), stripeId, at.
- `subscription`: clientId, packageId, monthlyCents, stripeSubscriptionId, status, startDate, nextBillDate.

**Activity on client sites (backend)**
- `submission`: siteKey, clientId, formId, data {…}, name, email, phone, message, smsConsent, consentText, pageUrl, source (form|chat|booking|quote|order), ip hash, at, status (new|contacted|won|lost).
- `order`: siteKey, clientId, items [{name, qty, unitCents, options}], totalCents, customer {name, phone, email}, method (email|text|paylink), status, at.
- `booking`: siteKey, clientId, service, date, time, customer, notes, status (requested|confirmed|declined|done).
- `bookingRules` (on project): mode (request|slots), days [{day, start, end}], slotMinutes, bufferMinutes, leadTimeHours, maxPerSlot, blackoutDates. "Request" mode is the default: the visitor proposes times and the business confirms.
- `chatConversation`: siteKey, clientId, messages [{role, text, at}], leadId, mode (rules|ai), tokensIn, tokensOut.
- `followupSequence`: clientId, steps [{delayMinutes, channel (email|sms), subject, body}], active.
- `message`: clientId, submissionId, direction (outbound|inbound), channel, to, from, subject, body, status (queued|sent|failed), providerId, at, sequenceStep.
- `optOut`: clientId, channel, address (email or E.164), at, source (STOP|unsubscribe link).
- `reviewRequest`: clientId, customerName, channel, to, sentAt, openedAt, link.
- `reviewCount`: clientId, date, googleRating, googleCount (entered by Lane from Google; never invented).
- `review`: clientId, author, text, rating, source, approved (bool), approvedAt.

**Reporting and analytics**
- `visitStat`: siteKey, date, path, views, referrerHost (daily aggregates only, no personal data).
- `salesEntry`: clientId, period (day|week|month), date, salesCents, customers, avgTicketCents, topItems [{name, qty, salesCents}], expensesCents, adSpendCents, websiteLeads, websiteOrders.
- `report`: clientId, month (YYYY-MM), data snapshot, summary, pdfR2Key, sentAt.

**Accounts, publishing and API**
- `changeRequest`: clientId, userId, field path, before, after, status (pending|approved|rejected), at, decidedAt.
- `siteVersion`: projectId, version, r2Prefix, fileCount, bytes, publishedAt, target (cloudflare|netlify), deployId, url.
- `domain`: clientId, name, registrar, connected, sslActive, lastCheckedAt, dnsRecords [{type, name, value}].
- `apiKey`: clientId, name, prefix, hash, scopes [content:read, leads:read, leads:write, orders:read, orders:write, bookings:read, bookings:write, forms:read, products:read, products:write], lastUsedAt, revokedAt.
- `webhook`: clientId, url, events [str], secretEnc (AES-GCM encrypted with the `WEBHOOK_ENC_KEY` Worker secret, because HMAC signing needs the real secret; shown once on creation), active.
- `webhookDelivery`: webhookId, event, payload, attempt, status, responseCode, at.
- `backup`: kind (local|d1), r2Key, bytes, at, recordCounts.

## 4. Backend design

- **Routing.** `/v1/...` JSON REST. Public: `/v1/public/:siteKey/forms`, `/chat`, `/visit`, `/order`, `/booking`. Auth: `/v1/auth/login`, `/v1/auth/magic`, `/v1/auth/logout`. Owner: everything. Portal: scoped to the user's client. API keys: `/v1/api/*` scoped.
- **Auth.**
  - PBKDF2-SHA256 (WebCrypto) with 100,000 iterations (the Workers maximum), a 16-byte salt per user and a server-side pepper (`PASSWORD_PEPPER` secret).
  - First owner login uses a one-time `SETUP_TOKEN`, deleted after setup. No permanent password secret.
  - Sessions are opaque random 32-byte tokens (not signed tokens), stored hashed in the `session` table, sent as `Authorization: Bearer`. Bearer tokens avoid third-party cookie problems, because the app on github.io and the API on workers.dev are different sites.
  - The token lives in IndexedDB; idle expiry is 30 days for the owner and 7 days for clients.
- **Validation.** A small schema validator per route (types, lengths, enums, email and phone formats). Size limit is 64KB for JSON and 10MB for uploads.
- **Spam and abuse.**
  - A honeypot field and a time-to-submit check.
  - Turnstile `siteverify` on public forms.
  - Per-IP and per-site rate limits (D1 counter in a fixed window, plus the Workers Rate Limiting binding when available).
  - CORS allow-list per site.
- **Claude.**
  - Official `@anthropic-ai/sdk`, bundled by Workers Builds.
  - Model settings: chat widget defaults to `claude-haiku-5-5` (cheap, fast; its $0.10/$0.50 price is for prompts up to 100K tokens, and chat prompts are far smaller). Lane's AI assist defaults to `claude-opus-5-5` with explicit `effort`. Both are switchable in Settings.
  - Opus 5.5 calls use server-side fallbacks (beta `server-side-fallback-2026-07-01`, `fallbacks: "default"`). Haiku has no server-side fallback, so a refusal falls back to the rule-based answer.
  - Business info goes in the system prompt, cached only when it's long enough to cache. A max-tokens cap and per-site daily budget are applied.
  - If the call fails, the widget falls back to rule-based answers.
- **Email (Resend), text (Twilio), Stripe, Cloudflare and Netlify APIs.** Thin `fetch` clients in `lib/`, each with timeouts and retries. Secrets come from Worker secrets.
- **Lead replies.** The first auto-reply is sent inside the form request with `ctx.waitUntil`, so it goes out in seconds. Later sequence steps come from cron.
- **Email rules.** Every marketing or follow-up email has a `List-Unsubscribe` + `List-Unsubscribe-Post` header, a visible unsubscribe link, and the client's postal address. Opt-outs take effect immediately, well inside the 10-business-day limit.
- **Text rules.**
  - Each client has its own A2P 10DLC brand and campaign, and its own number (Twilio Messaging Service).
  - The form consent text names the business, says message frequency varies, says "Msg & data rates may apply", and says "Reply STOP to opt out, HELP for help". The exact consent text and page URL are stored with each submission.
  - Inbound route `/v1/twilio/inbound` (signature-verified) handles STOP/START/HELP, logs replies, and stops sequences on any reply.
  - Quiet hours: no texts before 8am or after 9pm in the client's time zone.
- **Stripe.** Each invoice gets its own Checkout Session (or Stripe Invoice) with `metadata.invoiceId`, so payments match exactly. Reusable Payment Links are only for the store. The webhook is verified with SubtleCrypto HMAC-SHA256 over the raw body, with a 5-minute timestamp tolerance.
- **Contract signing.**
  - At send time, the Worker stores a canonical copy of the contract and its SHA-256 hash.
  - The signer confirms their email with a one-time code and accepts an ESIGN/UETA consent to sign electronically. The Worker records the signature, IP, user agent and time against that stored hash.
  - The signed PDF is built from the stored copy with pdf-lib + fontkit (embedded fonts for typed signatures) and includes an audit page. The Worker re-checks the hash and stores the PDF in R2.
- **PDFs without a browser.** Monthly reports, invoices and signed contracts are drawn with pdf-lib layout code (`backend/src/lib/pdf.js`), not HTML, so cron can make and email them. Browser print-to-PDF stays for on-screen documents.
- **Live-site slides in .pptx/PDF.** The app captures phone and desktop images of the concept site in the browser: SVG `foreignObject` → canvas, with fonts and images inlined. If capture fails, a styled mock-up drawn from the site's own sections is used instead.
- **Cloudflare Pages publishing.** Built on the Direct Upload API from the Worker (upload token → hashed file upload → deployment). Phase 7 starts with a small proof against the official docs. If that path changes, it falls back to Workers Static Assets or the Netlify zip deploy, which is simple and well documented.
- **Scheduled jobs (cron).**
  - Every 5 min: follow-up queue, webhook retries.
  - Daily: overdue invoices and reminders, D1 → R2 backup (keep 30), domain/SSL checks, visit rollups.
  - Monthly: draft client reports.
- **PDFs.**
  - Documents use print CSS in the browser.
  - Signed contracts: the browser renders the PDF with pdf-lib (including an audit page), then the Worker checks the hash and stores it in R2.
- **Testing.** Vitest with `@cloudflare/vitest-pool-workers` (real `workerd`, local D1/R2). It covers every endpoint for auth, validation, scopes, rate limits and webhooks signatures.

## 5. Libraries (vendored into `vendor/`, pinned, with licenses)

| Library | Why | Loaded |
|---|---|---|
| JSZip (MIT) | Multi-page site .zip export | On demand |
| mammoth.js (BSD-2) | .docx import to clean HTML | On demand |
| PptxGenJS (MIT) | Real editable PowerPoint export | On demand |
| pdf-lib (MIT) | Signed contract PDFs with audit page; invoice PDFs to store | On demand |
| Own code | Charts (SVG), CSV, drag-sort, color math, sanitizer, router, IndexedDB | Always — small and tailored, avoids heavy deps |
| Fonts | Self-hosted OFL fonts for the app (chosen look); Google Fonts links for client kits (exported sites self-host the 2 chosen fonts in the zip for speed and privacy) | — |
| Dev only | Playwright (e2e + screenshots), Lighthouse (export scores), Vitest + workers pool (backend) | Not shipped |

Vendored instead of CDN so presenter mode and the whole app work offline and nothing breaks if a CDN changes.

## 6. Testing plan (every phase)

1. `node --test tests/unit` — pure logic. Includes data saving with fake-indexeddb, CSV, merge, money and billing math, analytics math, contrast, export structure.
2. Playwright e2e at 1440×900, 1024×768, 768×1024, 1024×768 landscape, 768 landscape, 390×844 (Moto G-like). Checks zero console errors, no horizontal overflow, and screenshots that I look at.
3. Lighthouse on exported sample sites (one per top-3 category) must score 90+ in all four categories.
4. Backend: Vitest in the Workers runtime.
5. Reviewer subagent (did not write the code) → fix → re-test.

## 7. Phase checklists

**Phase 0 — Plan and look**
- [x] Research found and read; no CLAUDE.md exists
- [x] Look preview (3 variations), tested at all sizes, zero errors, contrast passes
- [x] SPEC.md, PLAN.md, PROGRESS.md
- [ ] Lane approves plan and picks a look (and sends logo file when ready)

**Phase 1 — Shell, profile, projects, intake, kits, single-page site, preview, HTML export** (16+ starter kits: the 12+ in SPEC, plus variants)
- [ ] Tokens + components for the chosen look, emblem, light/dark, motion, PWA manifest, service worker
- [ ] IndexedDB layer with migrations, store, autosave, local backup snapshots, JSON export/import
- [ ] Profile + signature pad + packages (from research) + settings + services list
- [ ] Project manager: create, duplicate, archive, delete with undo, search
- [ ] Guided intake (all steps), paste sorter with review screen, image pipeline
- [ ] 16+ starter kits + kit editor + apply instantly
- [ ] Section blocks needed for a full single-page site + renderer + device preview
- [ ] Single-file HTML export; copy any section's HTML (SPEC 20.5); Lighthouse 90+ on a sample
- [ ] AI assist (SPEC 21): device-key route, review box, no-key template versions for tagline, about text, services and FAQs
- [ ] Unit + e2e tests, review, fixes, PROGRESS.md, push

**Phase 2 — Leads**: bundled research CSV, import/merge preview, filters, statuses + history, notes, follow-ups, reminders, start project from lead, export, AI/no-key outreach draft from a lead's gaps (SPEC 21).

**Phase 3 — Editor**: full section library with variants, drag (touch + mouse + keyboard), inline editing, undo/redo, per-element overrides, custom HTML/CSS, form builder, palette from logo, contrast fixer, nav/header/footer editors.

**Phase 4 — Sites**: multi-page, menu/ordering + cart, store, booking/quote pages, blog, events, coupons, SEO + JSON-LD + sitemap + robots + OG, favicon/share image generators, 404, cookie notice, privacy template, health check, ZIP export, Google Business helper screen (SPEC 8.6).

**Phase 5 — Selling**: concept demo, deck builder, presenter mode (offline), live-site slides, .pptx + PDF, proposals, data sheet, custom templates, full file import (txt/md/csv/json/html/docx), 2–3 design options (SPEC 6.6), AI/no-key proposal text (SPEC 21).

**Phase 6 — Backend**: move app to its own origin, Worker, D1 schema + migrations, R2, auth + roles, sync, security layer, Claude proxy, AI assist backend route (SPEC 21.4), BACKEND-SETUP.md, Workers tests.

**Phase 7 — Publishing**: Cloudflare Pages + Netlify deploys via backend, versions in R2, rollback, domain check, DNS + email records, site status, PUBLISHING.md.

**Phase 8 — Chat and follow-up**: site-runtime chat (rules → Claude via backend), forms into backend, auto-replies, sequences, TCPA/CAN-SPAM handling, opt-outs.

**Phase 9 — Contracts and billing**: templates, signing page with audit trail + signed PDF, invoices, Stripe links/subscriptions/webhook, reminders, income dashboard, tax CSV.

**Phase 10 — Client login**: portal, permissions, approvals with diff, client views.

**Phase 11 — Reviews, reports, analytics** (ask analytics question first): review booster, visit counter, monthly reports + email, sales entry + CSV, stats, charts, recommendations, AI/no-key report summary (SPEC 21).

**Phase 12 — API and backups**: API keys + scopes + rate limits, webhooks + deliveries, API.md + in-app reference, D1 → R2 daily backups + restore, BACKUPS.md, GOOGLE-BUSINESS-SETUP.md.

**Phase 13 — Polish**: three complete demos from real top leads (one per top-3 category, concept-labeled, public info only), full device test pass, final review, fixes.

## 8. Phase 0 review: what changed
An independent reviewer checked the spec, plan and preview. What was fixed:
- Own origin before secrets; sandboxed previews; meta CSP.
- Webhook secrets encrypted, not hashed.
- Every SPEC item now has a phase (AI assist, Google helper screen, copy section HTML).
- Correct Workers Free limits, D1 per-database size and Resend's domain limit.
- Per-client A2P texting with quiet hours, inbound STOP handling, and consent text and page URL stored as proof.
- Checkout Sessions per invoice.
- Server-side contract hash, email code and ESIGN consent.
- Server-side PDF layout for cron emails.
- Slide image capture.
- Rev-based sync with per-section records.
- New tables: session, magicLink, rateCounter, syncConflict, bookingRules.
- Package price ranges.
- Preview: no red, 44px targets, working emblem animation, live status region, more contrast checks (brushed grain, ghost button, outlines).
