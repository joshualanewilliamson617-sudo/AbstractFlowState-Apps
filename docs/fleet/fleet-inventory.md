# Fleet inventory: every app Lane has

- **Written:** 2026-12-22 21:50 EST (full pass; replaces the 2026-12-20 list)
- **Listed from commit:** 239e3ae (main, 2026-12-20)
- **Looked through:** the whole `C:\Users\joshu\Documents\Lane1010011cc` folder (the repo, its three other worktrees and two loose files), plus docs/STATUS.md (read only).

## Counts

- **On the home page: 65** (64 web apps and AirDraw, which is a link to its code)
- **In the repo, not on the home page: 11** web apps
- **Desktop tools: 4** (AirDraw, Wand Cursor, the Earth Scope map data scripts, the Windows desktop setup script). AirDraw is also one of the 65, so it is counted once in the total.
- **In Lane1010011cc but not in the repo's main: 1** (Power & Signal, on its own branch)
- **Not in the repo yet: 63** (names only, from docs/STATUS.md)
- **Total in the repo: 79** (65 + 11 + 3 more desktop tools). **Total of everything: 143.**
- **Broken home page links: 0**

Money groups, repo apps only: Core 83 group 6, installable apps 3, paid tools 1, ask Lane 12, everything else 57 (55 apps and the 2 script tools added in this pass).

## How to read this

- **Size and last change** come from the files and from `git log -1` for that path. For a folder app they cover the whole folder.
- **Tour** means the app walks you through itself step by step, or has a guided tour. Plain "how to play" text is not counted. Each answer was checked again while reading the code for docs/fleet/app-descriptions.md.
- **Notes file** means a file that keeps the app's story. A README that only says how to install or use the app is not counted.
- **Ask Lane** means a tool people might pay for, but nothing in the code has a price or a payment step.
- **Money group order of work:** Core 83 group, then installable apps, then paid tools, then everything else.

## Broken home page links

None. Every one of the 65 entries in the SECTIONS list in index.html points to a file that exists, with matching upper and lower case. (Folder entries were checked against their index.html. The AirDraw entry is a GitHub link to `airdraw/airdraw.py`, which exists.)

## a) On the home page

| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| Burn-Out | Installable apps (add to home screen) | `burn-out-pwa/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/burn-out-pwa/index.html | folder app | 542 KB folder, 13 files (77 KB index.html) | 2026-12-01 | no (README only: burn-out-pwa/README.md) | no | installable app |
| Oil Wheel | Installable apps (add to home screen) | `oil-wheel-pwa/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/oil-wheel-pwa/index.html | folder app | 193 KB folder, 10 files (34 KB index.html) | 2026-11-22 | no (README only: oil-wheel-pwa/README.md) | no | installable app |
| Star Atlas | Installable apps (add to home screen) | `star-atlas-pwa/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/star-atlas-pwa/index.html | folder app | 853 KB folder, 10 files (742 KB index.html) | 2026-11-22 | no (README and HOW-TO-USE only, in star-atlas-pwa/) | yes | installable app |
| 3D Anatomy | Big projects | `3D-Anatomy/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/3D-Anatomy/index.html | folder app | 54.2 MB folder, 647 files (1.0 MB index.html) | 2026-12-15 | yes: 3D-Anatomy/3d-anatomy-notes.md | yes (first-run tutorial, plus body tours) | everything else |
| Earth Scope | Big projects | `Earth-Scope/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Earth-Scope/index.html | folder app | 237.8 MB folder, 386 files (23.2 MB index.html) | 2027-01-02 | yes: Earth-Scope/earth-scope-notes.md (and CHANGELOG.md) | yes (12-step tutorial, plus volcano tour) | everything else |
| Soul System | Big projects | `Soul-System/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Soul-System/index.html | folder app | 5.4 MB folder, 13 files (800 KB index.html) | 2026-12-09 | no | yes (Grand tour) | everything else |
| The Root Field · Ant Colony | Big projects | `root-field-colony/root-field-colony-latest.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/root-field-colony/root-field-colony-latest.html | single file (in a folder) | 815 KB | 2026-11-22 | yes: root-field-colony/README.txt (version list) | no | everything else |
| Prism Byte | Games | `Apex-Prism.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Apex-Prism.html | single file | 111 KB | 2026-12-17 | yes: apex-prism/CHANGELOG.md | no | Core 83 group |
| Burn-Out | Games | `Burn-Out.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Burn-Out.html | single file | 75 KB | 2026-12-01 | no | no | everything else |
| Byte Pyramid | Games | `Byte-Pyramid.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Byte-Pyramid.html | single file | 56 KB | 2026-11-22 | no | no | everything else |
| Dead Block AR | Games | `Dead-Block-AR.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Dead-Block-AR.html | single file | 176 KB | 2026-11-25 | no | no | everything else |
| Dirt Derby 5 | Games | `Dirt-Derby.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Dirt-Derby.html | single file | 1024 KB | 2026-12-14 | no | no | everything else |
| Draft Line Racer | Games | `Draft-Line-Racer.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Draft-Line-Racer.html | single file | 156 KB | 2026-11-28 | no | no | everything else |
| Fighter Jet Cockpit | Games | `fighter-jet-cockpit.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/fighter-jet-cockpit.html | single file | 91 KB | 2026-11-22 | no | no | everything else |
| Geometry Battle | Games | `Geometry-Battle.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Geometry-Battle.html | single file | 176 KB | 2026-11-22 | no | no | everything else |
| Gift Box Unblocker | Games | `Gift-Box-Unblocker.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Gift-Box-Unblocker.html | single file | 93 KB | 2026-11-22 | no | no | ask Lane |
| Lasers and Mirrors 2 | Games | `Lasers-and-Mirrors-2.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lasers-and-Mirrors-2.html | single file | 482 KB | 2026-12-13 | no | yes (tutorial levels) | everything else |
| Longbow Sortie | Games | `Longbow-Sortie.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Longbow-Sortie.html | single file | 126 KB | 2026-11-22 | no | no | everything else |
| Oil Wheel | Games | `oil-wheel.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/oil-wheel.html | single file | 31 KB | 2026-11-22 | no | no | everything else |
| Radar Green | Games | `Radar-Green.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Radar-Green.html | single file | 992 KB | 2027-01-02 | yes | yes | everything else |
| Shell Lock | Games | `Shell-Lock.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Shell-Lock.html | single file | 22 KB | 2026-11-22 | no | no | everything else |
| Spectre Gunship | Games | `Spectre-Gunship.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Spectre-Gunship.html | single file | 127 KB | 2026-11-22 | no | no | everything else |
| Starlens Circle Seek | Games | `star-lens-seek.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/star-lens-seek.html | single file | 97 KB | 2026-11-22 | no | no | everything else |
| Stone Yard Dock Master | Games | `Stone-Yard-Dock-Master.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Stone-Yard-Dock-Master.html | single file | 54 KB | 2026-11-22 | no | no | everything else |
| Tumble House | Games | `Tumble-House.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Tumble-House.html | single file | 39 KB | 2026-11-22 | no | no | everything else |
| Vextrix Nexus | Games | `Vextrix-Nexus.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Vextrix-Nexus.html | single file | 207 KB | 2026-11-22 | no | no | ask Lane |
| Water Line | Games | `Water-Line.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Water-Line.html | single file | 20 KB | 2026-11-22 | no | no | everything else |
| Biology and DNA | Science & math | `biology-and-dna.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/biology-and-dna.html | single file | 1.2 MB | 2026-12-14 | no | no | everything else |
| Biology and DNA 2 | Science & math | `biology-and-dna-2.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/biology-and-dna-2.html | single file | 1.7 MB | 2026-12-26 | yes | no | everything else |
| Chamber | Science & math | `chamber.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/chamber.html | single file | 184 KB | 2026-11-22 | no | yes | everything else |
| Cymatics Plate | Science & math | `cymatics-plate.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/cymatics-plate.html | single file | 39 KB | 2026-11-22 | no | no ("Tour every resonance" plays the plate, it does not teach the app) | everything else |
| DNA and RNA | Science & math | `dna-rna-explorer.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/dna-rna-explorer.html | single file | 59 KB | 2026-11-22 | no | no | everything else |
| Electricity Guide | Science & math | `electricity-guide/index.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/electricity-guide/ | single file | 72 KB | 2026-12-27 | yes | no | everything else |
| Element Lab | Science & math | `element-lab.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/element-lab.html | single file | 121 KB | 2026-11-22 | no | no | everything else |
| Field Notes | Science & math | `math-roadmap.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/math-roadmap.html | single file | 98 KB | 2026-11-22 | no | no | everything else |
| Infinity Explorer | Science & math | `infinity-explorer.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/infinity-explorer.html | single file | 258 KB | 2026-11-22 | no | yes | everything else |
| Interference Lab | Science & math | `interference-lab.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/interference-lab.html | single file | 158 KB | 2027-01-02 | yes: interference-lab-notes.md | yes | everything else |
| Lattice Field | Science & math | `Lattice-Field.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lattice-Field.html | single file | 2.2 MB | 2026-12-13 | no | yes | everything else |
| Math Pro (was Math Roadmap + Field Notes) | Science & math | `Math-Roadmap-Field-Notes.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Math-Roadmap-Field-Notes.html | single file (built by docs/fleet/history/math-roadmap-field-notes/build/build.py) | 2.7 MB | 2026-12-31 | yes | no | everything else |
| Math Field | Science & math | `math-field.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/math-field.html | single file | 1.6 MB | 2026-12-31 | yes, math-field-notes.md | no | everything else |
| Number Field | Science & math | `number-field.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/number-field.html | single file | 244 KB | 2027-01-01 | yes, number-field-notes.md | yes (tour and tutorial) | everything else |
| Number Field — Volume | Science & math | `numberfield-volume.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/numberfield-volume.html | single file | 91 KB | 2027-01-01 | yes, numberfield-volume-notes.md | no | everything else |
| Slipstream | Science & math | `slipstream.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/slipstream.html | single file | 69 KB | 2026-11-22 | no | no | everything else |
| Teleport as Reprojection | Science & math | `teleport_projection.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/teleport_projection.html | single file | 13 KB | 2026-11-22 | no | no | everything else |
| Where are you going? | Science & math | `where-are-you-going.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/where-are-you-going.html | single file (built by docs/fleet/history/where-are-you-going/build/build.py) | 1230 KB | 2027-01-01 | yes, where-are-you-going-notes.md | no | everything else |
| White Hole | Science & math | `entangle3d.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/entangle3d.html | single file | 56 KB | 2027-01-01 | yes, entangle3d-notes.md | no | everything else |
| Bit Tape | Codes & ciphers | `bit-tape.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/bit-tape.html | single file | 22 KB | 2026-11-22 | no | no | everything else |
| Lattice Cipher Field | Codes & ciphers | `Lattice-Cipher-Field.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lattice-Cipher-Field.html | single file | 687 KB | 2026-11-22 | no | no | everything else |
| Lattice Cipher Field Lite | Codes & ciphers | `Lattice-Cipher-Field-Lite.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lattice-Cipher-Field-Lite.html | single file | 98 KB | 2026-11-22 | no | no | everything else |
| Lattice Cipher Field + Bit Tape | Codes & ciphers | `Lattice-Cipher-Field-and-Bit-Tape.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lattice-Cipher-Field-and-Bit-Tape.html | single file | 1.0 MB | 2026-11-22 | no | no | everything else |
| Lattice Cypher Field | Codes & ciphers | `Lattice-Cypher-Field.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lattice-Cypher-Field.html | single file | 1.2 MB | 2026-12-27 | yes | no | everything else |
| Register | Codes & ciphers | `register.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/register.html | single file | 103 KB | 2027-01-02 | yes | yes | everything else |
| Canvas Drop | Art, sound & creative | `canvas-drop.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/canvas-drop.html | single file | 122 KB | 2026-12-14 | no | no | ask Lane |
| Flower Field | Art, sound & creative | `Flower-Field.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Flower-Field.html | single file | 28 KB | 2026-11-22 | no | no | everything else |
| Lapse 369 | Art, sound & creative | `lapse-369.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/lapse-369.html | single file | 56 KB | 2026-12-14 | no | no | ask Lane |
| Paint Lapse | Art, sound & creative | `paint-lapse.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/paint-lapse.html | single file | 124 KB | 2026-11-22 | no | no | ask Lane |
| Photo Bench | Art, sound & creative | `Photo-bench.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Photo-bench.html | single file | 486 KB | 2026-11-22 | no | no | ask Lane |
| Sound Levels 1 & 2 | Art, sound & creative | `Sound-Levels-1-and-2.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Sound-Levels-1-and-2.html | single file | 41 KB | 2026-11-22 | no | yes (starter tutorial) | everything else |
| Analyzer | Tools | `Analyzer.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Analyzer.html | single file | 176 KB | 2026-11-22 | no | yes (called Tutorial) | ask Lane |
| Choice | Tools | `choice.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/choice.html | single file | 84 KB | 2026-12-14 | no | no | everything else |
| CP3 | Tools | `CP3.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/CP3.html | single file | 452 KB | 2026-12-14 | no | no ("Walkthrough" there is a video maker) | ask Lane |
| Core 83 | Tools | `Core-83.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Core-83.html | single file | 1.2 MB | 2027-01-02 | yes: docs/fleet/history/core-83/CHANGELOG.md | no | Core 83 group |
| Deal Time | Tools | `deal-time.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/deal-time.html | single file | 145 KB | 2026-12-14 | no | no | ask Lane |
| Exact Ledger | Tools | `Exact-Ledger.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Exact-Ledger.html | single file | 68 KB | 2026-11-22 | no | no | ask Lane |
| File Organizer | Tools | `Local-File-Organizer.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Local-File-Organizer.html | single file | 75 KB | 2026-11-22 | no | no | ask Lane |
| Idea Verdict | Tools | `Idea-Verdict.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Idea-Verdict.html | single file | 25 KB | 2026-11-22 | no | no | paid tool |
| SOS Beacon | Tools | `sos-beacon.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/sos-beacon.html | single file | 1006 KB | 2027-01-01 | yes, sos-beacon-notes.md | no | everything else |
| Tech Support 101 | Tools | `tech-support-101.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tech-support-101.html | single file | 68 KB | 2026-12-14 | no | no | everything else |
| World Frontline | Tools | `World-Frontline-Live-Theater.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/World-Frontline-Live-Theater.html | single file | 174 KB | 2026-11-22 | no | no | everything else |
| AirDraw (Python) | Computer only | `airdraw/` |  | folder app (Python; start file airdraw/airdraw.py) | 472 KB folder, 22 files | 2026-12-14 | no (airdraw/FEATURES.md and TESTING.md only) | no | everything else |

## b) In the repo, not on the home page

| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| Apex Prism (solo copy) | Games (not on home page) | `Apex-Prism-solo.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Apex-Prism-solo.html | single file | 54 KB | 2026-12-17 | no | no | Core 83 group |
| Core 83 Vitals | Tools (not on home page) | `Core-83-Vitals.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Core-83-Vitals.html | single file | 28 KB | 2026-12-13 | no | no | Core 83 group |
| Defect Bloom | Art, sound & creative (not on home page) | `Defect-Bloom.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Defect-Bloom.html | single file | 17 KB | 2026-12-13 | no | no | everything else |
| Dusk sky swivel | Science & math (not on home page) | `Dusk-Sky-Swivel.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Dusk-Sky-Swivel.html | single file | 440 KB | 2026-12-13 | no | no | everything else |
| Lasers and Mirrors | Games (not on home page) | `Lasers-and-Mirrors.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Lasers-and-Mirrors.html | single file | 316 KB | 2026-12-13 | no | yes (tutorial levels) | everything else |
| The Living Insect Cabinet | Science & math (not on home page) | `Living-Insect-Cabinet.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Living-Insect-Cabinet.html | single file | 38 KB | 2026-12-13 | no | no | everything else |
| MHD Pump Lab | Science & math (not on home page) | `MHD-Pump-Lab.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/MHD-Pump-Lab.html | single file | 56 KB | 2026-12-13 | no | no | everything else |
| Number Field — gravity | Science & math (not on home page) | `Number-Field-Gravity.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Number-Field-Gravity.html | single file | 51 KB | 2026-12-13 | no | no | everything else |
| Print Prep | Tools (not on home page) | `Print-Prep.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Print-Prep.html | single file | 24 KB | 2026-12-13 | no | no | ask Lane |
| Prism Byte (the copy Core 83 opens) | Games (not on home page) | `apex-prism/index.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/apex-prism/index.html | single file (in a folder) | 111 KB | 2026-12-17 | yes: apex-prism/CHANGELOG.md | no | Core 83 group |
| Core 43 | Tools (not on home page) | `core-43/` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/core-43/index.html | folder app | 2.9 MB folder, 182 files (3 KB index.html) | 2027-01-02 | yes: core-43/PROGRESS.md (and PLAN.md, SPEC.md, SERVICES.md) | no | Core 83 group |

## c) Desktop tools

| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| AirDraw (Python) | Computer only (on the home page as a link to its code) | `airdraw/` |  | folder app (Python; start file airdraw/airdraw.py) | 472 KB folder, 22 files | 2026-12-14 | no (airdraw/FEATURES.md and TESTING.md only) | no | everything else |
| Wand Cursor | Computer only | `wand-cursor/` |  | folder app (Python) | 82 KB folder, 12 files | 2026-11-26 | yes: wand-cursor/wand-cursor-notes.md | no | everything else |
| Earth Scope map data scripts (8 Python scripts) | Build tools for Earth Scope | `tools/earth-scope/` |  | folder of scripts (Python) | 35 KB folder, 8 files | 2026-12-19 | no (docs/earth-scope-plan.md covers the build) | no | everything else |
| Windows desktop setup script | Laptop setup (PowerShell, not Python) | `windows-startup/desktop-setup.ps1` |  | single file (PowerShell) | 4 KB | 2026-12-14 | no | no | everything else |

`data_analyzer.py` is named in Lane's job list as an example. No file with that name is in the repo or anywhere in Lane1010011cc.

## d) In Lane1010011cc but not in the repo

Nothing here was moved or copied in.

| Name | Full path | What it is |
|---|---|---|
| Power & Signal | `C:\Users\joshu\Documents\Lane1010011cc\AbstractFlowState-Apps-power-signal\power-and-signal.html` | A single-file web app. It is committed on the branch `claude-code/power-and-signal` (2026-12-16) in its own worktree folder. It is not on main and not on GitHub. See docs/fleet/branch-report.md. |

Also in Lane1010011cc, and not apps:

- `AbstractFlowState-Apps-apex-prism\` : worktree of branch `apex-prism-byte-pyramid-merge`. Every app file in it is also on main.
- `AbstractFlowState-Apps-sync-setup\` : worktree of branch `sync-setup`. Every app file in it is also on main. It has uncommitted edits to CLAUDE.md and CLAUDE-SYNC.md and one new file, docs/research/README.md (left alone).
- `COMPARE-DIFFS-2026-12-14.diff` and `COMPARE-TABLE-2026-12-14.md` : the compare files from the 2026-12-14 status check.

## e) Not in the repo yet

Names only, from docs/STATUS.md (written 2026-12-14, not changed since). Copies of the same app are listed once. Older copies of apps that are already in the repo are left out. The builds STATUS.md called artifact-only (Math Field, Lapse 369, Biology and DNA, Tech Support 101, Choice, Deal Time, Dirt Derby 5, Core 43) are all in the repo now.

- 72x72 Multiples Grid Visualizer
- A-F Harmonic Humming Cipher Reader
- Anthologia Botanica Flower Gallery
- AVOID — Particle Bounce
- Bounce Lab Beta Blast
- BUY DESIGN — AI Apparel Studio
- cell phone fighter
- Context-Aware AEAD Vault
- COSMIC OCEAN // Violent Living Sea
- Cosmic Visions Gallery
- Cosmology Gallery
- Decalogue Prospection Gallery
- Earth Myth Gallery
- Earthbound Pantheon Gallery
- Energy Reconnection Sequence
- Ethereal Pantheon — A Vertical Scroll Gallery
- Fundamental Forms V2 High Fidelity
- Gaussian Atlas
- Geometric Archive
- Geometric Studies Archive
- GEOMETRIC STUDIES — SERIES I
- Geometry Gallery
- Grid Cipher Optical Synthesizer Reader
- Heartwell Trading Co. — Lake Hartwell, SC
- i forgot thaugh
- Infinite Number Grid
- Ink Studies Geometry Gesture
- Latin Puzzle Maker
- Manifold Codex
- Mathematical Platonism Gallery
- Me-Óð Áns-Ki — The Codex of Sky, Earth, and Eternal Need
- Monochrome Gallery
- Monochrome Studies Gallery Document
- Multiplicative Cubic Node Lattice
- NEON BLASTER: OVERDRIVE
- Observer Atlas Gallery
- Orbital Node Matrix
- Particle Bounce — Three Modes
- Philosophical Gallery
- Physics Gallery
- Physics Visions
- PI-33 v2 — second mutation
- Precise Diff Calculator
- Quantum Cosmos Teaching Atlas
- Quantum Cosmos V3
- Quantum Gallery
- Quantum Geometry Gallery
- Quantum Multiverse Gallery
- Quantum Visions Gallery
- reverse trivia what doesnt ai know about trivia
- Ring Stack Numerical Rotator
- Signature Line Black White
- Sky City Gallery
- Star Atlas phone app (React Native)
- star thoughts
- Strict Black-Register Cipher Reader
- Structure Of Reality Gallery
- The Full Scope of Causality
- Timeless Platonic Realms
- Visual Grounding Result
- VOXEL_STACK_LAB
- Wavebench — beginner audio lab
- wealth mindset worksheet

Named in STATUS.md but not counted, because they look like saved web pages or documents and not Lane's apps: Playing Halo: Combat Evolved (browser port), Live Chat Widget, Portfolio, a saved Claude chat page, Choice: recovery research, Choice: Spartanburg outreach list.

## f) New builds from Documents\meta ai (added 2026-12-23)

- Lane asked for these on 2026-12-23. They were copied in from `C:\Users\joshu\Documents\meta ai` (saved there 2026-12-14). Those files stay untouched.
- **17 builds: 15 single HTML files and 2 source-code folders.** They are not on the home page (Lane has not asked for home page buttons).
- Each HTML build keeps its untouched original in `docs/fleet/history/meta-ai-<name>/original/` and its change log beside it.
- The 2 source folders cannot run as a page: each is an `App.tsx` that has to be built first, and this laptop has no build tool. They have no live link.
- **2027-01-02:** both now also have a page built from that source: Infinite World (overhead) and Infinite World (first and third person), in the table below and on the home page.
- This brings the repo to 96 and everything to 160.

| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group |
|---|---|---|---|---|---|---|---|---|---|
| 18 Wheeler Drop Highway | New build (Meta AI) | meta-ai/18-wheeler-drop-highway.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/18-wheeler-drop-highway.html | Single file | 187 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-18-wheeler-drop-highway/CHANGELOG.md | no | everything else |
| 72X72 Multiples Grid Visualizer | New build (Meta AI) | meta-ai/72x72-multiples-grid-visualizer.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/72x72-multiples-grid-visualizer.html | Single file | 178 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-72x72-multiples-grid-visualizer/CHANGELOG.md | no | everything else |
| Bounce Lab Beta Blast | New build (Meta AI), added 2026-12-24 | meta-ai/bounce-lab-beta-blast.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/bounce-lab-beta-blast.html | Single file | 185 KB | 2026-12-24 | yes, docs/fleet/history/meta-ai-bounce-lab-beta-blast/CHANGELOG.md | no | everything else |
| Infinite Number Grid | New build (Meta AI) | meta-ai/infinite-number-grid.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/infinite-number-grid.html | Single file | 167 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-infinite-number-grid/CHANGELOG.md | no | everything else |
| Level Platformer Prototype | New build (Meta AI) | meta-ai/level-platformer-prototype.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/level-platformer-prototype.html | Single file | 169 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-level-platformer-prototype/CHANGELOG.md | no | everything else |
| Mathematics Roadmap V2 Improved | New build (Meta AI) | meta-ai/mathematics-roadmap-v2-improved.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/mathematics-roadmap-v2-improved.html | Single file | 959 KB | 2026-12-31 | yes, meta-ai/mathematics-roadmap-v2-improved-notes.md | no | everything else |
| Mhd Pump Lab | New build (Meta AI) | meta-ai/mhd-pump-lab.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/mhd-pump-lab.html | Single file | 177 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-mhd-pump-lab/CHANGELOG.md | no | everything else |
| Multiplicative Cubic Node Lattice | New build (Meta AI) | meta-ai/multiplicative-cubic-node-lattice.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/multiplicative-cubic-node-lattice.html | Single file | 682 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-multiplicative-cubic-node-lattice/CHANGELOG.md | no | everything else |
| Neon Blaster Overdrive | New build (Meta AI) | meta-ai/neon-blaster-overdrive.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/neon-blaster-overdrive.html | Single file | 32 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-neon-blaster-overdrive/CHANGELOG.md | no | everything else |
| Orbital Node Matrix | New build (Meta AI) | meta-ai/orbital-node-matrix.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/orbital-node-matrix.html | Single file | 1031 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-orbital-node-matrix/CHANGELOG.md | no | everything else |
| Playable 3D Rubik Cube | New build (Meta AI) | meta-ai/playable-3d-rubik-cube.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/playable-3d-rubik-cube.html | Single file | 195 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-playable-3d-rubik-cube/CHANGELOG.md | no | everything else |
| Precise Diff Calculator | New build (Meta AI) | meta-ai/precise-diff-calculator.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/precise-diff-calculator.html | Single file | 180 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-precise-diff-calculator/CHANGELOG.md | no | everything else |
| Prime Matrix 3D Explorer | New build (Meta AI) | meta-ai/prime-matrix-3d-explorer.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/prime-matrix-3d-explorer.html | Single file | 49 KB | 2026-12-31 | yes, docs/fleet/history/meta-ai-prime-matrix-3d-explorer/CHANGELOG.md | no | everything else |
| Ring Stack Numerical Rotator | New build (Meta AI) | meta-ai/ring-stack-numerical-rotator.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/ring-stack-numerical-rotator.html | Single file | 207 KB | 2026-12-26 | yes, docs/fleet/history/meta-ai-ring-stack-numerical-rotator/CHANGELOG.md | meta-ai/ring-stack-numerical-rotator-notes.md | everything else |
| Infinite World (first and third person) | New build (Meta AI), added 2027-01-02 | meta-ai/infinite-world-first-third-person.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/infinite-world-first-third-person.html | Single file | 187 KB | 2027-01-02 | yes, meta-ai/infinite-world-first-third-person-notes.md | no | everything else |
| Infinite Open World Basis | New build (Meta AI), source code only | meta-ai/source-infinite-open-world-basis/ |  | Folder (App.tsx and index.css) | 43 KB | 2026-12-23 | no | no | everything else |
| Infinite World (overhead) | New build (Meta AI), added 2027-01-02 | meta-ai/infinite-world-overhead.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/infinite-world-overhead.html | Single file | 179 KB | 2027-01-02 | yes, meta-ai/infinite-world-overhead-notes.md | no | everything else |
| Infinite Topdown World | New build (Meta AI), source code only | meta-ai/source-infinite-topdown-world/ |  | Folder (App.tsx and index.css) | 31 KB | 2026-12-23 | no | no | everything else |
| Voxel Stack Complete | New build (Meta AI) | meta-ai/voxel-stack-complete.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/voxel-stack-complete.html | Single file | 34 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-voxel-stack-complete/CHANGELOG.md | no | everything else |
| Voxel Stack Lab | New build (Meta AI) | meta-ai/voxel-stack-lab.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/voxel-stack-lab.html | Single file | 703 KB | 2026-12-23 | yes, docs/fleet/history/meta-ai-voxel-stack-lab/CHANGELOG.md | no | everything else |

## g) Learning apps, built in Claude chat (added 2026-12-24)

- Lane asked for these on 2026-12-24. They were copied in from `C:\Users\joshu\Documents\learning apps`. Those files stay untouched.
- **12 apps, each a single HTML file.** All 12 are on the home page in the "Learning apps" section.
- Each keeps its untouched original in `docs/fleet/history/learning-apps-<name>/original/` and its change log beside it. Every working copy is byte for byte the same as its original: nothing has been fixed yet.
- Each has a notes file beside it, `learning-apps/<name>-notes.md`, with its sections, what it loads from the internet and a read-only code check (2026-12-24).
- **Power and Signal** is Lane's Dec 22 chat build. The older copy on the branch `claude-code/power-and-signal` (section d) was left alone and not compared.
- The counts at the top of this file were not redone. These 12 are extra to them.
- Also added to the home page on 2026-12-24: an "Information" section linking Lane's 4 research files in `docs/research/` (documents, not apps).

| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file | Tour | Money group | Code check |
|---|---|---|---|---|---|---|---|---|---|---|
| 3D Lab Works | Learning app (Claude chat) | learning-apps/3d-lab-works.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/3d-lab-works.html | Single file | 133 KB | 2026-12-22 | yes, learning-apps/3d-lab-works-notes.md | yes (step-by-step tour of the controls and equipment) | everything else | clean |
| Bio Lab | Learning app (Claude chat) | learning-apps/bio-lab.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/bio-lab.html | Single file | 93 KB | 2026-12-22 | yes, learning-apps/bio-lab-notes.md | no | everything else | minor problems |
| 3D Bio Cell (was "Bio Lab + 3D Lab Works") | Learning app (merged page) | `Bio-Lab-3D-Lab-Works.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Bio-Lab-3D-Lab-Works.html | single file (built by docs/fleet/history/bio-lab-3d-lab-works/build/build.py) | 246 KB | 2026-12-31 | yes, Bio-Lab-3D-Lab-Works-notes.md | no (3D Lab Works keeps its own tour) | everything else | clean |
| 3D Node Matrix | Meta AI builds (merged page) | `3D-Node-Matrix.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/3D-Node-Matrix.html | single file (built by docs/fleet/history/3d-node-matrix/build/build.py) | 1.9 MB | 2027-01-01 | yes, 3D-Node-Matrix-notes.md | no (it has a load screen) | everything else | clean |
| Chain Pop | Game (node game) | `node-games/chain-pop.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/chain-pop.html | single file | 16 KB | 2027-01-01 | yes, node-games/chain-pop-notes.md | no (it has a Help panel) | everything else | clean |
| Link the Nodes | Game (node game) | `node-games/link-the-nodes.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/link-the-nodes.html | single file | 16 KB | 2027-01-01 | yes, node-games/link-the-nodes-notes.md | no (it has a Help panel) | everything else | clean |
| Number Pop | Game (node game) | `node-games/number-pop.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/number-pop.html | single file | 19 KB | 2027-01-01 | yes, node-games/number-pop-notes.md | no (it has a Help panel) | everything else | clean |
| Build the Shape | Game (node game) | `node-games/build-the-shape.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/build-the-shape.html | single file | 19 KB | 2027-01-01 | yes, node-games/build-the-shape-notes.md | no (it has a Help panel) | everything else | clean |
| Prism Pop-Up | Node system (mathematics, not a game) | `node-games/prism-pop-up.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/prism-pop-up.html | single file | 28 KB | 2027-01-01 | yes, node-games/prism-pop-up-notes.md | no (it has a Help panel) | everything else | clean |
| Line Link | Node system (mathematics, not a game) | `node-games/acute-line-nodes.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/acute-line-nodes.html | single file | 28 KB | 2027-01-01 | yes, node-games/acute-line-nodes-notes.md | no (it has a Help panel) | everything else | clean |
| Compass Step | Node system (mathematics, not a game) | `node-games/compass-walker.html` | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/compass-walker.html | single file | 27 KB | 2027-01-01 | yes, node-games/compass-walker-notes.md | no (it has a Help panel) | everything else | clean |
| Chemistry knowledge map | Learning app (Claude chat) | learning-apps/chemistry-knowledge-map.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/chemistry-knowledge-map.html | Single file | 40 KB | 2026-12-22 | yes, learning-apps/chemistry-knowledge-map-notes.md | no | everything else | minor problems |
| Chips & Robotics Study: Foundations | Learning app (Claude chat) | learning-apps/chips-robotics-foundations.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/chips-robotics-foundations.html | Single file | 187 KB | 2026-12-31 | yes, learning-apps/chips-robotics-foundations-notes.md | no | everything else | minor problems |
| Electronics History | Learning app (Claude chat) | learning-apps/electronics-history.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/electronics-history.html | Single file | 83 KB | 2026-12-22 | yes, learning-apps/electronics-history-notes.md | no | everything else | minor problems |
| Human Genetics Course | Learning app (Claude chat) | learning-apps/human-genetics-course.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/human-genetics-course.html | Single file | 353 KB | 2026-12-22 | yes, learning-apps/human-genetics-course-notes.md | no | everything else | minor problems |
| Info Cell | Learning app (Claude chat) | learning-apps/info-cell.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/info-cell.html | Single file | 160 KB | 2026-12-22 | yes, learning-apps/info-cell-notes.md | no | everything else | minor problems |
| Physics | Learning app (Claude chat) | learning-apps/physics.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/physics.html | Single file | 84 KB | 2026-12-22 | yes, learning-apps/physics-notes.md | no | everything else | minor problems |
| Physics (lab on scales) | Learning app (Claude chat) | learning-apps/physics-lab-on-scales.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/physics-lab-on-scales.html | Single file | 170 KB | 2026-12-22 | yes, learning-apps/physics-lab-on-scales-notes.md | no | everything else | minor problems |
| Power and Signal | Tools (Claude chat) | tools/power-and-signal.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/power-and-signal.html | Single file | 194 KB | 2026-12-31 | yes, tools/power-and-signal-notes.md | no | everything else | minor problems |
| Resources Globe | Learning app (Claude chat) | learning-apps/resources-globe.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/resources-globe.html | Single file | 492 KB | 2026-12-22 | yes, learning-apps/resources-globe-notes.md | no | everything else | minor problems |
| Science lab | Learning app (Claude chat) | learning-apps/science-lab.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/science-lab.html | Single file | 58 KB | 2026-12-22 | yes, learning-apps/science-lab-notes.md | no | everything else | minor problems |

## h) Nine apps from Claude chat (added 2026-12-31)

- Lane asked for these on 2026-12-31 ("just push from here"). Each is byte for byte his page in Claude chat. Nothing was fixed.
- Home page sections are the ones Lane picked: Cube center lines and Ladder count in Tools, the four phones in Games. The two Microscope Labs and Business, Marketing and Sales 101 went in Learning apps (Lane did not name a section for them).
- The four phone apps chat with Claude only inside Claude; on GitHub that chat says Claude can't be reached. Everything else in them works.

| Name | Category | Path | Live link | Single file or folder | File size | Last change | Notes file |
|---|---|---|---|---|---|---|---|
| Ladder count | Tools (Claude chat) | tools/ladder-count.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/ladder-count.html | Single file | 11 KB | 2026-12-31 | yes, tools/ladder-count-notes.md |
| Cube center lines | Tools (Claude chat) | tools/cube-center-lines.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/cube-center-lines.html | Single file | 75 KB | 2026-12-31 | yes, tools/cube-center-lines-notes.md |
| Cube center lines (merged) | Tools, Merge projects (Claude Duet) | tools/cube-center-lines-merged.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/cube-center-lines-merged.html | Single file | 424 KB | 2027-01-02 | yes, tools/cube-center-lines-merged-notes.md |
| Samsung SGH-800 | Games (Claude chat) | samsung-sgh-800.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/samsung-sgh-800.html | Single file | 117 KB | 2026-12-31 | yes, samsung-sgh-800-notes.md |
| Nokia 6111 | Tools (Claude chat) | tools/nokia-6111.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/nokia-6111.html | Single file | 117 KB | 2026-12-31 | yes, tools/nokia-6111-notes.md |
| iPhone 5S | Games (Claude chat) | iphone-5s.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/iphone-5s.html | Single file | 116 KB | 2026-12-31 | yes, iphone-5s-notes.md |
| Old School Phone Layouts | Games (Claude chat) | old-school-phones.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/old-school-phones.html | Single file | 117 KB | 2026-12-31 | yes, old-school-phones-notes.md |
| Business, Marketing and Sales 101 | Learning apps (Claude chat) | learning-apps/business-marketing-sales-101.html | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/business-marketing-sales-101.html | Single file | 163 KB | 2026-12-31 | yes, learning-apps/business-marketing-sales-101-notes.md |
| Microscope Lab | Learning apps (Claude chat) | learning-apps/microscope-lab/ | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/microscope-lab/ | Folder | 10745 KB | 2026-12-31 | yes, learning-apps/microscope-lab-notes.md |
| Microscope Lab 2 | Learning apps (Claude chat) | learning-apps/microscope-lab-2/ | https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/microscope-lab-2/ | Folder | 18810 KB | 2026-12-31 | yes, learning-apps/microscope-lab-2-notes.md |

## Not sure about, for Lane

- **Ask Lane, paid tool or not (12):** Gift Box Unblocker, Vextrix Nexus, Canvas Drop, Lapse 369, Paint Lapse, Photo Bench, Analyzer, CP3, Deal Time, Exact Ledger, File Organizer, Print Prep.
- **Idea Verdict** is marked paid because it shows a price, but unlocking is free right now (see its description).
- **Core 43** has a manifest and a service worker, so it could also count as installable. It stays in the Core 83 group, which comes first anyway.
- **Lattice Field** asks for `manifest.webmanifest` and `sw.js` next to it, and neither file is in the repo. It is not counted as installable.
- **Prism Byte is in the repo twice:** `Apex-Prism.html` (home page) and `apex-prism/index.html` (the one Core 83 opens). The two files are byte-for-byte the same today. Any fix must go in both.
- **Burn-Out and Oil Wheel** each have two versions, a plain page and an installable one. Each is its own row.

## In the repo but not apps

Backups (13 old Root Field versions, `Earth-Scope/originals/`, `apex-prism/originals/`), Core 43's inner pages (`core-43/frame.html`, `core-43/preview/looks.html`), `spartanburg-ai-sites-research/`, `docs/`, `lag-list.md` and `index.html` (the home page itself).
