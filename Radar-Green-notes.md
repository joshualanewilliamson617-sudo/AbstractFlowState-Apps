# Radar Green: notes

- **File:** `Radar-Green.html` (single file, about 1 MB)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Radar-Green.html
- **History:** `docs/fleet/history/radar-green/` (the page before any change here, and the change log)

## What it is

- A green radar scope of live aircraft, centered on Spartanburg.
- Two looks: Sweep and ATC. Tap a plane for its details. Go, Find and Me move the map.
- Planes come from public feeds (1,090 MHz and 978 MHz beacons). If none can be reached it shows simulated planes and says "Simulated" in red.

## Added 2027-01-01 (Lane's request): other frequencies

Open **Go**. Under **Other frequencies** there is one switch per layer. Each is another band of the spectrum laid over the same map, under the planes. All are off at first. The app remembers which are on.

| Switch | Band | What it shows | How it weakens | Source |
|---|---|---|---|---|
| Weather radar | 2.7 to 3 GHz | Rain and storms now | The beam climbs as it travels, so far from a radar it passes over low rain | US weather radars, by way of Iowa State University |
| Satellite light | 469 THz, red light | Cloud and land by day | Cloud blocks the ground. Black at night | GOES East satellite, by way of Iowa State University |
| Satellite heat | 29 THz, infrared | Cloud tops by their heat, day and night | Sees the top of the cloud only | GOES East, same source |
| Lidar ground | 282 THz, laser | The shape of the ground in fine depth. US only | Flown once, not live. Does not pass cloud or deep water | US Geological Survey, 3D Elevation Program |
| Radar from orbit | 5.4 GHz | The ground by radar, last 12 days of passes | Each spot is seen only every few days. Grainy | Sentinel-1, by way of NASA |
| Lightning average | 386 THz, flash light | Where lightning strikes most, averaged over years | An average. Not today's storms | NASA lightning sensors |

- Weather radar and the two satellite layers ask for a new picture every 5 minutes.
- While you move the map, the last picture moves with it. Half a second after you stop, a new one is asked for.
- "Lidar ground" is the high depth lidar view. A web page cannot read a phone's own lidar, so it uses the public survey.

## Added 2027-01-01 (Lane's request): Signals

Open **Go**, then **Signals: microphone and camera**.

- **Sound, 20 to 20,000 Hz:** the strongest frequency in Hz, its musical note, its level, a live spectrum, and the level in seven bands.
- **Light, 400 to 790 THz:** the colour in the middle of the camera picture, its wavelength in nm and frequency in THz, brightness, and the level of each of the three colour sensors.
- It only listens and looks. Nothing is recorded or sent. Close stops both.
- A camera has three colour sensors, so the wavelength is an estimate from the hue. White, grey, purple and pink have no single wavelength, and it says so.

## Not added, and why

- **Ship beacons (162 MHz):** no free public feed without a paid key was found.
- **Live lightning strikes:** no free public live feed was found. The lightning layer is the long-term average.
- **The phone's own lidar, heat cameras, Wi-Fi, Bluetooth and cell strength:** a web page cannot read them.

## Things to know

- The layers need the internet. If a source is down, the line by its switch says "Could not load."
- The pictures are laid over the scope, not drawn into it. The code is the last script in the file, marked "layers from other frequencies".
- Hosts used: `mesonet.agron.iastate.edu`, `elevation.nationalmap.gov`, `gibs.earthdata.nasa.gov`.
- **A copy of this file is carried inside `sos-beacon.html`.** If this file changes, put the copy in again, add a new version in `docs/fleet/history/where-are-you-going/versions/Sos/`, and rebuild that page.

## Checked 2027-01-01

- Cloud browser at 844 x 390, 390 x 844 and 1440 x 900, with real pictures from all three sources.
- All six layers loaded and lined up with the map. Panning moved the old picture with the map, then a new one came. Switching off removed them.
- A 1,000 Hz test tone read as 1,000 Hz. Pure red, green and blue pictures read as red, green and blue.
- Sweep, ATC and the old buttons still work. No errors.
- The live aircraft feeds cannot be reached from the cloud browser, so planes were simulated in the test.
- Not tried on a real phone or tablet, and not with a real microphone or camera.

## Changed 2027-01-02 (Lane's request): the Layers pop-up menu

- Radar Green opens as the main view, as before. Nothing else shows until asked for.
- A new **Layers** button on the bottom bar opens a pop-up menu with the rest: every layer's switch, its frequency, what it shows, how it weakens, and a colour key.
- The menu also has **Signals: microphone and camera** and **All layers off**.
- The switches used to be under Go. Go now has an "Open the Layers menu" button in their place.
- The bottom bar has eight buttons now. Each is sized by its own word so none is cut off.
- The colour keys are a guide. The weather radar and lightning keys were not checked against the sources number by number.
- Checked in a cloud browser at 320, 390, 844 and 1440 wide with real layer pictures. Not tried on a real phone.

## Added 2027-01-02, later (Lane's request): the aircraft switch

- In the **Layers** menu the **Aircraft** button is now a switch. It is on at first.
- Off: no planes are drawn, none can be tapped, none ping, and no emergency alert shows. The top right says "Aircraft off".
- The app keeps following the planes while they are off, so they are back at once when switched on.
- The app remembers the setting. "All layers off" does not touch it.
- Checked in a cloud browser at phone, tablet and desktop size with simulated planes. Not tried on a real phone.
