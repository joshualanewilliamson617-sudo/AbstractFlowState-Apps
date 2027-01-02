// Turns a style kit into the client site's stylesheet. Mobile-first, no framework, one file.
// All colors come from resolvePalette(), which guarantees WCAG AA text contrast.
import { resolvePalette, darkFrom, mix, isDark } from '../kits/color.js';
import { fontStack } from '../kits/fonts.js';

const SPACE = { compact: [44, 64], normal: [60, 96], airy: [76, 128] };
const SHADOW = ['none', '0 1px 2px rgba(0,0,0,.06),0 2px 8px rgba(0,0,0,.06)', '0 2px 4px rgba(0,0,0,.06),0 10px 28px rgba(0,0,0,.10)', '0 6px 12px rgba(0,0,0,.08),0 22px 48px rgba(0,0,0,.16)'];

/** CSS custom properties for a kit (optionally its dark-mode palette). */
export function kitVars(kit, { dark = false } = {}) {
  const p = dark ? (kit.palette.dark || darkFrom(kit.palette)) : kit.palette;
  const c = resolvePalette(p);
  const cta = kit.ctaRole === 'accent' ? { bg: c.accent, fg: c.onAccent } : { bg: c.primary, fg: c.onPrimary };
  const [sm, lg] = SPACE[kit.spacing] || SPACE.normal;
  const r = Math.max(0, Math.min(32, Number(kit.radius) || 0));
  const btnR = kit.button === 'pill' ? '999px' : kit.button === 'sharp' ? '0px' : `${Math.min(r, 12)}px`;
  const shadow = SHADOW[Math.max(0, Math.min(3, kit.shadow ?? 1))];
  const vars = {
    '--c-bg': c.bg, '--c-surface': c.surface, '--c-text': c.text, '--c-text-s': c.textOnSurface, '--c-muted': c.muted, '--c-muted-b': c.muted, '--c-muted-s': c.mutedOnSurface, '--c-text-b': c.text, '--c-text-t': c.textOnTint, '--c-muted-t': c.mutedOnTint,
    '--c-primary': c.primary, '--c-on-primary': c.onPrimary, '--c-secondary': c.secondary, '--c-on-secondary': c.onSecondary,
    '--c-accent': c.accent, '--c-on-accent': c.onAccent, '--c-link': c.link, '--c-link-b': c.link, '--c-link-s': c.linkOnSurface, '--c-accent-text': c.accentText, '--c-accent-text-b': c.accentText, '--c-accent-text-s': c.accentTextOnSurface, '--c-border': c.border,
    '--c-cta': cta.bg, '--c-on-cta': cta.fg,
    '--c-tint': c.tint,
    '--f-head': fontStack(kit.fonts?.heading || 'Inter'), '--f-body': fontStack(kit.fonts?.body || 'Inter'),
    '--hw': String([400, 500, 600, 700, 800, 900].includes(Number(kit.headingWeight)) ? Number(kit.headingWeight) : 700), '--hcase': kit.headingCase === 'upper' ? 'uppercase' : 'none',
    '--htrack': kit.headingCase === 'upper' ? '.02em' : '-.01em',
    '--r': r + 'px', '--r-btn': btnR, '--sh': shadow, '--sp-s': sm + 'px', '--sp-l': lg + 'px',
  };
  return Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(';');
}

/** The full stylesheet for a client site. */
export function siteCss(kit, { dark = false, customCss = '' } = {}) {
  const silver = kit.silver ? `.btn-cta,.btn-primary{background:linear-gradient(160deg,#F7F8FA 0%,#BCC2C9 22%,#6F757D 44%,#D7DBE0 58%,#FFFFFF 72%,#9AA0A8 100%);color:#000;border-color:#DDE1E6}` : '';
  const img = { rounded: 'border-radius:var(--r)', frame: 'border:1px solid var(--c-border);padding:6px;background:var(--c-surface)', duotone: 'border-radius:var(--r);filter:grayscale(1) contrast(1.05)', none: '' }[kit.imageTreatment || 'rounded'] || '';
  return `:root{${kitVars(kit, { dark })};color-scheme:${dark ? 'dark' : 'light'}}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:84px}
body{margin:0;background:var(--c-bg);color:var(--c-text);font:400 17px/1.6 var(--f-body);-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:var(--c-link);text-underline-offset:3px}
h1,h2,h3{font-family:var(--f-head);font-weight:var(--hw);text-transform:var(--hcase);letter-spacing:var(--htrack);line-height:1.1;margin:0 0 .5em;color:var(--c-text);text-wrap:balance}
h1{font-size:clamp(2.1rem,6.2vw,4rem)}h2{font-size:clamp(1.7rem,4vw,2.6rem)}h3{font-size:1.2rem;line-height:1.25}
p{margin:0 0 1em}
:focus-visible{outline:3px solid var(--c-link);outline-offset:3px}
.wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.skip{position:absolute;left:12px;top:-80px;background:var(--c-text);color:var(--c-bg);padding:10px 14px;z-index:100;border-radius:var(--r-btn)}
.skip:focus{top:12px}
.sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
section{padding:var(--sp-s) 0}
.alt{background:var(--c-surface);color:var(--c-text-s)}
/* Each background resets text colors to ones checked against it. */
.alt,.map{--c-text:var(--c-text-s);--c-muted:var(--c-muted-s);--c-link:var(--c-link-s);--c-accent-text:var(--c-accent-text-s)}
.card,.quote,.towns li,.form,.menu-btn{--c-text:var(--c-text-b);--c-muted:var(--c-muted-b);--c-link:var(--c-link-b);--c-accent-text:var(--c-accent-text-b)}
.proof{--c-text:var(--c-text-t);--c-muted:var(--c-muted-t)}
/* Dark and colored areas: outline buttons and plain text follow the area's readable color. */
.hero.b{--c-text:#fff}.hero.b.noimg{--c-text:var(--c-on-secondary)}.band{--c-text:var(--c-on-primary)}.ftr{--c-text:var(--c-on-secondary)}
.alt h2,.alt h3{color:var(--c-text-s)}
.eyebrow{display:inline-block;font:600 .78rem/1.2 var(--f-body);letter-spacing:.14em;text-transform:uppercase;color:var(--c-accent-text);margin-bottom:.9em}
.lead{font-size:1.12rem;color:var(--c-muted);max-width:62ch}
.muted{color:var(--c-muted)}
.sec-head{max-width:720px;margin-bottom:clamp(24px,4vw,44px)}
.sec-head.center{text-align:center;margin-inline:auto}
.grid{display:grid;gap:clamp(14px,2.4vw,24px)}
.g2,.g3,.g4{grid-template-columns:1fr}
@media(min-width:640px){.g2{grid-template-columns:repeat(2,1fr)}.g3,.g4{grid-template-columns:repeat(2,1fr)}}
@media(min-width:960px){.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}section{padding:var(--sp-l) 0}}
/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-height:48px;padding:.75em 1.35em;border-radius:var(--r-btn);border:2px solid transparent;
  font:700 1rem/1.1 var(--f-body);text-decoration:none;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease,background-color .15s ease;text-align:center}
.btn:hover{transform:translateY(-1px);box-shadow:var(--sh)}
.btn svg{width:1.15em;height:1.15em;flex:none}
.btn-cta{background:var(--c-cta);color:var(--c-on-cta);border-color:var(--c-cta)}
.btn-primary{background:var(--c-primary);color:var(--c-on-primary);border-color:var(--c-primary)}
.btn-line{background:transparent;color:var(--c-text);border-color:currentColor}
${kit.button === 'outline' ? '.btn-cta,.btn-primary{background:transparent;color:var(--c-text);border-color:var(--c-text)}.btn-cta:hover,.btn-primary:hover{background:var(--c-text);color:var(--c-bg)}' : ''}
${silver}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:1.4em}
/* Header */
.hdr{position:sticky;top:0;z-index:40;background:color-mix(in srgb,var(--c-bg) 92%,transparent);backdrop-filter:saturate(1.4) blur(10px);-webkit-backdrop-filter:saturate(1.4) blur(10px);border-bottom:1px solid var(--c-border)}
.hdr .wrap{display:flex;align-items:center;gap:16px;min-height:68px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--c-text);font:var(--hw) 1.15rem/1.1 var(--f-head);text-transform:var(--hcase);letter-spacing:var(--htrack);margin-right:auto;min-height:48px}
.logo img{height:44px;width:auto;max-width:160px;object-fit:contain}
.nav{display:none;gap:22px}
.nav a{color:var(--c-text);text-decoration:none;font-weight:600;font-size:.96rem;padding:8px 0}
.nav a:hover{color:var(--c-link);text-decoration:underline}
.hdr .btn{min-height:44px;padding:.6em 1.05em;font-size:.95rem}
.menu-btn{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border:1px solid var(--c-border);background:var(--c-bg);color:var(--c-text);border-radius:var(--r-btn);cursor:pointer}
.menu-btn svg{width:22px;height:22px}
.mnav{display:none;border-top:1px solid var(--c-border);padding:8px 0 16px}
.mnav.open{display:block}
.mnav a{display:block;padding:14px 4px;color:var(--c-text);text-decoration:none;font-weight:600;border-bottom:1px solid var(--c-border)}
.hdr-call{display:none}
@media(min-width:960px){.nav{display:flex}.menu-btn,.mnav,.mnav.open{display:none}.hdr-call{display:inline-flex}}
/* Emergency banner */
.emer{background:var(--c-primary);color:var(--c-on-primary);padding:10px 0;font-weight:700;text-align:center}
.emer a{color:inherit}
/* Hero */
.hero{padding:clamp(40px,8vw,96px) 0;position:relative;overflow:hidden}
.hero .grid{align-items:center}
@media(min-width:960px){.hero .g2{grid-template-columns:1.1fr .9fr}}
.hero .lead{font-size:clamp(1.05rem,2.2vw,1.25rem)}
.hero-img img{width:100%;aspect-ratio:4/3;object-fit:cover;${img};box-shadow:var(--sh)}
.hero.b{color:#fff;min-height:min(78vh,720px);display:flex;align-items:center;background:var(--c-secondary)}
.hero.b .bg{position:absolute;inset:0}
.hero.b .bg img{width:100%;height:100%;object-fit:cover}
.hero.b .bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,.72))}
.hero.b .wrap{position:relative;text-align:center}
.hero.b.noimg{min-height:0;padding:clamp(56px,10vw,112px) 0}
.hero.b h1,.hero.b .lead{color:#fff;margin-inline:auto}
.hero.b .eyebrow{color:#fff;opacity:.92}
.hero.b .btns{justify-content:center}
.hero.b .btn-line{color:#fff}
.hero.b.noimg{background:var(--c-secondary);color:var(--c-on-secondary)}
.hero.b.noimg h1,.hero.b.noimg .lead,.hero.b.noimg .eyebrow,.hero.b.noimg .btn-line,.hero.b.noimg .hero-proof{color:var(--c-on-secondary)}
.hero-proof{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:1.4em;font-weight:600;font-size:.95rem}
.hero-proof span{display:inline-flex;align-items:center;gap:6px}
.hero-proof svg{width:18px;height:18px;flex:none}
/* Proof strip */
.proof{padding:22px 0;background:var(--c-tint);border-block:1px solid var(--c-border)}
.proof ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:14px 34px;justify-content:center;align-items:center}
.proof li{display:flex;align-items:center;gap:10px;font-weight:700}
.proof svg{width:22px;height:22px;color:var(--c-link);flex:none}
.proof small{display:block;font-weight:400;color:var(--c-muted);font-size:.82rem}
/* Cards */
.card{background:var(--c-bg);color:var(--c-text);border:1px solid var(--c-border);border-radius:var(--r);padding:24px;box-shadow:var(--sh);display:flex;flex-direction:column;gap:6px}
.alt .card{background:var(--c-bg)}
.card h3{margin:0}
.card p{margin:0;color:var(--c-muted)}
.card .price{font-weight:800;color:var(--c-text);margin-top:auto;padding-top:10px}
.card .price small{font-weight:500;color:var(--c-muted)}
.card img{width:calc(100% + 48px);margin:-24px -24px 12px;aspect-ratio:16/10;object-fit:cover;border-radius:var(--r) var(--r) 0 0;max-width:none}
.card.feat{border:2px solid var(--c-primary)}
.tag{display:inline-block;align-self:flex-start;background:var(--c-accent);color:var(--c-on-accent);font-size:.75rem;font-weight:800;padding:4px 10px;border-radius:var(--r-btn);letter-spacing:.04em;text-transform:uppercase}
/* Price list (services b, menu) */
.plist{list-style:none;margin:0;padding:0;display:grid;gap:0}
.plist li{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:16px 0;border-bottom:1px dashed var(--c-border)}
.plist .nm{font-weight:700;font-size:1.05rem}
.plist .pr{font-weight:800;white-space:nowrap}
.plist .ds{grid-column:1/-1;color:var(--c-muted);font-size:.95rem;margin:0}
.menu-cats{display:grid;gap:clamp(24px,4vw,48px)}
@media(min-width:960px){.menu-cats{grid-template-columns:1fr 1fr}}
.menu-cat h3{font-size:1.35rem;border-bottom:2px solid var(--c-primary);padding-bottom:8px;margin-bottom:4px}
.diet{font-size:.72rem;font-weight:800;border:1px solid var(--c-border);padding:1px 6px;border-radius:999px;margin-left:6px;color:var(--c-muted);vertical-align:middle}
.note{font-size:.92rem;color:var(--c-muted);margin-top:18px}
/* About */
@media(min-width:960px){.about .g2{grid-template-columns:1fr 1fr;align-items:center}}
.about img{width:100%;aspect-ratio:5/4;object-fit:cover;${img}}
.about .body p{font-size:1.05rem}
/* Team */
.team img{width:100%;aspect-ratio:1;object-fit:cover;${img};margin-bottom:12px}
.team .role{color:var(--c-muted);font-size:.95rem;margin:0}
/* Gallery */
.gal{display:grid;gap:10px;grid-template-columns:repeat(2,1fr)}
@media(min-width:760px){.gal{grid-template-columns:repeat(3,1fr)}}
.gal figure{margin:0}
.gal img{width:100%;aspect-ratio:1;object-fit:cover;${img.includes('padding') ? 'border-radius:var(--r)' : img}}
.gal figcaption{font-size:.85rem;color:var(--c-muted);margin-top:6px}
/* Testimonials */
.quote{margin:0;background:var(--c-bg);border:1px solid var(--c-border);border-radius:var(--r);padding:24px;display:flex;flex-direction:column;gap:12px}
.quote p{margin:0;font-size:1.05rem}
.quote footer{font-weight:700;margin-top:auto}
.quote footer small{display:block;font-weight:400;color:var(--c-muted)}
.quote svg{width:28px;height:28px;color:var(--c-accent-text)}
/* Service area */
.towns{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:10px}
.towns li{border:1px solid var(--c-border);background:var(--c-bg);padding:10px 16px;border-radius:var(--r-btn);font-weight:600}
/* FAQ */
.faq{max-width:820px}
.faq details{border-bottom:1px solid var(--c-border)}
.faq summary{cursor:pointer;list-style:none;padding:20px 40px 20px 0;font-weight:700;font-size:1.08rem;position:relative}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";position:absolute;right:6px;top:50%;transform:translateY(-50%);font-size:1.6rem;font-weight:400;color:var(--c-link)}
.faq details[open] summary::after{content:"–"}
.faq details>div{padding:0 0 20px;color:var(--c-muted)}
/* Hours */
.hours table{width:100%;border-collapse:collapse;max-width:460px}
.hours td{padding:10px 0;border-bottom:1px solid var(--c-border)}
.hours td:last-child{text-align:right;font-weight:600}
.hours tr.today td{font-weight:800}
.hours tr.today td:first-child::after{content:" · Today";font-weight:600;color:var(--c-accent-text);font-size:.85rem}
.open-now{display:inline-block;font-weight:800;margin-bottom:12px}
@media(min-width:960px){.hours .g2{grid-template-columns:1fr 1fr}}
.map{border:1px solid var(--c-border);border-radius:var(--r);overflow:hidden;background:var(--c-surface);min-height:280px;display:grid;place-items:center;text-align:center;padding:24px}
.map iframe{width:100%;height:340px;border:0;display:block}
.addr{font-style:normal;font-size:1.05rem;margin:0 0 12px}
/* Forms */
.form{display:grid;gap:14px;background:var(--c-bg);color:var(--c-text);border:1px solid var(--c-border);border-radius:var(--r);padding:clamp(18px,3vw,32px);box-shadow:var(--sh)}
.fgrid{display:grid;gap:14px}
.form-need{margin:0;font-size:.92rem;color:var(--c-muted)}
@media(min-width:640px){.fgrid{grid-template-columns:1fr 1fr}.fgrid .full{grid-column:1/-1}}
.form label{display:block;font-weight:700;font-size:.95rem;margin-bottom:6px}
.form input,.form select,.form textarea{width:100%;min-height:48px;padding:12px 14px;font:inherit;color:var(--c-text);background:var(--c-bg);border:1.5px solid var(--c-muted);border-radius:min(var(--r),10px)}
.form textarea{min-height:120px;resize:vertical}
.form input:focus,.form select:focus,.form textarea:focus{outline:3px solid var(--c-link);outline-offset:1px;border-color:var(--c-link)}
.consent{display:flex;gap:10px;align-items:flex-start;font-size:.88rem;color:var(--c-muted)}
.consent input{width:22px;height:22px;min-height:0;flex:none;margin-top:2px;accent-color:var(--c-primary)}
.consent label{font-weight:400;margin:0}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.form .btn{width:100%}
.form-msg{font-weight:700;min-height:1.4em;margin:0}
@media(min-width:960px){.contact .g2{grid-template-columns:.85fr 1.15fr;align-items:start}}
.clist{list-style:none;padding:0;margin:0 0 20px;display:grid;gap:14px}
.clist a,.clist span{display:flex;gap:12px;align-items:center;font-weight:600;color:var(--c-text);text-decoration:none;min-height:44px}
.clist svg{width:22px;height:22px;color:var(--c-link);flex:none}
/* CTA band */
.band{background:var(--c-primary);color:var(--c-on-primary);text-align:center}
.band h2,.band p{color:var(--c-on-primary)}
.band .btns{justify-content:center}
.band .btn-cta{background:var(--c-on-primary);color:var(--c-primary);border-color:var(--c-on-primary)}
.band .btn-line{color:var(--c-on-primary);border-color:var(--c-on-primary)}
.band .btn-line:hover{background:var(--c-on-primary);color:var(--c-primary)}
/* Social */
.social{display:flex;flex-wrap:wrap;gap:10px;list-style:none;padding:0;margin:0}
.social a{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:48px;min-height:48px;padding:0 14px;border:1px solid var(--c-border);border-radius:var(--r-btn);color:inherit;text-decoration:none;font-weight:600}
.social svg{width:20px;height:20px}
/* Footer */
.ftr{background:var(--c-secondary);color:var(--c-on-secondary);padding:56px 0 calc(28px + 72px)}
.ftr h2,.ftr h3{color:var(--c-on-secondary);font-size:1.05rem}
.ftr a{color:var(--c-on-secondary)}
.ftr .grid{gap:28px}
@media(min-width:760px){.ftr .grid{grid-template-columns:1.4fr 1fr 1fr}}
.ftr p,.ftr li{opacity:.92;font-size:.95rem}
.ftr ul{list-style:none;padding:0;margin:0;display:grid;gap:6px}
.ftr .social a{border-color:currentColor}
.legal{border-top:1px solid color-mix(in srgb,var(--c-on-secondary) 25%,transparent);margin-top:36px;padding-top:18px;display:flex;flex-wrap:wrap;gap:8px 20px;font-size:.85rem}
@media(min-width:960px){.ftr{padding-bottom:28px}}
/* Mobile call bar */
.cbar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));
  background:color-mix(in srgb,var(--c-bg) 94%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-top:1px solid var(--c-border)}
.cbar .btn{min-height:52px;padding:.6em .6em;font-size:1rem}
@media(min-width:960px){.cbar{display:none}}
.credit a{text-decoration:underline}
.concept{position:sticky;top:0;z-index:60;background:#000;color:#fff;text-align:center;font:700 13px/1.3 system-ui,sans-serif;padding:8px 12px;letter-spacing:.02em}
/* Page title banner */
.phead{padding:clamp(36px,7vw,80px) 0 clamp(20px,4vw,40px)}
.phead h1{font-size:clamp(1.9rem,5.2vw,3.2rem)}
.phead .lead{margin:0}
.phead.b{background:var(--c-secondary);color:var(--c-on-secondary);--c-text:var(--c-on-secondary);--c-muted:var(--c-on-secondary);--c-accent-text:var(--c-on-secondary);--c-link:var(--c-on-secondary);padding-bottom:clamp(36px,7vw,80px)}
.phead.b h1{color:var(--c-on-secondary)}
/* Hero: centered words with the photo below */
.hero.c{text-align:center}
.hero-c{max-width:860px;margin-inline:auto}
.hero.c .lead{margin-inline:auto}
.hero.c .btns,.hero.c .hero-proof{justify-content:center}
.hero-img.wide{margin-top:clamp(28px,5vw,52px)}
.hero-img.wide img{aspect-ratio:16/7}
@media(max-width:639px){.hero-img.wide img{aspect-ratio:4/3}}
/* About: photo first */
@media(min-width:960px){.about.b .g2{grid-template-columns:1fr 1fr}}
/* Gallery strip */
.gal.strip{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:10px;-webkit-overflow-scrolling:touch}
.gal.strip figure{flex:0 0 min(78%,340px);scroll-snap-align:start}
/* Light CTA band */
.band.light{background:var(--c-tint);color:var(--c-text-t);--c-text:var(--c-text-t);border-block:1px solid var(--c-border)}
.band.light h2,.band.light p{color:var(--c-text-t)}
.band.light .btn-cta{background:var(--c-cta);color:var(--c-on-cta);border-color:var(--c-cta)}
.band.light .btn-line{color:var(--c-text-t);border-color:currentColor}
.band.light .btn-line:hover{background:var(--c-text-t);color:var(--c-tint)}
/* Text */
.txt-body{max-width:760px}
.txt.center .txt-body{margin-inline:auto;text-align:center}
.prose p{font-size:1.06rem}
.prose p:last-child{margin-bottom:0}
@media(min-width:760px){.txt.cols .txt-body{max-width:none}.txt.cols .prose{columns:2;column-gap:48px}.txt.cols .prose p{break-inside:avoid}}
/* Photo + text */
.it .grid{align-items:center}
.it-img img{width:100%;aspect-ratio:4/3;object-fit:cover;${img}}
@media(min-width:640px){.it.b .it-img{order:2}}
/* Highlights */
.feat-card svg{width:30px;height:30px;color:var(--c-accent-text)}
.checks{list-style:none;padding:0;margin:0;display:grid;gap:14px;max-width:820px}
@media(min-width:760px){.checks{grid-template-columns:1fr 1fr;max-width:none}}
.checks li{display:flex;gap:12px;align-items:flex-start;font-size:1.04rem}
.checks svg{width:24px;height:24px;flex:none;color:var(--c-link);margin-top:2px}
/* Video */
.vid{position:relative;aspect-ratio:16/9;border-radius:var(--r);overflow:hidden;background:#000;box-shadow:var(--sh)}
.vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vidsec.b .wrap{max-width:820px}
.vcap{margin-top:12px}
/* Offer / coupon */
.coupon{max-width:720px;margin-inline:auto;text-align:center;border:3px dashed var(--c-link);border-radius:var(--r);padding:clamp(24px,5vw,44px);background:var(--c-bg);--c-text:var(--c-text-b);--c-muted:var(--c-muted-b);--c-link:var(--c-link-b);--c-accent-text:var(--c-accent-text-b);color:var(--c-text)}
.coupon h2{color:var(--c-text)}
.coupon .lead{margin-inline:auto}
.coupon .code b{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:1.2em;letter-spacing:.08em;border:1px solid var(--c-border);padding:2px 10px;border-radius:6px}
.coupon .fine{font-size:.85rem;color:var(--c-muted);margin:12px 0 0}
.coupon .btns{justify-content:center}
/* Events */
.evs{list-style:none;padding:0;margin:0;display:grid;gap:14px;max-width:860px}
.evs li{display:flex;gap:18px;align-items:flex-start;border:1px solid var(--c-border);background:var(--c-bg);color:var(--c-text-b);border-radius:var(--r);padding:16px 18px;--c-text:var(--c-text-b);--c-muted:var(--c-muted-b)}
.evs li h3{margin:0 0 4px}.evs li p{margin:0 0 4px}
.evs time{flex:none;width:64px;text-align:center;border-radius:var(--r);background:var(--c-primary);color:var(--c-on-primary);padding:8px 4px;line-height:1.1}
.evs time span,.evs time small{display:block;font-size:.78rem;font-weight:700;text-transform:uppercase}
.evs time b{display:block;font-size:1.6rem}
/* Announcement bar */
.notice{background:var(--c-secondary);color:var(--c-on-secondary);text-align:center;padding:10px 0;font-weight:600;font-size:.95rem}
.notice a{color:inherit;font-weight:800}
/* Custom HTML, dividers */
.chtml{padding:var(--sp-s) 0}
.divider hr{border:0;border-top:1px solid var(--c-border);margin:0}
.spacer{height:clamp(24px,5vw,56px)}
.fnote{margin:24px 0 0;font-size:.9rem;opacity:.92}
.legal a{color:inherit}
.hdr.static{position:relative}
.nav a[aria-current="page"],.mnav a[aria-current="page"]{text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px}
/* Section styles chosen in the Sections tab. Each background resets text colors to ones checked against it. */
section.bg-base{background:var(--c-bg);color:var(--c-text-b);--c-text:var(--c-text-b);--c-muted:var(--c-muted-b);--c-link:var(--c-link-b);--c-accent-text:var(--c-accent-text-b)}
section.bg-surface{background:var(--c-surface);color:var(--c-text-s);--c-text:var(--c-text-s);--c-muted:var(--c-muted-s);--c-link:var(--c-link-s);--c-accent-text:var(--c-accent-text-s)}
section.bg-tint{background:var(--c-tint);color:var(--c-text-t);--c-text:var(--c-text-t);--c-muted:var(--c-muted-t);--c-link:var(--c-text-t);--c-accent-text:var(--c-text-t)}
section.bg-primary{background:var(--c-primary);color:var(--c-on-primary);--c-text:var(--c-on-primary);--c-muted:var(--c-on-primary);--c-link:var(--c-on-primary);--c-accent-text:var(--c-on-primary)}
section.bg-secondary{background:var(--c-secondary);color:var(--c-on-secondary);--c-text:var(--c-on-secondary);--c-muted:var(--c-on-secondary);--c-link:var(--c-on-secondary);--c-accent-text:var(--c-on-secondary)}
section[class*="bg-"] h1,section[class*="bg-"] h2,section[class*="bg-"] h3{color:var(--c-text)}
section[class*="bg-"] .lead,section[class*="bg-"] .muted{color:var(--c-muted)}
section.bg-primary .btn-cta,section.bg-primary .btn-primary{background:var(--c-on-primary);color:var(--c-primary);border-color:var(--c-on-primary)}
section.bg-secondary .btn-cta,section.bg-secondary .btn-primary{background:var(--c-on-secondary);color:var(--c-secondary);border-color:var(--c-on-secondary)}
section.bg-primary .clist svg,section.bg-secondary .clist svg,section.bg-primary .checks svg,section.bg-secondary .checks svg{color:currentColor}
section.pad-s{padding:calc(var(--sp-s) * .55) 0}
section.pad-l{padding:calc(var(--sp-s) * 1.5) 0}
@media(min-width:960px){section.pad-s{padding:calc(var(--sp-l) * .55) 0}section.pad-l{padding:calc(var(--sp-l) * 1.4) 0}}
.ta-c .sec-head,.ta-c .txt-body,.ta-c .it-body{text-align:center;margin-inline:auto}
.ta-c .sec-head .lead{margin-inline:auto}
.ta-c .btns{justify-content:center}
@media(max-width:639px){.hide-sm{display:none!important}}
@media(min-width:960px){.hide-lg{display:none!important}}
/* Phase 4: store, booking, blog, cookie notice */
.shop-grid{display:grid;gap:24px}
@media(min-width:960px){.shop-grid{grid-template-columns:1fr 340px;align-items:start}.shop-grid .prods{grid-template-columns:repeat(2,1fr)}.cart{position:sticky;top:96px}}
.prod img,.post img{border-radius:calc(var(--r) * .6);aspect-ratio:4/3;object-fit:cover;width:100%;height:auto;margin-bottom:8px}
.prod .opt{display:flex;flex-direction:column;gap:4px;font-size:.9rem;font-weight:600}
.prod select,.slot{min-height:44px;border-radius:var(--r-btn);border:1px solid var(--c-border);background:var(--c-bg);color:var(--c-text);font:inherit;padding:0 10px}
.prod .btn{margin-top:auto}
.prod .added{min-height:1.2em;margin:0;font-size:.85rem;font-weight:700}
.soldout{margin-top:auto;font-weight:800;color:var(--c-muted);text-transform:uppercase;letter-spacing:.06em;font-size:.85rem}
.cart h3{margin:0}
.cart-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cart-list li{display:grid;grid-template-columns:1fr auto auto auto;gap:6px;align-items:center;font-size:.95rem}
.cart-list .cq{width:36px;height:36px;border-radius:50%;border:1px solid var(--c-border);background:var(--c-bg);color:var(--c-text);font:inherit;font-weight:800;cursor:pointer}
.cart-total{display:flex;justify-content:space-between;font-size:1.05rem;border-top:1px solid var(--c-border);padding-top:10px;margin:4px 0}
.cart .fgrid{grid-template-columns:1fr}
.cart .how{font-size:.85rem;margin:6px 0 0}
.paylink{margin:8px 0 0}.paylink .btn{width:100%}
.slots{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.slots p{margin:0}
.slot{cursor:pointer;font-weight:700}
.slot[aria-pressed="true"]{background:var(--c-primary);color:var(--c-on-primary);border-color:var(--c-primary)}
.lbl{display:block;font-weight:700;margin-bottom:6px}
.booking .g2{align-items:start}
.post time,.post-row time{font-size:.85rem}
.post h3,.post-row h3{margin:2px 0 4px}
.post details summary,.post-row details summary{cursor:pointer;font-weight:700;color:var(--c-link)}
.posts-list{display:grid;gap:22px;max-width:760px}
.post-row{border-bottom:1px solid var(--c-border);padding-bottom:18px}
.ckb{position:fixed;left:0;right:0;bottom:calc(68px + env(safe-area-inset-bottom));z-index:60;padding:0 10px}
.ckb .wrap{display:flex;gap:12px;align-items:center;background:var(--c-secondary);color:var(--c-on-secondary);border-radius:var(--r);padding:12px 14px;box-shadow:var(--sh);font-size:.9rem}
.ckb p{margin:0;flex:1}.ckb a{color:inherit;text-decoration:underline}
.ckb .btn{min-height:40px;padding:.4em 1.2em;flex:none}
@media(min-width:960px){.ckb{bottom:16px}}
.ckb[hidden]{display:none}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
${customCss || ''}`;
}
