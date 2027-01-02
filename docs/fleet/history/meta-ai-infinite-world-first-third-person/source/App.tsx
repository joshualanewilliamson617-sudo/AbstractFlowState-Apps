import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Sun, Sunset, Gauge, Footprints, Compass, Zap, MousePointer2, Move, Eye, PersonStanding, Repeat } from "lucide-react";

/* ============================================================================
   INFINITE WORLD — FIRST-PERSON + THIRD-PERSON
   Same infinite world, same movement, same chunk recycling.
   First-person: head-height camera, pointer-lock look.
   Third-person: camera behind/above, orbit camera, visible runner.
   Press V (or the View button) to switch instantly — no reset.
============================================================================ */

const CHUNK = 50;
const VIEW_RADIUS = 4;
const BASE_SPEED = 14;
const SPRINT_SPEED = 26;

type ViewMode = "first" | "third";
type Feature = { kind: "tree" | "rock" | "bush" | "flower" | "pond" | "hill"; x: number; z: number; s: number; hue: number; seed: number };
type ChunkData = { cx: number; cz: number; features: Feature[]; tint: number };

function hash2(x: number, y: number, seed = 0) {
  let n = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 974634239)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  n ^= n >>> 16;
  return (n >>> 0) / 4294967295;
}
function noise2(x: number, z: number) {
  const xi = Math.floor(x), zi = Math.floor(z);
  const xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi, 11), b = hash2(xi + 1, zi, 11), c = hash2(xi, zi + 1, 11), d = hash2(xi + 1, zi + 1, 11);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, z: number) {
  return noise2(x * 0.018, z * 0.018) * 0.62 + noise2(x * 0.05 + 9, z * 0.05 + 9) * 0.26 + noise2(x * 0.13 + 31, z * 0.13 + 31) * 0.12;
}
function terrainH(x: number, z: number) { return (fbm(x, z) - 0.5) * 6; }
function wrapAngle(a: number) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }

function makeChunk(cx: number, cz: number): ChunkData {
  const features: Feature[] = [];
  const roll = hash2(cx, cz, 5);
  if (roll < 0.13) features.push({ kind: "pond", x: cx * CHUNK + 14 + hash2(cx, cz, 61) * 22, z: cz * CHUNK + 14 + hash2(cx, cz, 62) * 22, s: 9 + hash2(cx, cz, 63) * 5, hue: 0, seed: roll });
  if (roll > 0.78) features.push({ kind: "hill", x: cx * CHUNK + 12 + hash2(cx, cz, 71) * 26, z: cz * CHUNK + 12 + hash2(cx, cz, 72) * 26, s: 15 + hash2(cx, cz, 73) * 7, hue: 0, seed: roll });
  const trees = 6 + Math.floor(hash2(cx, cz, 7) * 7);
  for (let i = 0; i < trees; i++) features.push({ kind: "tree", x: cx * CHUNK + 3 + hash2(cx, cz, 100 + i) * 44, z: cz * CHUNK + 3 + hash2(cx, cz, 200 + i) * 44, s: 0.8 + hash2(cx, cz, 300 + i) * 0.7, hue: hash2(cx, cz, 400 + i), seed: i });
  for (let i = 0; i < 5; i++) features.push({ kind: "rock", x: cx * CHUNK + 3 + hash2(cx, cz, 500 + i) * 44, z: cz * CHUNK + 3 + hash2(cx, cz, 600 + i) * 44, s: 0.7 + hash2(cx, cz, 700 + i) * 0.8, hue: 0, seed: i });
  for (let i = 0; i < 8; i++) features.push({ kind: "bush", x: cx * CHUNK + 2 + hash2(cx, cz, 800 + i) * 46, z: cz * CHUNK + 2 + hash2(cx, cz, 900 + i) * 46, s: 0.7 + hash2(cx, cz, 950 + i) * 0.7, hue: hash2(cx, cz, 960 + i), seed: i });
  for (let i = 0; i < 16; i++) features.push({ kind: "flower", x: cx * CHUNK + 2 + hash2(cx, cz, 1000 + i) * 46, z: cz * CHUNK + 2 + hash2(cx, cz, 1100 + i) * 46, s: 0.7 + hash2(cx, cz, 1200 + i) * 0.8, hue: hash2(cx, cz, 1300 + i), seed: i });
  return { cx, cz, features, tint: hash2(cx, cz, 21) };
}

type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; kind: "dust" | "pollen" };

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [autoRun, setAutoRun] = useState(false);
  const [dusk, setDusk] = useState(false);
  const [headBob, setHeadBob] = useState(true);
  const [locked, setLocked] = useState(false);
  const [lockFailed, setLockFailed] = useState(false);
  const [view, setView] = useState<ViewMode>("first");
  const [hud, setHud] = useState({ x: 0, z: 0, dist: 0, speed: 0, chunks: 0, fps: 60 });
  const [joy, setJoy] = useState({ dx: 0, dy: 0, active: false });
  const [sprintTouch, setSprintTouch] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const state = useRef({
    px: 0, pz: 0, yaw: 0, pitch: 0, speed: 0, dist: 0,
    bob: 0, keys: new Set<string>(), joyX: 0, joyY: 0, sprintKey: false,
    eyeY: terrainH(0, 0) + 1.7, lean: 0, turnRate: 0, fov: 1, particles: [] as Particle[],
    last: 0, frames: 0, fpsTime: 0, time: 0, strafe: 0,
    view: "first" as ViewMode,
    orbitYaw: 0, orbitPitch: -0.15, faceYaw: 0,
    camYaw: 0, camPitch: 0, camX: 0, camZ: 0, camY: terrainH(0, 0) + 1.7,
    viewTransition: 1,
    transFrom: { yaw: 0, pitch: 0, x: 0, z: 0, y: terrainH(0, 0) + 1.7 },
  });
  const ui = useRef({ autoRun, dusk, headBob, sprintTouch, started, paused, view });
  ui.current = { autoRun, dusk, headBob, sprintTouch, started, paused, view };

  const toggleView = () => {
    const s = state.current;
    s.transFrom = { yaw: s.camYaw, pitch: s.camPitch, x: s.camX, z: s.camZ, y: s.camY };
    s.viewTransition = 0;
    if (s.view === "first") {
      s.orbitYaw = s.yaw;
      s.orbitPitch = Math.max(-0.35, Math.min(0.35, s.pitch * 0.4 - 0.12));
      s.view = "third";
      if (document.pointerLockElement) { try { document.exitPointerLock(); } catch { /* ignore */ } }
    } else {
      s.yaw = s.orbitYaw;
      s.pitch = s.orbitPitch;
      s.view = "first";
    }
    setView(s.view);
  };
  const toggleViewRef = useRef(toggleView);
  toggleViewRef.current = toggleView;

  useEffect(() => {
    setIsTouch(window.matchMedia?.("(pointer: coarse)").matches || "ontouchstart" in window);
  }, []);

  // Keyboard — movement keys + V to toggle view
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "v" && !e.repeat) { toggleViewRef.current(); return; }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
      state.current.keys.add(e.key.toLowerCase()); if (e.key === "Shift") state.current.sprintKey = true;
    };
    const up = (e: KeyboardEvent) => { state.current.keys.delete(e.key.toLowerCase()); if (e.key === "Shift") state.current.sprintKey = false; };
    const blur = () => { state.current.keys.clear(); state.current.sprintKey = false; };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); };
  }, []);

  // Pointer lock + mouse look — FIRST-PERSON ONLY
  useEffect(() => {
    const onChange = () => setLocked(!!document.pointerLockElement);
    const onMove = (e: MouseEvent) => {
      if (!document.pointerLockElement) return;
      if (state.current.view !== "first") return;
      const s = state.current;
      const prevYaw = s.yaw;
      s.yaw += e.movementX * 0.0023;
      s.pitch = Math.max(-1.15, Math.min(1.15, s.pitch - e.movementY * 0.0023));
      s.turnRate = s.turnRate * 0.6 + ((s.yaw - prevYaw) / 0.016) * 0.4;
    };
    const onError = () => setLockFailed(true);
    document.addEventListener("pointerlockchange", onChange);
    document.addEventListener("pointerlockerror", onError);
    document.addEventListener("mousemove", onMove);
    return () => { document.removeEventListener("pointerlockchange", onChange); document.removeEventListener("pointerlockerror", onError); document.removeEventListener("mousemove", onMove); };
  }, []);

  useEffect(() => {
    const onVis = () => { if (document.hidden) setPaused(true); };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const lockMouse = () => {
    if (state.current.view !== "first") return;
    const c = canvasRef.current;
    if (c && !document.pointerLockElement) {
      if (typeof c.requestPointerLock !== "function") { setLockFailed(true); return; }
      try {
        const r = c.requestPointerLock() as unknown as Promise<void> | undefined;
        if (r && typeof r.catch === "function") r.catch(() => setLockFailed(true));
      } catch { setLockFailed(true); }
    }
  };
  const startRun = () => {
    setStarted(true); setPaused(false);
    // Pointer lock only in First-Person. Third-Person uses drag-to-orbit.
    if (!isTouch && state.current.view === "first") setTimeout(lockMouse, 30);
  };

  // Main loop
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const chunks = new Map<string, ChunkData>();
    let raf = 0;
    const resize = () => { const dpr = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.floor(canvas.clientWidth * dpr); canvas.height = Math.floor(canvas.clientHeight * dpr); };
    resize(); window.addEventListener("resize", resize);

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const s = state.current; const u = ui.current;
      const dt = Math.min(0.05, (t - (s.last || t)) / 1000 || 0.016); s.last = t;
      s.time += dt;
      if (!u.started || u.paused) { draw(); return; }

      // --- Input in camera space: forward / strafe ---
      // First-person: relative to look yaw. Third-person: relative to orbit yaw.
      const effYaw = u.view === "first" ? s.yaw : s.orbitYaw;
      let fwd = 0, strafe = 0;
      if (s.keys.has("w") || s.keys.has("arrowup")) fwd += 1;
      if (s.keys.has("s") || s.keys.has("arrowdown")) fwd -= 1;
      if (s.keys.has("a") || s.keys.has("arrowleft")) strafe -= 1;
      if (s.keys.has("d") || s.keys.has("arrowright")) strafe += 1;
      fwd += -s.joyY; strafe += s.joyX;
      const len = Math.hypot(fwd, strafe);
      if (len > 1) { fwd /= len; strafe /= len; }
      if (u.autoRun && len < 0.1) fwd = 1;
      const sprint = s.sprintKey || u.sprintTouch;
      const target = (len > 0.05 || u.autoRun) ? (sprint ? SPRINT_SPEED : BASE_SPEED) * Math.min(1, Math.max(Math.abs(fwd), Math.abs(strafe), u.autoRun ? 1 : 0)) : 0;
      s.speed += (target - s.speed) * Math.min(1, dt * 8);
      s.strafe += (strafe - s.strafe) * Math.min(1, dt * 8);

      // World velocity = forward * forwardVec + strafe * rightVec (camera-relative)
      const fx = Math.sin(effYaw), fz = -Math.cos(effYaw);
      const rx = Math.cos(effYaw), rz = Math.sin(effYaw);
      if (len > 0.05 || u.autoRun) {
        const vx = fx * fwd + rx * strafe;
        const vz = fz * fwd + rz * strafe;
        const vl = Math.hypot(vx, vz) || 1;
        const nx = vx / vl, nz = vz / vl;
        s.px += nx * s.speed * dt; s.pz += nz * s.speed * dt;
        s.dist += s.speed * dt;
        s.bob += dt * (sprint ? 13 : 9.5);
        // Runner faces the direction it is actually travelling (third-person)
        const targetFace = Math.atan2(nx, -nz);
        s.faceYaw += wrapAngle(targetFace - s.faceYaw) * Math.min(1, dt * 10);
        if (sprint && Math.random() < 0.4) s.particles.push({ x: s.px - fx * 1.2, y: s.pz - fz * 1.2, vx: (Math.random() - .5) * 2, vy: (Math.random() - .5) * 2, life: 0, max: .55, size: 1 + Math.random() * 2, kind: "dust" });
      }
      s.turnRate *= Math.pow(0.02, dt);
      const speedF = Math.min(1, s.speed / SPRINT_SPEED);
      const leanTarget = -s.strafe * 0.055 - Math.max(-1, Math.min(1, s.turnRate * 0.012)) * 0.05;
      s.lean += (leanTarget - s.lean) * Math.min(1, dt * 6);
      const fovTarget = sprint && s.speed > 18 ? 1.14 : 1;
      s.fov += (fovTarget - s.fov) * Math.min(1, dt * 5);
      const targetEye = terrainH(s.px, s.pz) + 1.7;
      s.eyeY += (targetEye - s.eyeY) * Math.min(1, dt * 7);

      if (s.particles.length < 90 && Math.random() < 0.35) s.particles.push({ x: s.px + (Math.random() - .5) * 70, y: s.pz + (Math.random() - .5) * 45, vx: (Math.random() - .5) * .7, vy: (Math.random() - .5) * .7, life: 0, max: 3 + Math.random() * 2, size: 1 + Math.random() * 1.5, kind: "pollen" });
      s.particles = s.particles.filter(p => (p.life += dt) < p.max);

      const pcx = Math.floor(s.px / CHUNK), pcz = Math.floor(s.pz / CHUNK);
      for (let x = pcx - VIEW_RADIUS; x <= pcx + VIEW_RADIUS; x++) for (let z = pcz - VIEW_RADIUS; z <= pcz + VIEW_RADIUS; z++) {
        const k = `${x},${z}`; if (!chunks.has(k)) chunks.set(k, makeChunk(x, z));
      }
      for (const k of [...chunks.keys()]) { const [x, z] = k.split(",").map(Number); if (Math.abs(x - pcx) > VIEW_RADIUS || Math.abs(z - pcz) > VIEW_RADIUS) chunks.delete(k); }

      // --- Camera: smooth ~0.4s blend on view switch, then follow ---
      const targetYaw = u.view === "first" ? s.yaw : s.orbitYaw;
      const targetPitch = u.view === "first" ? s.pitch : s.orbitPitch;
      let tCamX: number, tCamZ: number, tCamY: number;
      if (u.view === "first") { tCamX = s.px; tCamZ = s.pz; tCamY = s.eyeY; }
      else {
        const ofx = Math.sin(targetYaw), ofz = -Math.cos(targetYaw);
        tCamX = s.px - ofx * 7.2; tCamZ = s.pz - ofz * 7.2;
        tCamY = Math.max(s.eyeY + 2.1, terrainH(tCamX, tCamZ) + 1.5);
      }
      if (s.viewTransition < 1) {
        s.viewTransition = Math.min(1, s.viewTransition + dt / 0.4);
        const tt = s.viewTransition; const ease = tt * tt * (3 - 2 * tt);
        s.camYaw = s.transFrom.yaw + wrapAngle(targetYaw - s.transFrom.yaw) * ease;
        s.camPitch = s.transFrom.pitch + (targetPitch - s.transFrom.pitch) * ease;
        s.camX = s.transFrom.x + (tCamX - s.transFrom.x) * ease;
        s.camZ = s.transFrom.z + (tCamZ - s.transFrom.z) * ease;
        s.camY = s.transFrom.y + (tCamY - s.transFrom.y) * ease;
      } else if (u.view === "first") {
        s.camYaw = s.yaw; s.camPitch = s.pitch; s.camX = s.px; s.camZ = s.pz; s.camY = s.eyeY;
      } else {
        const k = Math.min(1, dt * 10);
        s.camYaw += wrapAngle(targetYaw - s.camYaw) * k;
        s.camPitch += (targetPitch - s.camPitch) * k;
        s.camX += (tCamX - s.camX) * k;
        s.camZ += (tCamZ - s.camZ) * k;
        s.camY += (tCamY - s.camY) * k;
      }

      s.frames++; s.fpsTime += dt;
      if (s.fpsTime >= 0.25) { setHud({ x: s.px, z: s.pz, dist: s.dist, speed: s.speed, chunks: chunks.size, fps: Math.round(s.frames / s.fpsTime) }); s.frames = 0; s.fpsTime = 0; }
      draw();
    };

    function draw() {
      const s = state.current; const u = ui.current;
      const W = canvas.width, H = canvas.height;
      const day = !u.dusk;
      const speedF = Math.min(1, s.speed / SPRINT_SPEED);
      const bobAmt = u.headBob ? 1 : 0;
      const bobY = u.headBob ? Math.sin(s.bob * 2) * 0.09 * speedF : 0;
      const bobX = u.headBob ? Math.sin(s.bob) * 0.05 * speedF : 0;
      const eyeY = s.camY + bobY;
      const focal = H * 0.92 * s.fov;
      const cx = W / 2, cy = H / 2;
      const horizon = cy + s.camPitch * focal * 0.9 + bobY * focal * 0.35;

      const fx = Math.sin(s.camYaw), fz = -Math.cos(s.camYaw);
      const rx = Math.cos(s.camYaw), rz = Math.sin(s.camYaw);
      const proj = (wx: number, wz: number, wy: number) => {
        const dx = wx - s.camX, dz = wz - s.camZ;
        const fwdD = dx * fx + dz * fz;
        const rightD = dx * rx + dz * rz;
        return { fwd: fwdD, right: rightD, x: cx + (fwdD > 0.01 ? (rightD / fwdD) * focal + bobX * focal * 0.4 : 0), y: horizon - (fwdD > 0.01 ? ((wy - eyeY) / fwdD) * focal : 0), scale: fwdD > 0.01 ? focal / fwdD : 0 };
      };

      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(s.lean * 0.5); ctx.translate(-cx, -cy);

      const sky = ctx.createLinearGradient(0, -H * 0.2, 0, horizon);
      if (day) { sky.addColorStop(0, "#7cc7ff"); sky.addColorStop(0.7, "#c9ecff"); sky.addColorStop(1, "#eaf7ff"); }
      else { sky.addColorStop(0, "#120a32"); sky.addColorStop(0.65, "#6b2f5e"); sky.addColorStop(1, "#f07a3a"); }
      ctx.fillStyle = sky; ctx.fillRect(-W, -H, W * 3, horizon + H * 1.6);

      const sunOff = Math.sin(1.8 - s.camYaw);
      const sunX = cx + sunOff * W * 0.42;
      const sunY = horizon - H * (day ? 0.24 : 0.1) - s.camPitch * focal * 0.4;
      if (Math.abs(sunOff) < 1.4) {
        const g = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, H * 0.14);
        if (day) { g.addColorStop(0, "rgba(255,250,200,0.95)"); g.addColorStop(0.25, "rgba(255,236,140,0.7)"); g.addColorStop(1, "rgba(255,236,140,0)"); }
        else { g.addColorStop(0, "rgba(255,190,120,0.95)"); g.addColorStop(0.3, "rgba(255,120,70,0.55)"); g.addColorStop(1, "rgba(255,120,70,0)"); }
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sunX, sunY, H * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = day ? "#fff7b0" : "#ffd9a0"; ctx.beginPath(); ctx.arc(sunX, sunY, H * 0.035, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = day ? "rgba(255,255,255,0.85)" : "rgba(255,210,220,0.28)";
      for (let i = 0; i < 6; i++) {
        const cYaw = i * 1.35 + s.time * 0.008;
        let off = cYaw - s.camYaw; while (off > Math.PI) off -= Math.PI * 2; while (off < -Math.PI) off += Math.PI * 2;
        if (Math.abs(off) > 1.25) continue;
        const cX = cx + (off / 1.25) * W * 0.62;
        const cY = H * (0.08 + (i % 3) * 0.09) - s.camPitch * focal * 0.35;
        const cw = W * 0.11 + (i % 2) * W * 0.05;
        ctx.beginPath(); ctx.ellipse(cX, cY, cw, cw * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cX + cw * 0.35, cY + cw * 0.06, cw * 0.6, cw * 0.16, 0, 0, Math.PI * 2); ctx.fill();
      }

      const depths: number[] = [];
      for (let d = 1.1; d < 95; d *= 1.22) depths.push(d);
      depths.push(95);
      const LATS = 26;
      const groundColor = (x: number, z: number, d: number) => {
        const n = fbm(x, z);
        const fog = Math.min(1, d / 85);
        if (day) {
          const h = 92 + n * 18, l = 38 + n * 10;
          return `hsl(${h + fog * 18}, ${46 - fog * 20}%, ${l + fog * 22}%)`;
        }
        return `hsl(${28 + n * 18 + fog * 18}, ${38 - fog * 16}%, ${26 + n * 8 + fog * 18}%)`;
      };
      for (let di = depths.length - 1; di > 0; di--) {
        const dFar = depths[di], dNear = depths[di - 1];
        for (let li = 0; li < LATS; li++) {
          const t0 = (li / LATS) * 2 - 1, t1 = ((li + 1) / LATS) * 2 - 1;
          const latFar0 = t0 * dFar * 1.05, latFar1 = t1 * dFar * 1.05;
          const latNear0 = t0 * dNear * 1.05, latNear1 = t1 * dNear * 1.05;
          const pFar0 = proj(s.camX + fx * dFar + rx * latFar0, s.camZ + fz * dFar + rz * latFar0, terrainH(s.camX + fx * dFar + rx * latFar0, s.camZ + fz * dFar + rz * latFar0));
          const pFar1 = proj(s.camX + fx * dFar + rx * latFar1, s.camZ + fz * dFar + rz * latFar1, terrainH(s.camX + fx * dFar + rx * latFar1, s.camZ + fz * dFar + rz * latFar1));
          const pNear0 = proj(s.camX + fx * dNear + rx * latNear0, s.camZ + fz * dNear + rz * latNear0, terrainH(s.camX + fx * dNear + rx * latNear0, s.camZ + fz * dNear + rz * latNear0));
          const pNear1 = proj(s.camX + fx * dNear + rx * latNear1, s.camZ + fz * dNear + rz * latNear1, terrainH(s.camX + fx * dNear + rx * latNear1, s.camZ + fz * dNear + rz * latNear1));
          const mx = s.camX + fx * ((dFar + dNear) / 2) + rx * ((latFar0 + latFar1) / 2);
          const mz = s.camZ + fz * ((dFar + dNear) / 2) + rz * ((latFar0 + latFar1) / 2);
          ctx.fillStyle = groundColor(mx, mz, (dFar + dNear) / 2);
          ctx.beginPath(); ctx.moveTo(pFar0.x, pFar0.y); ctx.lineTo(pFar1.x, pFar1.y); ctx.lineTo(pNear1.x, pNear1.y); ctx.lineTo(pNear0.x, pNear0.y); ctx.closePath(); ctx.fill();
        }
      }
      ctx.fillStyle = day ? "#7fae56" : "#5a3a4a";
      ctx.fillRect(-W, Math.max(horizon, H * 0.98), W * 3, H * 0.1);

      const items: { f: Feature; p: ReturnType<typeof proj>; gy: number }[] = [];
      for (const ch of chunks.values()) for (const f of ch.features) {
        const gy = terrainH(f.x, f.z);
        const p = proj(f.x, f.z, gy);
        if (p.fwd > 0.5 && p.fwd < 88 && Math.abs(p.right) < p.fwd * 1.5 + 8) items.push({ f, p, gy });
      }
      items.sort((a, b) => b.p.fwd - a.p.fwd);
      const fade = (d: number) => Math.max(0, Math.min(1, (88 - d) / 26));
      for (const { f, p, gy } of items) {
        ctx.save(); ctx.globalAlpha = fade(p.fwd); const sc = p.scale;
        if (f.kind === "pond") {
          ctx.fillStyle = day ? "rgba(62,164,255,0.92)" : "rgba(96,90,220,0.9)";
          ctx.beginPath(); ctx.ellipse(p.x, p.y - 1 * sc, f.s * sc * 0.62, f.s * sc * 0.18, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.ellipse(p.x - f.s * sc * 0.2, p.y - 1.4 * sc, f.s * sc * 0.2, f.s * sc * 0.05, 0, 0, Math.PI * 2); ctx.fill();
        } else if (f.kind === "hill") {
          const top = proj(f.x, f.z, gy + f.s * 0.22);
          ctx.fillStyle = day ? "rgba(120,190,80,0.9)" : "rgba(90,60,110,0.85)";
          ctx.beginPath(); ctx.ellipse(p.x, p.y, f.s * sc * 0.72, f.s * sc * 0.18, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = day ? "rgba(150,215,105,0.75)" : "rgba(140,90,140,0.6)";
          ctx.beginPath(); ctx.ellipse(p.x, (p.y + top.y) / 2, f.s * sc * 0.42, f.s * sc * 0.14, 0, 0, Math.PI * 2); ctx.fill();
        } else if (f.kind === "tree") {
          const trunkTop = proj(f.x, f.z, gy + 2.1 * f.s);
          const canopy = proj(f.x, f.z, gy + 3.4 * f.s);
          ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.beginPath(); ctx.ellipse(p.x + 2 * sc, p.y, 5 * f.s * sc, 1.4 * f.s * sc, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = day ? "#6b452a" : "#3a2330"; ctx.lineWidth = Math.max(1, 1.6 * f.s * sc); ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(trunkTop.x, trunkTop.y); ctx.stroke();
          const green = day ? `hsl(${105 + f.hue * 35}, 55%, ${30 + f.hue * 10}%)` : `hsl(${300 + f.hue * 30}, 38%, 30%)`;
          ctx.fillStyle = green; ctx.beginPath(); ctx.arc(canopy.x, canopy.y, 4.6 * f.s * sc, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = day ? `hsl(${110 + f.hue * 30}, 60%, 42%)` : `hsl(${285 + f.hue * 25}, 42%, 38%)`;
          ctx.beginPath(); ctx.arc(canopy.x - 1.6 * f.s * sc, canopy.y - 1.2 * f.s * sc, 3.2 * f.s * sc, 0, Math.PI * 2); ctx.fill();
        } else if (f.kind === "rock") {
          ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.beginPath(); ctx.ellipse(p.x + 1.5 * sc, p.y, 3.5 * f.s * sc, 1 * f.s * sc, 0, 0, Math.PI * 2); ctx.fill();
          const top = proj(f.x, f.z, gy + 1.1 * f.s);
          ctx.fillStyle = day ? "#9aa0a3" : "#5d4f66";
          ctx.beginPath(); ctx.moveTo(p.x - 2.8 * f.s * sc, p.y); ctx.lineTo(top.x - 0.8 * f.s * sc, top.y); ctx.lineTo(p.x + 2.8 * f.s * sc, p.y - 0.4 * sc); ctx.lineTo(p.x + 2 * f.s * sc, p.y); ctx.closePath(); ctx.fill();
        } else if (f.kind === "bush") {
          const top = proj(f.x, f.z, gy + 0.9 * f.s);
          ctx.fillStyle = day ? `hsl(${115 + f.hue * 30}, 50%, 36%)` : `hsl(${280 + f.hue * 30}, 35%, 32%)`;
          ctx.beginPath(); ctx.arc((p.x + top.x) / 2, (p.y + top.y) / 2, 2.6 * f.s * sc, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(p.x + 1.5 * f.s * sc, p.y - 0.4 * sc, 1.8 * f.s * sc, 0, Math.PI * 2); ctx.fill();
        } else {
          const top = proj(f.x, f.z, gy + 0.55 * f.s);
          const colors = day ? ["#ff6b9d", "#ffd93d", "#ffffff", "#ff8c42"] : ["#ff9ecf", "#ffb84d", "#e8d5ff", "#ff8c6a"];
          ctx.fillStyle = colors[Math.floor(f.hue * 4) % 4]; ctx.beginPath(); ctx.arc(top.x, top.y, Math.max(1, 1.4 * f.s * sc), 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = day ? "#2f9e44" : "#3d7a52"; ctx.lineWidth = Math.max(1, 0.8 * sc);
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(top.x, top.y); ctx.stroke();
        }
        ctx.restore();
      }

      // --- Third-person runner (hidden in first-person) ---
      if (u.view === "third" && u.started) {
        const groundY = terrainH(s.px, s.pz);
        const p0 = proj(s.px, s.pz, groundY);
        if (p0.fwd > 0.5 && p0.fwd < 40) {
          const sc = p0.scale;
          const moving = s.speed > 0.6;
          const swing = moving ? Math.sin(s.bob) * 0.9 * speedF : 0;
          const runBob = u.headBob && moving ? Math.abs(Math.sin(s.bob)) * 0.07 * speedF : Math.sin(s.time * 1.4) * 0.02;
          const ffx = Math.sin(s.faceYaw), ffz = -Math.cos(s.faceYaw);
          const frx = Math.cos(s.faceYaw), frz = Math.sin(s.faceYaw);
          const pt = (along: number, side: number, up: number) => proj(s.px + ffx * along + frx * side, s.pz + ffz * along + frz * side, groundY + up);
          // shadow
          ctx.save();
          ctx.fillStyle = "rgba(0,0,0,0.22)";
          ctx.beginPath(); ctx.ellipse(p0.x, p0.y, Math.max(2, 0.55 * sc), Math.max(1, 0.16 * sc), 0, 0, Math.PI * 2); ctx.fill();
          ctx.lineCap = "round";
          const hipL = pt(0, -0.16, 0.98 + runBob), hipR = pt(0, 0.16, 0.98 + runBob);
          const hipC = pt(0, 0, 0.98 + runBob), shoulderC = pt(0, 0, 1.52 + runBob);
          const footL = pt(swing * 0.55, -0.18, Math.max(0.03, 0.12 + (moving ? Math.max(0, Math.cos(s.bob)) * 0.22 * speedF : 0)));
          const footR = pt(-swing * 0.55, 0.18, Math.max(0.03, 0.12 + (moving ? Math.max(0, -Math.cos(s.bob)) * 0.22 * speedF : 0)));
          const handL = pt(-swing * 0.45, -0.32, 1.02 + runBob), handR = pt(swing * 0.45, 0.32, 1.02 + runBob);
          const shoulderL = pt(0, -0.30, 1.50 + runBob), shoulderR = pt(0, 0.30, 1.50 + runBob);
          const headC = pt(0.04, 0, 1.80 + runBob);
          // back leg + back arm
          ctx.strokeStyle = "#1f2937"; ctx.lineWidth = Math.max(1.5, 0.15 * sc);
          ctx.beginPath(); ctx.moveTo(hipR.x, hipR.y); ctx.lineTo(footR.x, footR.y); ctx.stroke();
          ctx.strokeStyle = "#ff4d4d"; ctx.lineWidth = Math.max(1.5, 0.14 * sc);
          ctx.beginPath(); ctx.moveTo(shoulderR.x, shoulderR.y); ctx.lineTo(handR.x, handR.y); ctx.stroke();
          // torso
          ctx.strokeStyle = "#ff4d4d"; ctx.lineWidth = Math.max(2, 0.34 * sc);
          ctx.beginPath(); ctx.moveTo(hipC.x, hipC.y); ctx.lineTo(shoulderC.x, shoulderC.y); ctx.stroke();
          // shorts
          ctx.strokeStyle = "#1f2937"; ctx.lineWidth = Math.max(2, 0.30 * sc);
          ctx.beginPath(); ctx.moveTo(hipC.x, hipC.y); ctx.lineTo(hipC.x, hipC.y + 0.12 * sc); ctx.stroke();
          // head + hair
          ctx.fillStyle = "#ffd9b3"; ctx.beginPath(); ctx.arc(headC.x, headC.y, Math.max(2, 0.27 * sc), 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#2b1a0e"; ctx.beginPath(); ctx.arc(headC.x, headC.y - 0.10 * sc, Math.max(2, 0.26 * sc), Math.PI, Math.PI * 2); ctx.fill();
          // front leg + front arm
          ctx.strokeStyle = "#1f2937"; ctx.lineWidth = Math.max(1.5, 0.15 * sc);
          ctx.beginPath(); ctx.moveTo(hipL.x, hipL.y); ctx.lineTo(footL.x, footL.y); ctx.stroke();
          ctx.strokeStyle = "#ff4d4d"; ctx.lineWidth = Math.max(1.5, 0.14 * sc);
          ctx.beginPath(); ctx.moveTo(shoulderL.x, shoulderL.y); ctx.lineTo(handL.x, handL.y); ctx.stroke();
          // hands / shoes
          ctx.fillStyle = "#ffd9b3"; ctx.beginPath(); ctx.arc(handL.x, handL.y, Math.max(1.5, 0.09 * sc), 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(handR.x, handR.y, Math.max(1.5, 0.09 * sc), 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(footL.x, footL.y, Math.max(1.5, 0.10 * sc), 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(footR.x, footR.y, Math.max(1.5, 0.10 * sc), 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      for (const pt2 of s.particles) {
        const wy = pt2.kind === "dust" ? terrainH(pt2.x, pt2.y) + 0.4 : terrainH(pt2.x, pt2.y) + 1.6;
        const q = proj(pt2.x, pt2.y, wy);
        if (q.fwd <= 0.3) continue;
        ctx.globalAlpha = Math.max(0, 1 - pt2.life / pt2.max) * (pt2.kind === "dust" ? 0.45 : 0.7);
        ctx.fillStyle = pt2.kind === "dust" ? "#e8d9b0" : (day ? "#fff8b0" : "#ffd9ff");
        ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.8, pt2.size * q.scale * 0.7), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (s.speed > 19) {
        ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.5;
        for (let i = 0; i < 7; i++) {
          const a = hash2(i, Math.floor(performance.now() / 90), 77) * Math.PI * 2;
          const r1 = Math.min(W, H) * 0.32, r2 = r1 + 22 + hash2(i, 3, 5) * 26;
          ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
        }
      }
      const vig = ctx.createRadialGradient(cx, cy, Math.min(W, H) * 0.3, cx, cy, Math.max(W, H) * 0.72);
      vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, day ? "rgba(180,220,255,0.35)" : "rgba(20,8,40,0.5)");
      ctx.fillStyle = vig; ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.restore();

      // --- First-person hands / arms (hidden in third-person) ---
      if (u.view === "first") {
        const moving = s.speed > 0.6;
        const swing = moving && u.headBob ? Math.sin(s.bob) * 10 * speedF : Math.sin(s.time * 1.4) * 2;
        const handBob = moving && u.headBob ? Math.abs(Math.sin(s.bob)) * -8 * speedF : Math.sin(s.time * 1.4) * 2;
        const armY = H - H * 0.02 + handBob * (H / 700);
        const drawArm = (side: 1 | -1) => {
          const bx = cx + side * W * 0.16;
          const sway = side * swing * (W / 700);
          ctx.save();
          ctx.fillStyle = "#ff4d4d";
          ctx.beginPath();
          ctx.moveTo(bx - side * W * 0.045, H + 10);
          ctx.lineTo(bx - side * W * 0.015 + sway, armY - H * 0.13);
          ctx.lineTo(bx + side * W * 0.045 + sway, armY - H * 0.13);
          ctx.lineTo(bx + side * W * 0.07, H + 10);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(bx - side * W * 0.028 + sway, armY - H * 0.135, W * 0.055, H * 0.018);
          ctx.fillStyle = "#ffd9b3";
          ctx.beginPath();
          ctx.moveTo(bx - side * W * 0.028 + sway, armY - H * 0.14);
          ctx.lineTo(bx + side * W * 0.035 + sway, armY - H * 0.14);
          ctx.lineTo(bx + side * W * 0.028 + sway * 0.5, armY - H * 0.095);
          ctx.lineTo(bx - side * W * 0.02 + sway * 0.5, armY - H * 0.095);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        };
        drawArm(-1); drawArm(1);
      }

      if (!u.started) { ctx.fillStyle = "rgba(5,15,10,0.25)"; ctx.fillRect(0, 0, W, H); }
    }

    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    const s = state.current;
    s.px = 0; s.pz = 0; s.yaw = 0; s.pitch = 0; s.orbitYaw = 0; s.orbitPitch = -0.15; s.faceYaw = 0; s.dist = 0; s.speed = 0; s.eyeY = terrainH(0, 0) + 1.7; s.bob = 0;
    s.camX = 0; s.camZ = 0; s.camY = s.eyeY; s.camYaw = s.view === "third" ? 0 : 0; s.camPitch = s.view === "third" ? -0.15 : 0; s.viewTransition = 1;
    setHud(h => ({ ...h, x: 0, z: 0, dist: 0, speed: 0 }));
  };
  const togglePause = () => { if (started) setPaused(p => !p); };

  const joyRef = useRef<HTMLDivElement>(null);
  const onJoy = (e: React.PointerEvent) => {
    const el = joyRef.current!; const r = el.getBoundingClientRect();
    const cx2 = r.left + r.width / 2, cy2 = r.top + r.height / 2;
    let dx = (e.clientX - cx2) / (r.width / 2), dy = (e.clientY - cy2) / (r.height / 2);
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    state.current.joyX = dx; state.current.joyY = dy; setJoy({ dx, dy, active: true });
  };
  const endJoy = () => { state.current.joyX = 0; state.current.joyY = 0; setJoy({ dx: 0, dy: 0, active: false }); };

  // Look / orbit — drag on right side (touch) or desktop drag (third-person)
  const lookRef = useRef({ x: 0, y: 0, active: false });
  const onLook = (e: React.PointerEvent) => {
    if (!lookRef.current.active) return;
    const dx = e.clientX - lookRef.current.x, dy = e.clientY - lookRef.current.y;
    lookRef.current.x = e.clientX; lookRef.current.y = e.clientY;
    const s = state.current;
    if (s.view === "third") {
      const prev = s.orbitYaw;
      s.orbitYaw += dx * 0.0052;
      s.orbitPitch = Math.max(-0.55, Math.min(0.55, s.orbitPitch - dy * 0.0052));
      s.turnRate = s.turnRate * 0.6 + ((s.orbitYaw - prev) / 0.016) * 0.4;
    } else {
      const prev = s.yaw;
      s.yaw += dx * 0.0052;
      s.pitch = Math.max(-1.15, Math.min(1.15, s.pitch - dy * 0.0052));
      s.turnRate = s.turnRate * 0.6 + ((s.yaw - prev) / 0.016) * 0.4;
    }
  };

  const dirLabel = () => {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const yawForHeading = view === "third" ? state.current.orbitYaw : state.current.yaw;
    const idx = Math.round((((yawForHeading % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8;
    return dirs[idx];
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="relative h-full w-full overflow-x-clip bg-[var(--surface)] select-none">
      <canvas ref={canvasRef} onClick={() => { if (started && !isTouch && !locked && view === "first") lockMouse(); }} className="absolute inset-0 h-full w-full" aria-label="Infinite open world view" />

      {/* Touch look / orbit layer — right 62% of screen, below HUD/buttons */}
      {started && isTouch && (
        <div className="absolute inset-y-0 right-0 z-10 w-[62%] touch-none"
          onPointerDown={(e) => { lookRef.current = { x: e.clientX, y: e.clientY, active: true }; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
          onPointerMove={onLook}
          onPointerUp={() => { lookRef.current.active = false; }}
          onPointerCancel={() => { lookRef.current.active = false; }}
          aria-label={view === "third" ? "Drag to orbit camera" : "Drag to look around"} />
      )}

      {/* Desktop orbit drag — third-person, or first-person look when the page can't lock the mouse */}
      {started && !isTouch && (view === "third" || lockFailed) && (
        <div className="absolute inset-0 z-10 touch-none cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => { lookRef.current = { x: e.clientX, y: e.clientY, active: true }; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
          onPointerMove={onLook}
          onPointerUp={() => { lookRef.current.active = false; }}
          onPointerCancel={() => { lookRef.current.active = false; }}
          aria-label={view === "third" ? "Drag to orbit camera" : "Drag to look around"} />
      )}

      {/* Crosshair — first-person only */}
      {started && !paused && view === "first" && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[7px] w-[7px] rounded-full border border-black/30 bg-white/90 shadow" />
        </div>
      )}

      {/* HUD — top left */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 sm:left-5 sm:top-5 max-w-[calc(100vw-180px)]">
        <div className="rounded-2xl border border-white/20 bg-black/45 px-3 py-2.5 backdrop-blur-md sm:px-4 sm:py-3">
          <div className="font-display text-[clamp(16px,3.4vw,26px)] leading-none text-white">INFINITE WORLD <span className="text-[var(--accent)]">— {view === "first" ? "FIRST-PERSON" : "THIRD-PERSON"}</span></div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] sm:text-xs font-bold text-emerald-100">
            <span className="flex items-center gap-1"><Footprints size={13} /> {Math.floor(hud.dist).toLocaleString()} m</span>
            <span className="flex items-center gap-1"><Compass size={13} /> X {Math.floor(hud.x).toLocaleString()} · Z {Math.floor(hud.z).toLocaleString()}</span>
            <span className="flex items-center gap-1"><Gauge size={13} /> {(hud.speed * 3.6).toFixed(0)} km/h</span>
          </div>
          <div className="mt-1.5 text-[10px] sm:text-[11px] font-semibold text-white/70">Heading {dirLabel()} · {hud.chunks} chunks alive · {hud.fps} fps · No edge. Ever.</div>
        </div>
      </div>

      {/* Controls — top right */}
      <div className="absolute right-3 top-3 z-30 sm:right-5 sm:top-5 flex flex-wrap justify-end gap-2 max-w-[62vw] sm:max-w-none">
        <button onClick={toggleView} className="hud-btn !bg-[var(--accent)] !text-[#12230a] !border-[var(--accent)] flex items-center gap-1.5" aria-label="Toggle view">
          {view === "first" ? <Eye size={14} /> : <PersonStanding size={14} />}
          <Repeat size={13} /> View: {view === "first" ? "First-Person" : "Third-Person"}
        </button>
        <button className={`hud-btn ${autoRun ? "active" : ""}`} onClick={() => setAutoRun(v => !v)}>{autoRun ? <Pause size={13} className="inline -mt-0.5 mr-1" /> : <Play size={13} className="inline -mt-0.5 mr-1" />}Auto-Run</button>
        <button className="hud-btn" onClick={() => setDusk(v => !v)}>{dusk ? <Sun size={13} className="inline -mt-0.5 mr-1" /> : <Sunset size={13} className="inline -mt-0.5 mr-1" />}{dusk ? "Day" : "Dusk"}</button>
        <button className={`hud-btn ${headBob ? "active" : ""}`} onClick={() => setHeadBob(v => !v)}><Eye size={13} className="inline -mt-0.5 mr-1" />Head Bob {headBob ? "On" : "Off"}</button>
        <button className="hud-btn" onClick={reset}><RotateCcw size={13} className="inline -mt-0.5 mr-1" />Reset</button>
        <button className="hud-btn" onClick={togglePause}>{paused ? <Play size={13} className="inline -mt-0.5 mr-1" /> : <Pause size={13} className="inline -mt-0.5 mr-1" />}{paused ? "Resume" : "Pause"}</button>
      </div>

      {/* Bottom hints — desktop */}
      {!isTouch && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 sm:block">
          <div className="whitespace-nowrap rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[11px] font-bold text-white/85 backdrop-blur-md">
            {view === "first" ? "WASD to move · Mouse to look · Shift to sprint · Esc to unlock · V to switch view" : "WASD to move · Drag to orbit camera · Shift to sprint · V to switch view"}
          </div>
        </div>
      )}

      {/* Click-to-lock banner (desktop, unlocked, first-person only) */}
      {started && !paused && !isTouch && !locked && !lockFailed && view === "first" && (
        <button onClick={lockMouse} className="absolute left-1/2 top-[68%] z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-5 py-2.5 text-sm font-black tracking-wide text-white backdrop-blur-md hover:bg-black/85">
          <MousePointer2 size={16} /> CLICK TO LOCK MOUSE — Esc to unlock
        </button>
      )}

      {/* Virtual joystick — mobile / touch */}
      {isTouch && (
        <div className="absolute bottom-5 left-4 z-30 sm:bottom-6 sm:left-6">
          <div ref={joyRef} onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); onJoy(e); }} onPointerMove={(e) => { if (joy.active) onJoy(e); }} onPointerUp={endJoy} onPointerCancel={endJoy}
            className="relative h-[118px] w-[118px] touch-none rounded-full border-2 border-white/35 bg-black/30 backdrop-blur-sm" aria-label="Virtual joystick">
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black tracking-widest text-white/50">MOVE</div>
            <div className="absolute h-[52px] w-[52px] rounded-full bg-white/90 shadow-xl" style={{ left: `calc(50% + ${joy.dx * 30}px - 26px)`, top: `calc(50% + ${joy.dy * 30}px - 26px)` }} />
          </div>
        </div>
      )}

      {/* Sprint — touch */}
      {isTouch && (
        <button onPointerDown={() => setSprintTouch(true)} onPointerUp={() => setSprintTouch(false)} onPointerLeave={() => setSprintTouch(false)} onPointerCancel={() => setSprintTouch(false)}
          className={`absolute bottom-7 right-4 z-30 flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 font-black text-[11px] tracking-wider sm:bottom-8 sm:right-6 ${sprintTouch ? "bg-[var(--accent)] text-black border-[var(--accent)]" : "bg-black/40 text-white border-white/40 backdrop-blur-sm"}`}>
          <span className="flex flex-col items-center gap-0.5"><Zap size={20} />SPRINT</span>
        </button>
      )}

      {/* Paused banner */}
      {started && paused && <div className="absolute left-1/2 top-[22%] z-30 -translate-x-1/2 rounded-full bg-black/70 px-5 py-2.5 text-sm font-black tracking-widest text-white">PAUSED — press Resume to keep running</div>}

      {/* Start overlay */}
      {!started && (
        <div className="absolute inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-[560px] rounded-[28px] border border-white/15 bg-[#0b1f14]/95 p-6 text-center shadow-2xl sm:p-8">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-black"><Play size={22} /></div>
            <h1 className="font-display text-[clamp(28px,7vw,44px)] leading-[0.95] text-white">INFINITE<br /><span className="text-[var(--accent)]">WORLD</span> <span className="text-white/60 text-[0.55em] align-middle">{view === "first" ? "FIRST-PERSON" : "THIRD-PERSON"}</span></h1>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/90">Two ways to run the same endless world. Switch anytime — your position never resets. Press <b className="text-white">V</b> to switch First-Person / Third-Person.</p>
            <button onClick={toggleView} className="mt-4 w-full rounded-full border border-[var(--accent)] bg-[var(--accent)]/15 py-2.5 text-sm font-black tracking-wide text-[var(--accent)] hover:bg-[var(--accent)]/25">
              {view === "first" ? <Eye size={15} className="inline -mt-0.5 mr-1" /> : <PersonStanding size={15} className="inline -mt-0.5 mr-1" />} View: {view === "first" ? "First-Person" : "Third-Person"} — tap to switch
            </button>
            <div className="mt-4 grid grid-cols-2 gap-2 text-left text-[12px] font-semibold text-white/85">
              <div className="rounded-xl bg-white/10 p-3">👁️ <b>First-Person</b><br />Eye level · Click to lock mouse · WASD to move · Shift = Sprint · Esc to unlock · Center dot</div>
              <div className="rounded-xl bg-white/10 p-3">🏃 <b>Third-Person</b><br />Camera behind runner · Drag to orbit · WASD to move · Shift = Sprint · No pointer lock</div>
              <div className="rounded-xl bg-white/10 p-3">📱 <b>Mobile</b><br />Left joystick to move · Drag right side to look / orbit · SPRINT button</div>
              <div className="rounded-xl bg-white/10 p-3">🧭 <b>Auto-Run + Day / Dusk</b><br />Keeps moving forward · Switch the light · Works in both views</div>
            </div>
            <button onClick={startRun} className="mt-5 w-full rounded-full bg-[var(--accent)] py-3.5 text-base font-black tracking-wide text-[#12230a] hover:brightness-105 active:scale-[0.98]">CLICK TO RUN →</button>
            <p className="mt-3 text-[11px] text-white/50">Same place, same world — chunk generation is deterministic. Go far, come back, it will still be there.</p>
          </div>
        </div>
      )}
    </div>
  );
}
