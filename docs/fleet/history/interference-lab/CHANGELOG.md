# Change log: interference-lab.html

- `original/interference-lab.html` is the app as it was from November 22, 2026 until this change. Never edit it.

## 2027-01-02: 15 fixes from the December 14, 2026 check

Lane asked for every button and equation to be tested against textbook sources, and for the fixes to go up.

**Equations and wording**

1. **Grating peak width** was about 57 times too big (degrees labelled as mrad). At λ 600, spacing 12, 6 slits it now reads 8.34 mrad.
2. **Peak width vs 2-slit** is 2 / N, not 1 / N.
3. **Ripple nodal lines** are counted right. At the start settings it says 4 each side, which is what you see.
4. **Grid note:** waves run slightly slower along the grid lines, not faster. "Under 1%" now needs 12 cells per wavelength, not 10.
5. **Thin film on glass:** a new slider, "Index below the film", so a coating on glass shows dark as it should. It starts at 1.00, so the soap film looks the same as before. The number is now called "fringe brightness", because it is not how much light reflects.
6. **Double slit:** "bright fringes in the central lobe" is now the real count (7 at the start settings).
7. **Open field graph** now shows intensity, as its label says. The colour strip looks the same.

**Controls**

8. **Touch:** drag a ripple source with a finger, and tap the strip or the graph to read it.
9. **Open field λ labels** read the wavelength the source really uses, not the slider for new sources.
10. **Slit width** can no longer be set wider than the slit spacing.
11. **Ripple spacing** says "(using 42)" when the tank has to squeeze the spacing.
12. **Export** saves the full 540 by 300 field, as it says. It saved half before.
13. **Tour** says eleven tools, and there are eleven.
14. **After the tour** your double slit, grating, ripple and film settings come back.
15. **Reduce Motion** on a phone: the app opens paused, and Animate starts it. Before, it was frozen for good.

**Checked:** all 28 fix checks pass on this file (the old file fails 22 of them, plus the 2 Reduce Motion checks). 123 controls pressed in a stand-in browser, 0 script errors.
**Not checked:** the 3D view (the test browser has no WebGL) and a real phone.
**Known:** with several sources at different wavelengths, the barrier card uses the first one that is on.
