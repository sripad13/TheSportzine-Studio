// Thumbnail engine: formats, brands, text fitting, photo placement and logo placement.
// templates.js draws with these helpers; index.html runs the page.
const FMT = {
  // Safe box per format. YouTube keeps clear of the duration badge (bottom right).
  // Reels keep everything inside the centre 3:4 crop shown on the profile grid.
  yt: { W: 1920, H: 1080, l: 72, t: 60, r: 1848, b: 1020, badge: { x: 1630, y: 930 } },
  reel: { W: 1080, H: 1920, l: 76, t: 306, r: 1004, b: 1614, grid: { y: 240, h: 1440 } }
};
const WHITE = '#ffffff', INK = '#0b0b0d';
// Each brand: type, colour schemes and the shape taken from its logo.
// logo: 'white:#hex' recolours the white parts, 'all:#hex' recolours the whole mark.
const BRANDS = {
  sportzine: { name: 'TheSportzine', font: s => `400 ${s}px "League Gothic", Impact, sans-serif`, small: s => `800 ${s}px Inter, Arial, sans-serif`, caps: 1, lh: 1.17, hi: 'colour', logos: ['sportzine-word', 'sportzine-icon'], outline: '#ffeb00',
    schemes: [{ n: 'Midnight', g: '#0c0a11', g2: '#262038', ink: WHITE, a: '#ffeb00', on: '#0c0a11' }, { n: 'Yellow', g: '#ffeb00', g2: '#ffd000', ink: '#0c0a11', a: '#d3122a', on: WHITE, logo: 'all:#0c0a11' }, { n: 'Navy', g: '#07183a', g2: '#12418c', ink: WHITE, a: '#ffeb00', on: '#07183a' }] },
  racing: { name: 'Racing Sector', font: s => `italic 800 ${s}px "Barlow Condensed", Impact, sans-serif`, small: s => `italic 800 ${s}px "Barlow Condensed", Impact, sans-serif`, caps: 1, lh: 1.2, hi: 'box', skew: -.21, chip: .68, logos: ['racing'], outline: WHITE,
    schemes: [{ n: 'Red', g: '#b80102', g2: '#e81212', ink: WHITE, a: WHITE, on: '#b80102' }, { n: 'Carbon', g: '#0e0f12', g2: '#2b2e35', ink: WHITE, a: '#e10600', on: WHITE }, { n: 'White', g: '#f3f3f1', g2: '#d9dadb', ink: '#101114', a: '#d00404', on: WHITE, logo: 'all:#b80102' }] },
  explayined: { name: 'Explayined', font: s => `800 ${s}px Sora, Arial, sans-serif`, small: s => `800 ${s}px Sora, Arial, sans-serif`, caps: 0, lh: 1.42, hi: 'box', round: 1, logos: ['explayined-word', 'explayined-icon'], outline: WHITE,
    schemes: [{ n: 'Black', g: '#050505', g2: '#23261a', ink: WHITE, a: '#d0fc24', on: '#0a0a0a' }, { n: 'Lime', g: '#d0fc24', g2: '#b2e000', ink: '#0a0a0a', a: '#0a0a0a', on: '#d0fc24', logo: 'all:#0a0a0a' }, { n: 'Violet', g: '#2a1066', g2: '#5a2bd0', ink: WHITE, a: '#d0fc24', on: '#160738' }] },
  crimes: { name: 'Terrible Crimes', font: s => `400 ${s}px Anton, Impact, sans-serif`, small: s => `700 ${s}px "Courier Prime", "Courier New", monospace`, caps: 1, lh: 1.24, hi: 'box', logos: ['crimes-word', 'crimes-icon'], outline: null,
    schemes: [{ n: 'Midnight', g: '#040411', g2: '#2b0709', ink: WHITE, a: '#ff1414', on: WHITE }, { n: 'Blood', g: '#8d0508', g2: '#c50d10', ink: WHITE, a: '#050510', on: WHITE, logo: 'all:#ffffff' }, { n: 'Evidence', g: '#e9e2d0', g2: '#cfc4a8', ink: '#0d0c12', a: '#c50d10', on: WHITE, logo: 'white:#0d0c12' }] },
  footballores: { name: 'Footballores', font: s => `400 ${s}px "Archivo Black", Impact, sans-serif`, small: s => `400 ${s}px "Archivo Black", Arial, sans-serif`, caps: 1, lh: 1.2, hi: 'colour', logos: ['footballores'], outline: WHITE,
    schemes: [{ n: 'Blue', g: '#0405fe', g2: '#0003a8', ink: WHITE, a: '#bbfe05', on: '#02027a' }, { n: 'Lime', g: '#bbfe05', g2: '#93d400', ink: '#02027a', a: '#0405fe', on: WHITE, logo: 'all:#0405fe' }, { n: 'Night', g: '#05061c', g2: '#0b0f63', ink: WHITE, a: '#bbfe05', on: '#05061c' }] },
  cricketores: { name: 'Cricketores', font: s => `800 ${s}px Montserrat, Arial, sans-serif`, small: s => `800 ${s}px Montserrat, Arial, sans-serif`, caps: 0, lh: 1.4, hi: 'colour', logos: ['cricketores-word', 'cricketores-icon'], outline: WHITE,
    schemes: [{ n: 'Turf', g: '#0b3d05', g2: '#1f7a12', ink: WHITE, a: '#ffdc0a', on: '#0a2c04' }, { n: 'Floodlight', g: '#06120a', g2: '#12502a', ink: WHITE, a: '#ffdc0a', on: '#06120a' }, { n: 'White ball', g: '#f5f3ea', g2: '#dcdac8', ink: '#0b3d05', a: '#0f6b2a', on: WHITE, logo: 'all:#0b3d05' }] },
  goszips: { name: 'Goszips', font: s => `400 ${s}px "Abril Fatface", Georgia, serif`, small: s => `700 ${s}px Inter, Arial, sans-serif`, caps: 0, lh: 1.5, hi: 'colour', round: 1, logos: ['goszips'], outline: WHITE,
    schemes: [{ n: 'Marquee', g: '#120207', g2: '#5c0d33', ink: WHITE, a: '#ffc22e', on: '#2a0716' }, { n: 'Pink', g: '#c4075a', g2: '#7a0336', ink: WHITE, a: '#ffd05a', on: '#2a0716' }, { n: 'Blush', g: '#ffe1ea', g2: '#ffbcd1', ink: '#2a0716', a: '#c4075a', on: WHITE }] }
};

// ---- Per-draw state, set by render() ----
let c, K = 1, W, H, Z, B, P, S, V, TPL, YT, LOGO = null, hits = [], ring = null;
const imgs = {}, tints = {};
const mk = (w, h) => { const x = document.createElement('canvas'); x.width = Math.max(1, Math.round(w)); x.height = Math.max(1, Math.round(h)); return x; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const isLight = hex => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 140; };

// Draw on a separate layer the size of the canvas, then place it.
function layer(fn) {
  const main = c, l = mk(W * K, H * K); c = l.getContext('2d'); c.scale(K, K); fn(); c = main;
  c.drawImage(l, 0, 0, W, H);
}
const poly = pts => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
const fillPoly = (pts, col) => { poly(pts); c.fillStyle = col; c.fill(); };
const rect = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const clipped = (path, fn) => { c.save(); path(); c.clip(); fn(); c.restore(); };
function grad(x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
function glow(x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
// Ground-coloured fade so text stays readable on any photo. side: left, right, top, bottom.
function scrim(side, size, a = .96) {
  logoShade();
  const col = P.g, st = [[0, rgba(col, a)], [.35, rgba(col, a * .86)], [.7, rgba(col, a * .36)], [1, rgba(col, 0)]];
  c.fillStyle = side === 'left' ? grad(0, 0, size, 0, st) : side === 'right' ? grad(W, 0, W - size, 0, st) : side === 'top' ? grad(0, 0, 0, size, st) : grad(0, H, 0, H - size, st);
  c.fillRect(0, 0, W, H);
}

// ---- Text ----
const caseOf = t => { t = String(t || '').trim(); return B.caps ? t.toUpperCase() : t; };
const clean = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const capCache = {};
function capOf(font) { const k = font(100); if (!capCache[k]) { c.save(); c.font = k; capCache[k] = c.measureText('H').actualBoundingBoxAscent / 100 || .72; c.restore(); } return capCache[k]; }
// Split into words, marking those that match a highlight phrase (phrases are separated by commas).
function words(text, hi) {
  const lines = caseOf(text).split('\n').map(l => l.trim().split(/\s+/).filter(Boolean).map(t => ({ t }))).filter(l => l.length), flat = lines.flat();
  String(hi || '').split(',').map(p => p.trim().split(/\s+/).map(clean).filter(Boolean)).filter(p => p.length).forEach(p => {
    for (let i = 0; i + p.length <= flat.length; i++) if (p.every((w, j) => clean(flat[i + j].t) === w)) p.forEach((_, j) => flat[i + j].hi = 1);
  });
  return lines;
}
const BOXPAD = .13;
function lineW(line, sp, boxed) { let w = 0; line.forEach((q, i) => { const prev = line[i - 1]; if (i) w += sp; if (boxed && q.hi && !prev?.hi) w += BOXPAD * 100 * (i ? 1 : 1); if (boxed && q.hi && !line[i + 1]?.hi) w += BOXPAD * 100; w += q.w; }); return w; }
// Largest size at which the text fits the box, with the lines evened out.
function fit(text, w, h, o = {}) {
  const font = o.font || B.font, hiStyle = o.hiStyle || B.hi, boxed = hiStyle !== 'colour', cap = capOf(font), paras = words(text, o.hi), hasBox = boxed && paras.flat().some(q => q.hi);
  const lh = cap * (o.lh || B.lh) + (hasBox ? .06 : 0);
  c.save(); c.font = font(100); paras.flat().forEach(q => q.w = c.measureText(q.t).width); const sp = c.measureText(' ').width; c.restore();
  const wrap = lim => { const out = []; paras.forEach(p => { let cur = []; p.forEach(q => { if (cur.length && lineW([...cur, q], sp, boxed) > lim) { out.push(cur); cur = [q]; } else cur.push(q); }); if (cur.length) out.push(cur); }); return out; };
  const widest = ls => Math.max(1, ...ls.map(l => lineW(l, sp, boxed)));
  const scale = (o.scale ?? 1) * (o.plain ? 1 : S.size), maxS = (o.max || 1200);
  let lo = 10, hi = maxS, best = null;
  const lineCap = o.lines || 99, tail = (hasBox ? .075 : 0) + (B.caps ? 0 : .12);
  for (let i = 0; i < 16; i++) {
    const s = (lo + hi) / 2, ls = wrap(w / s * 100), ok = widest(ls) * s / 100 <= w + .5 && ((ls.length - 1) * lh + cap) * s + tail * s <= h && ls.length <= lineCap;
    if (ok) { best = { s, ls }; lo = s; } else hi = s;
  }
  best = best || { s: 10, ls: wrap(1e9) };
  const s = best.s * Math.min(1, scale), n = best.ls.length;
  let a = widest(best.ls) * .5, b = w / best.s * 100;
  for (let i = 0; i < 12; i++) { const m = (a + b) / 2, l2 = wrap(m); if (l2.length <= n && widest(l2) <= m + .5) b = m; else a = m; }
  const ls = wrap(b);
  return { s, font, ls: ls.length === n ? ls : best.ls, sp, lh: lh * s, cap: cap * s, h: ((n - 1) * lh + cap) * s, w: widest(ls) * s / 100, boxed, hiStyle };
}
// Draw a fitted block with its top edge (cap height) at y.
function put(f, x, y, align = 'left', o = {}) {
  const k = f.s / 100, ink = o.ink || P.ink, acc = o.a || P.a, on = o.on || P.on;
  c.save(); c.font = f.font(f.s); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  f.ls.forEach((line, i) => {
    const total = lineW(line, f.sp, f.boxed) * k, by = y + f.cap + i * f.lh; let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
    const pos = [], runs = []; let run = null;
    line.forEach((q, j) => {
      if (j) cx += f.sp * k;
      if (f.boxed && q.hi && !line[j - 1]?.hi) { run = { x: cx }; cx += BOXPAD * f.s; }
      pos.push(cx); cx += q.w * k;
      if (f.boxed && q.hi && !line[j + 1]?.hi) { cx += BOXPAD * f.s; run.w = cx - run.x; runs.push(run); }
    });
    const desc = B.caps ? 0 : .13 * f.s, t = by - f.cap - f.s * .075, bh = f.cap + f.s * .15 + desc;
    runs.forEach(q => { const sk = (B.skew || 0) * bh; if (B.round) { rr(q.x, t, q.w, bh, f.s * .14); c.fillStyle = acc; c.fill(); } else fillPoly([[q.x - sk / 2, t], [q.x + q.w - sk / 2, t], [q.x + q.w + sk / 2, t + bh], [q.x + sk / 2, t + bh]], acc); });
    if (f.hiStyle === 'redact') return line.forEach((q, j) => { if (!q.hi) { c.fillStyle = ink; c.fillText(q.t, pos[j], by); } });
    if (o.shadow) { c.shadowColor = rgba(P.g, .75); c.shadowBlur = f.s * .16 * K; }
    line.forEach((q, j) => { const h = q.hi; if (h && f.boxed) c.shadowBlur = 0; c.fillStyle = h ? (f.boxed ? on : acc) : ink; c.fillText(q.t, pos[j], by); if (h && f.boxed && o.shadow) c.shadowBlur = f.s * .16 * K; });
    c.shadowBlur = 0;
  });
  c.restore();
  return { x: align === 'center' ? x - f.w / 2 : align === 'right' ? x - f.w : x, y, w: f.w, h: f.h, b: y + f.h };
}
// One line of small type. Returns its width.
function label(t, x, y, size, col, align = 'left', maxW = 1e4, font = B.small) {
  t = caseOf(t); if (!t) return 0;
  c.save(); c.font = font(size); const w0 = c.measureText(t).width; if (w0 > maxW) { size *= maxW / w0; c.font = font(size); }
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'alphabetic'; const cap = capOf(font) * size; c.fillText(t, x, y + cap / 2); const w = c.measureText(t).width; c.restore(); return w;
}
// Tag chip in the brand's shape. y is the top edge.
function chip(t, x, y, h, o = {}) {
  t = caseOf(t); if (!t) return { w: 0, h: 0 };
  let s = h * (B.chip || .5); c.save(); c.font = B.small(s); let tw = c.measureText(t).width; const mw = (o.maxW || 1e4) - h * .8; if (tw > mw) { s *= mw / tw; tw = mw; } c.restore();
  const w = tw + h * .8, x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x, bg = o.bg || P.a, fg = o.fg || P.on, sk = (B.skew || 0) * h;
  if (B.tag) { B.tag(x0, y, w, h, bg); }
  else if (B.round) { rr(x0, y, w, h, h / 2); c.fillStyle = bg; c.fill(); }
  else if (S.brand === 'cricketores') { rr(x0, y, w, h, [h / 2, h * .14, h / 2, h * .14]); c.fillStyle = bg; c.fill(); }
  else if (B === BRANDS.footballores) fillPoly([[x0, y], [x0 + w, y], [x0 + w, y + h * .72], [x0 + w - h * .28, y + h], [x0, y + h]], bg);
  else fillPoly([[x0 - sk / 2, y], [x0 + w - sk / 2, y], [x0 + w + sk / 2, y + h], [x0 + sk / 2, y + h]], bg);
  label(t, x0 + w / 2, y + h / 2, s, fg, 'center');
  return { x: x0, y, w, h };
}

// ---- Logo ----
function logoImg(name, mode) {
  const im = imgs[name]; if (!im || !mode) return im;
  const key = name + mode; if (tints[key]) return tints[key];
  const [kind, hex] = mode.split(':'), cv = mk(im.width, im.height), x = cv.getContext('2d'); x.drawImage(im, 0, 0);
  if (kind === 'all') { x.globalCompositeOperation = 'source-in'; x.fillStyle = hex; x.fillRect(0, 0, cv.width, cv.height); }
  else { const d = x.getImageData(0, 0, cv.width, cv.height), n = parseInt(hex.slice(1), 16); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 1] > 200 && d.data[i + 2] > 200) { d.data[i] = n >> 16; d.data[i + 1] = n >> 8 & 255; d.data[i + 2] = n & 255; } x.putImageData(d, 0, 0); }
  return tints[key] = cv;
}
const logoName = () => B.logos[Math.min(S.logo, B.logos.length - 1)];
function logoRect() {
  if (S.pos === 'off') return null;
  const im = imgs[logoName()]; if (!im) return null;
  // Same visual weight for wide and square marks.
  const ar = im.width / im.height, area = (YT ? 38000 : 31000) * S.logoSize * S.logoSize; let h = Math.sqrt(area / ar), w = h * ar; const cap = 470 * S.logoSize; if (w > cap) { w = cap; h = w / ar; }
  const p = S.pos === 'auto' ? ((!YT && TPL.reelPos) || TPL.pos || 'tl') : S.pos, right = p[1] === 'r', bottom = p[0] === 'b', r = YT && right && bottom ? FMT.yt.badge.x - 24 : Z.r;
  return { x: right ? r - w : Z.l, y: bottom ? Z.b - h : Z.t, w, h, right, bottom };
}
// Soft shade from the edge behind a logo that sits on a photo. Drawn once, before any text.
let shaded = false;
function logoShade() { const l = LOGO; if (shaded || !l || !TPL.onPhoto) return; shaded = true; const x = l.right ? W : 0, y = YT ? (l.bottom ? H : 0) : l.y + l.h / 2, r = (YT ? 400 : 300) + l.w * .75, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(P.g, .96)); g.addColorStop(.5, rgba(P.g, .78)); g.addColorStop(1, rgba(P.g, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
function drawLogo() {
  const l = LOGO; if (!l) return;
  c.drawImage(logoImg(logoName(), P.logo), l.x, l.y, l.w, l.h);
}
// Part of the safe box that is free of the logo and the YouTube duration badge.
function area(x = Z.l, w = Z.r - Z.l, y0 = Z.t, y1 = Z.b) {
  const gap = YT ? 54 : 50, l = LOGO; let t = y0, b = y1;
  if (l && l.x < x + w && l.x + l.w > x) { if (l.bottom) b = Math.min(b, l.y - gap); else t = Math.max(t, l.y + l.h + gap); }
  if (YT && x + w > FMT.yt.badge.x + 10) b = Math.min(b, FMT.yt.badge.y - 10);
  return { x, y: t, w, h: b - t, r: x + w, b };
}
// A bottom strip that sits beside the logo and duration badge instead of above them.
function strip(h) {
  let x = Z.l, r = YT ? FMT.yt.badge.x - 30 : Z.r; const l = LOGO;
  if (YT && l?.bottom) { if (l.right) r = l.x - 50; else x = l.x + l.w + 50; }
  const b = !YT && l?.bottom ? l.y - 46 : Z.b; return { x, y: b - h, w: r - x, h, r, b };
}
// Tag, headline and optional small line, stacked in a box.
function block(a, o = {}) {
  const tagH = YT ? 74 : 72, tag = o.tag !== undefined ? o.tag : V('tag'), th = tag ? tagH + 34 : 0, sub = o.sub ? (YT ? 82 : 78) : 0, text = o.text !== undefined ? o.text : V('head');
  const f = fit(text, a.w, a.h - th - sub, { hi: V('hi'), max: o.max || (YT ? 330 : 300), lines: o.lines, hiStyle: o.hiStyle }), hh = th + f.h + sub, v = o.v || 'mid';
  let y = v === 'top' ? a.y : v === 'bot' ? a.b - hh : a.y + (a.h - hh) / 2; const al = o.align || 'left', x = al === 'center' ? a.x + a.w / 2 : al === 'right' ? a.r : a.x, top = y;
  if (tag) { chip(tag, x, y, tagH, { align: al, maxW: a.w }); y += th; }
  const t = put(f, x, y, al, { shadow: o.shadow });
  if (sub) label(o.sub, x, t.b + sub * .66, YT ? 40 : 38, P.ink, al, a.w);
  return { ...t, top, b: t.b + sub, f };
}

// ---- Photos ----
// Placeholder figure, drawn in the brand's colours until a photo is added.
const phs = {};
function figure(i) {
  const key = S.brand + S.scheme + i; if (phs[key]) return phs[key];
  const cv = mk(1000, 1200), x = cv.getContext('2d'), lit = isLight(P.g), hues = lit ? ['#8b8f98', '#5e636e'] : ['#d5d8e0', '#6c7280'], cx = 500; if (i % 2) { x.translate(1000, 0); x.scale(-1, 1); }
  const g = x.createLinearGradient(200, 0, 900, 1200); g.addColorStop(0, hues[0]); g.addColorStop(1, hues[1]);
  x.fillStyle = g; x.beginPath(); x.moveTo(20, 1200); x.bezierCurveTo(30, 960, 90, 850, 300, 790); x.bezierCurveTo(390, 760, 410, 730, 410, 640); x.lineTo(590, 640); x.bezierCurveTo(590, 730, 610, 760, 700, 790); x.bezierCurveTo(910, 850, 970, 960, 980, 1200); x.closePath(); x.fill();
  if (S.brand === 'racing') { // helmet
    x.beginPath(); x.moveTo(250, 420); x.bezierCurveTo(240, 130, 420, 60, 540, 70); x.bezierCurveTo(740, 85, 800, 270, 780, 470); x.lineTo(760, 640); x.bezierCurveTo(740, 730, 560, 760, 420, 730); x.bezierCurveTo(300, 700, 255, 600, 250, 420); x.fill();
    x.fillStyle = '#15171c'; x.beginPath(); x.moveTo(236, 330); x.bezierCurveTo(400, 290, 560, 300, 690, 350); x.lineTo(680, 480); x.bezierCurveTo(540, 520, 380, 520, 250, 490); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.moveTo(280, 345); x.lineTo(420, 325); x.lineTo(360, 480); x.lineTo(270, 470); x.fill();
  } else { x.beginPath(); x.ellipse(cx, 370, 212, 278, 0, 0, 7); x.fill(); }
  const s = x.createLinearGradient(cx, 0, 1000, 0); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,.42)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = s; x.fillRect(0, 0, 1000, 1200);
  return phs[key] = cv;
}
function scene(i) {
  const key = 's' + S.brand + S.scheme + i; if (phs[key]) return phs[key];
  const cv = mk(1400, 1400), x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 1400, 1400), t = i % 2; g.addColorStop(0, t ? '#5b6170' : '#3c4150'); g.addColorStop(1, t ? '#2b2e38' : '#1b1d25'); x.fillStyle = g; x.fillRect(0, 0, 1400, 1400);
  const r = x.createRadialGradient(700, 520, 0, 700, 520, 760); r.addColorStop(0, 'rgba(255,255,255,.26)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 1400, 1400);
  x.drawImage(figure(i), 260, 310, 900, 1090); return phs[key] = cv;
}
const place = i => S.place[`${S.fmt}:${S.tpl}:${i}`] || { x: 0, y: 0, z: 1 };
// Photo filling a box. The caller clips. bx: outline used for drag hit-testing.
function photo(i, x, y, w, h, o = {}) {
  const s = S.slots[i], im = s?.img || scene(i), p = place(i), k = Math.max(w / im.width, h / im.height) * p.z, iw = im.width * k, ih = im.height * k;
  const dx = Math.min(0, Math.max(w - iw, (w - iw) * (o.fx ?? .5) + p.x)), dy = Math.min(0, Math.max(h - ih, (h - ih) * (o.fy ?? .22) + p.y));
  c.save(); if (s?.flip) { c.translate(2 * x + w, 0); c.scale(-1, 1); }
  const fx = s?.flip ? w - iw - dx : dx; c.imageSmoothingQuality = 'high'; c.drawImage(im, x + fx, y + dy, iw, ih); c.restore();
  if (o.grey) { c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(x, y, w, h); c.restore(); }
  hits.push({ i, x, y, w, h });
}
// White or brand-coloured sticker edge, made once per cut-out.
function edged(cut, col, px) {
  const key = col + px; cut._e = cut._e || {}; if (cut._e[key]) return cut._e[key];
  const pad = px + 2, m = mk(cut.width + pad * 2, cut.height + pad * 2), x = m.getContext('2d');
  for (let a = 0; a < 28; a++) x.drawImage(cut, pad + Math.cos(a / 28 * 6.283) * px, pad + Math.sin(a / 28 * 6.283) * px);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, m.width, m.height); return cut._e[key] = { m, pad };
}
// Main subject. A cut-out stands on `bottom`; an uncut photo fills `zone` and fades into the background on `fade`.
// A whole photo (not cut out) as the backdrop, for templates where the player stands in the middle of the words. hero() then has nothing left to draw.
let backed = false;
const uncut = i => { const s = S.slots[i]; return !!s?.img && !(s.useCut && s.cut); };
function backdrop(i) {
  if (!uncut(i)) return false; photo(i, 0, 0, W, YT ? H : H * .76, { fy: .15 }); if (!YT) { c.fillStyle = grad(0, H * .5, 0, H * .76, [[0, rgba(P.g, 0)], [1, P.g]]); c.fillRect(0, H * .5, W, H * .27); }
  c.fillStyle = rgba(P.g, .3); c.fillRect(0, 0, W, H); shadeLogo(); return backed = true;
}
const shadeLogo = () => { const was = TPL.onPhoto; TPL.onPhoto = 1; logoShade(); TPL.onPhoto = was; };
function hero(i, { cx, bottom, h, maxW, zone, fade }) {
  if (backed) return;
  const s = S.slots[i], cut = s?.img ? (s.useCut ? s.cut : null) : figure(i);
  if (!cut) {
    // Hide the channel's shapes first, so they don't show through the fading edge.
    if (fade === 'left') { c.fillStyle = grad(zone.x - W * .16, 0, zone.x + W * .06, 0, [[0, rgba(P.g, 0)], [1, P.g]]); c.fillRect(zone.x - W * .16, 0, W, YT ? H : zone.h); }
    layer(() => {
      photo(i, zone.x, zone.y, zone.w, zone.h); c.globalCompositeOperation = 'destination-in';
      const cl = 'rgba(0,0,0,0)', bl = '#000';
      c.fillStyle = fade === 'left' ? grad(zone.x, 0, zone.x + zone.w * .5, 0, [[0, cl], [1, bl]]) : fade === 'both' ? grad(zone.x, 0, zone.x + zone.w, 0, [[0, cl], [.22, bl], [.78, bl], [1, cl]]) : grad(0, zone.y + zone.h, 0, zone.y + zone.h * .6, [[0, cl], [1, bl]]);
      c.fillRect(0, 0, W, H);
    }); if (!YT) shadeLogo(); return;
  }
  const p = place(i); let k = h / cut.height; if (maxW && cut.width * k > maxW) k = maxW / cut.width; k *= p.z;
  const w = cut.width * k, hh = cut.height * k, x = cx - w / 2 + p.x, y = bottom - hh + p.y;
  c.save(); if (s?.flip) { c.translate(2 * x + w, 0); c.scale(-1, 1); } c.imageSmoothingQuality = 'high';
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 60 * K; c.shadowOffsetY = 10 * K;
  if (S.outline && B.outline) { const e = edged(cut, P.logo && isLight(P.g) ? WHITE : B.outline, Math.max(2, Math.round(9 / k))); c.drawImage(e.m, x - e.pad * k, y - e.pad * k, e.m.width * k, e.m.height * k); c.shadowColor = 'transparent'; }
  c.drawImage(cut, x, y, w, hh); c.restore();
  hits.push({ i, x, y, w, h: hh });
}

// ---- Backgrounds, built from each logo's shapes ----
// fx, fy: where the subject stands, so the shapes sit behind it.
function ground(fx = W * .72, fy = H * .5, quiet = false) {
  c.fillStyle = grad(0, 0, W, H, [[0, P.g], [.45, P.g], [1, P.g2]]); c.fillRect(0, 0, W, H);
  const R = Math.max(W, H);
  if (B.back) B.back(fx, fy, quiet);
  else if (S.brand === 'sportzine') {
    glow(fx, fy, R * .42, isLight(P.g) ? WHITE : P.a, isLight(P.g) ? .6 : .3);
    const im = logoImg('sportzine-icon', 'all:' + P.ink), h = H * (YT ? 1.25 : .72); if (im) { c.save(); c.globalAlpha = .07; c.drawImage(im, fx - h * .45, fy - h * .5, h * .907, h); c.restore(); }
  } else if (S.brand === 'racing') {
    const lit = isLight(P.g), sh = lit ? '#101114' : P.n === 'Red' ? '#5c0000' : '#000000';
    for (let i = 0; i < 5; i++) { const x = fx - R * .2 + i * R * .13, w = R * (.05 - i * .007); fillPoly([[x + H * .21, 0], [x + H * .21 + w, 0], [x + w, H], [x, H]], rgba(i % 2 ? P.a : sh, i % 2 ? .12 : .28)); }
    const q = YT ? 34 : 32, n = Math.ceil(W / q) + 2; c.save(); c.globalAlpha = .9; for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) if ((i + r) % 2) fillPoly([[i * q - r * 7, H - (2 - r) * q], [(i + 1) * q - r * 7, H - (2 - r) * q], [(i + 1) * q - r * 7 - 7, H - (1 - r) * q], [i * q - r * 7 - 7, H - (1 - r) * q]], lit ? '#101114' : WHITE); c.restore();
  } else if (S.brand === 'explayined') {
    c.fillStyle = rgba(P.ink, .13); const d = 54; for (let y = d / 2; y < H; y += d) for (let x = d / 2; x < W; x += d) { c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); }
    // The logo's D: a rounded frame behind the subject.
    const col = P.n === 'Lime' ? WHITE : P.a, h = YT ? H * .8 : W * .7, y = fy - h / 2, w = h * .98, x = fx - w / 2, t = h * .1; c.save(); if (quiet) c.globalAlpha = .13; c.strokeStyle = col; c.lineWidth = t; c.beginPath(); c.moveTo(x + t / 2 - h * .06, y + t / 2); c.lineTo(x + w - h / 2, y + t / 2); c.arc(x + w - h / 2, y + h / 2, h / 2 - t / 2, -Math.PI / 2, Math.PI / 2); c.lineTo(x + t / 2 - h * .06, y + h - t / 2); c.stroke(); c.restore();
  } else if (S.brand === 'crimes') {
    glow(fx, fy, R * .45, P.n === 'Midnight' ? '#c8100c' : P.g2, P.n === 'Midnight' ? .5 : .8);
    c.save(); c.strokeStyle = rgba(P.ink, .07); c.lineCap = 'round'; c.lineWidth = 17; for (let i = 1; i < 13; i++) { c.beginPath(); c.arc(fx, fy, i * 44, .5 + i * .55, .5 + i * .55 + 3.7 + (i % 3) * .5); c.stroke(); } c.restore();
  } else if (S.brand === 'cricketores') {
    // Mown stripes, and the three sweeping lines of the logo behind the subject.
    for (let i = 0; i < 9; i += 2) { const x = i * W / 8 - 160; fillPoly([[x, 0], [x + W / 8, 0], [x + W / 8 + H * .18, H], [x + H * .18, H]], isLight(P.g) ? 'rgba(11,61,5,.05)' : 'rgba(255,255,255,.05)'); }
    glow(fx, fy, R * .4, WHITE, isLight(P.g) ? .7 : .16); c.save(); if (quiet) c.globalAlpha = .16; const x0 = fx - (YT ? 520 : 560), y0 = fy + (YT ? 500 : 460), x1 = W + 40, y1 = fy - (YT ? 330 : 420), lines = [[0, 52, isLight(P.g) ? P.ink : WHITE], [128, 56, isLight(P.g) ? P.ink : WHITE], [262, 66, isLight(P.g) ? P.a : '#ffdc0a']];
    for (const [d, w, col] of lines) { const mx = x0 + (x1 - x0) * .42; c.fillStyle = col; c.beginPath(); c.moveTo(x0, y0 + d); c.quadraticCurveTo(mx, y1 + 60 + d * .62, x1, y1 + d * .3); c.quadraticCurveTo(mx, y1 + 60 + d * .62 + w, x0, y0 + d + w * 1.7); c.closePath(); c.fill(); } c.restore();
  } else if (S.brand === 'goszips') {
    // A lit marquee ring behind the subject, and the logo's sparkles.
    const r = YT ? 440 : 400, pink = P.n === 'Pink' ? '#8f0442' : '#d00b62', star = (x, y, z, a) => { c.save(); c.globalAlpha = a; c.fillStyle = isLight(P.g) ? '#e0106a' : '#ff6fae'; c.beginPath(); c.moveTo(x, y - z); [[x + z * .7, y], [x, y + z], [x - z * .7, y], [x, y - z]].forEach(q => c.quadraticCurveTo(x, y, ...q)); c.fill(); c.restore(); };
    for (const [x, y, z] of [[.93, .1, 80], [.52, .12, 44], [.97, .5, 46]]) star(x * W, y * H, z, quiet ? .3 : .75);
    c.save(); if (quiet) c.globalAlpha = .16; c.fillStyle = pink; c.beginPath(); c.arc(fx, fy, r, 0, 7); c.fill(); for (const [w, k] of [[62, isLight(P.g) ? '#8d0540' : '#7a0336'], [44, '#ffc22e']]) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); c.arc(fx, fy, r, 0, 7); c.stroke(); }
    for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, x = fx + Math.cos(a) * r, y = fy + Math.sin(a) * r, g = c.createRadialGradient(x, y, 0, x, y, 24); g.addColorStop(0, '#fffdf0'); g.addColorStop(.38, '#fff3b8'); g.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); } c.restore();
  } else {
    // Rising bars at the angle of the mark.
    c.save(); if (quiet) c.globalAlpha = .16;
    const m = .56, bar = (y, h, x0, x1, col) => fillPoly([[x0, y - x0 * m], [x1, y - x1 * m], [x1, y - x1 * m + h], [x0, y - x0 * m + h]], col), y0 = fy + fx * m, s = YT ? 1 : .86, X = (YT ? 470 : 430);
    bar(y0 - 470 * s, 250 * s, fx - X, W, rgba(WHITE, isLight(P.g) ? .55 : .16)); bar(y0 - 130 * s, 270 * s, fx - X, W, isLight(P.g) ? rgba(P.a, .9) : P.a); bar(y0 + 240 * s, 270 * s, fx - X, W, rgba(isLight(P.g) ? '#02027a' : '#00003c', .32)); c.restore();
  }
}
function render(canvas, state, k = 1) {
  S = state; const F = FMT[S.fmt]; K = k; W = F.W; H = F.H; Z = F; YT = S.fmt === 'yt'; B = BRANDS[S.brand]; P = B.schemes[S.scheme] || B.schemes[0]; TPL = TEMPLATES.find(t => t.id === S.tpl); V = id => S.val(id);
  canvas.width = Math.round(W * k); canvas.height = Math.round(H * k); c = canvas.getContext('2d'); c.scale(k, k); hits = []; ring = null; LOGO = logoRect(); shaded = backed = false;
  TPL.draw(); drawLogo(); return { hits, ring };
}
