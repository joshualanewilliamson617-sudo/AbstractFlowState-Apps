// In-browser image pipeline: fix phone-photo rotation, resize, compress (WebP, JPEG fallback).
// Big phone photos (4-12 MB) become ~100-300 KB before they are ever stored.

const LIMITS = { logo: 512, photo: 1600, hero: 1920, gallery: 1600, team: 800, signature: 1200 };

function canWebp() {
  const c = document.createElement('canvas'); c.width = c.height = 1;
  return c.toDataURL('image/webp').startsWith('data:image/webp');
}
let webp = null;

/**
 * Resize and compress an image file.
 * @param {File|Blob} file
 * @param {object} o  kind: logo|photo|hero|gallery|team; quality 0-1
 * @returns {Promise<{blob, width, height, mime, bytes, originalBytes}>}
 */
export async function processImage(file, { kind = 'photo', quality = 0.8 } = {}) {
  if (!/^image\//.test(file.type) && !/\.(jpe?g|png|webp|gif|heic|avif|bmp)$/i.test(file.name || '')) throw new Error('That file is not an image.');
  if (/svg/.test(file.type)) throw new Error('SVG logos are not supported yet. Please upload a PNG or JPG.');
  const max = LIMITS[kind] || 1600;
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch { bmp = await loadViaImg(file); }
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * scale)), h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { alpha: kind === 'logo' });
  g.imageSmoothingQuality = 'high';
  if (kind !== 'logo') { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); }
  g.drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  if (webp === null) webp = canWebp();
  // Logos keep transparency: WebP if possible, otherwise PNG. Photos: WebP, otherwise JPEG.
  const mime = webp ? 'image/webp' : kind === 'logo' ? 'image/png' : 'image/jpeg';
  const blob = await new Promise((res, rej) => canvas.toBlob(b => b ? res(b) : rej(new Error('Could not compress this image.')), mime, quality));
  // If compression made it bigger (tiny or already-optimized files), keep the original.
  if (blob.size > file.size && scale === 1 && /image\/(webp|jpeg|png)/.test(file.type)) {
    return { blob: file, width: w, height: h, mime: file.type, bytes: file.size, originalBytes: file.size };
  }
  return { blob, width: w, height: h, mime: blob.type || mime, bytes: blob.size, originalBytes: file.size };
}

function loadViaImg(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(Object.assign(img, { width: img.naturalWidth, height: img.naturalHeight })); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('This image format cannot be opened in this browser. Try a JPG or PNG.')); };
    img.src = url;
  });
}

/** Average a few pixels for quick checks (used to warn about very dark/light logos). */
export async function sampleColors(blob, n = 6) {
  const bmp = await createImageBitmap(blob); const s = 24;
  const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d'); g.drawImage(bmp, 0, 0, s, s);
  const d = g.getImageData(0, 0, s, s).data; const out = [];
  for (let i = 0; i < n; i++) { const p = ((i * 97) % (s * s)) * 4; out.push([d[p], d[p + 1], d[p + 2], d[p + 3]]); }
  return out;
}
