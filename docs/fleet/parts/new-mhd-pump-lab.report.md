## MHD Pump Lab (meta ai build)

- **Path:** `meta-ai/mhd-pump-lab.html`
- **Status:** minor problems before the fix; minor problems after (four fixed, one "needs Lane" drawing question and the tab title left).
- **Read:** 57 lines. The app's own code is the end of line 19 (from `function hi()`), lines 20 to 51 (its style block) and line 52; all of it was read. Stepped over: line 7 (packed Tailwind CSS), lines 12 to 19 up to `function hi()` (packed React and React DOM), line 54 (the exporter's small link helper, read), line 55 (empty media list).
- **Script check:** 2 of 2 script blocks parse clean. fleet_run: 0 errors at 390x800 and at 1280x800, before and after.
- **Controls checked:** 4 sliders, 4 work. Each one changes the numbers; I, B and h also change the picture; w changes the force and the "w=" tag (the picture has no part that shows w).
- **Physics checked (python):** I=80 A, B=0.5 T, h=3 mm, w=20 mm gives F = 0.800 N, Δp = 13333 Pa = 13.33 kPa, Q = 2.67e-6 m³/s = 160.00 mL/min. I=200, B=1.2, h=10, w=30 gives 7.200 N, 24.00 kPa, 288.00 mL/min. The page shows the same. F = I·w·B and Δp = F/(w·h) = I·B/h are the right ideal formulas when h is the channel size along the field. Q = Δp/K is the page's own simple model (it says K needs calibrating). Galinstan facts are right: 3.46e6 S/m, 6440 kg/m³, melts at −19 °C, boils above 1300 °C.

### Problems

1. **Legend covers the picture on a phone** (line 19, sure): FIXED. The picture was 300 px tall on a phone; the legend covered the S magnet and Δp label, and the flow label went under the top bar at large h. Now at least 420 px tall, 500 px when narrower than 376 px.
2. **Dots drift at 0 A** (line 19, sure): FIXED. Dot speed had a floor of 0.00025 even at zero flow. Now 0 when the flow is 0.
3. **Top bar does not stay put outside Meta AI** (lines 21 and 52, sure): FIXED. `--safe-area-inset-top` was never set, so `top:` was not valid and the sticky bar scrolled away. The page now sets it itself. Tested: after scrolling 400 px the bar is still at 0.
4. **"Galinstan AgInSn"** (line 52, sure): FIXED to "GaInSn".
5. **The picture shows the metal flowing the wrong way for the physics** (line 19, sure, needs Lane): the electrodes are at the left and right ends, the current arrows run left to right, the field runs top to bottom, and the dots also flow left to right, along the current. The real push is at right angles to both the current and the field, so in this view it would be toward or away from the viewer. The numbers are not affected. Choices: (a) leave it as a simple sketch; (b) redraw with the electrodes on the near and far walls (current into the screen) so left-to-right flow is right; (c) keep the electrodes and show the flow coming out of the screen. Not changed because it changes the look.
6. **Tab title is "React Artifact"** (line 6, sure, needs Lane): left as told. The page heading says "MHD Pump Lab".
7. **"BLUEPRINT VIEW • 1:1" and "SCALE 10mm" are decoration** (line 52, possible, needs Lane): the picture is not to scale and the electrode gap slider does not change it. Left alone; say if the gap should show in the picture.

### Checker flags that turned out fine

- "script opens 4, closes 3": one "<script>" is text inside the packed React library.
- fixed widths 640px / 1024px: these are Tailwind screen-size rules, not fixed widths.
- console.error x4, reactjs.org, w3.org: inside the packed React library.
- No touch code of the app's own is needed: range sliders work by touch by themselves.
