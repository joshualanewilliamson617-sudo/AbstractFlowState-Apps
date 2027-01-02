// Core 17 (Print Press): Defect Bloom, Lane's linework flower maker, moved in as a design source.
// The drawing is the same as Defect-Bloom.html: a jittered, broken core (the defect) resolving
// into a symmetric bloom. Only the page around it changed. Returns an SVG string.

/** Deterministic random numbers, so a seed always redraws the same bloom. */
export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const GOLD = Math.PI * (3 - Math.sqrt(5));   // golden angle ~2.39996 rad
const PHI = 0.6180339887;
const C = 400;                               // canvas centre (viewBox 0..800)

export const BLOOM0 = { sym: 21, defect: 0.62, resolve: 1, weight: 1.3, accent: 'none', guides: false, echo: true, seed: 1083, theme: 'light' };
export const ACCENTS = ['none', '#2f8f84', '#4b5ba8', '#b0872e', '#b0506a'];
export const RESOLVE_NAMES = ['narrow', 'medium', 'wide'];
export const PALETTES = {
  dark: { paper: '#131210', ink: '#ece7da', guide: 'rgba(236,231,218,0.10)' },
  light: { paper: '#ece9e1', ink: '#1b1915', guide: 'rgba(27,25,21,0.085)' },
};

/** Settings, checked field by field. */
export function cleanBloom(s) {
  const o = s && typeof s === 'object' ? s : {}, b = { ...BLOOM0 };
  const n = (v, lo, hi, d) => { v = +v; return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
  b.sym = Math.round(n(o.sym, 8, 30, b.sym)); b.defect = n(o.defect, 0, 1, b.defect); b.resolve = Math.round(n(o.resolve, 0, 2, b.resolve));
  b.weight = Math.round(n(o.weight, .6, 2.4, b.weight) * 10) / 10; if (ACCENTS.includes(o.accent)) b.accent = o.accent;
  if (typeof o.guides === 'boolean') b.guides = o.guides; if (typeof o.echo === 'boolean') b.echo = o.echo;
  b.seed = Math.round(n(o.seed, -2147483648, 2147483647, b.seed)); if (o.theme === 'dark' || o.theme === 'light') b.theme = o.theme;
  return b;
}

/** a petal drawn as two mirrored quadratics from base -> tip -> base */
function petal(cx, cy, ang, ri, ro, halfW) {
  const u = [Math.cos(ang), Math.sin(ang)], p = [-Math.sin(ang), Math.cos(ang)];
  const B = [cx + u[0] * ri, cy + u[1] * ri];
  const T = [cx + u[0] * ro, cy + u[1] * ro];
  const mr = (ri + ro) / 2;
  const L = [cx + u[0] * mr + p[0] * halfW, cy + u[1] * mr + p[1] * halfW];
  const R = [cx + u[0] * mr - p[0] * halfW, cy + u[1] * mr - p[1] * halfW];
  const f = n => n.map(v => v.toFixed(2)).join(' ');
  return `M${f(B)} Q${f(L)} ${f(T)} Q${f(R)} ${f(B)} Z`;
}

export function buildBloom(state) {
  const d = state.defect, lw = state.weight;
  const P = PALETTES[state.theme] || PALETTES.light, paper = P.paper, ink = P.ink;
  const acc = state.accent === 'none' ? ink : state.accent;
  const parts = [];
  parts.push(`<rect x="0" y="0" width="800" height="800" fill="${paper}"/>`);

  /* bands: outer -> inner. jit=0 in bloom (true symmetry), high in core. */
  const resW = [0.6, 1.0, 1.5][state.resolve];     // widens the transition
  const bands = [
    { role: 'bloom',   rBase: 252, rTip: 374, mult: 1.00,      jit: 0.00,        accent: false, broken: 0,    sw: 1.00, op: 1.00, echo: true },
    { role: 'bloom',   rBase: 176, rTip: 300, mult: PHI,       jit: 0.05 * resW, accent: false, broken: 0,    sw: 0.95, op: 1.00, echo: true },
    { role: 'resolve', rBase: 118, rTip: 232, mult: PHI * PHI, jit: 0.42 * resW, accent: true,  broken: 0.45, sw: 0.82, op: 0.95, echo: false },
    { role: 'core',    rBase: 66,  rTip: 168, mult: PHI ** 3,  jit: 1.00,        accent: false, broken: 0.9,  sw: 0.62, op: 0.80, echo: false },
  ];

  /* fixed skew direction = the core's signature defect, echoed outward */
  const skewSign = 1;

  /* optional faint construction lines */
  if (state.guides) {
    const n = state.sym, g = P.guide;
    let lines = '';
    for (let k = 0; k < n; k++) {
      const a = k / n * 2 * Math.PI - Math.PI / 2;
      lines += `<line x1="${C}" y1="${C}" x2="${(C + Math.cos(a) * 392).toFixed(1)}" y2="${(C + Math.sin(a) * 392).toFixed(1)}"/>`;
    }
    parts.push(`<g stroke="${g}" stroke-width="0.6" fill="none">${lines}<circle cx="${C}" cy="${C}" r="378"/></g>`);
  }

  /* ---- petal bands ---- */
  bands.forEach((b, bi) => {
    const rng = mulberry32((state.seed * 131 + bi * 977) >>> 0);
    const count = Math.max(3, Math.round(state.sym * b.mult));
    const stroke = b.accent ? acc : ink;
    const jit = b.jit * d;
    const paths = [];
    for (let k = 0; k < count; k++) {
      let ang = (k / count) * 2 * Math.PI - Math.PI / 2;
      // asymmetry lives only where jit>0
      ang += (rng() - 0.5) * jit * 0.9;
      const ri = b.rBase + (rng() - 0.5) * jit * 34;
      const ro = b.rTip + (rng() - 0.5) * jit * 44;
      const baseHalf = (Math.PI * ((ri + ro) / 2) / count) * 0.92;
      const halfW = Math.max(3, baseHalf * (1 + (rng() - 0.5) * jit * 0.7));
      const sw = (lw * b.sw * (1 + (rng() - 0.5) * jit * 0.8)).toFixed(2);
      const op = (b.op * (1 - jit * 0.25 * rng())).toFixed(2);

      // a jittered band may "break" a petal: dashed stroke + sometimes drop the far side
      let dash = '';
      if (b.broken && rng() < b.broken) {
        const g = (6 + rng() * 14).toFixed(1), on = (10 + rng() * 22).toFixed(1);
        dash = ` stroke-dasharray="${on} ${g}"`;
      }
      const drop = b.broken && rng() < b.broken * 0.4;  // incomplete petal
      let dd = petal(C, C, ang, ri, ro, halfW);
      if (drop) { // keep only the outgoing half-curve -> open, unfinished
        const u = [Math.cos(ang), Math.sin(ang)], p = [-Math.sin(ang), Math.cos(ang)];
        const B = [C + u[0] * ri, C + u[1] * ri], T = [C + u[0] * ro, C + u[1] * ro], mr = (ri + ro) / 2;
        const L = [C + u[0] * mr + p[0] * halfW, C + u[1] * mr + p[1] * halfW];
        const f = n => n.map(v => v.toFixed(2)).join(' ');
        dd = `M${f(B)} Q${f(L)} ${f(T)}`;
      }
      paths.push(`<path d="${dd}" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"${dash}/>`);

      // defect echo: a smaller petal nudged along the skew direction, tiled perfectly
      if (b.echo && state.echo) {
        const p = [-Math.sin(ang), Math.cos(ang)];
        const sh = halfW * 0.16 * skewSign;
        const ex = C + p[0] * sh, ey = C + p[1] * sh;
        const ed = petal(ex, ey, ang, ri + (ro - ri) * 0.18, ro - (ro - ri) * 0.1, halfW * 0.52);
        paths.push(`<path d="${ed}" stroke="${ink}" stroke-width="${(lw * 0.5).toFixed(2)}" opacity="0.5"/>`);
      }
    }
    parts.push(`<g fill="none" stroke-linejoin="round" stroke-linecap="round">${paths.join('')}</g>`);
  });

  /* ---- central seed-head (phyllotaxis dots), defect strongest at centre ---- */
  {
    const rng = mulberry32((state.seed * 911 + 7) >>> 0);
    const M = 200, maxR = 146, scale = maxR / Math.sqrt(M);
    let dots = '';
    for (let i = 0; i < M; i++) {
      const r = scale * Math.sqrt(i);
      const decay = 1 - (r / maxR);                 // defect eases as the spiral winds out
      const a = i * GOLD + (rng() - 0.5) * d * decay * 2.4;
      const rr = r + (rng() - 0.5) * d * decay * 10;
      const x = C + Math.cos(a) * rr, y = C + Math.sin(a) * rr;
      const rad = Math.max(0.5, (2.5 * (1 - 0.55 * (r / maxR))) * (1 + (rng() - 0.5) * d * decay * 0.9));
      const op = (0.85 - 0.3 * (r / maxR)).toFixed(2);
      dots += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${rad.toFixed(2)}" opacity="${op}"/>`;
    }
    parts.push(`<g fill="${ink}">${dots}</g>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Generative linework flower: a jittered defective core resolving into a symmetric bloom">${parts.join('')}</svg>`;
}
