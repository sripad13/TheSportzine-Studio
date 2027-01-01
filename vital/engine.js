// Vital: templates made from ideas the user sends in, each in three sizes. Uses the channels, fonts and text fitting in /thumbnail/engine.js.
// Every size is drawn on a design canvas (W x H) and exported at `out` times that: 1200 x 630, 1080 x 1440 and 1080 x 1920.
Object.assign(FMT, {
  wide: { W: 1920, H: 1008, l: 64, t: 56, r: 1856, b: 952, out: .625, name: '1200x630' },
  post: { W: 1080, H: 1440, l: 60, t: 60, r: 1020, b: 1380, out: 1, name: '1080x1440' },
  story: { W: 1080, H: 1920, l: 60, t: 250, r: 1020, b: 1580, out: 1, name: '1080x1920' }
});
FMT.yt.badge = { x: 1880, y: 1e5 }; // these sizes have no video length badge to avoid
TEMPLATES.length = 0; // filled by vital/templates.js

// Two neutral looks for every channel, then the channel's own colours. The accent is one that reads on white.
const ON_WHITE = { sportzine: '#e4201b', racing: '#d00404', explayined: '#5a2bd0', crimes: '#c50d10', footballores: '#0405fe', cricketores: '#0f6b2a', goszips: '#c4075a', detoxic: '#6a0bff', weird: '#fb0483', flickotes: '#a01c20' };
const LOOKS = Object.fromEntries(Object.entries(BRANDS).map(([k, b]) => {
  const light = b.schemes.find(s => isLight(s.g) && s.logo);
  return [k, [{ n: 'White', g: '#f6f6f7', g2: '#c9cbd0', ink: '#17181b', a: ON_WHITE[k], on: WHITE, logo: k === 'sportzine' ? 'all:#17181b' : light?.logo }, { n: 'Black', g: '#1b1c20', g2: '#060607', ink: WHITE, a: (b.schemes.find(s => !isLight(s.g) && s.a !== WHITE) || b.schemes[0]).a, on: '#0b0b0d' }, ...b.schemes]];
}));
const CLEAN = s => `800 ${s}px Inter, Arial, sans-serif`;

// ---- logo: small, 20 px from the edge ----
function vitalLogo() {
  if (S.pos === 'off') return null; const im = imgs[logoName()]; if (!im) return null;
  const ar = im.width / im.height, z = Math.sqrt((YT ? 21000 : 13500) / ar) * S.logoSize, h = Math.min(z, 330 * S.logoSize / ar, (YT ? 112 : 92) * S.logoSize), w = h * ar, g = 20 / Z.out, p = S.pos === 'auto' ? TPL.pos || 'bl' : S.pos;
  return { x: p[1] === 'l' ? g : p[1] === 'r' ? W - g - w : (W - w) / 2, y: p[0] === 't' ? g : H - g - h, w, h, right: p[1] === 'r', bottom: p[0] === 'b' };
}
function renderVital(canvas, state, k) {
  S = state; const F = Z = FMT[S.fmt]; K = k; W = F.W; H = F.H; YT = S.fmt === 'wide'; TPL = TEMPLATES.find(t => t.id === S.tpl); V = id => S.val(id);
  const b = BRANDS[S.brand]; P = LOOKS[S.brand][S.scheme] || LOOKS[S.brand][0]; B = { ...b, hi: 'colour', caps: TPL.caps ?? b.caps, ...(S.type === 'brand' ? {} : { font: CLEAN, small: CLEAN, lh: TPL.caps ? 1.2 : 1.42 }) };
  canvas.width = Math.round(W * k); canvas.height = Math.round(H * k); c = canvas.getContext('2d'); c.scale(k, k); hits = []; ring = null; LOGO = vitalLogo(); shaded = backed = false;
  TPL.draw(); drawLogo(); return { hits, ring };
}

// A soft patch of background behind the logo, for templates with things in the corners.
function logoPatch() { const l = LOGO; if (!l) return; c.save(); c.translate(l.x + l.w / 2, l.y + l.h / 2); c.scale(1, Math.min(1, (l.h * 2.2 + 60) / (l.w * 1.5))); const q = l.w * .95, g = c.createRadialGradient(0, 0, 0, 0, 0, q); g.addColorStop(0, rgba(P.g, .97)); g.addColorStop(.55, rgba(P.g, .86)); g.addColorStop(1, rgba(P.g, 0)); c.fillStyle = g; c.fillRect(-q, -q, 2 * q, 2 * q); c.restore(); }

// ---- shared pieces for templates ----
const noise = (i, s = 1) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
function studio(cx = W / 2, cy = H * .45) { const g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .78); g.addColorStop(0, P.g); g.addColorStop(.45, P.g); g.addColorStop(1, P.g2); c.fillStyle = g; c.fillRect(0, 0, W, H); }
let grainTile = null;
function grain(a = .1) { if (!grainTile) { grainTile = mk(160, 160); const x = grainTile.getContext('2d'), d = x.createImageData(160, 160); for (let i = 0; i < 25600; i++) { const v = noise(i, 9) * 255; d.data.set([v, v, v, 255], i * 4); } x.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(grainTile, 'repeat'); c.fillRect(0, 0, W, H); c.restore(); }
// Text colour with a soft fade from top to bottom, as on a printed cover.
const sheen = (y, h, col) => { const n = parseInt(col.slice(1), 16), up = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (isLight(col) ? -v * .18 : (255 - v) * .3))); return grad(0, y, 0, y + h, isLight(col) ? [[0, col], [1, `rgb(${up})`]] : [[0, `rgb(${up})`], [1, col]]); };

// Flat badge for a club or team: the crest the user added, or a plate in its colours.
const plates = {}, crestArt = new WeakMap();
function badgeArt(name) {
  const im = S.crest?.(name);
  if (im) {
    if (crestArt.has(im)) return crestArt.get(im);
    const x = im.getContext('2d', { willReadFrequently: true }), at = (u, v) => x.getImageData(u, v, 1, 1).data, q = at(1, 1), flat = [q, at(im.width - 2, 1), at(1, im.height - 2), at(im.width - 2, im.height - 2)].every(d => d[3] > 240); let out = im;
    // A file with its own background becomes a round plate in that colour.
    if (flat) { out = mk(600, 600); const o = out.getContext('2d'), z = 410 / Math.hypot(im.width, im.height) * 1.28; o.beginPath(); o.arc(300, 300, 298, 0, 7); o.fillStyle = `rgb(${q[0]},${q[1]},${q[2]})`; o.fill(); o.clip(); o.imageSmoothingQuality = 'high'; o.drawImage(im, 300 - im.width * z / 2, 300 - im.height * z / 2, im.width * z, im.height * z); o.lineWidth = 16; o.strokeStyle = 'rgba(0,0,0,.18)'; o.stroke(); }
    crestArt.set(im, out); return out;
  }
  const club = window.Clubs?.find(name), w = String(name || '').split(/\s+/).filter(Boolean), t = club ? club.code : (w.length > 1 ? w.map(q => q[0]).join('') : String(name || '?')).slice(0, 3).toUpperCase(), bg = club ? club.bg : P.a, ink = club ? club.ink : P.on, edge = club ? club.trim : P.ink, key = [t, bg, ink, edge].join(); if (plates[key]) return plates[key];
  const o = plates[key] = mk(600, 600), x = o.getContext('2d'), disc = (r, col) => { x.beginPath(); x.arc(300, 300, r, 0, 7); x.fillStyle = col; x.fill(); }; disc(298, edge); disc(262, bg); x.lineWidth = 8; x.strokeStyle = ink; x.globalAlpha = .55; x.beginPath(); x.arc(300, 300, 236, 0, 7); x.stroke(); x.globalAlpha = 1;
  let s = 230; x.font = `400 ${s}px "League Gothic", Impact, sans-serif`; s *= Math.min(1.35, 370 / x.measureText(t).width); x.font = `400 ${s}px "League Gothic", Impact, sans-serif`; x.fillStyle = ink; x.textAlign = 'center'; x.fillText(t, 300, 300 + s * .36); return o;
}
// The badge lying on the floor, seen from above, with a thick edge. w: its width. (cx, cy): its middle.
const laid = new WeakMap();
function plinth(name, cx, cy, w, thick = w * .07) {
  const art = badgeArt(name); let f = laid.get(art);
  if (!f) { const ar = art.width / art.height, fw = Math.round(620 * Math.min(1, ar * 1.05)), fh = Math.round(fw / ar * .54), top = mk(fw * 1.06, fh), x = top.getContext('2d'); x.imageSmoothingQuality = 'high'; const src = mk(fw, fh), y = src.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(art, 0, 0, fw, fh); for (let j = 0; j < fh; j++) { const q = fw * (.88 + .18 * j / fh); x.drawImage(src, 0, j, fw, 1, (top.width - q) / 2, j, q, 1.6); }
    const side = mk(top.width, fh), z = side.getContext('2d'); z.drawImage(top, 0, 0); z.globalCompositeOperation = 'source-atop'; z.fillStyle = 'rgba(0,0,0,.42)'; z.fillRect(0, 0, side.width, fh); f = { top, side, k: 1 / 620 }; laid.set(art, f); }
  const k = w * f.k, iw = f.top.width * k, ih = f.top.height * k, x = cx - iw / 2, y = cy - ih / 2;
  c.save(); c.translate(cx, cy + thick + ih * .12); c.scale(1, .5); glowDark(iw * .66, .5); c.restore(); const st = 2 / K; for (let d = thick; d > 0; d -= Math.max(1, st * .5)) c.drawImage(f.side, x, y + d, iw, ih); c.drawImage(f.top, x, y, iw, ih); return { w: iw, h: ih };
}
function glowDark(r, a) { const g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.6, `rgba(0,0,0,${a * .55})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); }

// A cut-out that ends at the photo's bottom edge (waist up) gets a rounded base, so it stands like a bust.
function based(cut) {
  if (cut._b) return cut._b; const w = cut.width, h = cut.height, s = mk(80, 80), x = s.getContext('2d', { willReadFrequently: true }); x.drawImage(cut, 0, 0, 80, 80); const d = x.getImageData(0, 76, 80, 2).data; let n = 0, l = 80, r = 0; for (let i = 0; i < 80; i++) if (d[i * 4 + 3] > 120) { n++; l = Math.min(l, i); r = Math.max(r, i); }
  if (n < 30) return cut._b = { cv: cut, bust: false }; const o = mk(w, h), g = o.getContext('2d'), cx = (l + r + 1) / 160 * w, rx = (r - l + 2) / 160 * w, ry = Math.min(h * .12, rx * .26); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h - ry); g.lineTo(cx + rx, h - ry); g.ellipse(cx, h - ry, rx, ry, 0, 0, Math.PI); g.lineTo(0, h - ry); g.closePath(); g.clip(); g.drawImage(cut, 0, 0); return cut._b = { cv: o, bust: true };
}
// Full-length people are drawn as if from above: the head end larger, the feet end smaller.
function fromAbove(cv, a) {
  const key = a.toFixed(2); if (!a) return cv; cv._v ||= {}; if (cv._v[key]) return cv._v[key]; const w = cv.width, h = cv.height, up = 1 + .9 * a, dn = 1 - .55 * a, n = 220, o = mk(w * up, h), x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; let y = 0; const tot = (up + dn) / 2;
  for (let i = 0; i < n; i++) { const s = up + (dn - up) * (i + .5) / n, dh = h / n * s / tot; x.drawImage(cv, 0, i * h / n, w, h / n, (o.width - w * s) / 2, y, w * s, dh + .7); y += dh; } cv._v = { [key]: o }; return o;
}
// A person standing at (cx, foot), up to h tall and maxW wide. A whole photo stands as a framed card.
function stander(i, cx, foot, h, maxW) {
  const s = S.slots[i], p = place(i), z = p.z;
  if (s?.img && !(s.useCut && s.cut)) {
    const ch = Math.min(h * .86, maxW * 1.2), cw = ch * .78, x = cx - cw / 2, y = foot - ch; c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 50 * K; c.shadowOffsetY = 14 * K; rr(x - 12, y - 12, cw + 24, ch + 24, 26); c.fillStyle = WHITE; c.fill(); c.restore(); clipped(() => rr(x, y, cw, ch, 16), () => photo(i, x, y, cw, ch, { fy: .1 })); return;
  }
  const b = based(s?.img ? s.cut : figure(i)); if (b.bust) { foot -= maxW * .1; h -= maxW * .1; maxW *= .8; } const cv = b.bust ? b.cv : fromAbove(b.cv, S.above); let k = h / cv.height; if (cv.width * k > maxW) k = maxW / cv.width; k *= z; const w = cv.width * k, hh = cv.height * k, x = cx - w / 2 + p.x, y = foot - hh + p.y;
  c.save(); c.translate(cx + p.x, foot + p.y - hh * .008); c.scale(1, .3); glowDark(w * (b.bust ? .5 : .34), .62); c.restore();
  c.save(); if (s?.flip) { c.translate(2 * x + w, 0); c.scale(-1, 1); } c.imageSmoothingQuality = 'high'; c.drawImage(cv, x, y, w, hh); c.restore(); hits.push({ i, x, y, w, h: hh });
}

// ---- newspapers ----
const pages = new Map();
function wrapTo(x, text, w, size, font, lines) { let s = size; for (; s > 14; s -= 2) { x.font = font(s); const out = []; let cur = ''; for (const q of String(text).split(/\s+/)) { const t = cur ? cur + ' ' + q : q; if (cur && x.measureText(t).width > w) { out.push(cur); cur = q; } else cur = t; } if (cur) out.push(cur); if (out.length <= lines && out.every(l => x.measureText(l).width <= w)) return { s, out }; } return { s, out: [String(text)] }; }
function newspaper(mast, line, club, seed) {
  const im = club ? S.crest?.(club) : null, key = [mast, line, club, seed, club && P.a].join('|'), had = pages.get(key); if (had && had.im === im) return had.cv; const w = 560, h = 700, o = mk(w, h), x = o.getContext('2d'), pf = s => `900 ${s}px "Playfair Display", Georgia, serif`, dark = '#1d1c1a';
  x.fillStyle = '#efede7'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,.45)'; x.font = '400 13px Georgia, serif'; x.textAlign = 'right'; x.fillText('No. ' + (100 + Math.round(noise(seed, 2) * 800)), w - 34, 36); x.textAlign = 'left'; x.fillText('Late edition', 34, 36); let tx = 34; x.fillStyle = dark;
  if (club) { const a = badgeArt(club), z = Math.min(88 / a.width, 92 / a.height); x.imageSmoothingQuality = 'high'; x.drawImage(a, 34, 50 + (92 - a.height * z) / 2, a.width * z, a.height * z); tx = 34 + a.width * z + 18; }
  const m = wrapTo(x, mast, w - tx - 30, 58, pf, 2); x.font = pf(m.s); m.out.forEach((t, i) => x.fillText(t, tx, 97 + m.s * .34 + (i - (m.out.length - 1) / 2) * m.s)); x.fillRect(34, 156, w - 68, 3); x.fillRect(34, 163, w - 68, 1);
  const q = wrapTo(x, line, w - 68, 84, pf, 3); x.font = pf(q.s); q.out.forEach((t, i) => x.fillText(t, 34, 178 + q.s * (.86 + i * 1.04))); let y = 200 + q.s * (q.out.length * 1.04 + .05); x.fillRect(34, y, w - 68, 2); y += 18;
  const cw = (w - 68 - 32) / 3; for (let col = 0; col < 3; col++) for (let j = 0, v = y; v < h - 30; j++, v += 9) { if (noise(j + col * 40, seed) > .93) continue; x.fillStyle = `rgba(40,38,34,${.42 + noise(j, seed + col) * .2})`; x.fillRect(34 + col * (cw + 16), v, cw * (noise(j * 3 + col, seed) > .86 ? .6 : 1), 4); }
  // Bend: columns rise and fall, with light to match.
  const bent = mk(w, h + 90), g = bent.getContext('2d'), dir = seed % 2 ? 1 : -1, rise = u => 45 + dir * Math.sin(u * Math.PI * 1.1 - .2) * 34; for (let i = 0; i < w; i += 2) { g.fillStyle = '#bdbab2'; g.fillRect(i, rise(i / w) + 8, 2.5, h); g.drawImage(o, i, 0, 2, h, i, rise(i / w), 2.5, h); } g.globalCompositeOperation = 'source-atop'; const l = g.createLinearGradient(0, 0, w, h * .4); l.addColorStop(0, `rgba(0,0,0,${dir > 0 ? .02 : .2})`); l.addColorStop(.45, 'rgba(255,255,255,.18)'); l.addColorStop(1, `rgba(0,0,0,${dir > 0 ? .24 : .04})`); g.fillStyle = l; g.fillRect(0, 0, w, h + 90);
  if (pages.size > 40) pages.clear(); pages.set(key, { cv: bent, im }); return bent;
}
// One flying page. far: 0 is sharp, higher is softer. Softened by shrinking and enlarging, since Safari has no canvas blur.
function flying(cv, x, y, w, rot, skew = .12, far = 0) {
  let src = cv; if (far) { const z = Math.max(.05, w * K / cv.width / (1 + far)); src = mk(cv.width * z + 6, cv.height * z + 6); const q = src.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(cv, 3, 3, src.width - 6, src.height - 6); }
  const h = w * cv.height / cv.width; c.save(); c.translate(x, y); c.rotate(rot); c.transform(1, skew, -skew * .7, 1, 0, 0); c.shadowColor = 'rgba(0,0,0,.34)'; c.shadowBlur = w * .09 * K; c.shadowOffsetY = w * .05 * K; c.imageSmoothingQuality = 'high'; if (far) c.globalAlpha = .82; c.drawImage(src, -w / 2, -h / 2, w, h); c.restore();
}
