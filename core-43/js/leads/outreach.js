// First-contact message drafts for a lead, built from its gaps (SPEC 21: outreach draft).
// No-key version: a plain template. With Lane's AI key: Claude writes it from the same facts.
// Drafts are only ever copied by Lane and sent by hand, one at a time. Core 43 never contacts a business.
import { catById } from '../core/models.js';
import { formatPhone } from '../core/util.js';
import { gapsOf, websiteKind, towns } from './lead-model.js';

const WHAT = { service: 'quote requests', food: 'orders', appointment: 'bookings', community: 'visitor questions', retail: 'customer questions' };

/** The specific, checkable things this lead is missing, in plain words (only facts from the lead data). */
export function gapSentences(l) {
  const g = new Set(gapsOf(l)), kind = websiteKind(l), group = catById(l.categoryId).group, out = [];
  if (kind === 'dead') out.push('the website listed for the business doesn\'t seem to load anymore');
  else if (g.has('facebookOnly')) out.push('people who search for you on Google only find a Facebook page, not a website');
  else if (g.has('noWebsite')) out.push('I couldn\'t find a website for the business');
  else if (g.has('weakSite')) out.push('the website looks like it could use a refresh, especially on phones');
  if (/third-party|doordash|uber|grubhub/i.test(l.hasBookingOrdering)) out.push('online orders go through a delivery app that takes a cut of every order');
  else if (g.has('noBooking') && group !== 'community') out.push(group === 'food' ? 'there\'s no way to order online directly' : group === 'service' ? 'there\'s no way to request a quote or book online' : 'there\'s no way to book online');
  if (g.has('noForm') && !g.has('noWebsite') && !g.has('facebookOnly')) out.push(`there's no simple form for ${WHAT[group] || 'customer questions'}`);
  if (g.has('noChat')) out.push('nobody is there to answer common questions after hours');
  return out;
}

const list = a => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

/** No-key draft: a short text/DM and an email, ready to edit. */
export function outreachTemplate(l, profile = {}) {
  const group = catById(l.categoryId).group, town = towns(l.area)[0] || 'Spartanburg';
  const me = profile.name || '[your name]', biz = profile.businessName || 'AbstractFlowState', phone = profile.phone ? formatPhone(profile.phone) : '[your phone]';
  const gaps = gapSentences(l);
  const noticed = gaps.length ? `I noticed ${list(gaps.slice(0, 2))}.` : `I took a look at how ${l.businessName} shows up online.`;
  const offer = `I build simple websites for local businesses here in ${town}${WHAT[group] ? ` — with a form that sends ${WHAT[group]} straight to your phone` : ''} and a chat helper that answers common questions any time.`;
  const text = `Hi, this is ${me} with ${biz} here in Spartanburg. ${noticed} ${offer} I'd be glad to put together a free preview of what a site for ${l.businessName} could look like — no cost to look. Would that be helpful? If now's not a good time, no worries at all.`;
  const email = [`Subject: A free website preview for ${l.businessName}`, '', 'Hi,', '',
    `My name is ${me}, and I run ${biz}, a small web studio in Spartanburg.`, '',
    `${noticed} ${offer}`, '',
    `If you're open to it, I'll put together a free preview of a site for ${l.businessName} so you can see it before deciding anything. It takes me a couple of days and there's no obligation.`, '',
    'If this isn\'t a fit, just reply "no thanks" and I won\'t follow up.', '',
    `Thanks,`, me, biz, phone].join('\n');
  return `TEXT OR FACEBOOK MESSAGE\n${text}\n\nEMAIL\n${email}`;
}

export const OUTREACH_SYSTEM = `You write first-contact messages from a small Spartanburg, SC web studio owner to a local business owner.
Rules: friendly, short, plain words, no pressure, no hype words. Never invent facts about the business: use only the facts given.
Do not mention ratings or reviews. Offer a free preview of a website. Make it easy to say no.
Return exactly two parts with these headings on their own lines: "TEXT OR FACEBOOK MESSAGE" (under 70 words) and "EMAIL" (subject line first, under 150 words, ending with the sender's name, business and phone).`;

/** Facts for the AI version (public lead info + what's missing + who is writing). */
export function outreachPrompt(l, profile = {}) {
  return [`Business: ${l.businessName}`, `Type: ${l.category || catById(l.categoryId).label}`, `Area: ${l.area || 'Spartanburg, SC'}`,
    `Website status: ${l.hasWebsite || 'unknown'}`, `Online booking or ordering: ${l.hasBookingOrdering || 'unknown'}`,
    `Contact form: ${l.hasLeadForm || 'unknown'}`, `Chat: ${l.hasChat || 'unknown'}`,
    `What they are missing: ${gapSentences(l).join('; ') || 'nothing specific found'}`,
    `Sender: ${profile.name || '[your name]'}, ${profile.businessName || 'AbstractFlowState'}, phone ${profile.phone ? formatPhone(profile.phone) : '[your phone]'}`,
    '', 'Write the two messages.'].join('\n');
}
