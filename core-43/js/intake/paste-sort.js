// Rule-based sorter: turns pasted notes or a Facebook "About" section into intake fields.
// Pure function (unit-tested). It never overwrites anything by itself; the review screen
// shows every proposed value so Lane can accept or skip each one.
import { formatPhone, normalizeUrl, toCents } from '../core/util.js';
import { categoryFromText } from '../core/models.js';

const DAY_RE = '(mon(?:day)?|tue(?:s(?:day)?)?|wed(?:nesday)?|thu(?:r(?:s(?:day)?)?)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)';
const DAY_INDEX = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 };
const dayIdx = s => DAY_INDEX[s.toLowerCase().slice(0, 3)];
const SOCIAL = [['facebook', /facebook\.com|fb\.com|fb\.me/i], ['instagram', /instagram\.com/i], ['tiktok', /tiktok\.com/i], ['youtube', /youtube\.com|youtu\.be/i],
  ['yelp', /yelp\.com/i], ['nextdoor', /nextdoor\.com/i], ['google', /g\.page|google\.com\/maps|maps\.app\.goo\.gl|business\.google/i]];

/** "8am" "8:30 AM" "17:00" "noon" -> "08:00" (24h) or null */
export function parseClock(s, assumePm = false) {
  const t = String(s).trim().toLowerCase();
  if (t === 'noon') return '12:00'; if (t === 'midnight') return '00:00';
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(a\.?m?\.?|p\.?m?\.?)?$/.exec(t); if (!m) return null;
  let h = +m[1]; const min = m[2] || '00'; if (h > 23 || +min > 59) return null;
  const ap = m[3]?.[0];
  if (ap === 'p' && h < 12) h += 12; if (ap === 'a' && h === 12) h = 0;
  if (!ap && assumePm && h < 12 && h >= 1 && h <= 9) h += 12;
  return String(h).padStart(2, '0') + ':' + min;
}

/** Parse hours lines like "Mon-Fri 8am-5pm", "Sat: 9-2", "Sunday closed". Returns 7 rows or null. */
export function parseHours(text) {
  const rows = [0, 1, 2, 3, 4, 5, 6].map(d => ({ day: d, open: '09:00', close: '17:00', closed: true }));
  let found = false;
  const lineRe = new RegExp(`${DAY_RE}\\s*(?:(?:-|–|—|to|through|thru)\\s*${DAY_RE})?`, 'gi');
  // Split on new lines, ";" and "|", and on commas that start a new day group ("Mon-Fri 8-6, Sat 9-1").
  const parts = String(text).split(/\n|;|\|/).flatMap(l => l.split(new RegExp(`,(?=\\s*${DAY_RE}\\b)`, 'i')));
  for (const raw of parts) {
    const line = raw.trim(); if (!line) continue;
    const days = []; let m; lineRe.lastIndex = 0;
    const dayPart = line.split(/\d|closed|open/i)[0];
    while ((m = lineRe.exec(dayPart))) {
      const a = dayIdx(m[1]), b = m[2] ? dayIdx(m[2]) : a;
      if (a === undefined) continue;
      for (let d = a; ; d = (d + 1) % 7) { days.push(d); if (d === b) break; }
    }
    if (!days.length) { if (/every ?day|daily|7 days/i.test(line)) days.push(0, 1, 2, 3, 4, 5, 6); else continue; }
    if (/closed/i.test(line)) { days.forEach(d => { rows[d].closed = true; }); found = true; continue; }
    if (/24\s*(hours|hrs|\/7)/i.test(line)) { days.forEach(d => Object.assign(rows[d], { open: '00:00', close: '23:59', closed: false })); found = true; continue; }
    const TIME = /(\d{1,2}(?::\d{2})?\s*(?:a\.?m?\.?|p\.?m?\.?)?|noon)\s*(?:-|–|—|to|until)\s*(\d{1,2}(?::\d{2})?\s*(?:a\.?m?\.?|p\.?m?\.?)?|noon|midnight)/i;
    const tm = TIME.exec(line.slice(dayPart.length)) || TIME.exec(line);
    if (!tm) continue;
    const open = parseClock(tm[1]), close = parseClock(tm[2], true);
    if (!open || !close) continue;
    days.forEach(d => Object.assign(rows[d], { open, close, closed: false })); found = true;
  }
  return found ? rows : null;
}

const LABELS = {
  name: /^(business name|name|company)\s*[:\-–]\s*/i, tagline: /^(tagline|slogan|motto)\s*[:\-–]\s*/i,
  about: /^(about( us)?|bio|description|intro|our story)\s*[:\-–]\s*/i, phone: /^(phone|call|tel|cell|mobile)\s*[:\-–]\s*/i,
  email: /^(e-?mail)\s*[:\-–]\s*/i, website: /^(website|web|site|url)\s*[:\-–]\s*/i, area: /^(service area|serving|we serve|areas? served|areas?)\s*[:\-–]?\s*/i,
  hours: /^(hours|open|business hours)\s*[:\-–]\s*/i, address: /^(address|location|located at)\s*[:\-–]\s*/i,
};

/**
 * Sort raw text. Returns a list of proposals: {path, label, value, display}
 * path is where the value goes in the project ("business.phone", "services", "business.hours"...).
 */
export function sortText(input) {
  const text = String(input || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ');
  const lines = text.split('\n').map(l => l.trim());
  const used = new Set();
  const out = [];
  const add = (path, label, value, display) => { if (!out.some(o => o.path === path)) out.push({ path, label, value, display: display ?? String(value) }); };

  // Labeled lines first ("Phone: ...")
  lines.forEach((l, i) => {
    for (const [k, re] of Object.entries(LABELS)) {
      if (!re.test(l)) continue;
      const v = l.replace(re, '').trim(); if (!v && k !== 'about' && k !== 'hours') continue;
      if (k === 'name') { add('business.name', 'Business name', v); used.add(i); }
      if (k === 'tagline') { add('business.tagline', 'Tagline', v); used.add(i); }
      if (k === 'about' && v.length > 20) { add('business.about', 'About text', v); used.add(i); }
      if (k === 'area') { const towns = splitList(v); if (towns.length) { add('business.serviceArea', 'Service area', towns, towns.join(', ')); used.add(i); } }
      // Contact-detail lines are picked up by the matchers below; keep them out of the About text.
      if (['phone', 'email', 'website', 'hours', 'address'].includes(k)) used.add(i);
    }
  });

  // Lines that are only a phone number, email or link are contact details, not About text.
  lines.forEach((l, i) => { if (/^[\s()+\d.-]{10,18}$/.test(l) || /^\S+@\S+\.\S+$/.test(l) || /^(https?:\/\/|www\.)\S+$/i.test(l)) used.add(i); });
  // Phone (first US number)
  const ph = /(?:\+?1[\s.-]?)?\(?\b(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})\b/.exec(text);
  if (ph) add('business.phone', 'Phone', formatPhone(ph[1] + ph[2] + ph[3]));
  // Email
  const em = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.exec(text);
  if (em) add('business.email', 'Email', em[0].toLowerCase());
  // URLs: social profiles vs. website
  const urls = [...text.matchAll(/\b((?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|biz|us|info|co|me|page|gl|be)(?:\/[^\s,)]*)?)/gi)].map(m => m[1])
    .filter(u => !/@/.test(u) && !(em && em[0].toLowerCase().includes(u.toLowerCase())));
  for (const u of urls) {
    const s = SOCIAL.find(([, re]) => re.test(u));
    if (s) add(`business.social.${s[0]}`, s[0][0].toUpperCase() + s[0].slice(1) + ' link', normalizeUrl(u));
    else if (!out.some(o => o.path === 'business.website')) { const n = normalizeUrl(u); if (n) add('business.website', 'Website', n); }
  }

  // Address: "123 Main St" + "Spartanburg, SC 29301" (same or next line)
  const streetRe = /\b(\d{1,6}\s+[A-Za-z0-9.'\s]{2,40}?\b(?:st|street|rd|road|ave|avenue|blvd|boulevard|hwy|highway|dr|drive|ln|lane|way|ct|court|pkwy|parkway|pike|cir|circle|pl|place|trl|trail|ter|terrace|loop|sq)\b\.?(?:\s*(?:suite|ste|unit|#)\s*[\w-]+)?)/i;
  const cityRe = /\b([A-Z][A-Za-z.' ]{1,30}),?\s+(SC|NC|GA|South Carolina|North Carolina)\b\.?\s*(\d{5})?/;
  lines.forEach((l, i) => {
    const s = streetRe.exec(l); if (!s || out.some(o => o.path === 'business.address.street')) return;
    add('business.address.street', 'Street address', s[1].replace(/\s+/g, ' ').trim()); used.add(i);
    const rest = l.slice(s.index + s[0].length) + ' ' + (lines[i + 1] || '');
    const c = cityRe.exec(rest);
    if (c) {
      add('business.address.city', 'City', c[1].trim()); add('business.address.state', 'State', /^south/i.test(c[2]) ? 'SC' : /^north/i.test(c[2]) ? 'NC' : c[2]);
      if (c[3]) add('business.address.zip', 'ZIP', c[3]);
    }
  });
  if (!out.some(o => o.path === 'business.address.city')) {
    const c = cityRe.exec(text); if (c) { add('business.address.city', 'City', c[1].trim()); if (c[3]) add('business.address.zip', 'ZIP', c[3]); }
  }

  // Hours
  const hourLines = lines.filter((l, i) => { const ok = new RegExp(DAY_RE, 'i').test(l) && (/\d|closed|24/i.test(l)); if (ok) used.add(i); return ok; });
  const everyDay = lines.find(l => /(open\s*)?(24\/7|24 hours|daily|every ?day)/i.test(l) && /\d|24/.test(l));
  // Only "open 24/7" style wording means the doors never close; "24/7 emergency service" alone does not.
  if (/\bopen\s*(?:24\/7|24 hours|twenty[- ]four hours)\b|\b24 hours a day,? 7 days\b/i.test(text)) add('business.open247', 'Open 24/7', true, 'Yes');
  const hrs = parseHours(hourLines.join('\n') || everyDay || '');
  if (hrs) add('business.hours', 'Hours', hrs, hrs.map(h => `${'MTWTFSS'[h.day]}${['on', 'ue', 'ed', 'hu', 'ri', 'at', 'un'][h.day]} ${h.closed ? 'closed' : h.open + '–' + h.close}`).join(', '));

  // Services with prices: "Mowing - $45", "• Pressure washing ..... $150+", "Haircut $25"
  const services = [];
  lines.forEach((l, i) => {
    if (used.has(i)) return;
    const m = /^(?:[-*•·▪◦]\s*)?([A-Za-z][^$\d\n]{1,60}?)\s*(?:[-–—:.…]+\s*)?(?:(?:from|starting at|starts at)\s*)?\$\s?(\d[\d,]*(?:\.\d{2})?)\s*(\+|and up)?\s*(?:\/\s*([a-z ]{2,12}))?/i.exec(l);
    if (m && !/total|deposit|fee for|tax/i.test(m[1])) { services.push({ name: tidy(m[1]), priceCents: toCents(m[2]), fromPrice: !!m[3] || /from|start/i.test(l), unit: (m[4] || '').trim(), description: '' }); used.add(i); }
  });
  // Bulleted lines under a "Services" heading
  const si = lines.findIndex(l => /^(our )?services\b|^what we do\b|^we offer\b/i.test(l));
  if (si >= 0) {
    const inline = lines[si].split(/[:\-–]/).slice(1).join(':').trim();
    if (inline) splitList(inline).forEach(n => { if (!services.some(s => s.name.toLowerCase() === n.toLowerCase())) services.push({ name: n, description: '' }); });
    const BUL = /^(?:[-*•·▪◦]|\d{1,2}[.)])\s*/; // "- x", "• x", "1. x", "2) x" (never eats "24/7")
    let bulleted = null; // once the list shows bullets, the first line without one ends it
    for (let i = si + 1; i < lines.length && lines[i]; i++) {
      if (used.has(i)) continue;
      const hasBul = BUL.test(lines[i]);
      if (bulleted === null) bulleted = hasBul; else if (bulleted && !hasBul) break;
      const l = lines[i].replace(BUL, '').trim();
      // Stop at headings, hours, and full sentences (those belong in the about text).
      if (!l || l.length > 70 || LABELS.hours.test(l) || /:$/.test(l) || /[.!?]\s+\S/.test(l)) break;
      if (!services.some(s => s.name.toLowerCase() === l.toLowerCase())) services.push({ name: tidy(l), description: '' });
      used.add(i);
    }
    used.add(si);
  }
  if (services.length) add('services', 'Services', services, services.map(s => s.name + (s.priceCents != null ? ` ($${(s.priceCents / 100).toFixed(s.priceCents % 100 ? 2 : 0)}${s.fromPrice ? '+' : ''})` : '')).join(', '));

  // Service area sentence: "Serving Spartanburg, Boiling Springs and Inman"
  if (!out.some(o => o.path === 'business.serviceArea')) {
    const m = /\b(?:serving|we serve|proudly serving|service area(?: includes)?)\s*:?\s*([A-Z][^.\n]{3,200})/i.exec(text);
    if (m) { const towns = splitList(m[1]).filter(t => /^[A-Z]/.test(t) && t.length < 30); if (towns.length) add('business.serviceArea', 'Service area', towns, towns.join(', ')); }
  }

  // FAQs: "Q: ... A: ..." or a "?" line followed by an answer line
  const faqs = [];
  for (let i = 0; i < lines.length; i++) {
    const q = /^(?:q[:.)]\s*)?(.{6,160}\?)$/i.exec(lines[i]);
    if (!q || !lines[i + 1]) continue;
    const a = lines[i + 1].replace(/^a[:.)]\s*/i, '');
    if (a && !/\?$/.test(a)) { faqs.push({ q: q[1].trim(), a }); used.add(i); used.add(i + 1); i++; }
  }
  if (faqs.length) add('business.faqs', 'FAQs', faqs, faqs.map(f => f.q).join(' · '));

  // Proof: years, founded, license, insured
  const yrs = /\b(\d{1,2})\+?\s*years?\s*(?:of\s*)?(?:experience|in business|serving)/i.exec(text);
  if (yrs) add('business.proof.years', 'Years in business', yrs[1]);
  const since = /\b(?:since|founded|established|est\.?)\s*(?:in\s*)?((?:19|20)\d{2})\b/i.exec(text);
  if (since) add('business.yearFounded', 'Year founded', since[1]);
  const lic = /\blicen[cs]e(?:d)?\s*(?:#|no\.?|number)?\s*:?\s*([A-Z]{0,4}[-\s]?\d[\w-]{2,})/i.exec(text);
  if (lic) add('business.proof.license', 'License', lic[1].trim());
  if (/\b(fully )?insured\b/i.test(text)) add('business.proof.insured', 'Insured', true, 'Yes');
  if (/\b(24\/7|emergency)\b/i.test(text)) add('business.needs.emergency', 'Offers emergency service', true, 'Yes');

  // Facebook "Page · Category" line
  const fbCat = /page\s*[·•]\s*([^\n]+)/i.exec(text);
  if (fbCat) { const c = categoryFromText(fbCat[1]); if (c !== 'other') add('category', 'Category', c, fbCat[1].trim()); lines.forEach((l, i) => { if (/page\s*[·•]/i.test(l)) used.add(i); }); }

  // Name guess: first short line that looks like a title (only if nothing labeled it)
  if (!out.some(o => o.path === 'business.name')) {
    const i = lines.findIndex((l, j) => !used.has(j) && l.length >= 3 && l.length <= 48 && !/[@$:?]|\d{3}|https?:|www\.|\.com/i.test(l) && /^[A-Z0-9&]/.test(l) && l.split(' ').length <= 7 && !/^(intro|about|services|hours|contact)/i.test(l));
    if (i >= 0 && i < 3) { add('business.name', 'Business name (guess)', lines[i]); used.add(i); }
  }

  // About: the longest remaining block of real sentences (lines not already used for other fields)
  if (!out.some(o => o.path === 'business.about')) {
    const blocks = []; let cur = [];
    lines.forEach((l, i) => { if (!l) { if (cur.length) blocks.push(cur.join(' ')); cur = []; } else if (!used.has(i) && !/^[-*•]/.test(l)) cur.push(l); });
    if (cur.length) blocks.push(cur.join(' '));
    const good = blocks.map(p => p.replace(/^(intro|about( us)?)\s*:?\s*/i, '').trim())
      .filter(p => p.length > 60 && /[a-z]{3,}.*[.!]/.test(p) && !/\$\d/.test(p) && !/@|https?:|www\./.test(p));
    const longest = good.sort((a, b) => b.length - a.length)[0];
    if (longest) add('business.about', 'About text', longest);
  }
  return out;
}

function tidy(s) { return s.replace(/[\s.…:–—-]+$/, '').replace(/^[-*•·\s]+/, '').trim().replace(/^./, c => c.toUpperCase()); }
function splitList(s) { return s.split(/,|;|\band\b|&|\//i).map(t => t.replace(/\.$/, '').trim()).filter(t => t && t.length < 40); }
