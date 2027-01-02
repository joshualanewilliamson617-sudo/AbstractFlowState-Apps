// Passing a design between Core 43's editor tools in this window (Core 12 text or 3D picture ->
// Core 17), without saving it anywhere first. One design waits at a time.
let waiting = null;
/** blob: image Blob, name: short label for it. */
export function sendToPrint(blob, name = 'Design') { waiting = { blob, name: String(name).slice(0, 60) }; }
export function takeDesign() { const w = waiting; waiting = null; return w; }
export const hasDesign = () => !!waiting;
