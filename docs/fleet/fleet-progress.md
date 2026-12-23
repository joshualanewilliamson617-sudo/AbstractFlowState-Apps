# Fleet progress (save point)

- **Current part:** NEW PLAN from Lane 2026-12-23: (1) the 17 meta ai builds come first: debug, fix, then push; they are copied to meta-ai/ on branch fleet/meta-ai-builds, brief is docs/fleet/tools/META-AI-BRIEF.md. (2) the rest of the repo apps get a quick 2-minute check each (checker only), not the full read. Nothing is pushed until the small bugs are fixed
- **Last finished app or step:** fix batch 4: CP3, Deal Time, Exact Ledger, File Organizer, Print Prep
- **Next app or step:** fleet/fix-batch-5: 3D Anatomy, Earth Scope, Soul System, Root Field Ant Colony, Byte Pyramid
- **Updated:** 2026-12-23 06:39 EST

## How to pick up after a crash

1. Read this file first, then CLAUDE.md and CLAUDE-SYNC.md.
2. Read docs/fleet/tools/APP-CHECK-BRIEF.md (how one app is checked) and use docs/fleet/tools/fleet_check.py.
3. Find the first row below that is not done for the current part, and carry on from there.
4. Each finished app has two part files in docs/fleet/parts/ (kept on the laptop, not in git). docs/fleet/tools/assemble.py joins them into app-descriptions.md and fleet-report.md.
5. Update this file with docs/fleet/tools/progress.py after every app and every step.

## Every app, money-first order

Tested shows the result of Part 4: clean, minor problems or broken. Fixed and Pushed are for Part 6 and Part 7.

| Name | Described | Tested | Fixed | Pushed | Notes |
|---|---|---|---|---|---|
| Core 83 | yes | minor problems | yes (4 fixes; 4 items wait for Lane) | no | Core 83 group; `Core-83.html`; 8 problems, 4 need Lane; re-attach to its Claude artifact after any update |
| Core 43 | yes | minor problems | yes (4 fixes; nothing left for Lane) | no | Core 83 group; `core-43/`; 4 problems, none need Lane; re-attach to its Claude artifact after any update |
| Core 83 Vitals | yes | minor problems | yes (3 fixes; Refilled number waits for Lane) | no | Core 83 group; `Core-83-Vitals.html`; 4 problems, 1 needs Lane |
| Prism Byte | yes | minor problems | yes (Tap It, two-finger ring, Bit Echo; clocks wait for Lane) | no | Core 83 group; `Apex-Prism.html`; 4 problems, 1 needs Lane; two identical copies, fix both |
| Prism Byte (the copy Core 83 opens) | yes | minor problems | yes (same file as Apex-Prism.html) | no | Core 83 group; `apex-prism/index.html`; same file as Apex-Prism.html; fix both |
| Apex Prism (solo copy) | yes | minor problems | yes (two-finger ring) | no | Core 83 group; `Apex-Prism-solo.html`; 1 problem; same as the locked original today |
| Burn-Out | yes | minor problems | yes (no longer wipes other apps' offline copies) | no | installable app; `burn-out-pwa/`; 1 problem (service worker wipes other apps' offline copies); game code shared with Burn-Out.html |
| Oil Wheel | yes | minor problems | yes (no longer wipes other apps' offline copies) | no | installable app; `oil-wheel-pwa/`; 1 problem (same service worker fault); game code shared with oil-wheel.html |
| Star Atlas | yes | minor problems | yes (10 fixes; duplicate sky rows wait for Lane) | no | installable app; `star-atlas-pwa/`; 11 problems, 1 needs Lane; same service worker fault as the other two |
| Idea Verdict | yes | minor problems | no | no | paid tool; `Idea-Verdict.html`; 3 problems, all need Lane (email box promise, unused description, no payment) |
| Gift Box Unblocker | yes | minor problems | yes (3 fixes; 2 items wait for Lane) | no | ask Lane; `Gift-Box-Unblocker.html`; 5 problems, 2 need Lane (AI parts only work inside claude.ai) |
| Vextrix Nexus | yes | minor problems | yes (13 fixes; API key in backup waits for Lane) | no | ask Lane; `Vextrix-Nexus.html`; 14 problems, 1 needs Lane (API key in backup file) |
| Canvas Drop | yes | minor problems | yes (3 fixes; 2 items wait for Lane) | no | ask Lane; `canvas-drop.html`; 5 problems, 2 need Lane; Back up makes no file outside claude.ai |
| Lapse 369 | yes | broken | yes (was broken on the GitHub page; 7 fixes; nothing left for Lane) | no | ask Lane; `lapse-369.html`; 7 problems; a Working cover blocks the start screen and Save video cannot save on the GitHub page |
| Paint Lapse | yes | minor problems | yes (7 fixes; nothing left for Lane) | no | ask Lane; `paint-lapse.html`; 7 problems, none need Lane |
| Photo Bench | yes | broken | yes (was broken on the GitHub page; 10 fixes; thumbnail reorder by finger waits for Lane) | no | ask Lane; `Photo-bench.html`; 10 problems, 1 needs Lane; Download and Save video never show on the GitHub page |
| Analyzer | yes | minor problems | yes (12 fixes; nothing left for Lane) | no | ask Lane; `Analyzer.html`; 12 problems, none need Lane; data_analyzer.py lives inside this file as text |
| CP3 | yes | minor problems | yes (4 fixes: Save/Export on the GitHub page; 3 items wait for Lane) | no | ask Lane; `CP3.html`; 7 problems, 3 need Lane; no Save or Export works on the GitHub page |
| Deal Time | yes | minor problems | yes (5 fixes; 2 items wait for Lane) | no | ask Lane; `deal-time.html`; 6 problems, 2 need Lane; all deals shown are built-in samples |
| Exact Ledger | yes | minor problems | yes (6 fixes; stopping a long calculation waits for Lane) | no | ask Lane; `Exact-Ledger.html`; 7 problems, none need Lane; Download buttons do not download on the GitHub page |
| File Organizer | yes | minor problems | yes (3 fixes; #selftest hook and code-project warning wait for Lane) | no | ask Lane; `Local-File-Organizer.html`; 5 problems, 2 need Lane |
| Print Prep | yes | minor problems | yes (6 fixes; nothing left for Lane) | no | ask Lane; `Print-Prep.html`; 6 problems, none need Lane |
| 3D Anatomy | yes | minor problems | yes (12 fixes; 4 items wait for Lane; not seen on a screen) | no | everything else; `3D-Anatomy/`; 18 items (11 real problems, 4 need Lane); if mind.js, repro.js or games.js is edited, change KIT_VER in index.html |
| Earth Scope | yes | minor problems | no | no | everything else; `Earth-Scope/`; 4 problems, 2 need Lane (3 outside sites not on the approved list; one fact says brain) |
| Soul System | yes | minor problems | yes (7 fixes; Ask on the GitHub page waits for Lane; not run in a browser) | no | everything else; `Soul-System/`; 8 problems, 1 needs Lane; zoom lock, swipe-back edge and pentagon trail all present |
| The Root Field · Ant Colony | yes | minor problems | no | no | everything else; `root-field-colony/root-field-colony-latest.html`; 16 problems, 3 need Lane |
| Burn-Out | yes | clean | no | no | everything else; `Burn-Out.html`; no problems; game code shared with burn-out-pwa, fixes go in both |
| Byte Pyramid | yes | minor problems | yes (4 fixes; nothing left for Lane) | no | everything else; `Byte-Pyramid.html`; 4 problems, none need Lane; 2 are the same as Prism Byte |
| Dead Block AR | yes | minor problems | no | no | everything else; `Dead-Block-AR.html`; 10 problems, 2 need Lane |
| Dirt Derby 5 | no | quick check: no faults found | no | no | everything else; `Dirt-Derby.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Draft Line Racer | yes | minor problems | no | no | everything else; `Draft-Line-Racer.html`; 4 problems, none need Lane; a wreck spoils the saved best |
| Fighter Jet Cockpit | yes | minor problems | no | no | everything else; `fighter-jet-cockpit.html`; 10 problems, 2 need Lane |
| Geometry Battle | yes | minor problems | no | no | everything else; `Geometry-Battle.html`; 10 problems, 3 need Lane |
| Lasers and Mirrors 2 | no | quick check: no faults found | no | no | everything else; `Lasers-and-Mirrors-2.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Longbow Sortie | no | quick check: no faults found | no | no | everything else; `Longbow-Sortie.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Oil Wheel | no | quick check: no faults found | no | no | everything else; `oil-wheel.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Radar Green | no | quick check: no faults found | no | no | everything else; `Radar-Green.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Shell Lock | no | quick check: no faults found | no | no | everything else; `Shell-Lock.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Spectre Gunship | no | quick check: no faults found | no | no | everything else; `Spectre-Gunship.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Starlens Circle Seek | no | quick check: no faults found | no | no | everything else; `star-lens-seek.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Stone Yard Dock Master | no | quick check: no faults found | no | no | everything else; `Stone-Yard-Dock-Master.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Tumble House | no | quick check: no faults found | no | no | everything else; `Tumble-House.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Water Line | no | quick check: no faults found | no | no | everything else; `Water-Line.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Biology and DNA | no | quick check: no faults found | no | no | everything else; `biology-and-dna.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Chamber | no | quick check: no faults found | no | no | everything else; `chamber.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Cymatics Plate | no | quick check: no faults found | no | no | everything else; `cymatics-plate.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| DNA and RNA | no | quick check: no faults found | no | no | everything else; `dna-rna-explorer.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Element Lab | no | quick check: no faults found | no | no | everything else; `element-lab.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Field Notes | no | quick check: no faults found | no | no | everything else; `math-roadmap.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Infinity Explorer | no | quick check: no faults found | no | no | everything else; `infinity-explorer.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Interference Lab | no | quick check: no faults found | no | no | everything else; `interference-lab.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Lattice Field | no | quick check: no faults found | no | no | everything else; `Lattice-Field.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line; line 9 asks for manifest.webmanifest, which is not in the repo |
| Math Field | no | quick check: no faults found | no | no | everything else; `math-field.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Number Field | no | quick check: no faults found | no | no | everything else; `number-field.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Number Field — Volume | no | quick check: no faults found | no | no | everything else; `numberfield-volume.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Slipstream | no | quick check: no faults found | no | no | everything else; `slipstream.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Teleport as Reprojection | no | quick check: no faults found | no | no | everything else; `teleport_projection.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| White Hole | no | quick check: no faults found | no | no | everything else; `entangle3d.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Bit Tape | no | quick check: no faults found | no | no | everything else; `bit-tape.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Lattice Cipher Field | no | quick check: no faults found | no | no | everything else; `Lattice-Cipher-Field.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Lattice Cipher Field Lite | no | quick check: no faults found | no | no | everything else; `Lattice-Cipher-Field-Lite.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Lattice Cipher Field + Bit Tape | no | quick check: no faults found | no | no | everything else; `Lattice-Cipher-Field-and-Bit-Tape.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Register | no | quick check: no faults found | no | no | everything else; `register.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Flower Field | no | quick check: no faults found | no | no | everything else; `Flower-Field.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Sound Levels 1 & 2 | no | quick check: no faults found | no | no | everything else; `Sound-Levels-1-and-2.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Choice | no | quick check: no faults found | no | no | everything else; `choice.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| SOS Beacon | no | quick check: no faults found | no | no | everything else; `sos-beacon.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Tech Support 101 | no | quick check: no faults found | no | no | everything else; `tech-support-101.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| World Frontline | no | quick check: no faults found | no | no | everything else; `World-Frontline-Live-Theater.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Defect Bloom | no | quick check: no faults found | no | no | everything else; `Defect-Bloom.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Dusk sky swivel | no | quick check: no faults found | no | no | everything else; `Dusk-Sky-Swivel.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Lasers and Mirrors | no | quick check: no faults found | no | no | everything else; `Lasers-and-Mirrors.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| The Living Insect Cabinet | no | quick check: no faults found | no | no | everything else; `Living-Insect-Cabinet.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| MHD Pump Lab | no | quick check: no faults found | no | no | everything else; `MHD-Pump-Lab.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| Number Field — gravity | no | quick check: no faults found | no | no | everything else; `Number-Field-Gravity.html`; quick check only (Lane 2026-12-23): tags fine, every script parses clean, phone tag present; not read line by line |
| AirDraw (Python) | no | quick check: compiles | no | no | everything else; `airdraw/`; quick check only (Lane 2026-12-23): python -m py_compile passed |
| Wand Cursor | no | quick check: compiles | no | no | everything else; `wand-cursor/`; quick check only (Lane 2026-12-23): python -m py_compile passed |
| Earth Scope map data scripts | no | quick check: compiles | no | no | everything else; `tools/earth-scope/`; quick check only (Lane 2026-12-23): python -m py_compile passed |
| Windows desktop setup script | no | not checked (PowerShell script) | no | no | everything else; `windows-startup/desktop-setup.ps1`; not read in this pass |
| 18 wheeler drop highway (new build) | yes | minor problems | yes (4 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\18_x5f_wheeler_x5f_drop_x5f_highway.html`; copied to meta-ai/18-wheeler-drop-highway.html; 2 notes need Lane |
| 72x72 multiples grid visualizer (new build) | yes | broken | yes (cells drawn on top of each other; 3 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\72x72_multiples_grid_visualizer.html`; copied to meta-ai/72x72-multiples-grid-visualizer.html; 2 notes need Lane |
| infinite number grid (new build) | yes | broken | yes (endless scroll never ran; 4 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\infinite_number_grid.html`; copied to meta-ai/infinite-number-grid.html; 3 notes need Lane |
| level platformer prototype (new build) | yes | minor problems | yes (2 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\level_platformer_prototype.html`; copied to meta-ai/level-platformer-prototype.html; 3 notes need Lane (hazard cannot be reached) |
| mathematics roadmap v2 improved (new build) | yes | minor problems | yes (12 fixes, wrong maths lines included) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\mathematics_x5f_roadmap_x5f_v2_x5f_improved.html`; copied to meta-ai/mathematics-roadmap-v2-improved.html; 10 notes need Lane; KaTeX from the internet |
| mhd pump lab (new build) | yes | minor problems | yes (4 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\mhd_x5f_pump_x5f_lab.html`; copied to meta-ai/mhd-pump-lab.html; 3 notes need Lane; simpler than the repo's MHD-Pump-Lab.html |
| multiplicative cubic node lattice (new build) | yes | broken | yes (PLACE, CONNECT, DELETE did nothing; 5 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\multiplicative_cubic_node_lattice.html`; copied to meta-ai/multiplicative-cubic-node-lattice.html; 4 notes need Lane |
| neon blaster overdrive (new build) | yes | broken | yes (game buttons did nothing; 10 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\neon_x5f_blaster_x5f_overdrive.html`; copied to meta-ai/neon-blaster-overdrive.html; 4 notes need Lane |
| orbital node matrix (new build) | yes | broken | yes (nodes vanished past 240; orb hidden on a phone; 9 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\orbital-node-matrix.html`; copied to meta-ai/orbital-node-matrix.html; 4 notes need Lane |
| playable 3d rubik cube (new build) | yes | minor problems | yes (11 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\playable_x5f_3d_x5f_rubik_x5f_cube.html`; copied to meta-ai/playable-3d-rubik-cube.html; 3 notes need Lane |
| precise diff calculator (new build) | yes | minor problems | yes (division rounding) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\precise-diff-calculator.html`; copied to meta-ai/precise-diff-calculator.html; 3 notes need Lane |
| prime matrix 3d explorer (new build) | yes | broken | yes (click to focus and touch zoom did not work; 8 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\prime_matrix_3d_explorer.html`; copied to meta-ai/prime-matrix-3d-explorer.html; 4 notes need Lane |
| ring stack numerical rotator (new build) | yes | minor problems | yes (2 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\ring_stack_numerical_rotator.html`; copied to meta-ai/ring-stack-numerical-rotator.html; 3 notes need Lane |
| voxel stack complete (new build) | yes | broken | yes (9 fixes: phone layout, Binary Clock crash) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\voxel-stack-complete.html`; copied to meta-ai/voxel-stack-complete.html; 2 notes need Lane; needs internet for three.js |
| voxel stack lab (new build) | yes | minor problems | yes (6 fixes) | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\voxel-stack-lab.html`; copied to meta-ai/voxel-stack-lab.html; 3 notes need Lane |
| Infinite Open World Basis (new build) | no | cannot run: source code only (App.tsx), no build tool on this laptop | no | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\Infinite+Open+World+Basis`; kept as source in meta-ai/source-infinite-open-world-basis; needs Lane: export it from Meta AI as one HTML file |
| Infinite Topdown World (new build) | no | cannot run: source code only (App.tsx), no build tool on this laptop | no | yes, 0501612 (2026-12-23) | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\Infinite+Topdown+World`; kept as source in meta-ai/source-infinite-topdown-world; needs Lane: export it from Meta AI as one HTML file |
