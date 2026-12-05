# Earth Scope notes

Read this first in every Earth Scope session; update it at the end.

## Files
- `index.html`: the whole app. It's about 9 MB because the Earth day/night/seafloor pictures, the height map and the country borders are embedded in it as `IMG`, `BORDERS`, `VOLC`, `NOTABLE` and `TERRAIN` on lines ~176–181. Never open those lines whole.
- `terrain/`: Earth height tiles, pre-made from the AWS Terrain Tiles (s3.amazonaws.com):
  - `base.png`: ~9.8 km worldwide
  - `r/`: ~2.3 km regional chunks
  - `h/`: ~108 m "fine-detail places"
  - Heights are packed 16-bit: R = high byte, G = low byte, metres + 11000.
- `moon/` (added 2026-12-05): NASA LRO data from the SVS CGI Moon Kit (svs.gsfc.nasa.gov/4720), downloaded once and shrunk:
  - `color-2k/4k/8k.jpg`: LROC WAC colour (2019 "lroc_color_poles" version). 8k is not used yet; it's kept for the Max quality setting.
  - `normal-2k/4k.jpg`: slopes made from the LOLA 16 px/deg heights. RGB = (east, north, up) × 0.5 + 0.5, at true scale.
  - `height.png`: LOLA heights at 2048×1024, the same 16-bit packing as Earth (metres + 11000) relative to the 1737.4 km sphere.
  - The conversion script isn't in the repo. It used Pillow + numpy: area-downsample the heights, central-difference the slopes, Lanczos for the colour.

## How the scene works
- Units: 1 = Earth's equatorial radius (6378.137 km). The scene is **Earth-fixed**: Earth never turns; the Sun direction moves.
- Satellites and the Moon live in groups spun by −GMST (`satGroup`, `moonSys`), so they are placed in inertial (ECI) coordinates.
- Camera: it orbits a surface point (`state.lat`, `state.lon`, `dist`, `heading`, `tilt`). `state.body` is `"earth"` or `"moon"`:
  - In Moon view the same values mean selenographic lat/lon, and `dist` is still in Earth radii.
  - `bodyR()` scales drag, keys and controller movement.
  - `enterMoon()` and `leaveMoon()` swap bodies without a jump: they read where the camera is now, then `flyTo`.
- Moon physics, in `updateMoon()`:
  - `moonEcl()` is a low-precision lunar theory (good to ~0.3°).
  - Spin pole: 1.543° from the ecliptic pole, opposite the 5.145° orbit pole (Cassini's laws).
  - The prime meridian tracks the *mean* longitude, so libration shows up on its own. The Moon tab shows the Earth-facing point.
  - Close-up mode just puts the Moon at `MOON_CLOSE` (12) Earth radii in the same direction.
- Moon shader:
  - Lambert + Lommel–Seeliger mix, normal map steepened by the "Moon relief" slider.
  - Earthshine scales with Earth's lit fraction as seen from the Moon (`MU_.earthLit`).
  - Earth's umbra and penumbra are drawn, so lunar eclipses show red-dark.
- Phase (`moonPhase`): lit fraction from the Sun–Moon–observer angle, with Spartanburg (`HOME`) as the observer. The phase name comes from the Moon's longitude east of the Sun.

## User requests / decisions
- Tropic of Capricorn is labelled "Camptothec" (by request).
- Moon must be built into Earth Scope, not a separate app.
- Outside sites: ask the user one at a time before using a new domain.
  - svs.gsfc.nasa.gov: **approved** (2026-12-05) as a one-time download into `moon/`.
  - Still to ask before stage 2: NASA Visible Earth (Blue/Black Marble), gibs.earthdata.nasa.gov (live map tiles).
- Keep all controls in the sidebar (nothing over the globe). The right-click menu stays disabled on the canvas.

## Stage plan (Dec 2026 request)
1. Moon: real LROC + LOLA surface, true orbit, tidal lock, 5.1° tilt, phase, earthshine, orbit line, Zoom to Moon, Moon tab (labels, Apollo 11–17, near/far side, grid, lookup), click info, fix "Moon not visible". **Done 2026-12-05.** Headless Edge test (phone-detail mode), no JS errors in these views:
   - Earth, Moon from Earth's side, the Tycho and Grimaldi close-ups, Apollo 17 at night, the far side, Back to Earth, and close-up distance.
   - Phase, next full and next new moon dates matched published values to within ~10 min (Dec 2026).
   - The user still needs to try it on their phone via GitHub Pages.
   - Known cosmetic issue: the thin 10° Moon grid lines can look dashed at some zooms.
   - Cause of "Moon not visible": the camera always looks at a point on Earth (tilt is capped at 20° when far out), the Moon is only ~9 px across at true distance, its dark side was pure black near new moon, and the old Moon was also turned the wrong way (showing its east edge to Earth). Fixes: Zoom to Moon, a clickable "◯ Moon" marker in Earth view, earthshine, correct tidal-lock orientation.
2. Detail upgrades: Quality setting (Phone / Balanced / Max, default Balanced), sharper Earth textures + normal/specular maps, LOD map tiles, denser mesh near the camera, anisotropic filtering everywhere.

## Testing
- Headless Edge needs a local server, because the textures are fetched: `python -m http.server 8765` in `Earth-Scope/`.
- Copy the page to `__test.html` with a harness:
  - Wrap `renderer.render` to grab `toDataURL` right after a render.
  - Put the results into attributes and `--dump-dom`.
  - Replace `requestAnimationFrame` with a 16 ms `setTimeout`.
  - Top-level `const`s such as `state`, `camera` and `enterMoon` are reachable from a second `<script>` tag.
- SwiftShader (no GPU) is very slow, and the laptop can run out of memory.
  - In the test copy, replace the `isMobile` line with `const isMobile=true;` (fewer segments, 2k maps).
  - Use `--window-size=700,500`, rAF every 250 ms and `--virtual-time-budget=90000`. That takes ~8 minutes in the foreground with `timeout 580`.
  - Write results into attributes after every step, so a cut-off run still shows how far it got.
- Delete `__test.html` afterwards.
