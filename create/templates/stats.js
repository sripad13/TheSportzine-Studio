// The Sportzine's stat and match layouts: several photos in one post, club crests, tables and results.
// Loaded after templates.js, only by /create/. s.pics is [{ img, cut, place }], s.crest(name) returns a club's crest, s.active is the photo being moved.
{
const L = BRANDS.sportzine, stat = 'One line for each player: number | what it counts | name | club';
Object.assign(LAYOUTS, {
  demand: { name: 'Word behind player', photoOnly: true, photos: 1, cut: true, fields: ['head', 'hi', 'sub', 'name'], labels: { head: 'Big words, one to three', name: 'Club crest behind the player: type the club (optional)' } },
  duo: { name: 'Two stats, stacked', photoOnly: true, photos: 2, cut: true, fields: ['rows'], labels: { rows: stat } },
  sides: { name: 'Two stats, side by side', photoOnly: true, photos: 2, fields: ['sub', 'rows'], labels: { sub: 'What the numbers count', rows: 'One line for each player: number | name | club' } },
  trio: { name: 'Three stats', photoOnly: true, photos: 3, cut: true, fields: ['rows'], labels: { rows: stat } },
  table: { name: 'League table', fields: ['head', 'hi', 'tag', 'sub', 'rows'], labels: { head: 'Title', tag: 'Competition', sub: 'Column names, with | between them', rows: 'Teams, one per line: team | numbers. Put * first to highlight a team (up to 8)' } },
  form: { name: 'Results run', fields: ['head', 'hi', 'sub', 'rows'], labels: { head: 'Big words, one to three', sub: 'Line under it', rows: 'Games, one per line: opponent | W, D or L (up to 8)' } }
});
L.order.splice(L.order.indexOf('score'), 0, 'demand', 'duo', 'sides', 'trio', 'table', 'form');
Object.assign(L.samples, {
  demand: { head: 'In demand', hi: '', sub: '', name: 'Club name' },
  duo: { rows: '144 | Chances created | Player one in 2016 | Club one\n141 | Chances created | Player two in 2026 | Club two' },
  sides: { sub: 'League assists', rows: '38 | Player one\n39 | Player two' },
  trio: { rows: '10 | Clean sheets | Keeper one | Club one\n7 | Clean sheets | Keeper two | Club two\n6 | Clean sheets | Keeper three | Club three' },
  table: { head: 'Standings', hi: '', tag: 'LEAGUE', sub: 'P | W | D | L | GD | PTS', rows: '*Team one | 17 | 11 | 5 | 1 | +14 | 38\nTeam two | 17 | 10 | 4 | 3 | +12 | 34\nTeam three | 17 | 10 | 3 | 4 | +25 | 33\nTeam four | 17 | 8 | 6 | 3 | +7 | 30' },
  form: { head: 'Your club', hi: 'Your club', sub: 'First seven league games under the new manager', rows: 'Team one | L\nTeam two | L\nTeam three | D\nTeam four | W\nTeam five | L\nTeam six | W\nTeam seven | W' }
});

const cells = (t, n) => (t || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r.some(Boolean)).slice(0, n);
const sheetOf = H => { const q = document.createElement('canvas'); q.width = W; q.height = H; return q; };
// A crest, or a small shield with the club's initials until one is added.
function crest(c, s, name, x, y, z, p) {
  if (!name) return; const im = s.crest?.(name);
  if (im) { const k = Math.min(z / im.width, z / im.height), w = im.width * k, h = im.height * k; c.imageSmoothingQuality = 'high'; c.drawImage(im, x - w / 2, y - h / 2, w, h); return; }
  const q = shield(x - z * .41, y - z * .47, z * .82, z * .94); outlined(c, q, p.dark, [[Math.max(4, z * .07), p.a]]); const a = name.split(/\s+/).filter(Boolean), t = (a.length > 1 ? a.map(w => w[0]).join('') : name).slice(0, 3).toUpperCase(); line(c, t, x, y - z * .06, F.gothic(z * .5), '#fff', 'center', z * .62);
}
// Stand-in until a photo is added.
function figure(c, b, i, p, foot = 1) {
  const g = c.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h); g.addColorStop(0, i % 2 ? '#8d95a8' : '#7d8598'); g.addColorStop(1, '#4b5163'); c.fillStyle = g; c.fillRect(b.x, b.y, b.w, b.h); b = { ...b, h: b.h * foot };
  const h = Math.min(b.h, b.w * 1.05), x = b.x + b.w / 2, y = b.y + b.h - h * .9; c.fillStyle = '#c3c9d6'; c.beginPath(); c.ellipse(x, y + h * .24, h * .15, h * .19, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - h * .4, b.y + b.h); c.bezierCurveTo(x - h * .38, y + h * .52, x - h * .2, y + h * .5, x - h * .08, y + h * .46); c.lineTo(x + h * .08, y + h * .46); c.bezierCurveTo(x + h * .2, y + h * .5, x + h * .38, y + h * .52, x + h * .4, b.y + b.h); c.fill();
}
const picOf = (s, i) => s.pics?.[i]?.img ? s.pics[i] : null;
// Where photo i lands in its box. The same sums run on the page, so dragging matches.
const geoOf = (q, b) => placeMedia(q.img.width, q.img.height, b, q.place, b);
function picture(c, s, i, b, p) {
  const q = picOf(s, i); c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip(); let geo = null; if (q) { geo = geoOf(q, b); drawMedia(c, b, geo, (...a) => c.drawImage(q.img, ...a), s.back); } else figure(c, b, i, p, s.layout === 'sides' ? .74 : 1); c.restore(); if (i === (s.active || 0)) s.box = b; return geo;
}
// The number, what it counts, the name and the crest, centred on x and between y0 and y1.
function figureText(c, s, p, r, x, w, y0, y1, big, best) {
  const [n, what, who, club] = r, k = Math.min(1, (y1 - y0) / (big * .8 + 250)), z = big * k, ch = club ? 118 * k + 16 : 0, wh = what ? 46 * k + 8 : 0, nh = who ? 62 * k : 0, H = z * .78 + ch + wh + nh + 22; let y = (y0 + y1 - H) / 2;
  if (club) { crest(c, s, club, x, y + 59 * k, 118 * k, p); y += ch; }
  c.save(); c.shadowColor = rgba(p.dark, .6); c.shadowBlur = 24; line(c, n, x, y + z * .39, F.gothic(z), best ? p.a : p.ink, 'center', w); c.restore(); y += z * .78 + 14;
  if (what) { line(c, what.toUpperCase(), x, y + 20 * k, F.inter(34 * k, 800), p.ink, 'center', w); y += wh; }
  if (who) { c.font = F.gothic(46 * k); const t = who.toUpperCase(), tw = Math.min(w - 40, c.measureText(t).width), h = 62 * k; c.fillStyle = p.a; c.fill(slab(x - tw / 2 - 30, y, tw + 46, h, 14)); line(c, t, x, y + h / 2, F.gothic(46 * k), p.on, 'center', w - 40); }
}
const bestOf = rows => { const v = rows.map(r => num(r[0])), m = Math.max(...v.filter(Number.isFinite)); return v.map(x => x === m && v.some(q => q < m)); };

// Rows of players, photo and numbers swapping sides. With a cut-out, a head can rise over the line above it.
function stacked(c, s, p, n, big) {
  const H = s.H, h = H / n, rows = cells(s.f.rows, n), best = bestOf(rows), T = 8, over = []; c.fillStyle = p.ground; c.fillRect(0, 0, W, H);
  for (let i = 0; i < n; i++) {
    const y = i * h, left = i % 2 === 0, b = { x: left ? 0 : W * .36, y, w: W * .64, h }, q = picOf(s, i), l = sheetOf(H), x = l.getContext('2d'), lit = c.createRadialGradient(left ? W : 0, y + h / 2, 0, left ? W : 0, y + h / 2, W * .62);
    lit.addColorStop(0, rgba(p.a, .2)); lit.addColorStop(1, rgba(p.a, 0)); c.fillStyle = lit; c.fillRect(0, y, W, h);
    const fade = (k, top) => { k.globalCompositeOperation = 'destination-in'; const g = left ? k.createLinearGradient(b.x + b.w, 0, b.x + b.w * .58, 0) : k.createLinearGradient(b.x, 0, b.x + b.w * .42, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); k.fillStyle = g; k.fillRect(0, top, W, h * 2); k.globalCompositeOperation = 'source-over'; };
    const geo = picture(x, s, i, b, p); fade(x, y - h / 2); c.drawImage(l, 0, 0); if (i && q?.cut && geo) { const o = sheetOf(H), k = o.getContext('2d'); k.beginPath(); k.rect(b.x, y - h * .2, b.w, h * .2 + T); k.clip(); k.drawImage(q.cut, ...geo); fade(k, y - h / 2); over.push(o); }
  }
  vfade(c, H, H - 150, H, [[0, rgba(p.ground, 0)], [1, rgba(p.ground, .75 * s.shade)]]);
  for (let i = 1; i < n; i++) { c.fillStyle = p.a; c.fillRect(0, i * h - T / 2, W, T); } over.forEach(o => c.drawImage(o, 0, 0));
  rows.forEach((r, i) => figureText(c, s, p, r, i % 2 === 0 ? W * .765 : W * .235, W * .41, i * h + 26, (i + 1) * h - (i === n - 1 ? 40 : 26), big, best[i]));
  drawLogo(c, s);
}
Object.assign(Sz, {
  duo(c, s, p) { stacked(c, s, p, 2, 380); },
  trio(c, s, p) { stacked(c, s, p, 3, 250); },
  sides(c, s, p) {
    const H = s.H, end = szBase(s, s.b), rows = cells(s.f.rows, 2), best = bestOf(rows), h = H * .8, low = s.f.sub ? 74 : 0; c.fillStyle = p.ground; c.fillRect(0, 0, W, H);
    [0, 1].forEach(i => picture(c, s, i, { x: i * W / 2, y: 0, w: W / 2, h }, p)); vfade(c, H, H * .42, h + 1, [[0, rgba(p.ground, 0)], [.62, rgba(p.ground, .86 * Math.min(1, s.shade))], [1, p.ground]]); topFade(c, s, p);
    const g = c.createLinearGradient(0, 0, 0, end - low); g.addColorStop(0, p.a); g.addColorStop(.72, p.a); g.addColorStop(1, rgba(p.a, 0)); c.fillStyle = g; c.fillRect(W / 2 - 4, 0, 8, end - low);
    rows.forEach((r, i) => figureText(c, s, p, [r[0], '', r[1], r[2]], W * (.25 + i * .5), W * .43, end - low - 480, end - low - 6, 380, best[i])); if (s.f.sub) line(c, s.f.sub.toUpperCase(), W / 2, end - 30, F.inter(36, 800), p.ink, 'center', RX - M); drawLogo(c, s);
  },
  demand(c, s, p) {
    const H = s.H, q = picOf(s, 0), y = s.t - 24, text = (s.f.head || '').toUpperCase().trim(), f = fit(c, text, s.f.hi, { font: F.gothic, w: W - 90, h: 600, start: 620, lh: .84, max: text.length > 13 ? 2 : 1 });
    // The player starts part-way down the words, so the head covers only their lower edge.
    const b = { x: 0, y: y + f.height * .62, w: W, h: H - y - f.height * .62 }, all = { x: 0, y: 0, w: W, h: H }, geo = q && geoOf(q, b); s.box = b;
    if (q) drawMedia(c, all, geo, (...a) => c.drawImage(q.img, ...a), s.back); else { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#7d8598'); g.addColorStop(1, '#3d4353'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    vfade(c, H, 0, H * .62, [[0, rgba(p.ground, .92 * Math.min(1, s.shade))], [.45, rgba(p.ground, .6 * Math.min(1, s.shade))], [1, rgba(p.ground, 0)]]);
    c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 40; drawFit(c, f, W / 2, y, 'center', sHi(p)); c.restore();
    if (s.f.name) { c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40; crest(c, s, s.f.name, W * .77, y + f.height + 190, 400, p); c.restore(); }
    if (q?.cut) c.drawImage(q.cut, ...geo); else if (!q) { const o = sheetOf(H), x = o.getContext('2d'), k = { x: W * .06, y: H * .2, w: W * .74, h: H * .8 }; x.fillStyle = '#c3c9d6'; const z = Math.min(k.h, k.w * 1.2), cx = k.x + k.w / 2, t = H - z; x.beginPath(); x.ellipse(cx, t + z * .24, z * .15, z * .2, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(cx - z * .42, H); x.bezierCurveTo(cx - z * .4, t + z * .54, cx - z * .2, t + z * .52, cx - z * .08, t + z * .48); x.lineTo(cx + z * .08, t + z * .48); x.bezierCurveTo(cx + z * .2, t + z * .52, cx + z * .4, t + z * .54, cx + z * .42, H); x.fill(); c.drawImage(o, 0, 0); }
    vfade(c, H, H * .74, H, [[0, rgba(p.ground, 0)], [1, rgba(p.ground, .9 * Math.min(1, s.shade))]]); if (s.f.sub) line(c, s.f.sub, W / 2, szBase(s, s.b) - 26, F.inter(40, 700), p.ink, 'center', RX - M); drawLogo(c, s);
  },
  table(c, s, p) {
    const H = s.H, end = szBase(s, sFoot(c, s, p)), rows = cells(s.f.rows, 8), cols = (s.f.sub || '').split('|').map(x => x.trim()).filter(Boolean).slice(0, 7), n = Math.max(1, rows.length), rh = Math.min(94, (H * .56) / (n + 1)), gap = 10, y0 = end - (n + 1) * rh, w = RX - M;
    const f = fit(c, (s.f.head || '').toUpperCase(), s.f.hi, { font: F.gothic, w, h: H * .15, start: 190, lh: .96, max: 1 }), y = y0 - f.height - 14, top = y - (s.f.tag ? 78 : 0); topFade(c, s, p); vfade(c, H, top - 260, H, [[0, rgba(p.ground, 0)], [300 / (H - top + 260), rgba(p.ground, .94)], [1, p.ground]]);
    sTag(c, p, s.f.tag, M, top); drawFit(c, f, M, y, 'left', sHi(p)); const cw = Math.min(104, w * .56 / Math.max(1, cols.length)), at = i => RX - 24 - cw / 2 - (cols.length - 1 - i) * cw, z = Math.min(62, rh * .68), fs = Math.min(36, rh * .42), nameW = at(0) - cw / 2 - M - 84 - z - 24;
    c.fillStyle = p.a; c.fillRect(M, y0, w, rh - gap); const hm = y0 + (rh - gap) / 2; line(c, '#', M + 40, hm, F.inter(fs, 800), p.on, 'center'); line(c, 'TEAM', M + 84, hm, F.inter(fs, 800), p.on); cols.forEach((t, i) => line(c, t.toUpperCase(), at(i), hm, F.inter(fs * .92, 800), p.on, 'center', cw - 8));
    rows.forEach((r, i) => { const yy = y0 + (i + 1) * rh, h = rh - gap, m = yy + h / 2, star = r[0].startsWith('*'), name = r[0].replace(/^\*\s*/, ''); c.fillStyle = star ? rgba(p.a, .16) : p.line; c.fillRect(M, yy, w, h); if (star) { c.strokeStyle = p.a; c.lineWidth = 5; c.strokeRect(M + 2.5, yy + 2.5, w - 5, h - 5); }
      line(c, String(i + 1), M + 40, m, F.gothic(fs * 1.5), p.a, 'center'); crest(c, s, name, M + 84 + z / 2, m, z, p); line(c, name.toUpperCase(), M + 84 + z + 18, m, F.gothic(fs * 1.5), p.ink, 'left', nameW); cols.forEach((_, j) => { const last = j === cols.length - 1; line(c, r[j + 1] || '', at(j), m, last ? F.gothic(fs * 1.6) : F.inter(fs * .95, 600), last ? p.a : p.ink, 'center', cw - 8); }); });
    drawLogo(c, { ...s, b: s.f.handle ? s.b - 60 : s.b });
  },
  form(c, s, p) {
    const H = s.H, end = szBase(s, sFoot(c, s, p)), rows = cells(s.f.rows, 8), n = Math.max(1, rows.length), w = RX - M, z = Math.min(150, w / n - 14), y = end - z - 34, sub = s.f.sub ? 78 : 14, f = fit(c, (s.f.head || '').toUpperCase(), s.f.hi, { font: F.gothic, w, h: H * .27, start: 430, lh: .86, max: 2 }), hy = y - sub - f.height - 10;
    topFade(c, s, p); vfade(c, H, hy - 200, H, [[0, rgba(p.ground, 0)], [300 / (H - hy + 200), rgba(p.ground, .72 * Math.min(1, s.shade * 1.1))], [Math.min(1, (f.height + 260) / (H - hy + 200)), rgba(p.ground, .97)], [1, p.ground]]);
    drawFit(c, f, M, hy, 'left', sHi(p)); if (s.f.sub) line(c, s.f.sub.toUpperCase(), M, y - sub / 2 - 6, F.inter(36, 800), p.ink, 'left', w);
    const step = w / n; rows.forEach((r, i) => { const x = M + step * (i + .5), res = (r[1] || '')[0]?.toUpperCase(), col = { W: '#2fbf62', L: '#e5323b', D: '#8a90a0' }[res]; crest(c, s, r[0], x, y + z / 2, z, p); if (!col) return; const q = Math.max(22, z * .21), bx = x + z * .36, by = y + z * .86; c.beginPath(); c.arc(bx, by, q + 5, 0, 7); c.fillStyle = p.ground; c.fill(); c.beginPath(); c.arc(bx, by, q, 0, 7); c.fillStyle = col; c.fill(); const u = q * .42; stroke(c, res === 'W' ? [[bx - u, by + u * .1], [bx - u * .2, by + u * .8], [bx + u * 1.05, by - u * .7]] : res === 'D' ? [[bx - u, by], [bx + u, by]] : [[bx - u, by - u], [bx + u, by + u]], q * .28, '#fff'); if (res === 'L') stroke(c, [[bx + u, by - u], [bx - u, by + u]], q * .28, '#fff'); });
    drawLogo(c, { ...s, b: s.f.handle ? s.b - 60 : s.b });
  }
});
// The clubs a design names, in order, so the page can offer a crest for each.
window.clubsIn = (layout, f) => { const r = cells(f.rows, 8), l = layout === 'demand' ? [f.name] : layout === 'duo' ? r.slice(0, 2).map(q => q[3]) : layout === 'trio' ? r.slice(0, 3).map(q => q[3]) : layout === 'sides' ? r.slice(0, 2).map(q => q[2]) : layout === 'table' || layout === 'form' ? r.map(q => q[0]?.replace(/^\*\s*/, '')) : []; return [...new Set(l.filter(Boolean))]; };
}
