# Core 43 — Outside services

Core 43 works today with **no outside services and no monthly cost**. This page lists every service it can connect to later, what each one costs, the free option first, and which secret it needs. Prices were checked in December 2026 on each provider's own pricing page (links below). They can change.

**Golden rule:** secret keys never go into chat, into this app's code, into a client website or into a backup file. They go into the Core 43 server's secret settings (from Phase 6), and the steps will tell you exactly where to tap.

Setup steps live in these files (each one is written in the phase that builds the feature):

| Guide | Written in | Covers |
|---|---|---|
| This file, "Claude (AI)" section | Phase 1 (now) | Your Claude key for AI assist |
| `BACKEND-SETUP.md` | Phase 6 | Core 43 server, database, file storage, spam protection |
| `PUBLISHING.md` | Phase 7 | Hosting client sites, domains, business email |
| Lead follow-up section of `PUBLISHING.md` | Phase 8 | Form emails and opt-in text messages |
| Billing section of `BACKEND-SETUP.md` | Phase 9 | Stripe card payments |
| `BACKUPS.md` | Phase 12 | Server backups and restore |

---

## Claude (AI)

**Status:** available now (optional). Everything in Core 43 works without it, using built-in templates.

- **Free option:** no key. The AI buttons fill in good template text you can edit.
- **Paid:** pay per use, no monthly fee. Claude Opus 5.5 (best writing) costs $4 per million input tokens and $20 per million output tokens. A tagline or a set of FAQs costs about 1–3¢. Haiku 5.5 is $0.10 / $0.50 (used later for the chat widget). Source: [Anthropic pricing](https://www.anthropic.com/pricing).
- **Secret:** your Claude API key. In Phase 1 it is stored only in the browser on your own device. From Phase 6 it moves to the server as `ANTHROPIC_API_KEY`.

**Setup (about 5 minutes, works on a phone or tablet):**
1. Open **console.anthropic.com** and sign in (this is separate from your claude.ai account).
2. Go to **Billing**, add a card and buy a small amount of credit (for example $5).
3. Go to **Limits** and set a monthly spend limit you're comfortable with (for example $10).
4. Go to **API keys**, tap **Create key**, name it "Core 43 – my tablet", and copy it.
5. In Core 43 open **Settings → AI assist**, paste the key, tap **Save key**, then tap **Test key**.
6. Only do this on your own devices. Never paste the key into chat or a message.

## Core 43 server (logins, forms, chat, billing)

- **Free option:** Cloudflare Workers + D1 database + R2 file storage free tiers.
- **Paid:** Workers Paid plan $5/month, recommended once paying clients are live. Source: [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/).
- **Secrets:** several server secrets, all listed in `.env.example` when Phase 6 adds it. None ever go in the browser.
- **Setup:** `BACKEND-SETUP.md` (Phase 6).

## Hosting for client sites

- **Free option:** Cloudflare Pages (unlimited sites, 500 builds a month). GitHub Pages and Netlify's free plan also work, and an exported `.html` file works on any host today.
- **Paid:** only if a client needs more, for example Netlify Pro $19/month. Not expected. Source: [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/).
- **Secrets:** `CLOUDFLARE_API_TOKEN` (Pages edit permission only) and `CLOUDFLARE_ACCOUNT_ID`, stored on the Core 43 server.
- **Setup:** `PUBLISHING.md` (Phase 7).

## Lead forms to email

- **Free option:** today, a client site's forms open the visitor's own email app with the request filled in (no service needed). From Phase 8: Core 43 server + Resend free plan, 3,000 emails a month and 100 a day.
- **Paid:** Resend Pro $20/month, needed for sending from many clients' own domains. Source: [Resend pricing](https://resend.com/pricing).
- **Secret:** `RESEND_API_KEY` on the server.
- **Setup:** `PUBLISHING.md`, lead follow-up section (Phase 8).

## Text messages (opt-in only)

- **Free option:** none for business texting in the US.
- **Paid:** Twilio, about $1.15/month per phone number plus about $0.0083 per text plus carrier fees, and a one-time carrier registration (A2P 10DLC: $4.50 brand, $15 vetting) plus $1.50–$10/month per campaign, per client. Source: [Twilio SMS pricing](https://www.twilio.com/en-us/sms/pricing/us).
- **Secrets:** `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` on the server.
- **Rules:** texts only to people who ticked the opt-in box, STOP always works, no texts before 8am or after 9pm.
- **Setup:** `PUBLISHING.md`, lead follow-up section (Phase 8).

## Card payments

- **Free option:** Stripe has no monthly fee.
- **Paid:** 2.9% + 30¢ per card payment in the US; subscriptions add 0.7% (Stripe Billing). Source: [Stripe pricing](https://stripe.com/pricing).
- **Secrets:** `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` on the server. Card numbers are never stored in Core 43.
- **Setup:** `BACKEND-SETUP.md`, billing section (Phase 9).

## Business email for clients

- **Free option:** Zoho Mail Forever Free, up to 5 users on 1 domain (web and app only). Source: [Zoho Mail pricing](https://www.zoho.com/mail/zohomail-pricing.html).
- **Paid:** Google Workspace from about $7 per user per month. Source: [Google Workspace pricing](https://workspace.google.com/pricing).
- **Secrets:** none in Core 43. The client owns the mailbox.
- **Setup:** `PUBLISHING.md` (Phase 7).

## Domains

- **Free option:** none for a real `.com`.
- **Paid:** about $10–$20 a year. Cloudflare Registrar sells at cost. Source: [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/).
- **Secrets:** none.
- **Setup:** `PUBLISHING.md` (Phase 7).

## Spam protection on forms

- **Free option:** Cloudflare Turnstile (free), plus a hidden honeypot field (already in every client form today) and rate limits. Source: [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/).
- **Secret:** `TURNSTILE_SECRET_KEY` on the server.
- **Setup:** `BACKEND-SETUP.md` (Phase 6).

## Visit tracking

- **Free option:** Cloudflare Web Analytics, free and cookie-free. Source: [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/).
- **Secrets:** none (it uses a public site token).
- **Setup:** `PUBLISHING.md` (Phase 7) and client reports (Phase 11).
