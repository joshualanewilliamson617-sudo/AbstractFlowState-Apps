// One project in and out: JSON (complete, with its images and custom style kit) and CSV (readable table).
import * as db from '../core/db.js';
import { uid, now, clone, blobToDataURL, dataURLToBlob, money, DAYS, fmtTime } from '../core/util.js';
import { normalizeProject, catById } from '../core/models.js';
import { projectAssets } from '../core/assets.js';
import { getKit } from '../core/repo.js';
import { emit } from '../core/store.js';

export const PROJECT_FORMAT = 1;

export async function exportProjectJson(p) {
  const kit = await getKit(p.kitId);
  const assets = await Promise.all((await projectAssets(p.id)).map(async a => ({ ...a, blob: undefined, dataUrl: a.blob ? await blobToDataURL(a.blob) : null })));
  return { app: 'core43', kind: 'project', format: PROJECT_FORMAT, exportedAt: now(), project: clone(p), kit: kit.builtIn ? null : kit, assets };
}

/** Validate a project file. Throws a plain-language error when it can't be used. */
export function checkProjectJson(json) {
  if (!json || json.app !== 'core43' || json.kind !== 'project' || !json.project?.business) throw new Error('This is not a Core 43 project file.');
  if (json.format > PROJECT_FORMAT) throw new Error('This project was saved by a newer Core 43. Update the app first.');
  return { name: json.project.business.name || json.project.name, images: (json.assets || []).length, customKit: !!json.kit };
}

/** Import as a NEW project (never overwrites). Returns the new project. */
export async function importProjectJson(json) {
  checkProjectJson(json);
  const p = normalizeProject(clone(json.project));
  const newId = uid(), idMap = new Map();
  for (const a of json.assets || []) {
    if (!a?.id) continue;
    const blob = a.dataUrl ? await dataURLToBlob(a.dataUrl) : null; if (!blob) continue;
    const id = uid(); idMap.set(a.id, id);
    const { dataUrl, ...rest } = a;
    await db.putRaw('assets', { ...rest, id, projectId: newId, blob, createdAt: now() });
  }
  const remap = id => (id && idMap.get(id)) || null;
  p.logoAssetId = remap(p.logoAssetId); p.heroAssetId = remap(p.heroAssetId);
  p.gallery = p.gallery.map(remap).filter(Boolean);
  for (const m of p.business.team) if (m.photoAssetId) m.photoAssetId = remap(m.photoAssetId);
  if (json.kit && json.kit.id) {
    const existing = await db.get('kits', json.kit.id);
    if (!existing) await db.put('kits', { ...json.kit, builtIn: false });
  }
  Object.assign(p, { id: newId, createdAt: now(), updatedAt: now(), rev: 0, deletedAt: null, archived: false });
  await db.put('projects', p); emit('projects');
  return p;
}

const csvCell = v => { const s = String(v ?? ''); return /[",\n\r]/.test(s) || /^[=+\-@]/.test(s) ? `"${(/^[=+\-@]/.test(s) ? "'" : '') + s.replace(/"/g, '""')}"` : s; };
export const toCsv = rows => rows.map(r => r.map(csvCell).join(',')).join('\r\n');

/** Readable two-column table of everything about the business. */
export function projectCsvRows(p) {
  const b = p.business, rows = [['Field', 'Value']];
  const add = (k, v) => { if (v !== '' && v != null && !(Array.isArray(v) && !v.length)) rows.push([k, Array.isArray(v) ? v.join('; ') : v]); };
  add('Business name', b.name); add('Category', catById(p.category).label); add('Tagline', b.tagline); add('Phone', b.phone); add('Email', b.email);
  add('Website', b.website); add('Street', b.address.street); add('City', b.address.city); add('State', b.address.state); add('ZIP', b.address.zip);
  add('Service area', b.serviceArea); add('About', b.about); add('Year founded', b.yearFounded); add('Years in business', b.proof.years);
  add('License', b.proof.license); add('Insured', b.proof.insured ? 'Yes' : ''); add('Guarantee', b.proof.guarantee);
  if (b.proof.ratingValue) add('Rating', `${b.proof.ratingValue} (${b.proof.ratingCount || '?'} reviews, ${b.proof.ratingSource})`);
  if (b.open247) add('Hours', 'Open 24/7'); else b.hours.forEach(h => add(`Hours ${DAYS[h.day]}`, h.closed ? 'Closed' : `${fmtTime(h.open)} - ${fmtTime(h.close)}`));
  add('Hours note', b.hoursNote);
  p.services.forEach((s, i) => add(`Service ${i + 1}`, [s.name, s.priceCents != null ? (s.fromPrice ? 'from ' : '') + money(s.priceCents) : s.priceText, s.description].filter(Boolean).join(' | ')));
  p.menu.forEach(c => (c.items || []).forEach(it => add(`Menu: ${c.name}`, [it.name, it.priceCents != null ? money(it.priceCents) : '', it.description].filter(Boolean).join(' | '))));
  b.faqs.forEach((f, i) => add(`FAQ ${i + 1}`, `${f.q} :: ${f.a}`));
  b.testimonials.forEach((t, i) => add(`Testimonial ${i + 1}${t.approved ? '' : ' (not approved)'}`, `${t.text} - ${t.author}${t.source ? ` (${t.source})` : ''}`));
  b.team.forEach((m, i) => add(`Team ${i + 1}`, [m.name, m.role].filter(Boolean).join(', ')));
  Object.entries(b.social).forEach(([k, v]) => add(`Social: ${k}`, v));
  add('Needs', Object.entries(b.needs).filter(([, v]) => v).map(([k]) => k));
  add('Booking link', b.bookingUrl); add('Ordering link', b.orderUrl);
  return rows;
}
