// Core 43 emblem: an original grid + circle-arc mark (no lettering).
// Placeholder until Lane's logo file arrives; every use goes through this one function.

/**
 * Return the emblem as an SVG string.
 * @param {object} [o]
 * @param {string} [o.cls] extra classes (e.g. "loading" makes the arcs draw)
 * @param {string} [o.label] accessible name; omitted = decorative (aria-hidden)
 */
export function emblem({ cls = '', label = '' } = {}) {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="emblem ${cls}" viewBox="0 0 100 100" ${a11y}>
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square">
    <rect x="6" y="6" width="88" height="88"/>
    <path d="M28 6V94M50 6V94M72 6V94M6 28H94M6 50H94M6 72H94" stroke-width=".8" opacity=".55"/>
    <path class="draw" style="--len:70" d="M6 50A44 44 0 0 1 50 94"/>
    <path class="draw" style="--len:105" d="M6 28A66 66 0 0 1 72 94"/>
    <path class="draw" style="--len:139" d="M6 6A88 88 0 0 1 94 94"/>
    <path class="draw" style="--len:70" d="M94 50A44 44 0 0 1 50 6"/>
    <circle class="draw" style="--len:139" cx="50" cy="50" r="22"/>
  </g></svg>`;
}
