// Follow-up reminders for Lane's phone calendar. Two free ways, no account or server needed:
//  - Google Calendar link: opens the Google Calendar app (Android) or website with the event filled in.
//  - .ics file: the standard calendar file (iPhone, Outlook, Samsung Calendar and most others open it).
// Times are written in UTC so every calendar places them at the right local time.
// Unit-tested in tests/unit/leads.test.mjs.
import { isFollowUp, statusLabel } from './lead-model.js';

export const DEFAULT_TIME = '09:00';   // used when a follow-up has a date but no time
const EVENT_MINUTES = 30, ALARM_MINUTES = 15;

/** Start Date for a follow-up value ("2026-12-14" or "2026-12-14T13:30"), in this device's time zone. */
export function followStart(v) {
  if (!isFollowUp(v)) return null;
  const [d, t = DEFAULT_TIME] = v.split('T');
  const [y, m, dd] = d.split('-').map(Number), [h, mi] = t.split(':').map(Number);
  return new Date(y, m - 1, dd, h, mi);
}
const pad = n => String(n).padStart(2, '0');
/** "20261214T140000Z" */
export const utcStamp = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

function details(l, appUrl) {
  return [l.followUpNote && `To do: ${l.followUpNote}`, l.publicPhoneOrContact && `Contact: ${l.publicPhoneOrContact}`,
    [l.category, l.area].filter(Boolean).join(' · '), `Status: ${statusLabel(l.status)}`, appUrl && `Open in Core 43: ${appUrl}`]
    .filter(Boolean).join('\n');
}
export const eventTitle = l => `Follow up: ${l.businessName}`;

/** Google Calendar "add event" link (nothing is sent until Lane taps Save in Google Calendar). */
export function googleCalendarUrl(l, appUrl = '') {
  const s = followStart(l.followUpAt); if (!s) return '';
  const e = new Date(s.getTime() + EVENT_MINUTES * 60e3);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: eventTitle(l), dates: `${utcStamp(s)}/${utcStamp(e)}`, details: details(l, appUrl).slice(0, 900) });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}

// RFC 5545 text escaping and 75-octet line folding (UTF-8 aware).
const icsText = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
export function foldLine(line) {
  const enc = new TextEncoder(); const out = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length, limit = out.length ? 74 : 75; // continuation lines start with a space
    if (bytes + n > limit) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

/** One VEVENT block for a lead's follow-up, or '' when it has none. */
export function leadEvent(l, { appUrl = '', stamp = new Date() } = {}) {
  const s = followStart(l.followUpAt); if (!s) return '';
  const e = new Date(s.getTime() + EVENT_MINUTES * 60e3);
  return ['BEGIN:VEVENT',
    // Same lead + same day = same UID. SEQUENCE goes up with every save, so calendars that support
    // updates (Apple, Outlook) replace the old event. Google Calendar ignores updates from files:
    // the app tells Lane to delete the old event by hand when a follow-up moves or is done.
    `UID:core43-${l.id}-${l.followUpAt.slice(0, 10)}@abstractflowstate`, `SEQUENCE:${Math.max(0, Math.floor(Number(l.rev) || 0))}`,
    `DTSTAMP:${utcStamp(stamp)}`, `DTSTART:${utcStamp(s)}`, `DTEND:${utcStamp(e)}`,
    `SUMMARY:${icsText(eventTitle(l))}`, `DESCRIPTION:${icsText(details(l, appUrl))}`,
    appUrl && `URL:${appUrl}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(eventTitle(l))}`, `TRIGGER:-PT${ALARM_MINUTES}M`, 'END:VALARM',
    'END:VEVENT'].filter(Boolean).map(foldLine).join('\r\n');
}

/** A full .ics file for one or more leads. appUrlFor(lead) gives each lead's link back into Core 43. */
export function icsFile(leads, { appUrlFor = () => '', stamp = new Date() } = {}) {
  const events = leads.map(l => leadEvent(l, { appUrl: appUrlFor(l), stamp })).filter(Boolean);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AbstractFlowState//Core 43//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Core 43 follow-ups', ...events, 'END:VCALENDAR', ''].join('\r\n');
}
