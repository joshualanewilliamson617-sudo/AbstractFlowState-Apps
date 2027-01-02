# SOS Beacon: notes

- **File:** `sos-beacon.html` (1030298 bytes)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/sos-beacon.html
- **Home page:** Tools. It is also a tab in "Where are you going?" (`where-are-you-going.html`).
- **History:** `docs/fleet/history/sos-beacon/`. `before-2027-01-01.html` is the page before the update below.

## What it is

A signal tool. It sends an opening, your message and your coordinates as tones and flashes, and plays text as binary.
It is not an emergency service.

## Added 2027-01-01 (Lane's request): Radar Green, sideways

- At the bottom of the page: **Turn phone sideways: Radar Green**.
- It opens Radar Green across the long side of the screen, inside SOS Beacon.
- **Back to SOS Beacon** closes it.
- Radar Green shows live aircraft, so it needs the internet.

## How the turn works

- The page asks the phone to go full screen and lock the screen sideways. Android phones allow that.
- Where the phone does not allow it (iPhone), the radar picture itself is turned by a quarter turn, so you hold the phone sideways to read it.
- If the screen is already wide, nothing is turned.

## For the next session

- The whole of `Radar-Green.html` is carried inside this file as `RADAR_PAGE` and shown in a frame. `Radar-Green.html` itself is not changed.
- **If Radar Green is ever changed, its copy in here must be put in again**, and then "Where are you going?" rebuilt: `python docs/fleet/history/where-are-you-going/build/build.py`.
- A full-screen element cannot be turned with CSS, so the outer layer `#radarLayer` goes full screen and the inner box `#radarTurn` is the one that turns.
- **Not built yet:** the "high depth lidar" option. Lane is still settling what it shows.

## Check (2027-01-01)

- Cloud browser at 390 x 844 (tall phone), 844 x 390 (wide phone) and 1440 x 900: the button is at the bottom; the radar opens wider than tall in all three and is turned only on the tall phone; a Radar Green button takes a press; Back works; SOS still starts. 0 script errors.
- Also checked inside "Where are you going?".
- The live aircraft feed could not be reached from the cloud test. Not tried on a real phone.

## Changed 2027-01-01, later (Lane's request): the newer Radar Green

- The copy of Radar Green inside this file was put in again. It now has the six "Other frequencies" layers and the Signals sheet. See `Radar-Green-notes.md`.
- The radar frame is now allowed the microphone and camera, for Signals.
- The page before this change is `docs/fleet/history/sos-beacon/before-2027-01-01-layers.html`.
- Inside "Where are you going?" this is **Update 1** in the Updates menu. The base line there is unchanged.

## Changed 2027-01-02 (Lane's request): Radar Green's Layers menu

- The copy of Radar Green inside was put in again. It now has the Layers pop-up menu. See `Radar-Green-notes.md`.
- The page before this change is `docs/fleet/history/sos-beacon/before-2027-01-02-menu.html`.
- Inside "Where are you going?" this is **Update 2**.

## Changed 2027-01-02, later (Lane's request): Radar Green's aircraft switch

- The copy of Radar Green inside was put in again, with the aircraft switch. See `Radar-Green-notes.md`.
- The page before this change is `docs/fleet/history/sos-beacon/before-2027-01-02-aircraft.html`.
- Inside "Where are you going?" this is **Update 3**.
