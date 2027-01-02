import { useEffect, useRef, useState } from "react";
import { Pause, Play, Plus, Minus, RefreshCw, Zap, Footprints, Gauge, Mountain, Sparkles, Wind } from "lucide-react";

const TILE = 32;
const CHUNK = 32;
const WALK = 168;
const SPRINT = 353;

type Biome = 0 | 1 | 2 | 3 | 4 | 5 | 6;
type DecorKind = "pine" | "oak" | "rock" | "bigrock" | "bush" | "flower" | "lily" | "shell";
type Decor = { tx: number; ty: number; kind: DecorKind; seed: number };
type Chunk = { cx: number; cy: number; tiles: Uint8Array; blocked: Uint8Array; decors: Decor[] };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number };
type Cloud = { x: number; y: number; w: number; h: number; speed: number };
type Bird = { x: number; y: number; vx: number; flap: number };

const BIOME_NAMES: Record<Biome, string> = { 0: "Deep Water", 1: "Shallow Water", 2: "Beach", 3: "Grassland", 4: "Dense Forest", 5: "Rocky Highlands", 6: "Snow Peaks" };
const BIOME_COLORS: Record<Biome, string> = { 0: "#1b64ab", 1: "#4db3e8", 2: "#f2d98e", 3: "#69c455", 4: "#37984a", 5: "#8d9094", 6: "#f4fafa" };

function hash2(ix: number, iy: number, seed: number) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 974634);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
function fade(t: number) { return t * t * (3 - 2 * t); }
function vnoise(x: number, y: number, seed: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed), c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
  const u = fade(fx), v = fade(fy);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number, seed: number, oct = 3) {
  let sum = 0, amp = 0.5, freq = 1, norm = 0;
  for (let i = 0; i < oct; i++) { sum += amp * vnoise(x * freq, y * freq, seed + i * 101); norm += amp; amp *= 0.5; freq *= 2.05; }
  return sum / norm;
}
function biomeAtTile(tx: number, ty: number, seed: number): Biome {
  const e = 0.64 * fbm(tx * 0.018, ty * 0.018, seed, 4) + 0.36 * fbm(tx * 0.065 + 40, ty * 0.065 + 40, seed + 7, 3);
  const m = fbm(tx * 0.028 + 500, ty * 0.028 + 500, seed + 21, 3);
  if (e < 0.295) return 0;
  if (e < 0.365) return 1;
  if (e < 0.408) return 2;
  if (e > 0.835) return 6;
  if (e > 0.755) return 5;
  if (m > 0.565 && e > 0.43) return 4;
  return 3;
}
function makeChunk(cx: number, cy: number, seed: number): Chunk {
  const tiles = new Uint8Array(CHUNK * CHUNK);
  const blocked = new Uint8Array(CHUNK * CHUNK);
  const decors: Decor[] = [];
  for (let y = 0; y < CHUNK; y++) for (let x = 0; x < CHUNK; x++) {
    const tx = cx * CHUNK + x, ty = cy * CHUNK + y;
    const b = biomeAtTile(tx, ty, seed);
    const idx = y * CHUNK + x;
    tiles[idx] = b;
    const r = hash2(tx, ty, seed + 999);
    let kind: DecorKind | null = null;
    if (b === 0) blocked[idx] = 1;
    else if (b === 1) { if (r < 0.07) kind = "lily"; }
    else if (b === 2) { if (r < 0.018) kind = "shell"; else if (r < 0.04) kind = "bush"; }
    else if (b === 3) { if (r < 0.018) kind = "oak"; else if (r < 0.045) kind = "bush"; else if (r < 0.095) kind = "flower"; }
    else if (b === 4) { if (r < 0.11) kind = "pine"; else if (r < 0.17) kind = "oak"; else if (r < 0.23) kind = "bush"; }
    else if (b === 5) { if (r < 0.055) kind = "bigrock"; else if (r < 0.12) kind = "rock"; }
    else if (b === 6) { if (r < 0.028) kind = "pine"; else if (r < 0.055) kind = "rock"; }
    if (kind) {
      decors.push({ tx, ty, kind, seed: r });
      if (kind === "pine" || kind === "oak" || kind === "bigrock") blocked[idx] = 1;
    }
  }
  return { cx, cy, tiles, blocked, decors };
}
function clamp(v: number, a: number, b: number) { return Math.max(a, Math.min(b, v)); }

type Game = {
  seed: number; chunks: Map<string, Chunk>; px: number; py: number; vx: number; vy: number;
  camX: number; camY: number; zoom: number; targetZoom: number; facing: number;
  stamina: number; sprintHeld: boolean; joyX: number; joyY: number; joyMag: number;
  z: number; vz: number; jumpCd: number; walkCycle: number; moving: boolean;
  particles: Particle[]; clouds: Cloud[]; birds: Bird[]; shake: number; fps: number; frames: number; fpsTime: number;
  paused: boolean; lastSafeX: number; lastSafeY: number; time: number;
};

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const G = useRef<Game | null>(null);
  if (!G.current) {
    const seed = 20240;
    G.current = {
      seed, chunks: new Map(), px: 64, py: 64, vx: 0, vy: 0, camX: 0, camY: 0, zoom: 1, targetZoom: 1, facing: Math.PI / 2,
      stamina: 100, sprintHeld: false, joyX: 0, joyY: 0, joyMag: 0, z: 0, vz: 0, jumpCd: 0, walkCycle: 0, moving: false,
      particles: [], clouds: Array.from({ length: 12 }, (_, i) => ({ x: hash2(i, 3, seed) * 1400, y: hash2(i, 8, seed) * 900, w: 150 + hash2(i, 11, seed) * 190, h: 52 + hash2(i, 14, seed) * 46, speed: 9 + hash2(i, 17, seed) * 14 })),
      birds: Array.from({ length: 6 }, (_, i) => ({ x: hash2(i, 21, seed) * 1200, y: 80 + hash2(i, 24, seed) * 360, vx: 28 + hash2(i, 27, seed) * 22, flap: i })),
      shake: 0, fps: 60, frames: 0, fpsTime: 0, paused: false, lastSafeX: 64, lastSafeY: 64, time: 0,
    };
  }
  const [seed, setSeed] = useState(20240);
  const [paused, setPaused] = useState(false);
  const [sprintUI, setSprintUI] = useState(false);
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0, active: false });
  const [hud, setHud] = useState({ x: 64, y: 64, biome: "Grassland", chunks: 0, fps: 60, zoom: 1, stamina: 100, mode: "Walk", airborne: false });
  const keys = useRef<Record<string, boolean>>({});
  const joyRef = useRef<HTMLDivElement>(null);
  const joyId = useRef<number | null>(null);

  const getChunk = (cx: number, cy: number) => {
    const g = G.current!;
    const key = cx + "," + cy;
    let c = g.chunks.get(key);
    if (!c) {
      c = makeChunk(cx, cy, g.seed);
      g.chunks.set(key, c);
      if (g.chunks.size > 520) {
        const pcx = Math.floor(g.px / TILE / CHUNK), pcy = Math.floor(g.py / TILE / CHUNK);
        for (const [k, v] of [...g.chunks.entries()]) if (Math.abs(v.cx - pcx) + Math.abs(v.cy - pcy) > 9) { g.chunks.delete(k); break; }
      }
    }
    return c;
  };
  const biomeAt = (tx: number, ty: number) => getChunk(Math.floor(tx / CHUNK), Math.floor(ty / CHUNK)).tiles[(ty - Math.floor(ty / CHUNK) * CHUNK) * CHUNK + (tx - Math.floor(tx / CHUNK) * CHUNK)];
  const blockedAt = (wx: number, wy: number) => {
    const tx = Math.floor(wx / TILE), ty = Math.floor(wy / TILE);
    const cx = Math.floor(tx / CHUNK), cy = Math.floor(ty / CHUNK);
    const c = getChunk(cx, cy);
    return c.blocked[(ty - cy * CHUNK) * CHUNK + (tx - cx * CHUNK)] === 1;
  };
  const blockedCircle = (x: number, y: number) => {
    const r = 9;
    return blockedAt(x - r, y - r) || blockedAt(x + r, y - r) || blockedAt(x - r, y + r) || blockedAt(x + r, y + r) || blockedAt(x, y);
  };
  const doJump = () => {
    const g = G.current!;
    if (g.paused || g.jumpCd > 0 || g.z > 0) return;
    g.vz = 208; g.z = 0.1; g.jumpCd = 0.25;
    for (let i = 0; i < 6; i++) g.particles.push({ x: g.px + (Math.random() - 0.5) * 18, y: g.py + 8, vx: (Math.random() - 0.5) * 40, vy: 18 + Math.random() * 30, life: 0.4, max: 0.4, size: 3 });
  };
  const regenerate = () => {
    const g = G.current!;
    const next = Math.floor(Math.random() * 900000) + 1;
    g.seed = next; g.chunks.clear(); g.px = 64; g.py = 64; g.vx = 0; g.vy = 0; g.stamina = 100; g.z = 0; g.vz = 0;
    // The new world can put deep water, trees or rocks on the spawn point. Move out to the nearest open spot.
    if (blockedCircle(g.px, g.py)) {
      let found = false;
      for (let r = TILE; r <= TILE * 40 && !found; r += TILE) {
        const steps = Math.max(8, Math.round((2 * Math.PI * r) / TILE));
        for (let i = 0; i < steps; i++) {
          const a = (i / steps) * Math.PI * 2, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r;
          if (!blockedCircle(x, y)) { g.px = x; g.py = y; found = true; break; }
        }
      }
    }
    g.lastSafeX = g.px; g.lastSafeY = g.py;
    g.camX = 0; g.camY = 0; g.zoom = 1; g.targetZoom = 1; g.particles = [];
    setSeed(next);
  };
  const setPause = (v: boolean) => { G.current!.paused = v; setPaused(v); };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
      if (e.code === "Space") doJump();
      if (e.code === "KeyP" || e.code === "Escape") setPause(!G.current!.paused);
      keys.current[e.code] = true;
    };
    const up = (e: KeyboardEvent) => { if (e.code === "Space") e.preventDefault(); keys.current[e.code] = false; };
    const blur = () => { keys.current = {}; G.current!.joyX = 0; G.current!.joyY = 0; G.current!.joyMag = 0; };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); };
  }, []);

  useEffect(() => {
    const el = wrapRef.current!;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const g = G.current!;
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      const wx = g.camX + mx / g.targetZoom, wy = g.camY + my / g.targetZoom;
      g.targetZoom = clamp(g.targetZoom * Math.exp(-e.deltaY * 0.0016), 0.12, 4);
      g.camX = wx - mx / g.targetZoom; g.camY = wy - my / g.targetZoom;
    };
    let lastDist = 0;
    const ts = (e: TouchEvent) => { if (e.touches.length === 2) lastDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); };
    const tm = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        if (lastDist > 0) G.current!.targetZoom = clamp(G.current!.targetZoom * (d / lastDist), 0.12, 4);
        lastDist = d;
      }
    };
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: false });
    return () => { el.removeEventListener("wheel", wheel); el.removeEventListener("touchstart", ts); el.removeEventListener("touchmove", tm); };
  }, []);

  useEffect(() => {
    let raf = 0; let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const g = G.current!;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const canvas = canvasRef.current; if (!canvas) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      const ctx = canvas.getContext("2d")!; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.frames++; g.fpsTime += dt; if (g.fpsTime >= 0.5) { g.fps = Math.round(g.frames / g.fpsTime); g.frames = 0; g.fpsTime = 0; }
      g.time += dt;

      if (!g.paused) {
        const k = keys.current;
        let ix = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
        let iy = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0);
        if (g.joyMag > 0.12) { ix = g.joyX; iy = g.joyY; }
        const len = Math.hypot(ix, iy);
        const wantSprint = (k.ShiftLeft || k.ShiftRight || g.sprintHeld || g.joyMag > 0.94) && g.stamina > 1 && len > 0.1;
        const tile = biomeAt(Math.floor(g.px / TILE), Math.floor(g.py / TILE));
        const inShallow = tile === 1 && g.z <= 0;
        let base = wantSprint ? SPRINT : WALK;
        if (inShallow) base *= 0.6;
        if (wantSprint) g.stamina = Math.max(0, g.stamina - 27 * dt); else g.stamina = Math.min(100, g.stamina + (g.moving ? 11 : 19) * dt);
        if (len > 0.01) {
          const nx = ix / Math.max(1, len), ny = iy / Math.max(1, len);
          const targetVx = nx * base * Math.min(1, len), targetVy = ny * base * Math.min(1, len);
          const accel = g.z > 0 ? 5 : 11;
          g.vx += (targetVx - g.vx) * Math.min(1, accel * dt);
          g.vy += (targetVy - g.vy) * Math.min(1, accel * dt);
          g.facing = Math.atan2(ny, nx); g.moving = true;
          g.walkCycle += Math.hypot(g.vx, g.vy) * dt * 0.055;
        } else { g.vx *= Math.max(0, 1 - 12 * dt); g.vy *= Math.max(0, 1 - 12 * dt); g.moving = false; }
        if (g.jumpCd > 0) g.jumpCd -= dt;
        if (g.z > 0 || g.vz > 0) {
          g.z += g.vz * dt; g.vz -= 760 * dt;
          if (g.z <= 0) {
            g.z = 0; g.vz = 0; g.shake = 5; g.jumpCd = Math.max(g.jumpCd, 0.12);
            for (let i = 0; i < 12; i++) g.particles.push({ x: g.px + (Math.random() - 0.5) * 24, y: g.py + 8, vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.5) * 60, life: 0.45, max: 0.45, size: 3 + Math.random() * 3 });
            if (blockedCircle(g.px, g.py)) { g.px = g.lastSafeX; g.py = g.lastSafeY; g.vx = 0; g.vy = 0; }
          }
        }
        const airborne = g.z > 0;
        const nx = g.px + g.vx * dt;
        if (airborne || !blockedCircle(nx, g.py)) g.px = nx;
        const ny = g.py + g.vy * dt;
        if (airborne || !blockedCircle(g.px, ny)) g.py = ny;
        if (!airborne && !blockedCircle(g.px, g.py)) { g.lastSafeX = g.px; g.lastSafeY = g.py; }
        if (wantSprint && g.moving && Math.random() < dt * 14) g.particles.push({ x: g.px - Math.cos(g.facing) * 10, y: g.py + 10, vx: -g.vx * 0.1, vy: -8, life: 0.5, max: 0.5, size: 3 });
        for (const p of g.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
        g.particles = g.particles.filter(p => p.life > 0);
        for (const c of g.clouds) { c.x += c.speed * dt; if (c.x > w + 300) c.x = -320; }
        for (const b of g.birds) { b.x += b.vx * dt; b.flap += dt * 8; if (b.x > w + 50) { b.x = -60; b.y = 60 + Math.random() * 380; } }
        g.shake = Math.max(0, g.shake - dt * 28);
      }
      g.zoom += (g.targetZoom - g.zoom) * Math.min(1, dt * 9);
      const vw = w / g.zoom, vh = h / g.zoom;
      const tx = g.px - vw / 2, ty = g.py - vh / 2;
      g.camX += (tx - g.camX) * Math.min(1, dt * 6); g.camY += (ty - g.camY) * Math.min(1, dt * 6);
      const shX = g.shake ? (Math.random() - 0.5) * g.shake : 0, shY = g.shake ? (Math.random() - 0.5) * g.shake : 0;

      ctx.fillStyle = "#1b64ab"; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.translate(shX, shY); ctx.scale(g.zoom, g.zoom); ctx.translate(-g.camX, -g.camY);
      const x0 = Math.floor(g.camX / TILE) - 1, x1 = Math.ceil((g.camX + vw) / TILE) + 1;
      const y0 = Math.floor(g.camY / TILE) - 1, y1 = Math.ceil((g.camY + vh) / TILE) + 1;
      const detail = g.zoom > 0.42;
      for (let ty2 = y0; ty2 <= y1; ty2++) for (let tx2 = x0; tx2 <= x1; tx2++) {
        const b = biomeAt(tx2, ty2);
        ctx.fillStyle = BIOME_COLORS[b];
        ctx.fillRect(tx2 * TILE, ty2 * TILE, TILE + 0.6, TILE + 0.6);
        if (detail) {
          const r = hash2(tx2, ty2, g.seed + 41);
          ctx.fillStyle = b === 3 || b === 4 ? "rgba(0,0,0,0.07)" : b === 2 ? "rgba(160,120,40,0.14)" : b === 6 ? "rgba(160,190,220,0.18)" : "rgba(255,255,255,0.08)";
          ctx.beginPath(); ctx.arc(tx2 * TILE + 5 + r * 20, ty2 * TILE + 6 + hash2(tx2, ty2, g.seed + 43) * 18, 2, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Water shimmer
      if (detail) { ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1 / g.zoom; for (let ty2 = y0; ty2 <= y1; ty2++) for (let tx2 = x0; tx2 <= x1; tx2++) if (biomeAt(tx2, ty2) <= 1) { const ph = g.time * 1.6 + tx2; ctx.beginPath(); ctx.moveTo(tx2 * TILE + 5, ty2 * TILE + 16 + Math.sin(ph) * 2); ctx.lineTo(tx2 * TILE + 22, ty2 * TILE + 16 + Math.sin(ph + 1) * 2); ctx.stroke(); } }
      const decors: Decor[] = [];
      for (let cy = Math.floor(y0 / CHUNK); cy <= Math.floor(y1 / CHUNK); cy++) for (let cx = Math.floor(x0 / CHUNK); cx <= Math.floor(x1 / CHUNK); cx++) decors.push(...getChunk(cx, cy).decors.filter(d => d.tx >= x0 && d.tx <= x1 && d.ty >= y0 && d.ty <= y1));
      decors.sort((a, b) => a.ty - b.ty);
      for (const d of decors) {
        const x = d.tx * TILE + 16, y = d.ty * TILE + 18;
        if (d.kind === "pine" || d.kind === "oak") {
          ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.beginPath(); ctx.ellipse(x + 3, y + 8, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#6b4423"; ctx.beginPath(); ctx.arc(x, y + 3, 3.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = d.kind === "pine" ? "#1d6e36" : "#2f8f43";
          if (d.kind === "pine") { ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x - 13, y + 8); ctx.lineTo(x + 13, y + 8); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x - 10, y + 11); ctx.lineTo(x + 10, y + 11); ctx.closePath(); ctx.fill(); }
          else { ctx.beginPath(); ctx.arc(x - 7, y - 5, 9, 0, Math.PI * 2); ctx.arc(x + 7, y - 5, 9, 0, Math.PI * 2); ctx.arc(x, y - 11, 9, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#5ab95f"; ctx.beginPath(); ctx.arc(x - 3, y - 11, 5, 0, Math.PI * 2); ctx.fill(); }
          if (biomeAt(d.tx, d.ty) === 6) { ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.beginPath(); ctx.arc(x, y - 12, 6, 0, Math.PI * 2); ctx.fill(); }
        } else if (d.kind === "bigrock" || d.kind === "rock") {
          const s = d.kind === "bigrock" ? 11 : 6;
          ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.beginPath(); ctx.ellipse(x + 2, y + 5, s, s * 0.42, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = d.kind === "bigrock" ? "#777b80" : "#9aa0a4"; ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.72, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#c7cbce"; ctx.beginPath(); ctx.ellipse(x - s * 0.3, y - s * 0.28, s * 0.38, s * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        } else if (d.kind === "bush") { ctx.fillStyle = "#2e8f3e"; ctx.beginPath(); ctx.arc(x - 4, y, 5.5, 0, Math.PI * 2); ctx.arc(x + 4, y, 5.5, 0, Math.PI * 2); ctx.arc(x, y - 4, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#ff5d8f"; ctx.beginPath(); ctx.arc(x, y - 5, 1.6, 0, Math.PI * 2); ctx.fill(); }
        else if (d.kind === "flower") { const cols = ["#ff5d8f", "#ffd23f", "#c77dff", "#ffffff"]; ctx.fillStyle = cols[Math.floor(d.seed * 4) % 4]; ctx.beginPath(); ctx.arc(x, y, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#2e8f3e"; ctx.fillRect(x - 0.6, y, 1.2, 4); }
        else if (d.kind === "lily") { ctx.fillStyle = "#35a34a"; ctx.beginPath(); ctx.ellipse(x, y, 8, 5.5, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#ff8fc0"; ctx.beginPath(); ctx.arc(x + 2, y - 1, 2, 0, Math.PI * 2); ctx.fill(); }
        else if (d.kind === "shell") { ctx.fillStyle = "#ff9fb2"; ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill(); }
      }
      // Player
      const bob = g.moving && g.z === 0 ? Math.abs(Math.sin(g.walkCycle)) * 2.2 : 0;
      const lift = g.z * 0.9;
      const shadowScale = Math.max(0.45, 1 - g.z * 0.012);
      ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.beginPath(); ctx.ellipse(g.px, g.py + 9, 12 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2); ctx.fill();
      if (g.z > 0) { ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(g.px, g.py - lift); ctx.lineTo(g.px, g.py + 8); ctx.stroke(); ctx.setLineDash([]); }
      const scale = 1 + g.z * 0.006;
      ctx.save(); ctx.translate(g.px, g.py - lift - bob); ctx.scale(scale, scale);
      const fx = Math.cos(g.facing), fy = Math.sin(g.facing);
      ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.roundRect(-fx * 7 - 6, -fy * 7 - 6, 12, 12, 4); ctx.fill();
      ctx.fillStyle = "#123b3a"; ctx.beginPath(); ctx.arc(-fx * 2, -fy * 2, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#17b5a4"; ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.arc(-fx * 2, -fy * 2, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffcf9e"; ctx.beginPath(); ctx.arc(fx * 4, fy * 4, 6.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#3b2312"; ctx.beginPath(); ctx.arc(fx * 3, fy * 3, 6.8, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#173f3d"; ctx.beginPath(); ctx.arc(fx * 4 + (fy > 0 ? 2 : -2), fy * 4, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,0.72)";
      for (const p of g.particles) { ctx.globalAlpha = Math.max(0, p.life / p.max); ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (p.life / p.max), 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.restore();
      // Day tint + clouds + birds in screen space
      ctx.fillStyle = "rgba(255,210,90,0.05)"; ctx.fillRect(0, 0, w, h);
      for (const c of g.clouds) { ctx.fillStyle = "rgba(20,40,50,0.12)"; ctx.beginPath(); ctx.ellipse(c.x + 16, c.y + 16, c.w / 2, c.h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.beginPath(); ctx.ellipse(c.x, c.y, c.w / 2, c.h / 2, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = "rgba(30,40,50,0.65)"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
      for (const b of g.birds) { const flap = Math.sin(b.flap) * 4; ctx.beginPath(); ctx.moveTo(b.x - 8, b.y + flap); ctx.quadraticCurveTo(b.x - 3, b.y - 4, b.x, b.y); ctx.quadraticCurveTo(b.x + 3, b.y - 4, b.x + 8, b.y + flap); ctx.stroke(); }
      if (g.paused) { ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(0, 0, w, h); }

      // Minimap every frame, cheap 40x40 blocks
      const mini = miniRef.current;
      if (mini) {
        const mctx = mini.getContext("2d")!;
        mctx.clearRect(0, 0, 120, 120);
        for (let my = 0; my < 40; my++) for (let mx = 0; mx < 40; mx++) {
          const wx = g.px + (mx - 20) * 56, wy = g.py + (my - 20) * 56;
          mctx.fillStyle = BIOME_COLORS[biomeAt(Math.floor(wx / TILE), Math.floor(wy / TILE))];
          mctx.fillRect(mx * 3, my * 3, 3, 3);
        }
        mctx.fillStyle = "#fff"; mctx.strokeStyle = "#111"; mctx.lineWidth = 1.5;
        mctx.beginPath(); mctx.arc(60, 60, 4, 0, Math.PI * 2); mctx.fill(); mctx.stroke();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      const g = G.current!;
      const speed = Math.hypot(g.vx, g.vy);
      setHud({ x: Math.round(g.px), y: Math.round(g.py), biome: BIOME_NAMES[biomeAt(Math.floor(g.px / TILE), Math.floor(g.py / TILE))], chunks: g.chunks.size, fps: g.fps, zoom: g.targetZoom, stamina: Math.round(g.stamina), mode: g.z > 0 ? "Airborne" : speed > 260 ? "Sprint" : speed > 12 ? "Walk" : "Idle", airborne: g.z > 0 });
    }, 150);
    return () => clearInterval(id);
  }, []);

  const joyMove = (e: React.PointerEvent) => {
    if (joyId.current !== e.pointerId) return;
    const el = joyRef.current!; const r = el.getBoundingClientRect();
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    G.current!.joyX = dx; G.current!.joyY = dy; G.current!.joyMag = Math.min(1, m);
    setJoyKnob({ x: dx * 34, y: dy * 34, active: true });
  };
  const joyEnd = (e: React.PointerEvent) => { if (joyId.current !== e.pointerId) return; joyId.current = null; G.current!.joyX = 0; G.current!.joyY = 0; G.current!.joyMag = 0; setJoyKnob({ x: 0, y: 0, active: false }); };
  const presets: [string, number][] = [["Close", 2.5], ["Normal", 1], ["Region", 0.45], ["World", 0.15]];
  const zoomTo = (z: number) => { G.current!.targetZoom = z; };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }} className="no-select h-[100dvh] w-full overflow-x-clip bg-[#0c1a1d]">
      <div ref={wrapRef} className="relative h-full w-full overflow-hidden bg-[#123]">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-none" aria-label="Infinite top-down world" />

        {/* Top-left HUD */}
        <div className="absolute left-3 top-3 z-20 max-w-[calc(100vw-180px)]">
          <div className="glass rounded-2xl px-3 py-2.5 text-white">
            <div className="flex items-center gap-2"><Mountain size={16} className="text-amber-300" /><strong className="text-[15px] leading-tight">Infinite World</strong><span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[11px] font-bold text-emerald-200">NO EDGE</span></div>
            <p className="mt-1 text-xs text-white/80 [overflow-wrap:anywhere]">X {hud.x} · Y {hud.y} · {hud.biome}</p>
            <p className="text-[11px] text-white/65">{hud.chunks} chunks loaded · {hud.fps} FPS · Seed #{seed}</p>
          </div>
        </div>

        {/* Top-right zoom + minimap */}
        <div className="absolute right-3 top-3 z-20 flex w-[138px] flex-col items-end gap-2">
          <div className="glass rounded-2xl p-2 text-white">
            <div className="mb-1 flex items-center justify-between gap-2"><span className="text-[11px] font-bold tracking-wide">ZOOM</span><span className="text-xs font-bold text-amber-300">{hud.zoom.toFixed(2)}×</span></div>
            <div className="flex items-center gap-1">
              <button aria-label="Zoom out" onClick={() => zoomTo(clamp(G.current!.targetZoom / 1.4, 0.12, 4))} className="chip rounded-lg p-2"><Minus size={16} /></button>
              <button aria-label="Zoom in" onClick={() => zoomTo(clamp(G.current!.targetZoom * 1.4, 0.12, 4))} className="chip rounded-lg p-2"><Plus size={16} /></button>
              <button aria-label="Regenerate world" title="Regenerate world" onClick={regenerate} className="chip rounded-lg p-2"><RefreshCw size={16} /></button>
              <button aria-label={paused ? "Resume" : "Pause"} onClick={() => setPause(!paused)} className="chip rounded-lg p-2">{paused ? <Play size={16} /> : <Pause size={16} />}</button>
            </div>
            <input aria-label="Zoom slider" type="range" min={12} max={400} value={Math.round(hud.zoom * 100)} onChange={e => zoomTo(Number(e.target.value) / 100)} className="mt-2 w-full" />
            <div className="mt-1 grid grid-cols-4 gap-1">{presets.map(([label, z]) => <button key={label} onClick={() => zoomTo(z)} className={`rounded-md px-1 py-1 text-[10px] font-bold ${Math.abs(hud.zoom - z) < 0.03 ? "bg-amber-400 text-black" : "bg-white/10"}`}>{label}</button>)}</div>
          </div>
          <div className="glass overflow-hidden rounded-2xl p-1.5"><canvas ref={miniRef} width={120} height={120} className="block h-[120px] w-[120px] rounded-xl" /><p className="mt-1 text-center text-[10px] font-bold tracking-widest text-white/75">MINIMAP</p></div>
        </div>

        {/* Bottom stamina + hints */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 w-[min(460px,calc(100vw-24px))] -translate-x-1/2">
          <div className="glass rounded-2xl px-3 py-2 text-white">
            <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-1 font-bold"><Zap size={14} className="text-amber-300" /> STAMINA</span><span className="flex items-center gap-1"><Gauge size={13} /> <b>{hud.mode}</b> · {hud.airborne ? "in the air" : "on ground"}</span></div>
            <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-black/45"><div className={`h-full rounded-full transition-[width] duration-150 ${hud.stamina < 25 ? "bg-red-400" : "bg-gradient-to-r from-amber-300 to-emerald-400"}`} style={{ width: `${hud.stamina}%` }} /></div>
            <p className="mt-1.5 hidden text-center text-[11px] text-white/70 sm:block">WASD / Arrows move · Shift sprint · Space jump · Wheel / pinch zoom · P pause</p>
          </div>
        </div>

        {/* Joystick */}
        <div ref={joyRef} onPointerDown={e => { joyId.current = e.pointerId; (e.target as HTMLElement).setPointerCapture(e.pointerId); joyMove(e); }} onPointerMove={joyMove} onPointerUp={joyEnd} onPointerCancel={joyEnd}
          className="absolute bottom-[108px] left-3 z-30 h-[118px] w-[118px] touch-none rounded-full border border-white/25 bg-black/30 backdrop-blur-sm sm:bottom-24" aria-label="Virtual joystick">
          <div className="absolute inset-0 flex items-center justify-center"><Footprints size={26} className="text-white/40" /></div>
          <div className="absolute left-1/2 top-1/2 h-14 w-14 rounded-full border-2 border-white/60 bg-white/85 shadow-xl" style={{ transform: `translate(calc(-50% + ${joyKnob.x}px), calc(-50% + ${joyKnob.y}px))` }} />
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-white/80">MOVE · PUSH FAR TO SPRINT</span>
        </div>

        {/* Mobile action buttons */}
        <div className="absolute bottom-[108px] right-3 z-30 flex items-end gap-3 sm:bottom-24">
          <button aria-label="Sprint" onPointerDown={() => { G.current!.sprintHeld = true; setSprintUI(true); }} onPointerUp={() => { G.current!.sprintHeld = false; setSprintUI(false); }} onPointerCancel={() => { G.current!.sprintHeld = false; setSprintUI(false); }} onPointerLeave={() => { G.current!.sprintHeld = false; setSprintUI(false); }} className={`flex h-[64px] w-[64px] flex-col items-center justify-center rounded-full border-2 text-[11px] font-black shadow-xl active:scale-95 ${sprintUI ? "border-amber-200 bg-amber-400 text-black" : "border-white/40 bg-orange-500/90 text-white"}`}><Zap size={22} />SPRINT</button>
          <button aria-label="Jump" onPointerDown={doJump} className="flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full border-2 border-white/50 bg-emerald-500/95 text-xs font-black text-white shadow-xl active:scale-95"><Sparkles size={24} />JUMP</button>
        </div>

        <div className="absolute left-3 top-[132px] z-10 hidden max-w-[210px] rounded-xl bg-black/25 px-2 py-1 text-[11px] leading-snug text-white/80 backdrop-blur-sm md:block"><Wind size={12} className="mr-1 inline" /> Deep water, trees and big rocks block you. Shallow water slows you. Jump clears rocks and shallow water.</div>

        {paused && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 pt-[max(1rem,var(--safe-area-inset-top))]"><div className="flex min-h-full items-center justify-center p-4">
            <div className="glass w-full max-w-sm rounded-3xl p-5 text-center text-white">
              <h2 className="text-2xl font-black">Paused</h2><p className="mt-1 text-sm text-white/75">The world is waiting. Clouds, birds and the explorer are holding still.</p>
              <button onClick={() => setPause(false)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 font-black text-black"><Play size={18} /> Resume exploring</button>
              <button onClick={() => { regenerate(); setPause(false); }} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white/12 px-4 py-3 font-bold"><RefreshCw size={16} /> Generate a new world</button>
              <p className="mt-3 text-xs text-white/60">WASD move · Shift sprint · Space jump · Wheel zoom · P / Esc pause</p>
            </div>
          </div></div>
        )}
      </div>
    </div>
  );
}
