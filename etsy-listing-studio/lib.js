// Pure helpers for Etsy Listing Studio. Loaded by index.html and by lib.test.cjs.
(function (root) {
  const r1 = n => Math.round(n * 10) / 10;

  // Fit a source image inside a destination frame, keeping the whole item visible.
  function fitRect(sw, sh, dw, dh, margin) {
    const bw = dw * (1 - 2 * margin), bh = dh * (1 - 2 * margin);
    const s = Math.min(bw / sw, bh / sh);
    const w = sw * s, h = sh * s;
    return { x: (dw - w) / 2, y: (dh - h) / 2, w, h };
  }

  // From a 256-bin luma histogram, find a linear stretch that maps the
  // 0.5% and 99.5% points to 0 and 255. Gain is capped at 1.6 and the stretch is
  // centred on the photo's mid-tone, so a low-contrast photo never turns dark or harsh.
  function autoLevels(hist) {
    const total = hist.reduce((a, b) => a + b, 0) || 1;
    let lo = 0, hi = 255, acc = 0;
    for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc >= total * 0.005) { lo = i; break; } }
    acc = 0;
    for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc >= total * 0.005) { hi = i; break; } }
    if (hi - lo < 10) return { gain: 1, offset: 0 };
    const gain = Math.min(1.6, 255 / (hi - lo));
    return { gain, offset: 127.5 - gain * (lo + hi) / 2 };
  }

  function cutWords(s, max) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (s.length <= max) return s;
    const cut = s.slice(0, max + 1);
    const sp = cut.lastIndexOf(' ');
    return (sp > max * 0.6 ? cut.slice(0, sp) : s.slice(0, max)).replace(/[\s,|\-–]+$/, '');
  }

  // Bring Claude's JSON within Etsy limits: title 140 chars, 13 tags of 20 chars.
  function cleanListing(o) {
    o = o && typeof o === 'object' ? o : {};
    const seen = new Set(), tags = [];
    for (const t of Array.isArray(o.tags) ? o.tags : []) {
      const v = cutWords(String(t).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' '), 20);
      if (v && !seen.has(v)) { seen.add(v); tags.push(v); }
      if (tags.length === 13) break;
    }
    const arr = a => (Array.isArray(a) ? a : []);
    return {
      ...o,
      title: cutWords(o.title, 140),
      tags,
      materials: arr(o.materials).map(String),
      styling: arr(o.styling).filter(s => s && typeof s === 'object'),
    };
  }

  // Phones send HEIC, "image/jpg" or no type at all: judge by type or by file name.
  function looksLikeImage(f) {
    const t = String(f && f.type || '').toLowerCase(), n = String(f && f.name || '').toLowerCase();
    if (t.startsWith('image/')) return true;
    if (t && !t.startsWith('application/octet-stream')) return false;
    return /\.(jpe?g|png|webp|gif|heic|heif|avif|bmp|tiff?)$/.test(n) || !t;
  }

  const cmToIn = cm => r1(cm / 2.54);
  const inToCm = inch => r1(inch * 2.54);

  const Lib = { fitRect, autoLevels, cleanListing, cutWords, looksLikeImage, cmToIn, inToCm };
  if (typeof module !== 'undefined' && module.exports) module.exports = Lib;
  else root.Lib = Lib;
})(typeof globalThis !== 'undefined' ? globalThis : this);
