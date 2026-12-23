# Fleet progress (save point)

- **Current part:** Part 3 and Part 4 (describe and test every app), on branch fleet/full-pass-setup. Lane, 2026-12-22 and 2026-12-23: the 17 new builds in Documents\meta ai are in the pass. Lane said YES: copy them into the repo (the meta ai files stay untouched as the originals), then debug them before any push; he knows they have missing buttons, missing objectives and glitches. NOTHING is pushed until the small bugs are fixed
- **Last finished app or step:** Fighter Jet Cockpit (described and tested)
- **Next app or step:** Geometry Battle
- **Updated:** 2026-12-23 01:58 EST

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
| Core 83 | yes | minor problems | no | no | Core 83 group; `Core-83.html`; 8 problems, 4 need Lane; re-attach to its Claude artifact after any update |
| Core 43 | yes | minor problems | no | no | Core 83 group; `core-43/`; 4 problems, none need Lane; re-attach to its Claude artifact after any update |
| Core 83 Vitals | yes | minor problems | no | no | Core 83 group; `Core-83-Vitals.html`; 4 problems, 1 needs Lane |
| Prism Byte | yes | minor problems | no | no | Core 83 group; `Apex-Prism.html`; 4 problems, 1 needs Lane; two identical copies, fix both |
| Prism Byte (the copy Core 83 opens) | yes | minor problems | no | no | Core 83 group; `apex-prism/index.html`; same file as Apex-Prism.html; fix both |
| Apex Prism (solo copy) | yes | minor problems | no | no | Core 83 group; `Apex-Prism-solo.html`; 1 problem; same as the locked original today |
| Burn-Out | yes | minor problems | no | no | installable app; `burn-out-pwa/`; 1 problem (service worker wipes other apps' offline copies); game code shared with Burn-Out.html |
| Oil Wheel | yes | minor problems | no | no | installable app; `oil-wheel-pwa/`; 1 problem (same service worker fault); game code shared with oil-wheel.html |
| Star Atlas | yes | minor problems | no | no | installable app; `star-atlas-pwa/`; 11 problems, 1 needs Lane; same service worker fault as the other two |
| Idea Verdict | yes | minor problems | no | no | paid tool; `Idea-Verdict.html`; 3 problems, all need Lane (email box promise, unused description, no payment) |
| Gift Box Unblocker | yes | minor problems | no | no | ask Lane; `Gift-Box-Unblocker.html`; 5 problems, 2 need Lane (AI parts only work inside claude.ai) |
| Vextrix Nexus | yes | minor problems | no | no | ask Lane; `Vextrix-Nexus.html`; 14 problems, 1 needs Lane (API key in backup file) |
| Canvas Drop | yes | minor problems | no | no | ask Lane; `canvas-drop.html`; 5 problems, 2 need Lane; Back up makes no file outside claude.ai |
| Lapse 369 | yes | broken | no | no | ask Lane; `lapse-369.html`; 7 problems; a Working cover blocks the start screen and Save video cannot save on the GitHub page |
| Paint Lapse | yes | minor problems | no | no | ask Lane; `paint-lapse.html`; 7 problems, none need Lane |
| Photo Bench | yes | broken | no | no | ask Lane; `Photo-bench.html`; 10 problems, 1 needs Lane; Download and Save video never show on the GitHub page |
| Analyzer | yes | minor problems | no | no | ask Lane; `Analyzer.html`; 12 problems, none need Lane; data_analyzer.py lives inside this file as text |
| CP3 | yes | minor problems | no | no | ask Lane; `CP3.html`; 7 problems, 3 need Lane; no Save or Export works on the GitHub page |
| Deal Time | yes | minor problems | no | no | ask Lane; `deal-time.html`; 6 problems, 2 need Lane; all deals shown are built-in samples |
| Exact Ledger | yes | minor problems | no | no | ask Lane; `Exact-Ledger.html`; 7 problems, none need Lane; Download buttons do not download on the GitHub page |
| File Organizer | yes | minor problems | no | no | ask Lane; `Local-File-Organizer.html`; 5 problems, 2 need Lane |
| Print Prep | yes | minor problems | no | no | ask Lane; `Print-Prep.html`; 6 problems, none need Lane |
| 3D Anatomy | yes | minor problems | no | no | everything else; `3D-Anatomy/`; 18 items (11 real problems, 4 need Lane); if mind.js, repro.js or games.js is edited, change KIT_VER in index.html |
| Earth Scope | yes | minor problems | no | no | everything else; `Earth-Scope/`; 4 problems, 2 need Lane (3 outside sites not on the approved list; one fact says brain) |
| Soul System | yes | minor problems | no | no | everything else; `Soul-System/`; 8 problems, 1 needs Lane; zoom lock, swipe-back edge and pentagon trail all present |
| The Root Field · Ant Colony | yes | minor problems | no | no | everything else; `root-field-colony/root-field-colony-latest.html`; 16 problems, 3 need Lane |
| Burn-Out | yes | clean | no | no | everything else; `Burn-Out.html`; no problems; game code shared with burn-out-pwa, fixes go in both |
| Byte Pyramid | yes | minor problems | no | no | everything else; `Byte-Pyramid.html`; 4 problems, none need Lane; 2 are the same as Prism Byte |
| Dead Block AR | yes | minor problems | no | no | everything else; `Dead-Block-AR.html`; 10 problems, 2 need Lane |
| Dirt Derby 5 | no | no | no | no | everything else; `Dirt-Derby.html` |
| Draft Line Racer | yes | minor problems | no | no | everything else; `Draft-Line-Racer.html`; 4 problems, none need Lane; a wreck spoils the saved best |
| Fighter Jet Cockpit | yes | minor problems | no | no | everything else; `fighter-jet-cockpit.html`; 10 problems, 2 need Lane |
| Geometry Battle | no | no | no | no | everything else; `Geometry-Battle.html` |
| Lasers and Mirrors 2 | no | no | no | no | everything else; `Lasers-and-Mirrors-2.html` |
| Longbow Sortie | no | no | no | no | everything else; `Longbow-Sortie.html` |
| Oil Wheel | no | no | no | no | everything else; `oil-wheel.html` |
| Radar Green | no | no | no | no | everything else; `Radar-Green.html` |
| Shell Lock | no | no | no | no | everything else; `Shell-Lock.html` |
| Spectre Gunship | no | no | no | no | everything else; `Spectre-Gunship.html` |
| Starlens Circle Seek | no | no | no | no | everything else; `star-lens-seek.html` |
| Stone Yard Dock Master | no | no | no | no | everything else; `Stone-Yard-Dock-Master.html` |
| Tumble House | no | no | no | no | everything else; `Tumble-House.html` |
| Water Line | no | no | no | no | everything else; `Water-Line.html` |
| Biology and DNA | no | no | no | no | everything else; `biology-and-dna.html` |
| Chamber | no | no | no | no | everything else; `chamber.html` |
| Cymatics Plate | no | no | no | no | everything else; `cymatics-plate.html` |
| DNA and RNA | no | no | no | no | everything else; `dna-rna-explorer.html` |
| Element Lab | no | no | no | no | everything else; `element-lab.html` |
| Field Notes | no | no | no | no | everything else; `math-roadmap.html` |
| Infinity Explorer | no | no | no | no | everything else; `infinity-explorer.html` |
| Interference Lab | no | no | no | no | everything else; `interference-lab.html` |
| Lattice Field | no | no | no | no | everything else; `Lattice-Field.html`; asks for a manifest and sw.js that are not in the repo |
| Math Field | no | no | no | no | everything else; `math-field.html` |
| Number Field | no | no | no | no | everything else; `number-field.html` |
| Number Field — Volume | no | no | no | no | everything else; `numberfield-volume.html` |
| Slipstream | no | no | no | no | everything else; `slipstream.html` |
| Teleport as Reprojection | no | no | no | no | everything else; `teleport_projection.html` |
| White Hole | no | no | no | no | everything else; `entangle3d.html` |
| Bit Tape | no | no | no | no | everything else; `bit-tape.html` |
| Lattice Cipher Field | no | no | no | no | everything else; `Lattice-Cipher-Field.html` |
| Lattice Cipher Field Lite | no | no | no | no | everything else; `Lattice-Cipher-Field-Lite.html` |
| Lattice Cipher Field + Bit Tape | no | no | no | no | everything else; `Lattice-Cipher-Field-and-Bit-Tape.html` |
| Register | no | no | no | no | everything else; `register.html` |
| Flower Field | no | no | no | no | everything else; `Flower-Field.html` |
| Sound Levels 1 & 2 | no | no | no | no | everything else; `Sound-Levels-1-and-2.html` |
| Choice | no | no | no | no | everything else; `choice.html` |
| SOS Beacon | no | no | no | no | everything else; `sos-beacon.html` |
| Tech Support 101 | no | no | no | no | everything else; `tech-support-101.html` |
| World Frontline | no | no | no | no | everything else; `World-Frontline-Live-Theater.html` |
| Defect Bloom | no | no | no | no | everything else; `Defect-Bloom.html` |
| Dusk sky swivel | no | no | no | no | everything else; `Dusk-Sky-Swivel.html` |
| Lasers and Mirrors | no | no | no | no | everything else; `Lasers-and-Mirrors.html` |
| The Living Insect Cabinet | no | no | no | no | everything else; `Living-Insect-Cabinet.html` |
| MHD Pump Lab | no | no | no | no | everything else; `MHD-Pump-Lab.html` |
| Number Field — gravity | no | no | no | no | everything else; `Number-Field-Gravity.html` |
| AirDraw (Python) | no | no | no | no | everything else; `airdraw/` |
| Wand Cursor | no | no | no | no | everything else; `wand-cursor/` |
| Earth Scope map data scripts | no | no | no | no | everything else; `tools/earth-scope/`; 8 Python scripts |
| Windows desktop setup script | no | no | no | no | everything else; `windows-startup/desktop-setup.ps1`; PowerShell |
| 18 wheeler drop highway (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\18_x5f_wheeler_x5f_drop_x5f_highway.html`; not in the repo; tested where it sits |
| 72x72 multiples grid visualizer (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\72x72_multiples_grid_visualizer.html`; not in the repo; tested where it sits |
| infinite number grid (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\infinite_number_grid.html`; not in the repo; tested where it sits |
| level platformer prototype (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\level_platformer_prototype.html`; not in the repo; tested where it sits |
| mathematics roadmap v2 improved (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\mathematics_x5f_roadmap_x5f_v2_x5f_improved.html`; not in the repo; tested where it sits |
| mhd pump lab (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\mhd_x5f_pump_x5f_lab.html`; not in the repo; tested where it sits |
| multiplicative cubic node lattice (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\multiplicative_cubic_node_lattice.html`; not in the repo; tested where it sits |
| neon blaster overdrive (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\neon_x5f_blaster_x5f_overdrive.html`; not in the repo; tested where it sits |
| orbital node matrix (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\orbital-node-matrix.html`; not in the repo; tested where it sits |
| playable 3d rubik cube (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\playable_x5f_3d_x5f_rubik_x5f_cube.html`; not in the repo; tested where it sits |
| precise diff calculator (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\precise-diff-calculator.html`; not in the repo; tested where it sits |
| prime matrix 3d explorer (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\prime_matrix_3d_explorer.html`; not in the repo; tested where it sits |
| ring stack numerical rotator (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\ring_stack_numerical_rotator.html`; not in the repo; tested where it sits |
| voxel stack complete (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\voxel-stack-complete.html`; not in the repo; tested where it sits |
| voxel stack lab (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\voxel-stack-lab.html`; not in the repo; tested where it sits |
| Infinite Open World Basis (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\Infinite+Open+World+Basis`; not in the repo; tested where it sits; App.tsx and index.css, not a single HTML file |
| Infinite Topdown World (new build) | no | no | no | no | new builds, outside the repo (added by Lane 2026-12-22); `C:\Users\joshu\Documents\meta ai\Infinite+Topdown+World`; not in the repo; tested where it sits; App.tsx and index.css, not a single HTML file |
