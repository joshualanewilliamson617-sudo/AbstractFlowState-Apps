// Undo / redo for one project while its workspace is open. Every save of the project is a step
// (typing is grouped: a pause of about half a second ends a step). Up to 80 steps are kept.
const KEYS = ['name', 'category', 'kitId', 'business', 'services', 'menu', 'gallery', 'logoAssetId', 'heroAssetId', 'pages', 'site', 'notes'];
const snap = (p) => JSON.stringify(KEYS.map(k => p[k] ?? null));

export function createHistory(project, { onApply, max = 80, wait = 500 } = {}) {
  const undo = [snap(project)], redo = [];
  let timer = null, applying = false, listeners = new Set();
  const tell = () => listeners.forEach(fn => fn({ canUndo: undo.length > 1 || !!timer, canRedo: redo.length > 0 }));
  function commit() {
    clearTimeout(timer); timer = null;
    const s = snap(project);
    if (s !== undo[undo.length - 1]) { undo.push(s); if (undo.length > max) undo.shift(); redo.length = 0; }
    tell();
  }
  function apply(s) {
    applying = true;
    const vals = JSON.parse(s);
    KEYS.forEach((k, i) => { if (vals[i] === null && project[k] === undefined) return; project[k] = vals[i]; });
    try { onApply?.(); } finally { applying = false; }
    tell();
  }
  return {
    /** Call after every change to the project. */
    note() { if (applying) return; clearTimeout(timer); timer = setTimeout(commit, wait); tell(); },
    undo() {
      if (timer) commit();
      if (undo.length < 2) return false;
      redo.push(undo.pop()); apply(undo[undo.length - 1]); return true;
    },
    redo() {
      if (timer) commit();
      if (!redo.length) return false;
      const s = redo.pop(); undo.push(s); apply(s); return true;
    },
    get canUndo() { return undo.length > 1 || !!timer; },
    get canRedo() { return redo.length > 0; },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    destroy() { clearTimeout(timer); listeners.clear(); },
  };
}
