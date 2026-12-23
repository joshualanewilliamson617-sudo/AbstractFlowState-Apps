## Deal Time

- **Path:** `deal-time.html`
- **Status:** minor problems
- **Read:** all 1,588 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters. Lines 270 to 485 are the 31 built-in drawings (SVG shapes written by hand in the code); they were read, not skipped.
- **Script check:** pass. `fleet_check.py deal-time.html`: 1 of 1 inline script blocks parse clean, 0 tag problems. The second script tag is the outside QR reader library.
- **Controls checked:** about 170 (4 in the top bar, 6 tabs, 11 on the feed, 16 on a listing page, 10 on search, 10 on the dashboard, 8 on the shop form, 65 in the three post steps including the 31 drawings, 11 on the You tab, 23 in the pop-up sheets, 3 key shortcuts). All have working code behind them. Every `data-a` action in the page (46 of them) has a matching `case` in the click handler on lines 1491 to 1545, and every case is used.

### What is real and what is sample (traced)

- Sample shops: lines 511 to 530, 18 of them. Sample listings: lines 532 to 568, 35 of them. All are turned into live-looking listings at load time on lines 667 to 671, with times counted from the moment the page opened.
- Sample counts: the `base:[views,taps,codes]` numbers on each sample are made up and are shown as if counted (line 695 and line 867).
- A person's own shop and listings: `S.shop` and `S.mine`, saved by `save()` on line 613 into localStorage only.
- No `fetch`, `XMLHttpRequest`, `WebSocket`, form address or server address anywhere. The checker confirms 0 of each.
- Sharing between people: only the QR code (lines 1285 to 1300 build it, 1301 to 1320 read it), the same thing as pasted text, and the copy / paste shop data on the You tab (lines 1432 to 1453).

### Problems

1. **Nothing a shop posts reaches any other person** (lines 600 to 615, 1080 and 1428, sure, needs Lane): this is how the build is made, not a code fault. A shop's listing shows only in the feed of the phone that posted it. Views, taps, codes and reports are counted only on that phone. The page says so in small print in three places, but the big words say "Live in Spartanburg" and "live offers" while every live offer a new visitor sees is a sample. **Fix:** none in this file. Lane decides what the app is before any price goes on it: a demo (then it is honest as it stands), or a real shared service (then it needs an online server, which is new work).
2. **"How many" on a deal is not a real limit** (lines 700, 1228 to 1232, sure, needs Lane): the "N of 40 left" number goes down by one every time "Copy promo code" is tapped, even by the same person on the same phone, and only on that phone. At 0 the code still copies. A deal with a limit but no code never counts down at all. **Fix:** the smallest one is to count a phone only the first time it copies a code (test `S.redeemed[l.id]` before `bump(l.id,'c')` on line 1231). Whether a deal at 0 left should stop giving the code changes how the app works, so that part is Lane's choice. A true limit across phones needs the server from problem 1.
3. **The camera scanner can sit there forever with no message** (lines 1357 to 1360 and 1393 to 1409, sure when the reader library is missing): on a phone whose browser has no built-in QR reader (iPhone Safari, Firefox, Chrome on Windows), reading depends on the jsQR file from the internet. If that file did not load (no connection, blocked), the camera opens and says "Point the camera at the QR code" but nothing can ever be read, and nothing tells the person. The photo path does say "The QR reader didn't load" (line 1419); the live camera path does not. **Fix:** in `startScan`, before starting the camera, if `getDetector()` is empty and `typeof jsQR!=='function'`, show the same "didn't load, paste the message instead" line and hide the camera box.
4. **Camera can stay on after closing the scanner** (lines 1393 to 1401, sure, rare): if the scanner is closed and opened again while the phone is still asking for camera permission, both requests finish, the second replaces the first in `scanStream`, and the first camera stream and its timer are never stopped. The camera light stays on until the page is closed. **Fix:** on line 1400 also stop and leave when `$('#scanv')!==v` (the video box this call started with is no longer the one on screen).
5. **Duplicate or Edit can do nothing after pasting hand-made shop data** (lines 1182, 1450 and 1530, possible): `doImport` copies fields as they are, so a listing in pasted data that has no `code` or no `desc` ends up with those empty. "Duplicate" then puts an empty `code` into the draft, and Publish stops on `d.code.trim()` with an error, so the button seems dead. ("Edit" is safe for `code` but not for `desc`.) Data made by the app's own "Copy my shop data" always has both, so this only bites with data typed by hand or made by another version. **Fix:** on line 1182 use `(d.desc||'')` and `(d.code||'')`, the same way `venue` is already handled there.
6. **A `#shop` address in Shopper view shows the business dashboard with no tab lit** (lines 746, 758 and 1581, sure, small): line 1581 turns `#saved` into My shop for a business, but nothing turns `#shop` into Saved for a shopper. It only happens from a typed or bookmarked address. **Fix:** add the mirror test on line 1581 and in the `hashchange` line 758.

### Leftovers (no effect for the person using the app)

- Line 7: `<meta name="claude:search">`, left from the Claude artifact it was built as. Harmless.
- Lines 1467 and 1473: the theme code watches a `data-theme` mark on the page that only the Claude artifact host sets. On the plain GitHub page it is never set, and "Match phone" follows the phone's own setting. Harmless.
- Lines 503 to 506: `action` and `plural` in `TYPES` are never read.
- Line 591: the `phone` icon is never used.
- Line 704: the `big` argument of `media()` is never used. Line 1375: the `live` argument of `scanResult()` is never used.
- Lines 1237 and 1338: the ids `codebox` and `qrst` are never asked for.
- Line 1573: the loop that sets every listing's area when the first shop is saved can only matter after pasting data that had listings but no shop.
- Deals received from a friend stay in the saved data (`shared`) after they are removed from Saved; counts for deleted listings stay in `stats`. Small, and never shown.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO", "coming soon" or lorem ipsum. The word "brain" does not appear.

### Checked and fine

- Loads: both script tags and the style tag close. Outside files: Google Fonts and jsQR 1.4.0 on jsDelivr. The jsQR address was fetched on 2026-12-22 (answer 200, 256,885 bytes) and its SHA-384 is `b5Ya4Bq3…Nlx`, the same as the `integrity` value on line 1586, so the browser will accept it. No path points at this laptop.
- No `window.claude` and no `window.storage`: nothing in the app depends on the Claude host. Everything works on the plain GitHub page.
- The QR maker (lines 213 to 268) was read against the standard: the two tables for medium error correction, the format and version bits, finder, timing and alignment patterns, the zigzag fill, the eight masks and the padding bytes are all right. Its penalty score leaves out one of the four standard rules, which only affects which mask is picked; every mask gives a valid code.
- Text typed by people (titles, shop names, pasted data, scanned QR text) always goes through `esc()` before it is put in the page; links go through `safeUrl()` (http or https only) and photos through `safeImg()` (picture data only). A scanned deal is rebuilt field by field with length limits (lines 1301 to 1320).
- Saving: one key. `load()` (lines 603 to 609) has a try/catch and fills in every missing part, so missing or damaged data falls back to a fresh start. `save()` catches a full store, shows a message and a new listing is taken back out (line 1184). The other two `JSON.parse` calls (lines 1303 and 1446) are inside try/catch.
- Ids: the checker cannot follow the `$('#id')` helper, so a separate pass was run: 24 ids are asked for and all 24 exist in the markup the code builds.
- Phone and desktop: viewport tag present; all controls work by `click`, so touch and mouse both work; Enter and Space work on the cards (line 1546); nothing is fixed-width.
- The 1-second timer (line 1488) only redraws when a countdown reaches zero, and never while a sheet is open, a box is being typed in, or the Post tab is open.
- The home page links it as `deal-time.html` (repo `index.html` line 121), which exists with the same lower case.

### Checker flags that turned out fine

- "fixed widths of 480px or more in the CSS: 1 (min-width:560px)": it is the `@media (min-width:560px)` rule on line 199, not a fixed width.
- "ids asked for: 0": the app uses `$('#id')`; checked by hand, see above.
- "Buttons and controls in the page's own HTML: none": every control is built by the script; all were traced through the `data-a` click handler.
- "touch events: 0, pointer events: 0": the app needs only taps, and `click` covers them.
- "web hosts named inside scripts: www.w3.org, calendar.google.com, www.google.com": the SVG name space, the "Add to calendar" link and the Google Maps links. All are links a person taps, not calls.

## After the fix (2026-12-23)

- **Status:** minor problems (only Lane's choices are left).
- **Fixed:**
  - Problem 3: line 1396, the scanner says the QR reader did not load and does not start the camera when there is no reader. Proven on a temp copy (old: camera asked for, no warning; new: camera not asked for, warning shown).
  - Problem 4: line 1401, a late camera answer for a closed scanner is stopped. By reading.
  - Problem 5: line 1182, missing description or code no longer stops Publish. Proven on a temp copy (old: error "reading 'trim'"; new: listing saved).
  - Problem 6: lines 758 and 1583, `#shop` in Shopper view opens Saved; line 758 also turns `#saved` into My shop in Business view on an address change. Proven on a temp copy.
- **Left, and why:**
  - Problem 1 (nothing posted reaches another phone; samples shown as live): needs Lane.
  - Problem 2 ("how many" is not a real limit): needs Lane. Not touched.
  - Leftovers: left in place; no effect. Sample shops and deals not touched.
- **Checks:** 1 of 1 script blocks parse clean, 0 tag problems. Page run at 390 and 1280 wide: 0 errors, same as the untouched original (0 and 0).
