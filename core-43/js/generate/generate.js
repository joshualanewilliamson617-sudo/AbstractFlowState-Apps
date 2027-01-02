// # Generate website: one push builds several different versions of this client's website.
// Each idea gets its own color palette, its own font pairing and its own wording, made from the
// business's information (never invented facts). Tap an idea to see it in the live preview;
// "Use this idea" keeps it (Undo puts the old look and words back).
import { $, $$, toast } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc } from '../core/util.js';
import { catById, categoryFromText } from '../core/models.js';
import { createKit, createProject, saveProject } from '../core/repo.js';
import { go, query } from '../core/router.js';
import { newProjectDialog } from '../projects/projects.js';
import { hslToHex, hexToHsl, resolvePalette } from '../kits/color.js';
import { FONTS, HEADING_FONTS, BODY_FONTS, fontStack } from '../kits/fonts.js';
import { ask, aiAvailable, TASKS, SYSTEM, facts, parseFaqs } from '../ai/ai.js';
import { buildSite } from '../render/build.js';

// Ideas stay while the app is open, per project, so leaving the tab and coming back keeps them.
const memory = new Map(); // projectId -> { ideas, shown }

// ---------- Colors ----------
const SCHEMES = [
  { id: 'complement', label: 'Complementary', other: h => h + 180, cta: 'accent' },
  { id: 'analog', label: 'Analogous', other: h => h + 32, cta: 'primary' },
  { id: 'triad', label: 'Triadic', other: h => h + 120, cta: 'accent' },
  { id: 'split', label: 'Split complement', other: h => h + 150, cta: 'accent' },
  { id: 'mono', label: 'One color', other: h => h, cta: 'primary' },
  { id: 'dark', label: 'Dark', other: h => h + 180, cta: 'accent', dark: true },
];
const HUES = [[15, 'red'], [35, 'orange'], [52, 'gold'], [75, 'olive'], [100, 'lime'], [150, 'green'], [175, 'teal'], [200, 'sky'],
  [225, 'blue'], [255, 'indigo'], [285, 'violet'], [320, 'plum'], [345, 'rose'], [361, 'red']];
const hueName = h => HUES.find(([max]) => h < max)[1];
const wrap = h => ((h % 360) + 360) % 360;

function makePalette(h, scheme, r) {
  const h2 = wrap(scheme.other(h));
  const s = 48 + r() * 34;
  if (scheme.dark) {
    return {
      primary: hslToHex([h, s, 60]), secondary: hslToHex([h, 24, 17]), accent: hslToHex([h2, 75, 62]),
      bg: hslToHex([h, 18, 8]), surface: hslToHex([h, 16, 13]), text: '#F3F4F6', muted: '#B9BEC8',
    };
  }
  return {
    primary: hslToHex([h, s, 30 + r() * 12]),
    secondary: hslToHex([h, 34, 15]),
    accent: scheme.id === 'mono' ? hslToHex([h, Math.min(95, s + 18), 60]) : hslToHex([h2, 70 + r() * 22, 48 + r() * 12]),
    bg: hslToHex([h, 24, 98]), surface: hslToHex([h, 22, 94]), text: hslToHex([h, 26, 12]), muted: hslToHex([h, 12, 36]),
  };
}

// ---------- Fonts ----------
const HEADINGS = HEADING_FONTS.filter(f => FONTS[f].kind !== 'script');
function pickFonts(r, used) {
  const free = HEADINGS.filter(f => !used.has(f));
  const heading = (free.length ? free : HEADINGS)[Math.floor(r() * (free.length || HEADINGS.length))];
  used.add(heading);
  const bodies = BODY_FONTS.filter(f => f !== heading);
  return { heading, body: bodies[Math.floor(r() * bodies.length)] };
}

// ---------- Words ----------
function ctaChoices(p) {
  const n = p.business.needs;
  if (n.booking) return ['Book now', 'Book a visit', 'Pick a time'];
  if (n.ordering) return ['Order now', 'Order online', 'See the menu'];
  if (n.quotes) return ['Get a free quote', 'Ask for a quote', 'Get my price'];
  return ['Contact us', 'Call us today', 'Send a message'];
}
/** Words without AI: the built-in templates, with a different tagline and button for each idea. */
function templateWords(p, n) {
  const tags = TASKS.tagline.template(p).split('\n').filter(Boolean);
  const about = TASKS.about.template(p), faqs = parseFaqs(TASKS.faqs.template(p));
  const svc = TASKS.services.template(p).split('\n').filter(Boolean).map(l => { const [name, description] = l.split(' :: '); return { name, description }; });
  const ctas = ctaChoices(p);
  return Array.from({ length: n }, (_, i) => ({ voice: 'Template', tagline: tags[i % tags.length], about, cta: ctas[i % ctas.length], services: svc, faqs }));
}
async function aiWords(p, n) {
  const names = p.services.filter(s => s.name).map(s => s.name);
  const prompt = `${facts(p)}

Write ${n} different versions of the words for this business's website, each in its own voice, so the owner can compare them. Use only the facts above.
Return only JSON, no other text: an array of ${n} objects, each shaped like
{"voice":"2 or 3 words naming the voice","tagline":"under 9 words","about":"2 short paragraphs, 70 to 120 words in all, separated by a blank line","cta":"button words, 2 to 4 words"${names.length ? `,"services":[{"name":"the exact service name","description":"one plain sentence under 20 words"}]` : ''},"faqs":[{"q":"question","a":"answer"}]}
${names.length ? `Services, in this order, with these exact names:\n${names.join('\n')}\n` : ''}Give 4 FAQs per version. Where a fact is missing, the answer says to call or message. Never invent years, prices, awards, reviews, ratings, licenses or guarantees.`;
  const text = await ask({ system: SYSTEM, prompt, maxTokens: 900 * n });
  const m = text.match(/\[[\s\S]*\]/); if (!m) throw new Error('Claude did not send the ideas back in the right shape.');
  const arr = JSON.parse(m[0]);
  if (!Array.isArray(arr) || !arr.length) throw new Error('Claude sent no ideas.');
  const str = (v, max) => String(v ?? '').trim().slice(0, max);
  return arr.slice(0, n).map(o => ({
    voice: str(o.voice, 40) || 'Claude', tagline: str(o.tagline, 90), about: str(o.about, 1400), cta: str(o.cta, 30),
    services: Array.isArray(o.services) ? o.services.map(s => ({ name: str(s?.name, 80), description: str(s?.description, 200) })).filter(s => s.name) : [],
    faqs: Array.isArray(o.faqs) ? o.faqs.map(f => ({ q: str(f?.q, 200), a: str(f?.a, 600) })).filter(f => f.q && f.a) : [],
  }));
}

// ---------- Ideas ----------
function rng() { const a = new Uint32Array(1); return () => { crypto.getRandomValues(a); return a[0] / 2 ** 32; }; }

async function makeIdeas(p, kit, n, change) {
  const r = rng(), used = new Set();
  const start = r() * 360;
  const schemes = [...SCHEMES].sort(() => r() - .5);
  let words = null, wordsNote = '';
  if (change.words) {
    if (aiAvailable()) {
      try { words = await aiWords(p, n); wordsNote = 'Words by Claude, from this business\'s information only.'; }
      catch (e) { words = templateWords(p, n); wordsNote = `Claude could not write the words (${e.message}). These use the built-in templates.`; }
    } else { words = templateWords(p, n); wordsNote = 'Words from the built-in templates. Turn on Claude in Settings for a different voice in each idea.'; }
    while (words.length < n) words.push(templateWords(p, n)[words.length]);
  }
  const ideas = Array.from({ length: n }, (_, i) => {
    const scheme = schemes[i % schemes.length];
    const h = wrap(start + i * (360 / n) + r() * 20);
    const palette = change.colors ? makePalette(h, scheme, r) : { ...kit.palette };
    const fonts = change.fonts ? pickFonts(r, used) : { ...kit.fonts };
    const button = change.fonts ? ['solid', 'pill', 'sharp'][Math.floor(r() * 3)] : kit.button;
    const kind = FONTS[fonts.heading]?.kind;
    const look = {
      palette, fonts, button,
      radius: button === 'sharp' ? 2 : button === 'pill' ? 14 : 6 + Math.round(r() * 6),
      shadow: change.fonts ? Math.floor(r() * 3) : kit.shadow,
      headingCase: change.fonts ? (['condensed', 'display'].includes(kind) ? 'upper' : 'none') : kit.headingCase,
      headingWeight: change.fonts ? (['display', 'serif'].includes(kind) ? 400 : 700) : kit.headingWeight,
      ctaRole: change.colors ? scheme.cta : kit.ctaRole,
    };
    const colorName = change.colors ? `${scheme.label} ${hueName(wrap(hexToHsl(palette.primary)[0]))}` : 'Same colors';
    return {
      n: i + 1, name: colorName, scheme: change.colors ? scheme.id : 'same',
      kit: { ...kit, ...look, palette: look.palette, fonts: look.fonts, builtIn: false, name: `Idea ${i + 1}`, note: `${colorName}, ${fonts.heading} with ${fonts.body}.`, category: p.category },
      words: words ? words[i] : null,
    };
  });
  return { ideas, wordsNote };
}

/** The project as it would look with this idea's words (a copy; nothing is saved). */
function withWords(p, w) {
  if (!w) return p;
  const c = structuredClone(p);
  if (w.tagline) c.business.tagline = w.tagline;
  if (w.about) c.business.about = w.about;
  if (w.cta) c.business.ctaLabel = w.cta;
  if (w.faqs?.length) c.business.faqs = w.faqs.map(f => ({ ...f }));
  for (const s of w.services || []) { const t = c.services.find(x => x.name.toLowerCase() === s.name.toLowerCase()); if (t && s.description) t.description = s.description; }
  return c;
}

function ideaCard(idea, shown) {
  const c = resolvePalette(idea.kit.palette), w = idea.words, f = idea.kit.fonts;
  return `<article class="card gen-card${shown ? ' on' : ''}" data-idea="${idea.n}">
    <div class="kit-swatch" aria-hidden="true">${['primary', 'secondary', 'accent', 'surface', 'bg'].map(k => `<i style="background:${c[k]}"></i>`).join('')}</div>
    <div class="gen-sample" style="background:${c.bg};color:${c.text}">
      <b style="font-family:${fontStack(f.heading)};text-transform:${idea.kit.headingCase === 'upper' ? 'uppercase' : 'none'};font-weight:${idea.kit.headingWeight}">${esc(w?.tagline || 'Your headline here')}</b>
      <span style="font-family:${fontStack(f.body)};color:${c.muted}">${esc(f.heading)} with ${esc(f.body)}</span>
      <i class="gen-btn" style="background:${idea.kit.ctaRole === 'accent' ? c.accent : c.primary};color:${idea.kit.ctaRole === 'accent' ? c.onAccent : c.onPrimary};border-radius:${idea.kit.button === 'pill' ? '99px' : idea.kit.radius + 'px'}">${esc(w?.cta || 'Button')}</i>
    </div>
    <h3>Idea ${idea.n} · ${esc(idea.name)}</h3>
    ${w ? `<p class="label" style="margin:0">Voice: ${esc(w.voice)}</p>` : ''}
    <div class="row" style="margin-top:10px"><button class="btn sm" type="button" data-see="${idea.n}" aria-pressed="${shown}">${icon('eye')}${shown ? 'Showing' : 'See it'}</button>
      <button class="btn sm silver" type="button" data-use="${idea.n}">${icon('check')}Use this idea</button></div>
  </article>`;
}

export async function generateTab(root, ctx) {
  const p = ctx.project;
  const mem = memory.get(p.id) || { ideas: [], shown: 0, note: '', count: 3, change: { colors: true, fonts: true, words: true } };
  memory.set(p.id, mem);
  let busy = false;

  const show = (n) => {
    mem.shown = n;
    const idea = mem.ideas.find(i => i.n === n);
    ctx.showIdea(idea ? (pageId) => buildSite(withWords(p, idea.words), { mode: 'preview', kit: idea.kit, pageId }) : null);
    paint();
    // On a phone or tablet the preview sits behind the Preview switch: flip to it.
    if (idea) { const t = document.querySelector('.ws-toggle [data-show="preview"]'); if (t && t.offsetParent) t.click(); }
  };

  async function generate() {
    if (busy) return;
    if (!mem.change.colors && !mem.change.fonts && !mem.change.words) { toast('Pick at least one thing to change.'); return; }
    busy = true; paint();
    try {
      const { ideas, wordsNote } = await makeIdeas(p, ctx.kit, mem.count, mem.change);
      mem.ideas = ideas; mem.note = wordsNote; busy = false; show(ideas[0].n);
      toast(`${ideas.length} ideas ready. Idea 1 is in the preview.`);
    } catch (e) { busy = false; paint(); toast('Could not generate: ' + e.message, { ms: 8000 }); }
  }

  async function use(n) {
    const idea = mem.ideas.find(i => i.n === n); if (!idea) return;
    const name = `${p.business.name || p.name} · Idea ${idea.n} ${idea.name}`;
    const k = await createKit({ ...idea.kit }, name);
    p.kitId = k.id; p.site.darkMode = false;
    const w = idea.words;
    if (w) {
      if (w.tagline) p.business.tagline = w.tagline;
      if (w.about) p.business.about = w.about;
      if (w.cta) p.business.ctaLabel = w.cta;
      if (w.faqs?.length) p.business.faqs = w.faqs.map(f => ({ ...f }));
      for (const s of w.services || []) { const t = p.services.find(x => x.name.toLowerCase() === s.name.toLowerCase()); if (t && s.description) t.description = s.description; }
    }
    mem.shown = 0; ctx.showIdea(null);
    ctx.change();
    toast(`Idea ${idea.n} is now this site. Undo puts the old look back.`, { ms: 7000 });
    paint();
  }

  function paint() {
    const cat = catById(p.category);
    const opt = (k, label) => `<label class="switch"><input type="checkbox" role="switch" data-ch="${k}"${mem.change[k] ? ' checked' : ''}><span>${label}</span></label>`;
    root.innerHTML = `
      <section class="panel flat gen" style="padding:16px;margin-bottom:14px"><header><h2># Generate website</h2></header>
        <p class="dim" style="margin-top:0">Push the button and Core 43 builds different versions of ${esc(p.business.name || 'this')} ${esc(cat.label.replace(/\s*\(.*\)/, '').toLowerCase())} website, each with its own color palette, wording and fonts. Tap an idea to see it in the preview.</p>
        <div class="row" style="gap:16px">${opt('colors', 'Color palettes')}${opt('fonts', 'Fonts')}${opt('words', 'Wording')}</div>
        <div class="row" style="margin-top:12px;align-items:center"><span class="label" style="margin:0">Ideas</span>
          <div class="seg" role="group" aria-label="How many ideas">${[3, 6].map(c => `<button type="button" data-count="${c}" aria-pressed="${mem.count === c}">${c}</button>`).join('')}</div></div>
        <button class="btn silver gen-go" type="button" data-go ${busy ? 'disabled' : ''}>${icon('wand')}${busy ? 'Generating…' : '# Generate website'}</button>
        ${!p.business.name ? '<p class="note warn" style="margin-top:12px">Add the business name and services on the Info tab first for better wording.</p>' : ''}
        ${mem.note && mem.ideas.length ? `<p class="help dim" style="margin-top:10px">${esc(mem.note)}</p>` : ''}
      </section>
      ${mem.ideas.length ? `<div class="gen-grid">${mem.ideas.map(i => ideaCard(i, i.n === mem.shown)).join('')}</div>
        ${mem.shown ? '<p class="help dim">The preview is showing an idea. Nothing changes until you press Use this idea.</p><button class="btn sm" type="button" data-back>Show the current site</button>' : ''}` : ''}`;
    $('[data-go]', root).addEventListener('click', generate);
    $$('[data-ch]', root).forEach(c => c.addEventListener('change', () => { mem.change[c.dataset.ch] = c.checked; }));
    $$('[data-count]', root).forEach(b => b.addEventListener('click', () => { mem.count = +b.dataset.count; paint(); }));
    $$('[data-see]', root).forEach(b => b.addEventListener('click', () => show(+b.dataset.see)));
    $$('[data-use]', root).forEach(b => b.addEventListener('click', () => use(+b.dataset.use)));
    $('[data-back]', root)?.addEventListener('click', () => show(0));
  }
  // Coming back to this tab: put the idea that was showing back in the preview.
  if (mem.shown) show(mem.shown); else paint();
  // Sent here to build on its own (from Core 109's chat or a new project): generate once, straight away.
  if (query().auto === '1' && !mem.auto) { mem.auto = true; generate(); }
}

/** "#/generate?name=…&what=…": Core 109 asked for a website. Make the project, then the ideas. */
export async function generateStartView() {
  const q = query(), name = String(q.name || '').trim().slice(0, 80), what = String(q.what || '').trim().slice(0, 400);
  if (!name) { go('/projects', { replace: true }); newProjectDialog({}, { to: 'generate' }); return; }
  const p = await createProject({ name, category: (what && categoryFromText(what) !== 'other') ? categoryFromText(what) : categoryFromText(`${what} ${name}`) });
  if (what) { p.business.about = what; saveProject(p); } // his own words for what the business does
  go(`/projects/${p.id}/generate?auto=1`, { replace: true });
}
