// Thumbnail check: shows the thumbnail the way viewers meet it, and warns about text that will not be read.
// Limits are working rules, not YouTube's: at 168 px wide (the small list size), letters under 6 px tall are unreadable and under 8 px are hard to read.
const CHECK = { small: 168, tiny: 6, hard: 8, contrast: 2.2 };
const lum = (r, g, b) => { const f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
// Draws once off screen and records every piece of text: where it is, how tall, and how it stands out from what is behind it.
function readText(state) {
  const proto = CanvasRenderingContext2D.prototype, real = proto.fillText, list = [], k = .25, cv = document.createElement('canvas'), probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  proto.fillText = function (s, x, y) {
    const text = String(s).trim(); if (text && this.canvas.width === cv.width && this.canvas.width > 1) { const m = this.measureText(s), t = this.getTransform(), al = this.textAlign, left = al === 'center' ? x - m.width / 2 : al === 'right' ? x - m.width : x, up = m.actualBoundingBoxAscent, X = t.a * left + t.c * (y - up) + t.e, Y = t.b * left + t.d * (y - up) + t.f, w = Math.hypot(t.a, t.b) * m.width, h = Math.hypot(t.c, t.d) * up; let con = null;
      if (typeof this.fillStyle === 'string' && w > 2 && h > 2 && X >= 0 && Y >= 0) { probe.canvas.width = 12; probe.canvas.height = 4; probe.drawImage(this.canvas, X, Y, w, h, 0, 0, 12, 4); const d = probe.getImageData(0, 0, 12, 4).data, c = this.fillStyle.startsWith('#') ? [1, 3, 5].map(i => parseInt(this.fillStyle.slice(i, i + 2), 16)) : null; if (c) { const a = lum(...c); let bad = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { const b = lum(d[i], d[i + 1], d[i + 2]); n++; if ((Math.max(a, b) + .05) / (Math.min(a, b) + .05) < CHECK.contrast) bad++; } con = n ? bad / n : null; } }
      list.push({ text, x: X / k, y: Y / k, w: w / k, h: h / k, con }); }
    return real.apply(this, arguments);
  };
  const F = FMT[state.fmt]; cv.width = Math.round(F.W * k); try { render(cv, state, k); } finally { proto.fillText = real; } return { cv, list };
}
function checkThumb(state) {
  const F = FMT[state.fmt], yt = state.fmt === 'yt', { list } = readText(state), out = [], width = yt ? CHECK.small : 124, px = t => t.h * width / F.W, quote = a => '“' + [...new Set(a.map(t => t.text))].join(' ').slice(0, 44) + '”', where = yt ? 'in YouTube’s small lists' : 'on the profile grid';
  const big = Math.max(0, ...list.map(px)), main = list.filter(t => px(t) > big * .5), rest = list.filter(t => !main.includes(t) && /[\p{L}\p{N}]{2}/u.test(t.text)), n = main.flatMap(t => t.text.split(/\s+/)).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  if (list.length) {
    if (big < CHECK.tiny) out.push(['bad', `The main text is too small to read ${where}. Use fewer words or a larger text size.`]); else if (big < CHECK.hard) out.push(['warn', `The main text is hard to read ${where}. Fewer words would make it bigger.`]);
    const tag = String(state.val('tag') || '').toLowerCase(), lost = rest.filter(t => px(t) < CHECK.tiny * .75 && t.text.toLowerCase() !== tag.trim()); if (lost.length) out.push(['note', `${quote(lost)} is too small to read ${where}. That is fine for a label, but don’t rely on it.`]);
    if (n > 9) out.push(['warn', `${n} words in the main text. Aim for about 3 to 6.`]);
    const low = main.filter(t => t.con > .45); if (low.length) out.push(['warn', `${quote(low)} blends into the picture behind it. Move the photo or change the colour.`]);
    if (yt) { const b = F.badge, hit = list.filter(t => t.x + t.w > b.x + 60 && t.y + t.h > b.y + 40); if (hit.length) out.push(['bad', `The video length covers ${quote(hit)}.`]); }
    else { const g = F.grid, hit = main.filter(t => t.y < g.y || t.y + t.h > g.y + g.h); if (hit.length) out.push(['bad', `The profile grid cuts off ${quote(hit)}.`]); }
    if (list.some(t => t.x < -2 || t.x + t.w > F.W + 2)) out.push(['bad', 'Some text runs off the edge.']);
  }
  if (!out.some(o => o[0] !== 'note')) out.unshift(['good', yt ? 'The main text is readable even in YouTube’s small lists.' : 'The main text is readable on the profile grid.']); return out;
}

// ---- Preview in a feed ----
// Neighbours are the other channels' sample thumbnails until you add ones to compare with.
const rivals = []; let near = null;
const NEAR = [['A video by another channel', '212K views · 1 day ago', '10:42'], ['Another video your viewers might pick', '1.4M views · 3 weeks ago', '18:05'], ['Something else in the same feed', '86K views · 5 hours ago', '7:31'], ['One more to compete with', '530K views · 2 months ago', '24:10'], ['The last one in the list', '39K views · 4 days ago', '12:58']];
function neighbours() {
  if (rivals.length) return rivals; if (near?.brand === st.brand) return near.list; const others = Object.keys(BRANDS).filter(b => b !== st.brand), t = ['cutout', 'full', 'number', 'versus', 'panel'];
  return (near = { brand: st.brand, list: t.map((tpl, i) => { const cv = document.createElement('canvas'), b = others[(i * 2 + 1) % others.length]; render(cv, { brand: b, fmt: 'yt', tpl, scheme: i % 2, logo: 0, logoSize: 1, pos: 'auto', size: 1, outline: true, slots: [null, null, null], place: {}, ring: { x: .62, y: .4, r: 1 }, val: id => sample(b, tpl, id) }, .3); return cv; }) }).list;
}
let feedKind = 'home';
function drawFeed() {
  const box = $('feed'), yt = st.fmt === 'yt'; $('feedKind').hidden = $('rivalRow').hidden = !yt; if (!yt) { box.className = 'grid3'; box.innerHTML = ''; const m = document.createElement('canvas'); m.width = 372; m.height = 496; const g = m.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage($('art'), 0, 240, 1080, 1440, 0, 0, 372, 496); for (let i = 0; i < 9; i++) box.append(i === 4 ? m : document.createElement('i')); return; }
  const list = neighbours(), n = { home: 3, list: 5, grid: 5 }[feedKind], at = { home: 1, list: 2, grid: 1 }[feedKind], title = (st.val('head') || st.val('word') || 'Your video').replace(/\n/g, ' '); box.className = 'yt-' + feedKind; box.innerHTML = '';
  for (let i = 0, k = 0; i < n + (feedKind === 'grid' ? 1 : 0); i++) { const me = i === at, src = me ? $('art') : list[k++ % list.length], r = NEAR[i % NEAR.length], d = document.createElement('div'), c = document.createElement('canvas'); d.className = me ? 'vid me' : 'vid'; c.width = 672; c.height = 378; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; const a = Math.max(672 / src.width, 378 / src.height); g.drawImage(src, (672 - src.width * a) / 2, (378 - src.height * a) / 2, src.width * a, src.height * a); const v = document.createElement('div'); v.className = 'pic'; v.append(c); v.insertAdjacentHTML('beforeend', `<b>${me ? '12:34' : r[2]}</b>`); const p = document.createElement('p'), s = document.createElement('small'); p.textContent = me ? title : r[0]; s.textContent = me ? BRANDS[st.brand].name + ' · Just now' : r[1]; const w = document.createElement('div'); w.append(p, s); d.append(v, w); box.append(d); }
}
let checkTimer = 0;
function runCheck(wait = 500) { clearTimeout(checkTimer); checkTimer = setTimeout(() => { const s = { ...st, scheme: st.scheme, logo: st.logo, val: st.val }, l = checkThumb(s); $('verdict').innerHTML = ''; l.forEach(([k, t]) => { const li = document.createElement('li'); li.className = k; li.textContent = t; $('verdict').append(li); }); $('checkFlag').textContent = l.filter(o => o[0] === 'bad' || o[0] === 'warn').length ? 'See the check below' : ''; drawFeed(); }, wait); }
$('feedKind').onclick = e => { const b = e.target.closest('button'); if (b) { feedKind = b.dataset.v; press('feedKind', feedKind); drawFeed(); } }; press('feedKind', feedKind);
async function addRivals(files) { for (const f of [...files].slice(0, 5)) { const u = URL.createObjectURL(f), i = new Image(); i.src = u; try { await i.decode(); const c = mk(672, 378), k = Math.max(672 / i.width, 378 / i.height); c.getContext('2d').drawImage(i, (672 - i.width * k) / 2, (378 - i.height * k) / 2, i.width * k, i.height * k); rivals.unshift(c); } catch { } URL.revokeObjectURL(u); } rivals.length = Math.min(rivals.length, 5); $('rivalClear').hidden = !rivals.length; drawFeed(); }
$('rivalAdd').onclick = () => $('rivalFile').click(); $('rivalFile').onchange = e => { addRivals(e.target.files); e.target.value = ''; }; $('rivalClear').onclick = () => { rivals.length = 0; $('rivalClear').hidden = true; drawFeed(); };
