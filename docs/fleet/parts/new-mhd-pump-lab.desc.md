## MHD Pump Lab (meta ai build)

- **Path:** `meta-ai/mhd-pump-lab.html`
- **What it is:** A one-screen calculator and moving picture of a DC magnetohydrodynamic pump that pushes the liquid metal Galinstan with a current and a magnet.
- **What it does:**
  - Four sliders: Current I (0 to 200 A), Magnetic field B (0.1 to 1.2 T), Channel height h (1 to 10 mm), Electrode gap w (5 to 30 mm).
  - Three formula cards: F = I·w·B, Δp = I·B/h, Q = Δp/K with K = 5e9.
  - Computed Output panel: force in N, pressure in kPa and Pa, flow in mL/min and m³/s, and a FLOW / NO FLOW tag.
  - Picture (canvas): N and S magnets, + and − electrodes, the channel (gets taller with h), current arrows, field arrows, 42 silver dots that move faster as the flow rises, a flow arrow that grows and brightens with the flow, and the live B, I, Q and Δp values.
  - Small flow gauge bar and a "LIVE SIM • PUMPING / STANDBY" tag (tag shows on wide screens only).
  - Galinstan Facts card: conductivity, density and three handling notes.
  - No buttons, no modes, no keys.
- **On a phone:** One column: picture first, then the note, then the sliders and results. Sliders work by touch. The top bar stays in place.
- **On a desktop:** Two columns: controls and results on the left, picture on the right.
- **What it saves:** Nothing.
- **Needs from the internet:** Google Fonts (JetBrains Mono and Syne) through one `@import`. With no connection the page still works and uses the device's own fonts. React and the styles are packed inside the file. No price, payment, login or outside AI/API call.
- **Notes file:** none.
- **Tour:** no.
- **How it differs from the older `MHD-Pump-Lab.html`:** The older app (57 KB, hand-written, no React) is a much fuller design tool: five presets (desk demo, bench loop, chip cooler, cooling loop, lab pump), about 11 sliders (current, contact resistance, magnet thickness, channel width, height and length, wall, pipe size and length, loss factor), a magnet grade picker, yoke and bus-bar switches, and reverse-current and reverse-field switches. This new build is a simple four-slider version with three formulas and one picture.
