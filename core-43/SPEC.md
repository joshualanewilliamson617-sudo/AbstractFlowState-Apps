# Core 43 — Product Spec

Core 43 is Lane's all-in-one tool for an AbstractFlowState website business in Spartanburg, SC:
find clients, pitch them, sign them, build their sites, publish them, bill them, and prove value every month.

Each feature below is written as **user actions** with **acceptance criteria** ("I can do X, and Y happens").
"I" = Lane (owner). "Client" = a business that pays Lane. "Visitor" = a member of the public on a client site.

Ground rules that apply to every feature:

- **G1 Original.** No copied interface, branding, names, layouts or code from Wix, Claude, Squarespace or anyone else.
- **G2 Honest data.** Sample data is always labeled "Sample". Reviews, ratings, testimonials and numbers about real businesses are never invented. Estimates are labeled "Estimate".
- **G3 No secrets in the browser.** API keys for Stripe, Resend, Twilio, Cloudflare and Claude live only on the backend (Worker secrets). The one exception is Lane's own optional AI key in Settings, stored only on his device behind a clear warning; it is never written into exported or published client sites.
- **G4 Works offline-first.** Every builder feature works with no backend and no internet after first load. Backend features say plainly "Needs backend" until connected.
- **G5 Accessible.** Core 43 and every exported site pass WCAG AA contrast, work by keyboard, have labels on every control, and respect reduced motion.
- **G6 Touch-first.** Every action works by tap on an Android phone (390px) and a tablet (768/1024, portrait and landscape). Targets are at least 44×44px.
- **G7 Never remove features.** Later phases only add.

---

## 1. My profile and settings

| # | I can… | Acceptance criteria |
|---|---|---|
| 1.1 | Fill in my name, business name, logo, phone, email, service area and website | Fields save automatically within 1s. Logo upload is resized to max 512px and stored. Profile appears on proposals, contracts, invoices, reports, and deck cover and closing slides. |
| 1.2 | Add a signature by typing or drawing | Typed: choose from 3 script-style renderings. Drawn: a finger or mouse pad that works on touch, with Clear and Undo stroke. Saved as SVG plus PNG. Used to pre-sign contracts on my side. |
| 1.3 | Enter payment details for invoices | Fields: pay-to name, mailing address, Stripe link option, Zelle or Cash App handle (text), check instructions, terms text. No card or bank numbers are ever stored. A note explains why. |
| 1.4 | Edit default packages and prices | Pre-filled from `pricing-and-packages.md`: Never Miss a Job, Get the Quote, Order Direct, the low-cost entry offer, and the add-ons, each with the research's price range plus a default price I can change. Packages I add are marked as mine, not from the research. I can add, edit, reorder and archive packages. Each has setup fee, monthly fee, term, what's included and what's not. Changes flow to new proposals, decks and invoices. Old documents keep their own prices. |
| 1.5 | Switch light or dark mode | Applies instantly with no reload. Choice is remembered. "System" follows the device setting. |
| 1.6 | Turn autosave on or off and set backup frequency | Autosave on by default. With it off, a "Save" button and an unsaved-changes dot appear. Local backups run on the schedule I pick (every change batch, hourly, daily). |
| 1.7 | Store API keys and service settings | Each key field shows a warning: "Stored only on this device. Anyone using this device can see it." Keys are masked, can be revealed by holding, and can be cleared. Backend URL and connection test show "Connected" or the exact error. |
| 1.8 | See and manage connected services | A list of Backend, Cloudflare, Netlify, Stripe, Resend, Twilio, Turnstile and Claude with status (Not set up / Connected / Error), monthly cost note, free option first, and a link to the setup doc. |

## 2. Leads panel

| # | I can… | Acceptance criteria |
|---|---|---|
| 2.1 | Import `spartanburg-leads.csv` | All 90 rows import with every column. A summary shows: imported, skipped (with reason), duplicates. The research file ships with the app as a one-tap "Load research leads." |
| 2.2 | Sort and filter leads | Sort by score, name, category, area, follow-up date. Filter by category, area, score range, status, and gaps: no website, Facebook only, no chat, no booking or ordering, no lead form. Filters combine and the count updates live. Search box matches name, phone, notes. |
| 2.3 | Set a status | Statuses: Not contacted, Contacted, Demo sent, Meeting, Proposal sent, Signed, Client, Not interested. Every change is logged with date and time in the lead's history. |
| 2.4 | Add notes and follow-up dates | Notes autosave. Follow-up date with an optional time. |
| 2.5 | See reminders | A "Today" and "This week" list on the dashboard and in Leads. Overdue items are flagged. Tapping one opens the lead. A badge count shows on the Leads nav item. |
| 2.6 | Start a project from a lead | Creates a client project pre-filled with name, category, area, phone, source URL and the gaps. It applies the starter kit and template for the category and links back to the lead. Status moves to at least "Demo sent" only when I choose. |
| 2.7 | Re-import a newer CSV safely | Rows match by normalized business name + area. Matched rows update public fields but keep my status, notes, follow-ups and history. New rows are added. Rows missing from the new file are kept and marked "Not in latest import." A preview shows changes before I confirm. |
| 2.8 | Add or edit a lead by hand | A form with the same fields as the CSV. |
| 2.9 | Export leads | CSV with my status, notes and follow-up columns added. |

## 3. Information input

| # | I can… | Acceptance criteria |
|---|---|---|
| 3.1 | Fill a guided intake | Steps: Basics → Contact and location → Services and prices → Hours → About and team → FAQs → Testimonials → Social → Needs (booking, ordering, quotes, store). A progress bar, Back and Next, jump to any step, and it saves as I type. |
| 3.2 | Enter testimonials honestly | Each testimonial needs a source (who gave it, where) and a checkbox "Client gave me this / approved it." Unapproved testimonials never render on a site. |
| 3.3 | Paste raw notes or a Facebook "About" section and sort them | Rule-based parser finds phone, email, URL, address, hours lines, prices, services, social links, and about text. A review screen shows every field it filled, with old vs new value, and a checkbox to accept each. With an AI key, an "AI sort" button gives the same review screen. |
| 3.4 | Import a file | Accepts .txt, .md, .csv, .json, .html and .docx (via mammoth.js). Each goes through the same review screen. A Core 43 JSON project export restores the full project. |
| 3.5 | Upload images | Logo, photos and gallery. Images are resized in the browser (max 1920px for photos, 512px for logo) and compressed to WebP, with JPEG fallback. Size before and after is shown. Alt text is required before publish (the health check flags any missing). |
| 3.6 | Manage many projects | Project list with search, category filter, last-edited sort, thumbnail and status. Create, rename, duplicate (full deep copy with new IDs), archive and delete (with undo for 10s and a 30-day trash). |
| 3.7 | Trust autosave | Every change saves to IndexedDB within 1s. "Saved" indicator. Reloading the page restores exactly where I was. |

## 4. Style kits

| # | I can… | Acceptance criteria |
|---|---|---|
| 4.1 | Create and save a kit | Palette: primary, secondary, accent, background, surface, text, muted text, plus a dark-mode set. Font pairing: heading and body from a curated Google Fonts list. Spacing scale (compact, normal, airy), corner roundness (0–24px), button style (solid, outline, pill, sharp), shadow depth (none to strong), image treatment (none, rounded, duotone, frame). |
| 4.2 | Pick from 16+ original starter kits | HVAC/Plumbing/Electrical (3 variants), Lawn and Landscape, Cleaning, Pressure Washing, Restaurant (2 variants), Food Truck, Salon/Barber, Auto, Church/Nonprofit, Retail, Contractor, Fitness, Professional Services, and AbstractFlowState. Each previews as a small card. |
| 4.3 | Make a palette from a logo or photo | Upload, or use the project logo. Extracts 5–8 colors (k-means in a worker or canvas). Proposes a full palette with roles assigned and contrast already fixed. I can swap roles before applying. |
| 4.4 | Check contrast | Every text/background pair in the kit shows a ratio and AA pass or fail (4.5:1 normal, 3:1 large). Each fail gets a one-tap "Fix" that nudges lightness to the nearest passing color while keeping the hue. |
| 4.5 | Apply a kit | The whole project (every page, section, form, deck slide, flyer) restyles instantly with no reload. Undo restores the previous kit. |
| 4.6 | Use the AbstractFlowState kit | Black, white, brushed silver, wide geometric heading font, mono labels. Meant for my own website and portfolio. |
| 4.7 | Duplicate, rename, delete and export or import kits | Kits export as JSON. |

## 5. Fully customizable websites

| # | I can… | Acceptance criteria |
|---|---|---|
| 5.1 | Add any number of pages | Add, rename, reorder, set slug, hide from nav, delete with undo. Slugs are unique and URL-safe. |
| 5.2 | Edit navigation | Reorder items, add external links, nest one level, choose header layout (3 variants: logo left, centered, split) with a sticky option and mobile menu style. |
| 5.3 | Edit the footer | Columns, links, hours, social, copyright, and an optional "Built by AbstractFlowState" credit with a per-client on/off toggle. |
| 5.4 | Add sections from a library | Hero, services grid, bento grid, about, team, pricing, menu, gallery, before/after slider, testimonials, FAQ accordion, hours + map, service area, emergency call-now banner, contact form, lead form, booking form, quote form, click-to-call bar, social links, blog/news, events, coupons/specials, video embed, footer, AI chat widget, custom HTML. Each has 2–3 layout variations. |
| 5.5a | Set booking rules | Request mode (visitor suggests times, business confirms; the default) or slot mode (days, hours, slot length, buffer, lead time, max per slot, blackout dates). |
| 5.5 | Build custom forms | Field types: text, email, phone, number, date, time, select, checkbox, radio, textarea, file note, consent checkbox. Required toggle, labels, help text, step grouping. Submissions go to the client's email and leads list (Phase 8). |
| 5.6 | Run a simple store | Products with name, price, options, photo, description, in-stock toggle. Cart, then order by email, by text link, or by a Stripe payment link. No card data touches Core 43. |
| 5.7 | Post blog or news items | Title, date, body (rich text: bold, italic, links, lists, headings), cover image. List and detail pages are generated. |
| 5.8 | Add custom HTML and CSS | Custom HTML block (sanitized preview, raw in export) and project-level custom CSS. |
| 5.9 | Rearrange sections | Drag with a handle (mouse and touch), or move up and down buttons for keyboard users. Show/hide, duplicate, delete with undo. |
| 5.10 | Undo and redo everything | Full history (at least 100 steps) with Ctrl/Cmd+Z and Shift+Z and toolbar buttons. History survives a section switch. |
| 5.11 | Edit text in place | Tap any text in the preview to edit it. Enter saves. Esc cancels. Changes go to the data model, not just the DOM. |
| 5.12 | Override styles per element | Per-section: background (kit color or image), padding, alignment, text color role. Per-element: size step, weight, color role. Reset to kit. |
| 5.13 | Set site extras | Favicon (generated from logo or uploaded), social share image (auto-generated 1200×630 from kit plus name, or uploaded), 404 page, cookie or privacy notice (on/off), privacy policy page from a template with a lawyer-review note. |

## 6. Output formats

| # | I can… | Acceptance criteria |
|---|---|---|
| 6.1 | Switch format at any time | Single-page site, multi-page site, menu/ordering page, booking/quote page, concept demo, proposal / sales sheet, data sheet, and custom templates all use the same project content. Switching keeps all content. |
| 6.2 | Show a concept demo | Renders the site with a fixed, unremovable banner: "Concept by Core 43 — not this business's live website." Export adds `noindex`. |
| 6.3 | Print a proposal or sales sheet | Letter-size print layout with my branding, package, price, what's included, and next steps. Prints to PDF from the browser cleanly (no app chrome). |
| 6.4 | See a data sheet | A spreadsheet-style table of every project field. Edit cells in place. Export to CSV. |
| 6.5 | Save a custom format template | Arrange sections and pages, save as a named template, and reuse it on any project. |
| 6.6 | Show a prospect 2–3 design options | One tap makes 2–3 versions of the concept site with different kits and section variants, shown side by side. Picking one makes it the project's design. |

## 7. Pitch slideshow

| # | I can… | Acceptance criteria |
|---|---|---|
| 7.1 | Auto-build a pitch deck | Slides: Cover (my brand), Their current gaps (from lead data, only facts from the CSV), Concept site, Features, Packages and prices, Expected results (each labeled "Estimate", with sources from the research), Next steps, Closing (my brand). |
| 7.2 | Present on a tablet | Full screen, swipe or tap left/right zones, keyboard arrows, slide counter, works offline once loaded (service worker), both orientations, no layout jump on rotate. |
| 7.3 | Show live site slides | The concept site in a scrollable frame with phone and desktop views side by side (stacked in portrait). |
| 7.4 | Edit the deck | Edit text, reorder, add (title, bullets, image, live site, comparison, price table), remove, hide. Styled with the client kit. Cover and closing use AbstractFlowState. |
| 7.5 | Export the deck | .pptx via PptxGenJS (editable text, real slides) and PDF via the print view. |

## 8. Auto layout, SEO and Google

| # | I can… | Acceptance criteria |
|---|---|---|
| 8.1 | Get an auto-filled site | Choosing a format fills sections from intake data, applies the kit, and hides sections that have no content. |
| 8.2 | Preview on devices | Desktop, tablet and phone toggle with a real-width frame. Rotate for tablet. |
| 8.3 | Get fast output | Exported sites inline critical CSS, have no framework, lazy-load images below the fold, size images, and ship under 100KB of JS (chat widget included). Lighthouse 90+ in all 4 categories. |
| 8.4 | Get SEO by default | Per-page title and meta description (auto-written, editable, length meter). One H1 per page, ordered headings, alt text, Open Graph and Twitter tags, canonical, LocalBusiness JSON-LD (correct subtype per category, hours, geo when given, sameAs), sitemap.xml, robots.txt. |
| 8.5 | Run a site health check | Before export or publish, checks: phone, hours, address, alt text, contrast, call to action above the fold, image weight, title and description length, broken internal links, empty sections, consent checkbox on SMS forms. Each issue has severity and a "Go fix" link. |
| 8.6 | Prepare a Google Business Profile | A checklist and pre-written description (750 characters max, counter), primary and secondary category suggestions, services list, and 3 starter posts, each with a copy button. GOOGLE-BUSINESS-SETUP.md explains the steps. |

## 9. AI customer service and lead capture (client sites)

| # | Visitor / I can… | Acceptance criteria |
|---|---|---|
| 9.1 | Visitor asks the chat widget a question | Rule-based bot answers from the business's own info: hours, address, services, prices, FAQs, booking link, phone. It shows a call button when unsure. Under 25KB, loads after the page is interactive. |
| 9.2 | Visitor leaves contact info in chat | The bot collects name, phone, email and question with consent text, and sends them as a lead. |
| 9.3 | I turn on Claude mode | The widget calls the Core 43 backend `/v1/chat/:siteKey`. The backend holds the Claude key, adds the business info as context, rate-limits, and falls back to rule-based if the backend is down. No key ever appears in the site. |
| 9.4 | Forms deliver | Every form posts to the backend. The client gets an email and the submission lands in their leads list. Without a backend, forms fall back to a `mailto:` link with the form contents (clearly a fallback). |

## 10. Lead follow-up

| # | I can… | Acceptance criteria |
|---|---|---|
| 10.1 | Auto-reply to every new lead | Email auto-reply within 1 minute via Resend (sent during the form request). A text auto-reply only if the visitor checked the SMS consent box. |
| 10.2 | Edit follow-up sequences | Per client: steps with delay (minutes, hours, days), channel, and message with merge fields. Default: instant reply, day 2 reminder, day 7 check-in. Sequences stop when a lead replies or is marked won. |
| 10.3 | Stay compliant | Texts only to opted-in numbers, every text includes "Reply STOP to opt out", and STOP or HELP are handled automatically. Every email has an unsubscribe link, a one-click List-Unsubscribe header and the business's postal address (CAN-SPAM). Opt-outs are permanent until the person opts back in. No texts before 8am or after 9pm local time. Each client business is registered for texting (A2P 10DLC) under its own name. |
| 10.4 | Know the costs | The settings screen and docs list Resend and Twilio prices (free tier first) and recommend the cheapest reliable setup. |

## 11. Review booster

| # | I can… | Acceptance criteria |
|---|---|---|
| 11.1 | Send review requests | After a job or order, send by email or text with a direct Google review link (built from Place ID). |
| 11.2 | Ask every customer | There is no filtering, rating-first screen or "only happy customers" option. The UI explains why: review gating breaks Google's rules. |
| 11.3 | Track results | Requests sent, opened (email), and reviews gained (I enter the review count from Google; it is never invented). |
| 11.4 | Show real reviews only with approval | A review can be added to the site only when marked "Client approved" with its source. |

## 12. Contracts and proposals

| # | I can… | Acceptance criteria |
|---|---|---|
| 12.1 | Build a proposal | Scope, package, price, timeline, included and not included, my branding, valid-until date. Print or PDF. |
| 12.2 | Use contract templates | Website service agreement, monthly service terms, cancellation, payment terms, content ownership, hosting responsibilities. Each is fully written, editable, with merge fields and a banner: "Template — have a South Carolina lawyer review before use." |
| 12.3 | Get it signed online | Send a link. The client opens it, confirms their email with a one-time code, agrees to sign electronically (ESIGN/UETA), reviews, types or draws a signature, and agrees. The backend records name, IP, user agent, date and time, and a document hash. A signed PDF with an audit-trail page is stored and downloadable by both sides. |
| 12.4 | Track status | Draft → Sent → Viewed → Signed / Declined, with timestamps. |

## 13. Client billing and invoices

| # | I can… | Acceptance criteria |
|---|---|---|
| 13.1 | Create invoices | Setup fee invoice and monthly recurring invoices per client. Line items, quantity, price, discount, tax, due date, notes. Math is exact (integer cents). |
| 13.2 | Track invoice status | Draft / Sent / Paid / Overdue (auto when past due). Overdue reminders at 3, 7 and 14 days (editable). |
| 13.3 | Take payment through Stripe | Each invoice gets a Stripe Payment Link or Checkout Session. Monthly plans become Stripe subscriptions. A Stripe webhook marks invoices paid. Card numbers never touch Core 43. Fees are explained (2.9% + 30¢ cards, ACH 0.8% capped at $5, Billing 0.7%). |
| 13.4 | See an income dashboard | MRR, paid vs unpaid, overdue total, per-client lifetime totals, by month. CSV export for taxes. |

## 14. Hosting, domains and publishing

| # | I can… | Acceptance criteria |
|---|---|---|
| 14.1 | Publish with one tap | Publish to Cloudflare Pages (preferred) or Netlify via the backend, which holds the tokens. Redeploy on every update. Progress shows with the grid-light animation. |
| 14.2 | Check a domain | Availability check (RDAP lookup), and a step-by-step guide to buy at Cloudflare Registrar or Namecheap. |
| 14.3 | Set up DNS and email | A guide plus generated DNS records for the site and for Zoho Mail (free) or Google Workspace: MX, SPF, DKIM, DMARC. |
| 14.4 | See site status | Per client: live or not, last published, domain connected, SSL active (checked live). |
| 14.5 | Follow the docs | PUBLISHING.md, step by step. |

## 15. Client login

| # | Client / I can… | Acceptance criteria |
|---|---|---|
| 15.1 | Client logs in | Email + password (hashed) or a magic link. Roles: **client** (edits what I allow, sees invoices and reports) and **client staff** (same edits, sees leads, orders and bookings, but no invoices, contracts or user management). |
| 15.2 | I set what they can edit | Per client: hours, specials, prices, menu items, photos, announcements. Everything else is locked. |
| 15.3 | I choose the publish mode | Instant publish, or "Needs my approval". Approvals show a diff and Approve/Reject. |
| 15.4 | Client sees their data | Leads, orders, bookings, invoices (with a pay link), reports, and analytics (per the Phase 11 decision). |

## 16. Backend and API access

| # | I can… | Acceptance criteria |
|---|---|---|
| 16.1 | Deploy the backend | Cloudflare Workers + D1 + R2, following BACKEND-SETUP.md from a tablet or phone (dashboard steps, no terminal needed). A terminal path is also given. |
| 16.2 | Have accounts and roles | Owner, client, client staff. PBKDF2-SHA256 password hashing (WebCrypto, 100k iterations, per-user salt). Sessions via random opaque tokens (stored hashed) with expiry. |
| 16.3 | Store data securely | Leads, orders, bookings, invoices, contracts, review requests and analytics in D1. Files in R2. Every query is parameterized. |
| 16.4 | Proxy Claude | `/v1/ai/*` and `/v1/chat/*` call Claude with the server-held key. Per-site and per-IP limits. |
| 16.5 | Offer a REST API | Per client site: content, leads, orders, bookings, forms, products. API keys with read/write scopes, hashed at rest, shown once. Rate limits. Webhooks (lead.created, order.created, booking.created, invoice.paid) with HMAC signatures and retries. |
| 16.6 | Read API docs | API.md plus an in-app API reference. |
| 16.7 | Be protected | HTTPS only, input validation on every endpoint, honeypot + rate limit + Turnstile on public forms, CORS allow-list, no secrets in the browser. |

## 17. Client reports

| # | I can… | Acceptance criteria |
|---|---|---|
| 17.1 | Generate a monthly report | Visits, top pages, traffic sources, leads, chats, bookings, orders, reviews gained, before vs after launch. |
| 17.2 | Track visits privately | A lightweight first-party counter (no cookies, no personal data) through the backend, and/or Cloudflare Web Analytics. The choice is explained. |
| 17.3 | Deliver it | Styled with the client kit, plain-language summary on top (what went well, what to improve), PDF, emailed via Resend, visible in client login. |

## 18. Business analytics

| # | I can… | Acceptance criteria |
|---|---|---|
| 18.1 | Enter sales | By day, week or month, with optional customers, average ticket, top items, expenses, ad spend, website leads and orders. CSV import with column mapping. |
| 18.2 | See stats | Totals, averages, week-over-week and month-over-month growth, best and worst days, top sellers, average ticket trend, profit after expenses, leads-to-sales rate. All math has unit tests. |
| 18.3 | See charts | Sales over time, top items, day-of-week pattern, before vs after launch. Accessible SVG with data tables. |
| 18.4 | Get recommendations | Rule-based tips in plain language, deeper with AI. Each is labeled "Suggestion, not a guarantee." |
| 18.5 | Feed the report | Analytics summary appears in the monthly client report. |
| 18.6 | Choose who uses it | Decision asked before Phase 11: client self-serve in login, or owner-only. |

## 19. Backups

| # | I can… | Acceptance criteria |
|---|---|---|
| 19.1 | Rely on local backups | Automatic snapshots in IndexedDB (last 20 kept). Restore any snapshot. |
| 19.2 | Export and import everything | One JSON file with all data, versioned, validated on import, with a preview of what will change. |
| 19.3 | Back up the backend | Daily scheduled Worker exports D1 to R2 (30 kept). Restore from any backup. D1 Time Travel is also explained. |
| 19.4 | Roll back a site | Every published version is kept in R2. One-tap rollback. |
| 19.5 | Read BACKUPS.md | Step-by-step. |

## 20. Export / extraction

| # | I can… | Acceptance criteria |
|---|---|---|
| 20.1 | Export a self-contained .html | One file with inline CSS and JS, images as data URIs, and works offline. |
| 20.2 | Export a multi-page .zip | JSZip. Folders per page, `assets/`, sitemap.xml, robots.txt, 404.html, `_headers`. Works on any static host. |
| 20.3 | Export documents | Deck as .pptx and PDF. Proposals, contracts, invoices and reports as PDF. |
| 20.4 | Export data | Project JSON and CSV. |
| 20.5 | Copy a section's HTML | One tap copies standalone HTML + scoped CSS. |
| 20.6 | Trust independence | Exported sites run with no Core 43 code and no Core 43 server (except optional backend form, chat and counter endpoints, which degrade gracefully). |

## 21. AI assist for me

| # | I can… | Acceptance criteria |
|---|---|---|
| 21.1 | Generate copy | Buttons for tagline, about text, service descriptions, FAQs, style kit suggestion, outreach draft from lead gaps, proposal text, monthly report summary. |
| 21.2 | Review before use | AI output appears in a review box: Accept, Edit, or Discard. It never overwrites silently. |
| 21.3 | Work without a key | Every button has a no-key version (templates with merge fields). |
| 21.4 | Choose the route | Through the backend (key stays on the server, preferred), or directly from the browser with my own key (device-only, with a warning). |
