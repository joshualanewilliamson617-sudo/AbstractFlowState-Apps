# Change log: burn-out-pwa/

## 2026-12-23 (fleet fix pass)

- **What was broken:** When the installed Burn-Out helper (`sw.js`) started up, it deleted every saved offline copy on the site that was not its own. All of Lane's apps share one web address, so opening Burn-Out wiped the offline copies of Oil Wheel, Star Atlas and Core 43. Those apps then would not open with no internet until each was opened online again.
  **What I changed:** `burn-out-pwa/sw.js` line 31: it now deletes only its own old copies (names that start with `burn-out-` and are not the current one). Before: `keys.filter(k => k !== CACHE)`. After: `keys.filter(k => k.startsWith('burn-out-') && k !== CACHE)`. Nothing else in the file changed. The cache name stays `burn-out-v1`: the file's own note asks for a new name only when the icons change, and a changed `sw.js` is picked up by the browser as a new helper by itself.

## Left for Lane

- Nothing. The report lists no "needs Lane" item for this app.
