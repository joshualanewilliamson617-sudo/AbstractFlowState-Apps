// AI assist for Lane. Every feature also works with no key: each task has a template fallback.
// Route "device": Lane's own key, stored only on this device, used from this browser.
// Route "backend" (Phase 6): the key stays on the Core 43 server. The key is NEVER put into a client site.
import { state } from '../core/store.js';
import { catById } from '../core/models.js';
import { formatPhone, midSentence } from '../core/util.js';
import { hostAiReady, hostAsk, isArtifact } from '../core/host.js';

let clientPromise = null, clientKey = '';
async function client() {
  const key = state.settings?.deviceAiKey;
  if (!key) throw new Error('No AI key set. Add one in Settings, or use the no-key version.');
  if (!clientPromise || clientKey !== key) {
    clientKey = key;
    // Official Anthropic SDK, bundled into vendor/ so it loads only when AI is used.
    clientPromise = import('../../vendor/anthropic-sdk.mjs').then(({ Anthropic }) => new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true }));
  }
  return clientPromise;
}
// Inside claude.ai the page can't call Anthropic directly, so a saved key is only used outside it.
const hasKey = () => !!state.settings?.deviceAiKey && !isArtifact();
/** AI is on when Lane's key is set, or when the claude.ai page can ask Claude (no key needed). */
export const aiAvailable = () => state.settings?.aiRoute !== 'off' && (hasKey() || hostAiReady());
/** Which way AI requests go right now: 'device' (Lane's key), 'host' (claude.ai), or '' (templates). */
export const aiRouteNow = () => state.settings?.aiRoute === 'off' ? '' : hasKey() ? 'device' : hostAiReady() ? 'host' : '';

/** One request to Claude. Returns plain text. */
export async function ask({ system, prompt, maxTokens = 1500 }) {
  if (!hasKey() && hostAiReady()) return hostAsk({ system, prompt });
  const c = await client();
  const model = state.settings?.aiModel || 'claude-opus-5-5';
  const req = { model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: prompt }] };
  if (/opus|sonnet|fable/.test(model)) {
    req.output_config = { effort: state.settings?.aiEffort || 'medium' };
    // If a safety check declines, the API retries on a suitable fallback model in the same call.
    req.betas = ['server-side-fallback-2026-07-01']; req.fallbacks = 'default';
  }
  const res = await (req.betas ? c.beta.messages.create(req) : c.messages.create(req));
  if (res.stop_reason === 'refusal') throw new Error('Claude declined this request. Try different wording, or use the no-key version.');
  const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('').trim();
  if (!text) throw new Error('Claude returned no text. Try again.');
  return text;
}

export const SYSTEM = `You write website copy for small local businesses in Spartanburg, South Carolina, for a web studio called AbstractFlowState.
Rules: plain, warm, direct language a busy owner would say out loud. Short sentences. No hype words like "elevate", "unleash", "seamless", "world-class".
Never invent facts: no made-up years in business, awards, prices, reviews, ratings, guarantees, licenses or claims. Use only the facts given.
Return only the requested text, with no preamble, quotes or markdown unless asked.`;

export function facts(p) {
  const b = p.business, cat = catById(p.category);
  return [`Business: ${b.name || '(no name yet)'}`, `Type: ${cat.label}`, b.tagline && `Current tagline: ${b.tagline}`,
    `Location: ${[b.address.city, b.address.state].filter(Boolean).join(', ')}`, b.serviceArea.length && `Serves: ${b.serviceArea.join(', ')}`,
    p.services.length && `Services: ${p.services.filter(s => s.name).map(s => s.name + (s.description ? ` (${s.description})` : '')).join('; ')}`,
    b.about && `About notes: ${b.about}`, b.proof.years && `Years in business: ${b.proof.years}`, b.yearFounded && `Founded: ${b.yearFounded}`,
    b.needs.emergency && 'Offers emergency service', b.phone && `Phone: ${formatPhone(b.phone)}`].filter(Boolean).join('\n');
}

/** AI tasks: each has an AI prompt and a no-key template version. */
export const TASKS = {
  tagline: {
    label: 'Tagline',
    prompt: p => `${facts(p)}\n\nWrite 5 different taglines for the top of this business's website. Each under 9 words. One per line, no numbering.`,
    template(p) {
      const b = p.business, cat = midSentence(catById(p.category).label.replace(/\s*\(.*\)/, '')), town = b.serviceArea[0] || b.address.city || 'Spartanburg';
      return [`${town}'s ${cat} team you can count on`, `Honest ${cat}, done right the first time`, `Local ${cat} for ${town} and nearby`,
        b.needs.emergency ? 'Fast help, day or night' : `Friendly ${cat}, fair prices`, `${b.name || 'We'} make${b.name ? 's' : ''} it easy`].join('\n');
    },
  },
  about: {
    label: 'About text',
    prompt: p => `${facts(p)}\n\nWrite an "About us" section of 2 short paragraphs (90-140 words total) from these facts only. If facts are thin, keep it short rather than inventing.`,
    template(p) {
      const b = p.business, cat = midSentence(catById(p.category).label.replace(/\s*\(.*\)/, ''));
      const where = b.serviceArea.length ? b.serviceArea.slice(0, 3).join(', ') : (b.address.city || 'Spartanburg');
      const svc = p.services.filter(s => s.name).slice(0, 3).map(s => midSentence(s.name));
      return `${b.name || 'We'} ${b.name ? 'is' : 'are'} a local ${cat} business serving ${where}.${b.proof.years ? ` We've been doing this for ${b.proof.years} years.` : ''}${svc.length ? ` We help with ${svc.join(', ')}, and more.` : ''}\n\nWhen you call, you talk to people who live here too. We show up when we say we will, explain things in plain language, and stand behind our work. ${b.phone ? `Call ${formatPhone(b.phone)} or send us a message and we'll get back to you fast.` : 'Send us a message and we\'ll get back to you fast.'}`;
    },
  },
  services: {
    label: 'Service descriptions',
    prompt: p => `${facts(p)}\n\nFor each service below, write one plain sentence (under 20 words) describing it for customers. Format exactly as "Service name :: description", one per line, same order.\n${p.services.filter(s => s.name).map(s => s.name).join('\n')}`,
    template: p => p.services.filter(s => s.name).map(s => `${s.name} :: ${s.description || `Professional ${midSentence(s.name)} for homes and businesses in ${p.business.serviceArea[0] || p.business.address.city || 'the area'}.`}`).join('\n'),
  },
  faqs: {
    label: 'FAQs',
    prompt: p => `${facts(p)}\n\nWrite 5 frequently asked questions customers ask this kind of business, with answers based only on the facts above. Where a fact is missing, answer by telling them to call or message (do not invent policies, prices or areas). Format: "Q: ..." line then "A: ..." line, blank line between pairs.`,
    template(p) {
      const b = p.business, area = b.serviceArea.length ? b.serviceArea.join(', ') : (b.address.city || 'our area');
      const call = b.phone ? `Call ${formatPhone(b.phone)}` : 'Send us a message';
      return [`Q: What areas do you serve?\nA: We serve ${area}. ${call} if you're not sure.`,
        `Q: How do I get a price?\nA: ${b.needs.quotes ? 'Use the quote form on this page or call us. Quotes are quick.' : `${call} and we'll walk you through it.`}`,
        `Q: What are your hours?\nA: ${b.open247 ? 'We are available 24/7.' : 'Our hours are listed on this page.'} ${call} with any questions.`,
        b.needs.booking ? `Q: How do I book?\nA: Use the booking button on this page or ${call.toLowerCase()}.` : `Q: How fast can you help?\nA: ${call} and we'll tell you the soonest time we can help.`,
        `Q: How do I reach you?\nA: ${call}${b.email ? ` or email ${b.email}` : ''}.`].join('\n\n');
    },
  },
};

/** Run a task: AI when a key is set (unless forced to template), otherwise the template. */
export async function runTask(name, project, { useAi = aiAvailable() } = {}) {
  const task = TASKS[name];
  if (!useAi) return { text: task.template(project), source: 'template' };
  return { text: await ask({ system: SYSTEM, prompt: task.prompt(project) }), source: 'ai' };
}

/** Parse "Q: / A:" text into [{q, a}]. */
export function parseFaqs(text) {
  const out = []; let cur = null;
  for (const line of String(text).split('\n')) {
    const q = /^\s*Q[:.)]\s*(.+)/i.exec(line), a = /^\s*A[:.)]\s*(.+)/i.exec(line);
    if (q) { cur = { q: q[1].trim(), a: '' }; out.push(cur); } else if (a && cur) cur.a = a[1].trim(); else if (cur && line.trim() && cur.a) cur.a += ' ' + line.trim();
  }
  return out.filter(f => f.q && f.a);
}
