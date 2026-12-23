## Earth Scope

- **Path:** `Earth-Scope/` (entry `Earth-Scope/index.html`)
- **Status:** minor problems
- **Read:** all 3,450 lines of `index.html` (the checker counts 3,451 because the file ends with a line break), plus `earth-scope-notes.md` (237 lines), `CHANGELOG.md` (93) and `docs/earth-scope-plan.md` (313), all in full.
  - The page is 24.3 MB, so it was read from a slim copy made in the temp folder: the same file with the same line numbers, where six long data values were swapped for short stand-ins of the same kind. The slim copy was deleted afterwards. The real file was never opened in a browser.
  - Stepped over, after identifying each one with python on the real file (name, kind, first and last characters, and that it is one closed value):
    - line 12 (42,148 characters): the `<style id="fonts">` block, two fonts as base64: VT323 (17,936 bytes) and Share Tech Mono (13,500 bytes). Clean base64, closed. Both are the same size as the copies in `lib/`.
    - line 331 (603,361 characters): three.js r128, minified, inside `<script id="lib3">` (licence banner on lines 326 to 330). It is byte for byte the same as `lib/three-r128.min.js` without its banner. `lib/three-r128.min.js` (603,445 bytes) was identified by its banner ("Copyright 2010-2021 Three.js Authors", version "128") and not read.
    - line 332 (14,046,863 characters): `const EMB={…}`, 54 packed files as base64 (15 JSON files, 1 packed number file, 2 gzip files, 36 pictures). Every entry is clean base64, closed, and byte for byte the same as the file of the same name on disk. All 15 JSON entries load with python's `json`.
    - line 335 (8,932,120 characters): `const IMG={day,night,drain,height,sky}`, five pictures as base64 (4 JPEG, 1 PNG). Clean, closed.
    - line 336 (107,773 characters): `const BORDERS=`, country borders as TopoJSON. Loads with python's `json` (595 arcs).
    - line 338 (178,297 characters): `const VOLC={lat,lon,name}`, 8,531 volcano points. Loads with python's `json`; the three lists are the same length.
  - Line 339 (8,989 characters, `const NOTABLE`, 65 volcano rows) and line 334 (`const TERRAIN`) are data too, but were read in full.
  - Pictures and data files were not opened, except: `terrain/extra.json` (the 14 file names), `seasons/seasons.json` (first and last month), and a python search of every JSON file for the word "brain".
  - The backups in `originals/` were not tested, as asked.
- **Script check:** pass, run on the slim copy with local links pointed at the real folder (`FLEET_BASE=…/Earth-Scope`). 4 of 4 script blocks parse clean, 0 tag problems, no duplicate ids, 0 inline handlers. The six data values the slim copy left out were checked by python on the real file instead (above). `fleet_check.py --js Earth-Scope/lib/three-r128.min.js`: ok.
- **Controls checked:** 140 control templates and all 140 have real code behind them: 19 buttons in the page's own HTML, and in code 105 buttons, 15 input boxes and sliders, and 1 drop-down (many of these are repeated from lists, such as the 12 layer switches, 27 fine-detail places, 25 tour stops and 7 Apollo sites). Also 31 keys, the game controller mapping, 6 pointer handlers (drag, pinch, twist, two-finger tilt), the wheel, and the tappable labels on the globe. None is dead, none points at a missing function, none is a placeholder.

### Local files

- Every local path the page asks for was collected (literal paths and the patterns built in code), expanded with python, and tested against `git ls-files Earth-Scope` with exact upper and lower case: 378 paths, 0 missing.
  - 27 packed names (the `EMB` list without the season pictures), `terrain/base.png`, `terrain/r/0_0.png` to `11_23.png` (288), `terrain/h/0.png` to `12.png` (13), `terrain/extra.json` and the 14 files it names (`terrain/gebco/0` to `7`, `terrain/coast/0` to `5`), `earth/day-8k.jpg`, `earth/night-8k.jpg`, `moon/color-2k/4k/8k.jpg`, `moon/normal-2k/4k.jpg`, `moon/height.png`, `moon/height-1k.png`, `ocean-temp/sst-1440.png` and `sst-720.png`, and `seasons/seasons-2000.png` to `seasons-2026.png` (27).
- Tracked files that nothing in the page asks for (leftovers, not problems): `lib/three-r128.min.js`, `lib/vt323.woff2`, `lib/share-tech-mono.woff2` (all three are packed inside the page; the folder is the source the packing tool reads), the two notes files, and the two backups in `originals/`. No data folder is unused.
- No path starts with "/" and nothing points at a folder on this laptop. The home page links the app as `Earth-Scope/` (repo `index.html` line 58), which exists.

### Outside sites

Sites the code can contact by itself (fetch or import), by line:

| Site | Lines | For | On Lane's approved list (notes lines 72 to 98) |
|---|---|---|---|
| gibs.earthdata.nasa.gov | 1579 to 1592, 1886 to 1889 | live map tiles, Snow now | yes (2026-12-05) |
| s3.amazonaws.com | 3228 | live ground heights | yes |
| elevation.nationalmap.gov | 3235 | USGS 3DEP, US only | yes |
| portal.opentopography.org | 2154, 3240 to 3241 | LiDAR and key check, own key | yes |
| tile.googleapis.com | 2153, 3288 | Google 3D tiles and key check, own key | yes |
| opencellid.org | 3085 | cells and key check, own key | yes |
| cdn.jsdelivr.net | 2273, 3282 to 3287 | Anthropic SDK, newer three.js, 3D tiles code, Draco | yes |
| Anthropic API (through the SDK) | 2289 to 2295, 2156 | Ask AI and key check | yes (api.anthropic.com) |
| volcanoes.usgs.gov | 2339 | live alert levels | yes |
| **www.gmrt.org** | 1189, 3248 | live sea floor, measured-or-filled check | **no** |
| **api.gbif.org** | 2879 to 2894 | animal search and sighting maps | **no** |
| **api.inaturalist.org** | 2882 | everyday animal names | **no** |

- The other 35 hosts the checker lists are plain links only (`target="_blank" rel="noopener"`): Settings help (lines 2140 to 2146), volcano forecast pages (2357 to 2363), the Sources screen (3127 to 3180) and the OpenCelliD credit (3108). The fact sources in `facts/facts.json` link to 87 more hosts, also as plain links.
- On the approved list but no longer contacted by the page (they were one-time downloads): coast.noaa.gov, www.gebco.net, volcano.si.edu, coralreefwatch.noaa.gov, sealevel.nasa.gov, www.ncei.noaa.gov.
- The seven cdn.jsdelivr.net addresses were tested with a header-only request on 2026-12-23: all answered 200.

### API keys

- Stored as plain text in localStorage: `earthscope.key.google`, `.opentopo`, `.opencellid`, `.anthropic` (written line 2178, read line 2148, removed line 2179). The box is a password box with a show/hide eye; after Save the box is emptied.
- Sent only to: tile.googleapis.com (Google key, in the address on line 2153 and through the tiles code on line 3288), portal.opentopography.org (lines 2154 and 3240 to 3241, in the address), opencellid.org (line 3085, in the address, with `referrerPolicy:"no-referrer"`), and the Anthropic API through the SDK (lines 2272 to 2274).
- Saved keys are checked by themselves 4 seconds after the app opens (line 3385), each only with its own service. No key and no address holding a key is written to the console.
- Two things for Lane to know, neither is a fault in the code:
  - The Anthropic key is handed to SDK code that is downloaded from cdn.jsdelivr.net each time, with no version number (see problem 4).
  - All of Lane's apps share one web address and localStorage is shared by address. Any other page on that address could read these four keys.

### Memory on phones and tablets (the 2026-12-20 fix)

- Line 364: `SMALLMEM` is true for a coarse pointer, a short side under 600 px, or a touch screen that calls itself a Mac or Android.
- Lines 369 to 372: on `SMALLMEM`, Balanced uses the 4k Earth, 2k Moon, 512 mesh, 1.5x pixels and 4 by 4 tiles; Max keeps the 8k day map with 4k night, 4k Moon and 6 by 6 tiles, and warns in its text.
- Lines 397 and 398: `freeTex` disposes a texture and shrinks its canvas to 0; `trimCache` closes the oldest pictures first. Line 1493 unplugs a zoom picture from the drawing before freeing it, as the notes ask.
- Terrain picture cache: 40 pictures or 32 MB on `SMALLMEM`, 192 MB otherwise (line 1477). Live tile cache: 20 tiles against 96 (line 1585). At most 3 years of season maps (line 1925). The drift map is 1,024 wide on phones (line 1643).
- Read and consistent. Whether it is enough on a real tablet cannot be told from the code; the changelog says it was only measured in a tablet-size test view.

### Problems

1. **Three sites are contacted that are not on Lane's approved list** (lines 1189 and 3248 www.gmrt.org; lines 2879 to 2894 api.gbif.org; line 2882 api.inaturalist.org; sure, needs Lane): the notes say to ask Lane before using a new site. These three are written down in the notes (line 237) as "new outside sites used by the app", and the plan says Lane asked for the animals layer, but no line records that he approved the sites themselves. The animal name a person types is sent to GBIF and iNaturalist, and the spot tapped on the drained sea floor is sent to GMRT. Nothing is broken. **Fix:** Lane says yes or no. If yes, add the three to the "Outside sites" list in `earth-scope-notes.md`; the app is not changed. If no, those two features would have to be switched off, which is his call.
2. **Seen-fact counts can go wrong after the facts file is changed** (lines 2194 to 2201, possible): the app remembers seen facts by their place number in the whole list, and tests "any left?" by comparing how many numbers are stored with how many facts the topic has (line 2195). If `facts/facts.json` is ever changed again (it grew from 1,008 to 1,014 during the build), old stored numbers can point at other topics' facts. A topic can then say "you have seen all" while some were never shown, or show a count like "45 of 41 seen". Nothing goes wrong while the facts file stays as it is, and "Reset seen facts" clears it. **Fix:** on line 2195 test the topic's own facts: `const factsLeft=t=>{const s=seenOf(t);return FACTS.byTopic[t].some(i=>!s.has(i));};` and on line 2203 count the same way (`n:all.filter(i=>seen.has(i)).length`).
3. **One fun fact says "brain"** (`facts/facts.json`, topic "life", also packed inside `index.html` line 332; sure, needs Lane): "Dolphins sleep with one half of the brain at a time." Lane's rule is "the mind". Here the word means the animal's organ, so changing it changes the meaning; Lane decides. **Fix (if wanted):** reword the fact in `facts/facts.json` and run `python tools/earth-scope/embed.py` to repack the page.
4. **The Ask AI code is loaded with no version number** (line 2273, possible): `https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk/+esm` always gives the newest SDK. The other four outside libraries are pinned (lines 3282 to 3287). A future SDK that changes `beta.messages.stream`, `finalMessage` or `models.list` would break Ask AI and the Anthropic key check with no change to the app, and whatever code is newest that day handles the key. It works today as far as reading can tell. **Fix:** add the version the build was tested with, for example `@anthropic-ai/sdk@<version>/+esm`. Lane or the fix session picks the number.

### Could not be proven by reading

- Ask AI (lines 2284 to 2315) was never run with a real key (the plan says so). Its request was compared with Anthropic's documentation on 2026-12-23: the model `claude-opus-5-5` exists (now listed as a legacy model, to be retired not sooner than 2027-09-22), and `output_config:{effort:"low"}`, the beta `server-side-fallback-2026-07-01` and `fallbacks:"default"` are all accepted for it. If a fallback model takes over part way through an answer, the text shown is everything that streamed, from both models; whether that reads well cannot be told without running it.
- Google Photo-real 3D (lines 3281 to 3306), OpenTopography LiDAR (lines 3240 to 3241) and live OpenCelliD cells (lines 3085 to 3093) need Lane's own keys and were never run with real ones. The code paths were read and every one has a plain message for no key, a bad key and no connection.
- Frame rate, battery use and real touch cannot be told from the code.
- Line 3085: a request is counted against the day's 1,000 before it is sent, so a request that fails for no connection still counts. The count shown can be a little higher than the real one.
- "Home: Moon" flies to the Moon, while "Back to Earth" flies to the home spot on Earth. The comments say this is by design.

### Leftovers (no effect for the person using the app)

- Lines 9 to 11: `<title>` and two `<meta>` tags sit after `<body>` opens (line 8) and not in `<head>`. Browsers still use the title, and the script finds the theme-color tag (line 349). `<meta name="claude:viewport-fit-sides">` (line 10) is left from when the page was a Claude artifact; nothing reads it.
- The three leftovers the plan already names: `closeSheet`, `LIVE.last` / `LIVE.note`, and the unused arguments of `statusRows`.
- The `lib/` folder is not asked for by the page (see Local files).
- `earth-scope-notes.md` line 6 says the build is "not pushed", and line 14 gives old line numbers (176 to 181) and an old size (9 MB) for the data lines; they are now lines 334 to 339 and the page is 24.3 MB.
- No `console.log` (33 `console.warn`), no commented-out code blocks, no duplicate function names, no "TODO", "coming soon" or lorem ipsum, no empty tab.

### Checked and fine

- Loads: doctype, html and body present; 4 of 4 script tags and 3 of 3 style tags close. The only scripts are inline. Nothing outside is needed to open the page.
- Script errors: every function called exists. Names used before their line (`recall` on line 373, `drift`, `VEXAG`, `MONL`) are either function declarations or only used inside functions that run after loading. Functions that are wrapped later (pick, showVolcano, showPoint, closeCard, setQuality, lookup and others) are reassigned legally.
- Saving: every key written is read back under the same name through `store` and `recall` (lines 1159 and 1160), both inside try/catch. `quality` and `drift.colors` are checked against the allowed values before use (lines 373 and 1706). No other app in the repo uses the `earthscope.` prefix. No `window.claude` or `window.storage`, so nothing depends on the Claude host.
- Phone: viewport tag present (line 5); pointer events for touch and mouse; 8 `@media` rules; no fixed width of 480 px or more.
- The word "brain": not in the page's own text. In the data: the one fact in problem 3, and two mine names from the US Geological Survey list ("Brain" and "East Braintree Arsenic" in `metals/mrds.json.gz`), which are real place names.
- "Camptothec" in place of "Tropic of Capricorn" (lines 961 and 2809) is by Lane's request (notes line 70).
- Names from data and typed text are passed through `esc()` in the templates that were read (for example lines 1282, 1285, 2205, 2287).
- Tutorial: all 12 steps point at controls that exist. Volcano tour: all 25 stops have data, and back, pause, next, end and X are wired.

### Checker flags that turned out fine

- "10 ids asked for but not found" (`pIceOn`, `pSep`, `pMar`, `pModOn`, `pSeaL`, `pSheetL`, `pSnowL`, `pPoleL`, `metG`, `key-opencellid`): all are built at run time. The first eight by the helper `tg(id,…)` in `polarHTML` (lines 2026 to 2048), `metG` from the list `MET_B` (line 3017), and `key-opencellid` as `key-${k}` (line 2162).
- "fetch( calls: 25, import(): 5": all listed in the Outside sites table, or local files that exist.
- "JSON.parse on lines 2194, 3067, 3084": 2194 and 3084 are inside try/catch with a fallback; 3067 parses the packed tower file inside `towLoad`, whose caller catches a failure and shows a message.
- "leftover" hits on line 500: shader code (`c.xxx` is a colour shorthand), not a leftover.
- "localStorage written `earthscope.`+k": the storage goes through one small helper; the real key names are listed in the description.
- "touch events: 0": the globe uses pointer events, which cover touch and mouse.
- 46 web hosts named: 11 are contacted (table above; the twelfth, the Anthropic API, is reached through the SDK and its address is not written in the page), the other 35 are plain links.

## After the fix (2026-12-23)

- **Status:** minor problems (was: minor problems). Both problems that did not need Lane are fixed; the 2 that are left are his choices.
- **Fixed:**
  - Problem 2, seen-fact counts (lines 2195 and 2203): tested on a tiny temp page holding the app's own lines 2193 to 2203 with stale stored numbers. Old code: both topics said "seen all" with nothing shown. New code: a fact is shown, counts read "1 of 3" and "2 of 2".
  - Problem 4, SDK version (line 2273): pinned to `@anthropic-ai/sdk@1.25.0`. Found with one small request for the CDN's own `package.json` (newest = 1.25.0) and checked with a header request ("X-JSD-Version: 1.25.0", 200). The file at that address has the default export, `beta.messages.stream`, `messages.stream`, `finalMessage` and `models.list`. No personal details were sent.
- **Left, needs Lane:** problem 1 (three outside sites not on the approved list) and problem 3 (the "brain" fun fact; needs the packing script).
- **Still not proven:** Ask AI was never run with a real key.
- **Original:** no copy kept (24.3 MB); `docs/fleet/history/earth-scope/ORIGINAL.md` gives the commit and the `git show` command.
- **Checker:** same method as before: a slim temp copy (six data lines swapped for stand-ins, same line numbers, deleted after) with `FLEET_BASE` set to the real folder. 4 of 4 script blocks parse clean, 0 tag problems, no id used twice, the same 10 run-time ids flagged as before.
- **Run:** `fleet_run.py` was not used on the real page (memory), same as the first check, so there is no before and after error count. The file changed by 3 lines; line endings (CRLF) and the 3,450 line count are unchanged; the data lines are byte for byte the same.
- **Notes files:** a dated entry was added at the end of `Earth-Scope/CHANGELOG.md` and `Earth-Scope/earth-scope-notes.md`.
