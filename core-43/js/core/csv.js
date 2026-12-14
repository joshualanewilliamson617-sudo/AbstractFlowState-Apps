// CSV in and out (RFC 4180): quoted fields, doubled quotes, commas and line breaks inside quotes,
// CRLF or LF line endings, and a leading byte-order mark (Excel adds one).
// Unit-tested in tests/unit/csv.test.mjs.

/** Parse CSV text into an array of rows (each an array of strings). Blank lines are dropped. */
export function parseCsv(text) {
  const s = String(text ?? '').replace(/^﻿/, '');
  const rows = []; let row = [], cell = '', i = 0, quoted = false;
  while (i < s.length) {
    const c = s[i];
    if (quoted) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i += 2; continue; } quoted = false; i++; continue; }
      cell += c; i++; continue;
    }
    if (c === '"' && cell === '') { quoted = true; i++; continue; }
    if (c === ',') { row.push(cell); cell = ''; i++; continue; }
    if (c === '\r' || c === '\n') {
      row.push(cell); cell = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = []; i += (c === '\r' && s[i + 1] === '\n') ? 2 : 1; continue;
    }
    cell += c; i++;
  }
  if (quoted) throw new Error(`This CSV has a quote mark that is never closed (row ${rows.length + 1}). Fix it in a spreadsheet app and try again.`);
  row.push(cell);
  if (row.length > 1 || row[0] !== '') rows.push(row);
  return rows;
}
/** Remove the apostrophe that toCsv() adds before cells starting with = + - @ (so export, then import, round-trips). */
export const unguard = v => (/^'[=+\-@\t\r]/.test(v) ? v.slice(1) : v);

/** Parse CSV with a header row into objects keyed by header name. Returns { headers, rows }. */
export function parseCsvObjects(text) {
  const [head = [], ...body] = parseCsv(text);
  const headers = head.map(h => h.trim());
  const rows = body.map(r => Object.fromEntries(headers.map((h, i) => [h, unguard((r[i] ?? '').trim())])));
  return { headers, rows };
}

// Spreadsheet apps run cells that start with = + - @ (or a tab/CR) as formulas ("CSV injection"),
// so those get a leading apostrophe. Quotes, commas and line breaks are quoted the normal CSV way.
const FORMULA_START = /^[=+\-@\t\r]/;
export const csvCell = v => { const s = String(v ?? ''); const f = FORMULA_START.test(s); return f || /[",\n\r]/.test(s) ? `"${(f ? "'" : '') + s.replace(/"/g, '""')}"` : s; };
/** Rows (arrays) to CSV text with CRLF line endings. */
export const toCsv = rows => rows.map(r => r.map(csvCell).join(',')).join('\r\n');
