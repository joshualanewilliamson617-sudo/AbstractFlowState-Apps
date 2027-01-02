# Where are you going?: change log

## 2027-01-01: first build (Lane's request)

- New page that holds Teleport as Reprojection, Number Field Volume, White Hole and SOS Beacon, each whole in its own frame, with a bottom menu.
- It opens on the Teleport animation with the words "Where are you going?", then opens a new Math tab with the math of that jump: direct movement, length of the set movement, and the point in each of Teleport's three parts (floor, lattice, joining lines).
- Built by `build/build.py` from `build/shell.html` and `build/bridge-teleport.js`. The four apps' own files are not changed.

## 2027-01-01, later: rebuilt after the Number Field Volume update

- Number Field Volume got a still object with the force on it and a larger space (see docs/fleet/history/numberfield-volume/CHANGELOG.md). This page was rebuilt to pick that up. Nothing else changed.

## 2027-01-01, later: rebuilt after the White Hole update

- White Hole got a Build mode (see docs/fleet/history/entangle3d/CHANGELOG.md). This page was rebuilt to pick that up. Nothing else changed.

## 2027-01-01, later: rebuilt for the Hide buttons and Radar Green

- White Hole and Number Field Volume have a clear Hide button on their controls. SOS Beacon has Radar Green, sideways. This page was rebuilt to pick those up. It is now about 1.2 MB, because SOS Beacon carries Radar Green.

## 2027-01-01, later: the Updates menu and the base line (Lane's request)

- **Added:** a lime green Updates button with indigo lettering in each of the four apps, inside this page only. Its menu lists the app's versions and opens the one you pick.
- **Added:** `versions/`: each app as it stood on 2027-01-01 is frozen as its base line. Updates are new files built on it, listed in `versions/versions.json`.
- The build now reads the apps from `versions/`, not from their live files. No app file was changed. Nothing was removed.

## 2027-01-01, later: Back button (Lane's request)

- **Added:** a Back button at the start of the bottom menu. It goes back one step through the tabs opened and is greyed out at the first step. Nothing was removed.

## 2027-01-01, later: SOS Beacon Update 1

- Added `versions/Sos/update-1.html` (SOS Beacon with the newer Radar Green) and its line in `versions.json`. `base.html` is unchanged.
- `build/shell.html`: the SOS Beacon frame is allowed the microphone and camera.
- Rebuilt. Size 2335398 bytes.

## 2027-01-02: SOS Beacon Update 2

- Added `versions/Sos/update-2.html` and its line in `versions.json`. `base.html` and `update-1.html` are unchanged.
- Rebuilt. Size 3413323 bytes.

## 2027-01-02, later: SOS Beacon Update 3

- Added `versions/Sos/update-3.html` and its line in `versions.json`. The older versions are unchanged.
- Rebuilt. Size 4492258 bytes.
