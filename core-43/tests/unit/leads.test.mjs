// Leads: CSV parsing, mapping the research file, gaps, re-import matching, filters, reminders, calendar files, outreach.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCsv, parseCsvObjects, toCsv } from '../../js/core/csv.js';
import {
  planImport, newLead, normalizeLead, rowToFields, mapHeaders, gapsOf, websiteKind, leadKey, towns, filterLeads, sortLeads, defaultFilters,
  followBucket, reminders, dueCount, followLabel, addDays, setStatus, leadPhone, projectPrefill, sourceKind, townOptions, toScore, CSV_FIELDS,
} from '../../js/leads/lead-model.js';
import { categoryFromText } from '../../js/core/models.js';
import { icsFile, leadEvent, googleCalendarUrl, foldLine, followStart, utcStamp } from '../../js/leads/calendar.js';
import { outreachTemplate, gapSentences } from '../../js/leads/outreach.js';

const RESEARCH = readFileSync(new URL('../../data/spartanburg-leads.csv', import.meta.url), 'utf8');
const SOURCE = readFileSync(new URL('../../../spartanburg-ai-sites-research/spartanburg-leads.csv', import.meta.url), 'utf8');
const importAll = (text, existing = []) => { const plan = planImport(text, existing); return plan.add.map(f => normalizeLead(newLead({ ...f, source: 'research' }))); };

test('the bundled copy of the research file matches the research folder', () => assert.equal(RESEARCH, SOURCE));

test('CSV parser handles quotes, commas, line breaks, CRLF and a byte-order mark', () => {
  const rows = parseCsv('﻿a,b,c\r\n"x, y","he said ""hi""","line1\nline2"\r\n\r\n1,,3');
  assert.deepEqual(rows, [['a', 'b', 'c'], ['x, y', 'he said "hi"', 'line1\nline2'], ['1', '', '3']]);
  const back = parseCsv(toCsv(rows));
  assert.deepEqual(back, rows, 'write then read gives the same cells');
  assert.equal(toCsv([['=SUM(A1)']]), `"'=SUM(A1)"`, 'formulas are neutralized');
  assert.deepEqual(parseCsvObjects('Name,Phone\nA,1\n').rows, [{ Name: 'A', Phone: '1' }]);
});

test('all 90 research leads import with every column', () => {
  const plan = planImport(RESEARCH, []);
  assert.equal(plan.total, 90); assert.equal(plan.add.length, 90); assert.equal(plan.skipped.length, 0);
  assert.deepEqual(plan.headers.unknown, []);
  const first = plan.add[0];
  for (const [, f] of CSV_FIELDS) assert.ok(f in first, 'has ' + f);
  assert.equal(first.businessName, '365 Grillin & Seafood'); assert.equal(first.score, 9);
});

test('research categories map to the right project category', () => {
  const cases = { 'Barber': 'salon', 'Nail salon': 'salon', 'Lawn care': 'lawn', 'Landscaping': 'lawn', 'House cleaning': 'cleaning', 'Commercial cleaning': 'cleaning',
    'Cleaning / pressure washing': 'pressure', 'Pressure washing': 'pressure', 'HVAC / plumbing / electrical': 'hvac', 'Plumbing': 'plumbing', 'Electrical': 'electrical',
    'Restaurant / food truck': 'foodtruck', 'Food truck': 'foodtruck', 'Restaurant / food': 'restaurant', 'Auto detailing / tint': 'auto', 'Auto body': 'auto',
    'Church': 'church', 'Nonprofit': 'church', 'Retail thrift / nonprofit': 'retail', 'Retail resale / nonprofit': 'retail', 'Retail (gifts / home)': 'retail' };
  for (const [t, id] of Object.entries(cases)) assert.equal(categoryFromText(t), id, t);
  const leads = importAll(RESEARCH);
  assert.equal(leads.filter(l => l.categoryId === 'other').length, 0, 'every research lead gets a real category');
});

test('gaps are read from the research wording', () => {
  assert.equal(websiteKind({ hasWebsite: 'Facebook only (old site emauto.biz no longer loads)' }), 'facebook');
  assert.equal(websiteKind({ hasWebsite: 'no (old Google business.site link is dead)' }), 'none');
  assert.equal(websiteKind({ hasWebsite: 'listed site returned an error when checked' }), 'dead');
  assert.equal(websiteKind({ hasWebsite: 'yes (very dated)' }), 'weak');
  assert.equal(websiteKind({ hasWebsite: 'yes (Wix)' }), 'yes');
  assert.equal(websiteKind({ hasWebsite: 'partial (Square booking page only)' }), 'partial');
  const g = gapsOf({ hasWebsite: 'Facebook only', hasChat: 'no', hasBookingOrdering: 'third-party only (DoorDash)', hasLeadForm: 'no' });
  assert.deepEqual(g, ['facebookOnly', 'noChat', 'noBooking', 'noForm']);
  assert.deepEqual(gapsOf({ hasWebsite: 'yes', hasChat: 'yes', hasBookingOrdering: 'yes (Booksy)', hasLeadForm: 'yes (quote form)' }), []);
  assert.ok(!gapsOf({ hasLeadForm: 'not sure' }).includes('noForm'), '"not sure" is not counted as a gap');
});

test('match key ignores punctuation, LLC and town details', () => {
  assert.equal(leadKey("Joe's BBQ & Grill, LLC", 'Spartanburg (downtown)'), leadKey('Joes BBQ and Grill', 'Spartanburg'));
  assert.notEqual(leadKey('A Plus Lawn', 'Inman'), leadKey('A Plus Lawn', 'Lyman'));
  assert.deepEqual(towns('Lyman / Duncan / Spartanburg'), ['Lyman', 'Duncan', 'Spartanburg']);
  assert.deepEqual(towns('Roebuck / Spartanburg County'), ['Roebuck', 'Spartanburg']);
  assert.deepEqual(towns('Spartanburg + Boiling Springs'), ['Spartanburg', 'Boiling Springs']);
});

test('re-import keeps status, notes, follow-ups and history; adds new rows; flags missing ones', () => {
  const leads = importAll(RESEARCH);
  const a = leads[0]; setStatus(a, 'contacted', 'Called'); a.notes = 'Owner busy, call Tuesday'; a.followUpAt = '2026-12-15T10:00';
  // Newer file: first row's phone changed, second row removed, one new business, one row with no name, a duplicate.
  const rows = parseCsv(RESEARCH);
  rows[1][3] = '(864) 555-0199';
  const removed = rows.splice(2, 1)[0];
  rows.push(['SAMPLE New Biz', 'Plumbing', 'Inman', '', 'no', '', 'no', 'no', 'no', '', '', '8', 'sample', '']);
  rows.push(['', 'Plumbing', 'Inman', '', '', '', '', '', '', '', '', '', '', '']);
  rows.push(['SAMPLE New Biz', 'Plumbing', 'Inman', '', '', '', '', '', '', '', '', '', '', '']);
  const plan = planImport(toCsv(rows), leads);
  assert.equal(plan.add.length, 1); assert.equal(plan.add[0].businessName, 'SAMPLE New Biz');
  assert.equal(plan.update.length, 1);
  assert.deepEqual(plan.update[0].changes.map(c => c.field), ['publicPhoneOrContact']);
  assert.equal(plan.update[0].lead.id, a.id);
  assert.equal(plan.missing.length, 1); assert.equal(plan.missing[0].businessName, removed[0]);
  assert.equal(plan.skipped.length, 2);
  assert.equal(plan.same.length, 88);
  // The plan never touches Lane's fields.
  assert.equal(a.status, 'contacted'); assert.equal(a.notes, 'Owner busy, call Tuesday'); assert.equal(a.history.length, 1);
});

test('an empty cell never wipes a saved value; a town spelled differently still matches by name', () => {
  const [l] = importAll('business_name,area,public_phone_or_contact,opportunity_score\nSAMPLE Shop,Inman,864-555-0100,7');
  const plan = planImport('business_name,area,public_phone_or_contact,opportunity_score\nSAMPLE Shop,Inman / Boiling Springs,,', [l]);
  assert.equal(plan.update.length + plan.same.length, 1);
  assert.equal(plan.add.length, 0);
  const plan2 = planImport('business_name,area\nSAMPLE Shop,Lyman', [l]);
  assert.equal(plan2.add.length, 0, 'unique name match');
});

test('deleted leads are not brought back by a re-import', () => {
  const leads = importAll(RESEARCH); leads[3].deletedAt = '2026-12-01T00:00:00Z';
  const plan = planImport(RESEARCH, leads);
  assert.equal(plan.deleted.length, 1); assert.equal(plan.add.length, 0);
});

test('a hand-made CSV with other column names imports', () => {
  const { map, unknown } = mapHeaders(['Business Name', 'City', 'Phone', 'Score', 'Favorite color']);
  assert.equal(map.businessName, 'Business Name'); assert.equal(map.area, 'City'); assert.equal(map.publicPhoneOrContact, 'Phone');
  assert.deepEqual(unknown, ['Favorite color']);
  const f = rowToFields({ 'Business Name': 'SAMPLE', City: 'Moore', Phone: '1', Score: '12', 'Favorite color': 'blue' }, map, unknown);
  assert.equal(f.score, 10, 'score is capped at 10'); assert.deepEqual(f.extra, { 'Favorite color': 'blue' });
  assert.throws(() => planImport('Phone\n1', []), /business name/);
  assert.equal(toScore('n/a'), null); assert.equal(toScore('7.6'), 8);
});

test('filters combine: category, town, score, status, gaps, follow-up and search', () => {
  const leads = importAll(RESEARCH);
  const f = defaultFilters();
  assert.equal(filterLeads(leads, f).length, 90);
  const fbHigh = filterLeads(leads, { ...f, gaps: ['facebookOnly'], minScore: 8 });
  assert.ok(fbHigh.length > 0 && fbHigh.every(l => l.score >= 8 && gapsOf(l).includes('facebookOnly')));
  const inman = filterLeads(leads, { ...f, town: 'Inman' });
  assert.ok(inman.length >= 6 && inman.every(l => /inman/i.test(l.area)));
  const lawn = filterLeads(leads, { ...f, cat: 'lawn' });
  assert.ok(lawn.length >= 14 && lawn.every(l => l.categoryId === 'lawn'));
  leads[5].notes = 'Met at the farmers market';
  assert.deepEqual(filterLeads(leads, { ...f, q: 'farmers' }).map(l => l.id), [leads[5].id]);
  assert.equal(filterLeads(leads, { ...f, q: '384-5273' })[0].businessName, '365 Grillin & Seafood', 'phone search by digits');
  setStatus(leads[1], 'meeting');
  assert.equal(filterLeads(leads, { ...f, status: 'meeting' }).length, 1);
  leads[2].deletedAt = 'x';
  assert.equal(filterLeads(leads, f).length, 89); assert.equal(filterLeads(leads, { ...f, show: 'deleted' }).length, 1);
  assert.ok(townOptions(leads)[0] === 'Spartanburg');
});

test('sorting: score, name, follow-up date', () => {
  const leads = importAll(RESEARCH);
  const byScore = sortLeads(leads, 'score');
  for (let i = 1; i < byScore.length; i++) assert.ok((byScore[i - 1].score ?? -1) >= (byScore[i].score ?? -1));
  const byName = sortLeads(leads, 'name');
  assert.ok(byName[0].businessName.localeCompare(byName[1].businessName) <= 0);
  leads[10].followUpAt = '2026-12-20'; leads[20].followUpAt = '2026-12-14';
  const byF = sortLeads(leads, 'followup');
  assert.deepEqual([byF[0].id, byF[1].id], [leads[20].id, leads[10].id]);
});

test('reminders: overdue, today, next 7 days; not-interested leads are quiet', () => {
  const today = '2026-12-13';
  const mk = (followUpAt, status = 'new') => normalizeLead(newLead({ businessName: 'SAMPLE ' + followUpAt, followUpAt, status }));
  const L = [mk('2026-12-10'), mk('2026-12-13T15:00'), mk('2026-12-19'), mk('2026-12-20'), mk('2026-12-12', 'lost'), mk('')];
  assert.deepEqual(L.map(l => followBucket(l, today)), ['overdue', 'today', 'week', 'later', '', '']);
  const r = reminders(L, today);
  assert.equal(r.overdue.length, 1); assert.equal(r.today.length, 1); assert.equal(r.week.length, 1);
  assert.equal(dueCount(L, today), 2);
  assert.equal(followLabel('2026-12-13T15:00', today), 'Today 3:00 PM');
  assert.equal(followLabel('2026-12-14', today), 'Tomorrow');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.deepEqual(filterLeads(L, { ...defaultFilters(), follow: 'due' }, today).length, 2);
});

test('status changes are logged with date and time', () => {
  const l = normalizeLead(newLead({ businessName: 'SAMPLE' }));
  assert.equal(setStatus(l, 'demo', 'Sent preview'), true);
  assert.equal(setStatus(l, 'demo'), false, 'same status is not logged twice');
  assert.equal(setStatus(l, 'bogus'), false);
  assert.equal(l.history.length, 1); assert.equal(l.history[0].from, 'new'); assert.equal(l.history[0].to, 'demo');
  assert.match(l.history[0].at, /^\d{4}-\d{2}-\d{2}T/);
});

test('start project from lead: public info only, ratings are not copied into the site', () => {
  const leads = importAll(RESEARCH);
  const grill = leads.find(l => l.businessName === '365 Grillin & Seafood');
  const p = projectPrefill(grill);
  assert.equal(p.category, 'foodtruck'); assert.equal(p.business.phone, '(864) 384-5273');
  assert.equal(p.business.social.facebook, 'https://facebook.com/365Grillin'); assert.equal(p.business.website, '');
  assert.ok(p.leadInfo.gaps.includes('Facebook only'));
  assert.ok(!JSON.stringify(p.business).includes('96%'), 'rating stays out of the site');
  assert.equal(leadPhone({ publicPhoneOrContact: 'contact page: https://x.com/contact' }), '');
  assert.equal(sourceKind('https://www.facebook.com/x'), 'facebook'); assert.equal(sourceKind('https://joes.com'), 'site');
  const withSite = leads.find(l => websiteKind(l) === 'yes' && sourceKind(l.sourceUrl) === 'site');
  assert.equal(projectPrefill(withSite).business.website, withSite.sourceUrl);
});

test('calendar: Google link and .ics file with alarm, escaping and folding', () => {
  const l = normalizeLead(newLead({ businessName: 'SAMPLE Shop; Café, LLC', followUpAt: '2026-12-14T09:30', followUpNote: 'Send demo\nthen call', publicPhoneOrContact: '(864) 555-0100', status: 'demo' }));
  const s = followStart(l.followUpAt);
  assert.equal(s.getHours(), 9); assert.equal(s.getMinutes(), 30);
  assert.equal(followStart('2026-12-14').getHours(), 9, 'date-only follow-ups default to 9 AM');
  const g = new URL(googleCalendarUrl(l, 'https://x.test/#/leads/1'));
  assert.equal(g.hostname, 'calendar.google.com'); assert.equal(g.searchParams.get('action'), 'TEMPLATE');
  assert.equal(g.searchParams.get('dates'), `${utcStamp(s)}/${utcStamp(new Date(s.getTime() + 30 * 60e3))}`);
  const ics = icsFile([l, normalizeLead(newLead({ businessName: 'No date' }))], { appUrlFor: () => 'https://x.test/#/leads/1', stamp: new Date(Date.UTC(2026, 11, 13)) });
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0'));
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 1, 'leads with no follow-up are skipped');
  assert.match(ics, /SUMMARY:Follow up: SAMPLE Shop\\; Café\\, LLC/);
  assert.match(ics, /TRIGGER:-PT15M/);
  assert.match(ics, /DESCRIPTION:To do: Send demo\\nthen call/);
  for (const line of ics.split('\r\n')) assert.ok(new TextEncoder().encode(line).length <= 75, 'line too long: ' + line);
  const long = 'DESCRIPTION:' + 'é'.repeat(100);
  assert.equal(foldLine(long).split('\r\n ').join(''), long);
  assert.equal(leadEvent(normalizeLead(newLead({ businessName: 'x' }))), '');
});

test('outreach draft uses only facts from the lead and names the sender', () => {
  const leads = importAll(RESEARCH);
  const ema = leads.find(l => l.businessName === 'E.M. Auto');
  const t = outreachTemplate(ema, { name: 'Lane', businessName: 'AbstractFlowState', phone: '8645550100' });
  assert.match(t, /TEXT OR FACEBOOK MESSAGE/); assert.match(t, /EMAIL\nSubject:/);
  assert.match(t, /E\.M\. Auto/); assert.match(t, /\(864\) 555-0100/);
  assert.ok(!/\breviews?\b|rating|stars?\b|%/i.test(t), 'no ratings or reviews');
  assert.ok(gapSentences(ema).length >= 1);
  const grill = leads.find(l => l.businessName === '365 Grillin & Seafood');
  assert.match(gapSentences(grill).join(' '), /delivery app/);
  const none = outreachTemplate(normalizeLead(newLead({ businessName: 'SAMPLE' })), {});
  assert.match(none, /\[your name\]/);
});
