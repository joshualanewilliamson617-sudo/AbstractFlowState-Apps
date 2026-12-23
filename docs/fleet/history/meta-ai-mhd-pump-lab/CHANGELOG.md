# Change log: meta-ai/mhd-pump-lab.html

## 2026-12-23 (fleet pass)

- **What was broken:** On a phone the picture was only 300 px tall. The three legend labels at the bottom covered the S magnet and the pressure label, and with a tall channel (h near 10 mm) the "FLOW Q" label slid up under the top bar and could not be read. The same happened on a small desktop window.
  **What I changed:** The picture is now at least 420 px tall, and 500 px tall when it is narrower than 376 px (where the legend wraps onto two rows). Nothing in the drawing itself changed. (Line 19, the canvas size step.)
- **What was broken:** The silver dots kept drifting when the current was 0 A, while the page's own text says "I=0, no Lorentz force, Q=0".
  **What I changed:** The dots now stand still when the flow is 0. At any current above 0 they move exactly as before. (Line 19, the dot speed.)
- **What was broken:** The top bar is meant to stay at the top while you scroll. It used a setting (`--safe-area-inset-top`) that only the Meta AI viewer supplies, so on a plain web page the bar scrolled away.
  **What I changed:** The page now sets that value itself (the phone's own safe area, or 0). The bar stays at the top. (Line 21, the `:root` style line.)
- **What was broken:** The label in the picture said "Galinstan AgInSn". Ag is silver. Galinstan is gallium, indium and tin: GaInSn.
  **What I changed:** The label now says "Galinstan GaInSn". (Line 52.)

Not changed, for Lane to decide: see "needs Lane" in `docs/fleet/parts/new-mhd-pump-lab.report.md` (the picture shows the metal flowing along the current, and the tab title is "React Artifact").
