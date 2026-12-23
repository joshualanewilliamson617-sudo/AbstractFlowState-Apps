# Change log: oil-wheel-pwa/

## 2026-12-23 (fleet fix pass)

- **What was broken:** When the installed Oil Wheel helper (`sw.js`) started up, it deleted every saved offline copy on the site that was not its own. All of Lane's apps share one web address, so opening Oil Wheel wiped the offline copies of Burn-Out, Star Atlas and Core 43. Those apps then would not open with no internet until each was opened online again.
  **What I changed:** `oil-wheel-pwa/sw.js` line 31: it now deletes only its own old copies (names that start with `oil-wheel-` and are not the current one). Before: `keys.filter(k => k !== CACHE)`. After: `keys.filter(k => k.startsWith('oil-wheel-') && k !== CACHE)`. Nothing else in the file changed. The cache name stays `oil-wheel-v1`: the file's own note asks for a new name only when the icons change, and a changed `sw.js` is picked up by the browser as a new helper by itself.

## Left for Lane

- Nothing. The report lists no "needs Lane" item for this app.
