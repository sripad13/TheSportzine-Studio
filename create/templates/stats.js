// The Sportzine's stat and match layouts: several photos in one post, club crests, tables and results.
// Loaded after templates.js, only by /create/. s.pics is [{ img, cut, place }], s.crest(name) returns a club's crest, s.active is the photo being moved.
{
const L = BRANDS.sportzine, stat = 'One line for each player: number | what it counts | name | club';
Object.assign(LAYOUTS, {
  demand: { name: 'Word behind player', photoOnly: true, photos: 1, cut: true, fields: ['head', 'hi', 'sub', 'name'], labels: { head: 'Big words, one to three', name: 'Club crest behind the player: type the club (optional)' } },
  duo: { name: 'Two stats, stacked', photoOnly: true, photos: 2, cut: true, fields: ['rows'], labels: { rows: stat } },
  sides: { name: 'Two stats, side by side', photoOnly: true, photos: 2, grid: [2, 1], fields: ['sub', 'rows'], labels: { sub: 'What the numbers count', rows: 'One line for each player: number | name | club' } },
  trio: { name: 'Three stats', photoOnly: true, photos: 3, cut: true, fields: ['rows'], labels: { rows: stat } },
  matchday: { name: 'Match day', photoOnly: true, photos: 2, cut: true, grid: [2, 1], fields: ['head', 'name', 'nameB', 'stat', 'sub'], labels: { head: 'Title', name: 'Home club', nameB: 'Away club', stat: 'Time | small label', sub: 'Competition, day and ground' } },
  best: { name: 'Player of the match', photoOnly: true, photos: 1, cut: true, fields: ['tag', 'head', 'hi', 'stat', 'name', 'rows'], labels: { head: 'Player name', stat: 'Rating | small label', name: 'Club, for the crest', rows: 'Stats, one per line: number | what it counts (up to 4)' } },
  season: { name: 'Season in numbers', photoOnly: true, photos: 1, cut: true, fields: ['head', 'hi', 'sub', 'rows'], labels: { head: 'Player name', rows: 'Stats, one per line: number | what it counts (up to 5)' } },
  milestone: { name: 'Photo in a number', photoOnly: true, photos: 1, fields: ['stat', 'head', 'hi', 'sub'], labels: { stat: 'Number, one to three digits' } },
  linked: { name: 'Where next?', photoOnly: true, photos: 1, cut: true, fields: ['head', 'hi', 'name', 'sub', 'rows'], labels: { head: 'Question', name: 'Player name', rows: 'Clubs, one per line: club | odds or news, such as Talks (up to 4)' } },
  fixtures: { name: 'Next fixtures', photoOnly: true, photos: 1, cut: true, fields: ['head', 'hi', 'rows'], labels: { head: 'Title', rows: 'Games, one per line: date | opponent | Home or Away | easy, medium or hard (up to 6)' } },
  quad: { name: 'Pick your favourite', photoOnly: true, photos: 4, grid: [2, 2], reach: .74, fields: ['head', 'hi', 'rows'], labels: { head: 'Question', rows: 'One line for each player: name | detail' } },
  compare: { name: 'Head to head bars', photoOnly: true, photos: 2, cut: true, grid: [2, 1], fields: ['head', 'hi', 'name', 'nameB', 'rows'], labels: { head: 'Question', name: 'Left player', nameB: 'Right player', rows: 'Stats, one per line: stat | left | right (up to 5)' } },
  leaders: { name: 'Race for the top', photoOnly: true, photos: 1, cut: true, fields: ['tag', 'head', 'hi', 'rows'], labels: { head: 'Title', rows: 'Players in order, one per line: name | number | club (up to 5). The photo is number one' } },
  sandwich: { name: 'Name top and bottom', photoOnly: true, photos: 1, cut: true, fields: ['head', 'sub', 'name'], labels: { head: 'First name, on the top line', sub: 'Surname, on the bottom line', name: 'Club crest by the head (optional)' } },
  table: { name: 'League table', fields: ['head', 'hi', 'tag', 'sub', 'rows'], labels: { head: 'Title', tag: 'Competition', sub: 'Column names, with | between them', rows: 'Teams, one per line: team | numbers. Put * first to highlight a team (up to 8)' } },
  form: { name: 'Results run', fields: ['head', 'hi', 'sub', 'rows'], labels: { head: 'Big words, one to three', sub: 'Line under it', rows: 'Games, one per line: opponent | W, D or L (up to 8)' } }
});
L.order.splice(L.order.indexOf('score'), 0, 'demand', 'duo', 'sides', 'trio', 'compare', 'leaders', 'best', 'season', 'milestone', 'matchday', 'fixtures', 'linked', 'quad', 'sandwich', 'table', 'form');
Object.assign(L.samples, {
  demand: { head: 'In demand', hi: '', sub: '', name: 'Club name' },
  duo: { rows: '144 | Chances created | Player one in 2016 | Club one\n141 | Chances created | Player two in 2026 | Club two' },
  sides: { sub: 'League assists', rows: '38 | Player one\n39 | Player two' },
  trio: { rows: '10 | Clean sheets | Keeper one | Club one\n7 | Clean sheets | Keeper two | Club two\n6 | Clean sheets | Keeper three | Club three' },
  table: { head: 'Standings', hi: '', tag: 'LEAGUE', sub: 'P | W | D | L | GD | PTS', rows: '*Team one | 17 | 11 | 5 | 1 | +14 | 38\nTeam two | 17 | 10 | 4 | 3 | +12 | 34\nTeam three | 17 | 10 | 3 | 4 | +25 | 33\nTeam four | 17 | 8 | 6 | 3 | +7 | 30' },
  matchday: { head: 'Match day', name: 'Home club', nameB: 'Away club', stat: '8:00 | Kick-off', sub: 'League, Saturday, Stadium name' },
  best: { tag: 'PLAYER OF THE MATCH', head: 'Player name', hi: '', stat: '9.2 | Match rating', name: 'Club name', rows: '2 | Goals\n1 | Assist\n5 | Chances\n91% | Passes' },
  season: { head: 'Player name', hi: '', sub: 'League season so far', rows: '14 | Goals\n9 | Assists\n47 | Chances created\n88% | Pass accuracy\n6 | Player of the match' },
  milestone: { stat: '100', head: 'Goals for the club', hi: '', sub: 'Player name, in 163 games' },
  linked: { head: 'Where next?', hi: '', name: 'Player name', sub: 'Contract ends in June', rows: 'Club one | Talks\nClub two | Bid made\nClub three | Watching\nClub four | Outsider' },
  fixtures: { head: 'The next six games', hi: 'six games', rows: 'Sat 2 | Team one | Home | easy\nWed 6 | Team two | Away | hard\nSun 10 | Team three | Away | medium\nSat 16 | Team four | Home | easy\nTue 19 | Team five | Home | hard\nSun 24 | Team six | Away | medium' },
  quad: { head: 'Who has been the best?', hi: 'the best?', rows: 'Player one | 12 goals\nPlayer two | 11 goals\nPlayer three | 10 goals\nPlayer four | 9 goals' },
  compare: { head: 'Who is having the better season?', hi: '', name: 'Player one', nameB: 'Player two', rows: 'Goals | 14 | 11\nAssists | 6 | 9\nShots on target | 38 | 31\nDribbles | 27 | 44' },
  leaders: { tag: 'GOLDEN BOOT', head: 'Top scorers', hi: '', rows: 'Player one | 17 | Club one\nPlayer two | 14 | Club two\nPlayer three | 13 | Club three\nPlayer four | 11 | Club four\nPlayer five | 10 | Club five' },
  sandwich: { head: 'Aaron', hi: '', sub: 'Ramsey', name: 'Club name' },
  form: { head: 'Your club', hi: 'Your club', sub: 'First seven league games under the new manager', rows: 'Team one | L\nTeam two | L\nTeam three | D\nTeam four | W\nTeam five | L\nTeam six | W\nTeam seven | W' }
});

const cells = (t, n) => (t || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r.some(Boolean)).slice(0, n);
const sheetOf = H => { const q = document.createElement('canvas'); q.width = W; q.height = H; return q; };
// The Sportzine badge: the shield from our logo. d pulls every edge in by the same amount.
function badge(x, y, w, h, d = 0) {
  const a = w / 2, k = h * .35 / a, tip = y + h - d * Math.hypot(1, k), q = new Path2D(), low = tip - (a - d) * k;
  q.moveTo(x + d, y + d); q.lineTo(x + w - d, y + d); q.lineTo(x + w - d, low); q.lineTo(x + a, tip); q.lineTo(x + d, low); q.closePath();
  return { q, a: a - d, top: y + d, tip, k };
}
// What a crest file looks like: how wide it is on each row, whether it is dark, and its own background if it has one.
const seen = new WeakMap();
function crestShape(im) {
  if (seen.has(im)) return seen.get(im);
  const n = 64, z = Math.min(n / im.width, n / im.height), w = Math.max(1, Math.round(im.width * z)), h = Math.max(1, Math.round(im.height * z)), q = document.createElement('canvas'); q.width = w; q.height = h;
  const o = q.getContext('2d', { willReadFrequently: true }); o.imageSmoothingQuality = 'high'; o.drawImage(im, 0, 0, w, h); const px = o.getImageData(0, 0, w, h).data, at = (x, y) => px.subarray((y * w + x) * 4, (y * w + x) * 4 + 4), rows = []; let lum = 0, m = 0;
  for (let y = 0; y < h; y++) {
    let l = -1, r = -1; for (let x = 0; x < w; x++) if (at(x, y)[3] > 60) { if (l < 0) l = x; r = x; }
    if (l < 0) continue; rows.push([y / h, (y + 1) / h, Math.max(w / 2 - l, r + 1 - w / 2) / h]);
    for (const x of [Math.min(l + 1, r), Math.max(r - 1, l)]) { const v = at(x, y); lum += .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; m++; }
  }
  const cs = [at(0, 0), at(w - 1, 0), at(0, h - 1), at(w - 1, h - 1)], flat = cs.every(v => v[3] > 240 && [0, 1, 2].every(i => Math.abs(v[i] - cs[0][i]) < 14));
  const out = { rows, dark: m > 0 && lum / m < 62, back: flat ? `rgb(${cs[0][0]},${cs[0][1]},${cs[0][2]})` : null }; seen.set(im, out); return out;
}
// A club in our badge: its crest once the user adds one; until then its colours and code if clubs.js knows it, else initials.
function crest(c, s, name, x, y, z, p) {
  if (!name) return; const im = s.crest?.(name), h = z, w = z * .907, X = x - w / 2, Y = y - h / 2, e = Math.max(3, z * .05), fill = (d, col) => { const b = badge(X, Y, w, h, d); c.fillStyle = col; c.fill(b.q); return b; };
  c.save(); fill(0, p.a); c.shadowColor = 'transparent';
  if (im) {
    const v = crestShape(im), b = fill(e, v.back || (v.dark ? '#f4f5f7' : p.dark)), i = badge(X, Y, w, h, e + z * .045); let lo = 0, hi = h * 2, off = 0;
    // The largest size at which every row of the crest stays inside the shield, then centred in the room left.
    for (let n = 0; n < 22; n++) { const t = (lo + hi) / 2; let room = v.rows.every(r => r[2] * t <= i.a) ? 1e9 : -1; if (room > 0) for (const r of v.rows) room = Math.min(room, i.tip - r[2] * t * i.k - i.top - r[1] * t); if (room >= 0) { lo = t; off = room / 2; } else hi = t; }
    const iw = lo * im.width / im.height; c.clip(b.q); c.imageSmoothingQuality = 'high'; c.drawImage(im, x - iw / 2, i.top + off, iw, lo);
  } else {
    const club = window.Clubs?.find(name), a = name.split(/\s+/).filter(Boolean), t = club ? club.code : (a.length > 1 ? a.map(q => q[0]).join('') : name).slice(0, 3).toUpperCase();
    fill(e, p.dark); if (club) fill(e * 1.7, club.bg); line(c, t, x, y - z * .08, F.gothic(z * .48), club ? club.ink : '#fff', 'center', w * .72);
  }
  c.restore();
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
    vfade(c, H, 0, q && !q.cut ? y + f.height + 90 : H * .62, [[0, rgba(p.ground, .92 * Math.min(1, s.shade))], [.45, rgba(p.ground, .6 * Math.min(1, s.shade))], [1, rgba(p.ground, 0)]]);
    c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 40; drawFit(c, f, W / 2, y, 'center', sHi(p)); c.restore();
    if (s.f.name) { c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40; crest(c, s, s.f.name, W * .77, y + f.height + 214, 360, p); c.restore(); }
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
// ---- match day, player and list posts ----
// A cut-out player in box b, or the whole photo filling the wider box `all` (which the layout then shades for its text).
// Text on the left: a whole photo takes the right three quarters and fades out under the words.
const SIDEX = W * .24, sideFade = (c, p, h) => { const g = c.createLinearGradient(SIDEX - 2, 0, W * .74, 0); g.addColorStop(0, rgba(p.ground, 1)); g.addColorStop(.35, rgba(p.ground, .72)); g.addColorStop(1, rgba(p.ground, 0)); c.fillStyle = g; c.fillRect(SIDEX - 2, 0, W, h); };
const whole = (s, i) => { const q = picOf(s, i); return !!q && !q.cut; };
const cut1 = (c, s, i, b, p, all = b, tone = '#c3c9d6') => { const q = picOf(s, i); if (q && !q.cut) { picture(c, s, i, all, p); return; } if (i === (s.active || 0)) s.box = b; if (q) { c.save(); c.beginPath(); c.rect(0, 0, W, b.y + b.h); c.clip(); c.drawImage(q.cut, ...geoOf(q, b)); c.restore(); return; }
  const z = Math.min(b.h, b.w * 1.15), x = b.x + b.w / 2, y = b.y + b.h - z, g = c.createLinearGradient(0, y, 0, y + z); g.addColorStop(0, tone); g.addColorStop(1, '#8a92a5'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y + z * .2, z * .145, z * .19, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - z * .43, y + z); c.bezierCurveTo(x - z * .41, y + z * .5, x - z * .22, y + z * .49, x - z * .08, y + z * .43); c.lineTo(x + z * .08, y + z * .43); c.bezierCurveTo(x + z * .22, y + z * .49, x + z * .41, y + z * .5, x + z * .43, y + z); c.fill(); };
const night = (c, s, p, x = W / 2, y = s.H * .4) => { const H = s.H, q = picOf(s, 0); c.fillStyle = p.ground; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(x, y, 0, x, y, H * .62); g.addColorStop(0, 'rgba(255,255,255,.17)'); g.addColorStop(.5, 'rgba(120,130,160,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const rays = (c, H, k) => { c.save(); c.fillStyle = k; for (let i = 0; i < 7; i++) c.fill(slab(-300 + i * 230, 0, 70, H, 420)); c.restore(); };
const big = (c, t, w, h, o = {}) => fit(c, String(t || '').toUpperCase(), o.hi || '', { font: F.gothic, w, h, start: o.start || 640, lh: o.lh || .9, max: o.max || 1 });
Object.assign(Sz, {
  matchday(c, s, p) { const H = s.H, end = szBase(s, s.b), h = H * .56; c.fillStyle = p.ground; c.fillRect(0, 0, W, H);
    [0, 1].forEach(i => { c.save(); const q = new Path2D(); (i ? [[W / 2 + 90, 0], [W, 0], [W, h], [W / 2 - 90, h]] : [[0, 0], [W / 2 + 90, 0], [W / 2 - 90, h], [0, h]]).forEach((a, k) => k ? q.lineTo(...a) : q.moveTo(...a)); c.clip(q); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, i ? '#39415a' : '#59617a'); g.addColorStop(1, i ? '#1d2233' : '#2d3448'); c.fillStyle = g; c.fillRect(0, 0, W, h); cut1(c, s, i, { x: i ? W * .5 : -30, y: H * .07, w: W * .53, h: h - H * .07 }, p, { x: i ? W / 2 - 90 : 0, y: 0, w: W / 2 + 90, h }); c.restore(); });
    vfade(c, H, h * .55, h + 1, [[0, rgba(p.ground, 0)], [1, p.ground]]); stroke(c, [[W / 2 + 90, -10], [W / 2 - 78, h * .94]], 12, p.a);
    const f = big(c, s.f.head, RX - M, 200, { start: 250, hi: s.f.hi }), y = h - 90; drawFit(c, f, W / 2, y, 'center', { ink: p.ink, hi: p.a }); const cy = y + f.height + 130; crest(c, s, s.f.name, W * .23, cy, 230, p); crest(c, s, s.f.nameB, W * .77, cy, 230, p); const [when, note] = pair2(s.f.stat); line(c, when, W / 2, note ? cy - 14 : cy, F.gothic(170), p.a, 'center', 340); line(c, note.toUpperCase(), W / 2, cy + 88, F.inter(28, 800), p.ink, 'center');
    line(c, (s.f.name || '').toUpperCase(), W * .23, cy + 168, F.gothic(68), p.ink, 'center', 400); line(c, (s.f.nameB || '').toUpperCase(), W * .77, cy + 168, F.gothic(68), p.ink, 'center', 400); line(c, s.f.sub, W / 2, end - 20, F.inter(30, 700), p.muted, 'center'); drawLogo(c, s); },
  best(c, s, p) { const H = s.H, end = szBase(s, s.b); night(c, s, p, W * .62, H * .36); rays(c, H, rgba(p.a, .05)); const [score, note] = pair2(s.f.stat), full = whole(s, 0), rating = () => { c.save(); if (full) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; } line(c, score, W * .3, 330, F.gothic(560), p.a, 'center', W * .5); c.restore(); }; if (!full) rating();
    cut1(c, s, 0, { x: W * .3, y: 130, w: W * .78, h: H * .72 }, p, { x: SIDEX, y: 0, w: W - SIDEX, h: H * .79 }); if (full) { c.fillStyle = p.ground; c.fillRect(0, 0, SIDEX, H * .79); sideFade(c, p, H * .79); rating(); } c.save(); c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 18; line(c, note.toUpperCase(), M, 590, F.inter(32, 800), p.ink, 'left', W * .5); c.restore(); vfade(c, H, H * .46, H * .78, [[0, rgba(p.ground, 0)], [1, p.ground]]); c.fillStyle = p.ground; c.fillRect(0, H * .78, W, H); const rows = cells(s.f.rows, 4), y1 = end - 176, f = big(c, s.f.head, RX - M, 230, { start: 260, hi: s.f.hi }), y = y1 - f.height - 26; sTag(c, p, s.f.tag, M, y - 84); drawFit(c, f, M, y, 'left', sHi(p)); crest(c, s, s.f.name, RX - 70, y - 92, 150, p);
    const w = (RX - M - (rows.length - 1) * 14) / Math.max(1, rows.length); rows.forEach((r, i) => { const x = M + i * (w + 14); c.fillStyle = p.line; c.fillRect(x, y1, w, 160); c.fillStyle = p.a; c.fillRect(x, y1, w, 7); line(c, r[0], x + w / 2, y1 + 70, F.gothic(104), p.ink, 'center', w - 20); line(c, (r[1] || '').toUpperCase(), x + w / 2, y1 + 130, F.inter(24, 700), p.muted, 'center', w - 20); }); drawLogo(c, s); },
  season(c, s, p) { const H = s.H, end = szBase(s, s.b); night(c, s, p, W * .7, H * .45); rays(c, H, 'rgba(255,255,255,.025)'); cut1(c, s, 0, { x: W * .3, y: H * .14, w: W * .84, h: H * .86 }, p, { x: SIDEX, y: 0, w: W - SIDEX, h: H }); if (whole(s, 0)) sideFade(c, p, H); else c.fillStyle = (() => { const g = c.createLinearGradient(0, 0, W * .74, 0); g.addColorStop(0, p.ground); g.addColorStop(.5, rgba(p.ground, .88)); g.addColorStop(1, rgba(p.ground, 0)); return g; })(); if (!whole(s, 0)) c.fillRect(0, 0, W, H); topFade(c, s, p); vfade(c, H, H * .82, H, [[0, rgba(p.ground, 0)], [1, p.ground]]);
    const f = big(c, s.f.head, RX - M, 200, { start: 230, hi: s.f.hi }); let y = 60; drawFit(c, f, M, y, 'left', sHi(p)); y += f.height + 6; line(c, s.f.sub, M, y + 22, F.inter(34, 700), p.muted); y += 76; const rows = cells(s.f.rows, 5), rh = (end - y) / Math.max(1, rows.length); rows.forEach((r, i) => { const yy = y + i * rh; c.fillStyle = p.a; c.fillRect(M, yy + 14, 10, rh - 34); c.font = F.gothic(rh * .92); line(c, r[0], M + 36, yy + rh * .4, F.gothic(rh * .82), i ? p.ink : p.a, 'left', 400); line(c, (r[1] || '').toUpperCase(), M + 38, yy + rh * .8, F.inter(28, 800), p.muted, 'left', 420); }); drawLogo(c, s); },
  milestone(c, s, p) { const H = s.H, end = szBase(s, s.b); c.fillStyle = p.a; c.fillRect(0, 0, W, H); const l = sheetOf(H), x = l.getContext('2d'), b = { x: 0, y: 30, w: W, h: H * .66 }; const g = x.createLinearGradient(0, 0, W, b.h); g.addColorStop(0, '#6f7890'); g.addColorStop(1, '#232838'); x.fillStyle = g; x.fillRect(0, 0, W, H); if (picOf(s, 0)) picture(x, s, 0, b, p); else { s.box = b; cut1(x, s, 0, { x: 60, y: 90, w: W - 120, h: H * .64 }, p); }
    x.globalCompositeOperation = 'destination-in'; x.font = F.gothic(1000); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const t = s.f.stat || '0', m = x.measureText(t), cap = m.actualBoundingBoxAscent, kx = (W - 70) / m.width, ky = (H * .62) / cap; x.save(); x.translate(W / 2, 60 + cap * ky); x.scale(kx, ky); x.fillStyle = '#000'; x.fillText(t, 0, 0); x.restore(); c.drawImage(l, 0, 0);
    const f = big(c, s.f.head, RX - M, 260, { start: 190, max: 2, lh: .96, hi: s.f.hi }), y = H * .62 + 96; drawFit(c, f, M, y, 'left', { ink: p.on, box: p.on, boxInk: p.a, pad: .055 }); line(c, s.f.sub, M, y + f.height + 34, F.inter(34, 700), p.on); const im = s.logo && inkOf(s.logo, '#0c0a11'); drawLogo(c, { ...s, logo: im }); },
  linked(c, s, p) { const H = s.H, end = szBase(s, s.b), rows = cells(s.f.rows, 4), spot = [[.17, .33], [.83, .33], [.15, .56], [.85, .56]]; night(c, s, p); const full = whole(s, 0); if (full) { picture(c, s, 0, { x: 0, y: 0, w: W, h: H * .84 }, p); c.fillStyle = rgba(p.ground, .2); c.fillRect(0, 0, W, H * .84); vfade(c, H, 0, H * .3, [[0, rgba(p.ground, .85)], [1, rgba(p.ground, 0)]]); } else { c.save(); c.strokeStyle = rgba(p.a, .5); c.lineWidth = 5; c.setLineDash([4, 20]); c.lineCap = 'round'; spot.slice(0, rows.length).forEach(([u, v]) => { c.beginPath(); c.moveTo(W / 2, H * .5); c.lineTo(u * W, v * H); c.stroke(); }); c.restore(); }
    const f = big(c, s.f.head, RX - M, 230, { start: 280, hi: s.f.hi }); drawFit(c, f, W / 2, 56, 'center', sHi(p)); if (!full) cut1(c, s, 0, { x: W * .17, y: H * .24, w: W * .66, h: H * .6 }, p); vfade(c, H, H * .58, H * .84, [[0, rgba(p.ground, 0)], [1, p.ground]]); c.fillStyle = p.ground; c.fillRect(0, H * .84, W, H);
    rows.forEach((r, i) => { const [u, v] = spot[i], x = u * W, y = v * H; crest(c, s, r[0], x, y, 190, p); if (!r[1]) return; c.fillStyle = p.a; c.fill(slab(x - 90, y + 100, 168, 56, 12)); line(c, r[1].toUpperCase(), x, y + 128, F.gothic(50), p.on, 'center', 156); }); const g = big(c, s.f.name, RX - M, 190, { start: 240 }), y = end - g.height - 70; drawFit(c, g, W / 2, y, 'center', { ink: p.ink }); line(c, s.f.sub, W / 2, end - 34, F.inter(34, 700), p.muted, 'center'); drawLogo(c, s); },
  fixtures(c, s, p) { const H = s.H, end = szBase(s, s.b), rows = cells(s.f.rows, 6), top = H * .4; c.fillStyle = p.ground; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, W, top); g.addColorStop(0, '#59617a'); g.addColorStop(1, '#232838'); c.fillStyle = g; c.fillRect(0, 0, W, top + 40); cut1(c, s, 0, { x: W * .34, y: 40, w: W * .7, h: top }, p, { x: 0, y: 0, w: W, h: top + 40 }); vfade(c, H, top * .35, top + 41, [[0, rgba(p.ground, 0)], [1, p.ground]]); const f = big(c, s.f.head, RX - M, 330, { start: 210, max: 2, hi: s.f.hi, lh: .94 }), y = top - f.height + 34; drawFit(c, f, M, y, 'left', sHi(p)); const y0 = y + f.height + 24, rh = (end - y0) / Math.max(1, rows.length);
    rows.forEach((r, i) => { const yy = y0 + i * rh, h = Math.min(rh - 12, 130), m = yy + h / 2, k = { e: '#2fbf62', m: '#e8b421', h: '#e5323b' }[(r[3] || '')[0]?.toLowerCase()] || '#8a90a0'; c.fillStyle = p.line; c.fillRect(M, yy, RX - M, h); c.fillStyle = k; c.fillRect(M, yy, 14, h); line(c, r[0].toUpperCase(), M + 42, m, F.gothic(56), p.a, 'left', 170); crest(c, s, r[1], M + 262, m, h * .74, p); line(c, (r[1] || '').toUpperCase(), M + 262 + h * .5, m, F.gothic(72), p.ink, 'left', 420); line(c, (r[2] || '').toUpperCase(), RX - 30, m, F.inter(32, 800), p.muted, 'right', 200); }); drawLogo(c, s); },
  quad(c, s, p) { const H = s.H, end = szBase(s, s.b), rows = cells(s.f.rows, 4), h = (H - 60) * .74 / 2; c.fillStyle = p.ground; c.fillRect(0, 0, W, H); rows.forEach((r, i) => { const x = i % 2 * W / 2, y = (i >> 1) * h, b = { x, y, w: W / 2, h }; c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip(); const g = c.createLinearGradient(x, y, x + b.w, y + h); g.addColorStop(0, ['#59617a', '#46506b', '#46506b', '#59617a'][i]); g.addColorStop(1, '#232838'); c.fillStyle = g; c.fillRect(x, y, b.w, h); if (picOf(s, i)) picture(c, s, i, b, p); else cut1(c, s, i, { x: x + 40, y: y + 40, w: b.w - 80, h: h - 40 }, p); const v = c.createLinearGradient(0, y + h * .5, 0, y + h); v.addColorStop(0, 'rgba(12,10,17,0)'); v.addColorStop(1, 'rgba(12,10,17,.95)'); c.fillStyle = v; c.fillRect(x, y, b.w, h); c.restore(); c.fillStyle = p.a; c.fill(shield(x + 28, y + 28, 92, 104)); line(c, 'ABCD'[i], x + 74, y + 72, F.gothic(74), p.on, 'center'); line(c, r[0].toUpperCase(), x + W / 4, y + h - 92, F.gothic(80), p.ink, 'center', W / 2 - 50); line(c, r[1] || '', x + W / 4, y + h - 34, F.inter(28, 700), p.a, 'center', W / 2 - 50); });
    c.fillStyle = p.a; c.fillRect(W / 2 - 4, 0, 8, 2 * h); c.fillRect(0, h - 4, W, 8); c.fillRect(0, 2 * h - 4, W, 8); const y = 2 * h + 34, f = big(c, s.f.head, RX - M, end - y - 20, { start: 220, max: 2, hi: s.f.hi, lh: .96 }); drawFit(c, f, W / 2, y + (end - y - f.height) / 2, 'center', sHi(p)); drawLogo(c, s); },
  compare(c, s, p) { const H = s.H, end = szBase(s, s.b), rows = cells(s.f.rows, 5), h = H * .5; night(c, s, p, W / 2, H * .3); [0, 1].forEach(i => cut1(c, s, i, { x: i ? W * .47 : -W * .03, y: H * .09, w: W * .56, h: h - H * .09 }, p, { x: i * W / 2, y: 0, w: W / 2, h }, i ? '#aeb6c6' : '#d3d8e2')); if (whole(s, 0) || whole(s, 1)) { vfade(c, H, 0, 300, [[0, rgba(p.ground, .92)], [.45, rgba(p.ground, .7)], [1, rgba(p.ground, 0)]]); c.fillStyle = p.a; c.fillRect(W / 2 - 4, 170, 8, h - 170); } vfade(c, H, h * .55, h + 2, [[0, rgba(p.ground, 0)], [1, p.ground]]); c.fillStyle = p.ground; c.fillRect(0, h, W, H);
    const f = big(c, s.f.head, RX - M, 110, { start: 130, hi: s.f.hi }); drawFit(c, f, W / 2, 46, 'center', sHi(p)); c.fillStyle = p.a; c.fill(slab(-40, h - 40, W / 2 + 26, 104, 26)); c.fillStyle = '#fff'; c.fill(slab(W / 2 + 2, h - 40, W, 104, 26)); line(c, (s.f.name || '').toUpperCase(), W * .25, h + 12, F.gothic(88), p.on, 'center', W * .42); line(c, (s.f.nameB || '').toUpperCase(), W * .76, h + 12, F.gothic(88), p.dark, 'center', W * .42);
    const y0 = h + 92, rh = (end - y0) / Math.max(1, rows.length), half = (RX - M) / 2 - 10; rows.forEach((r, i) => { const yy = y0 + i * rh, a = num(r[1]) || 0, b = num(r[2]) || 0, m = Math.max(a, b) || 1, by = yy + rh - 34; line(c, r[0].toUpperCase(), W / 2, yy + rh * .32, F.inter(30, 800), p.muted, 'center', 420); line(c, r[1] || '', M, yy + rh * .32, F.gothic(82), a >= b ? p.a : p.ink, 'left'); line(c, r[2] || '', RX, yy + rh * .32, F.gothic(82), b >= a ? p.a : p.ink, 'right'); c.fillStyle = p.line; c.fillRect(M, by, half, 16); c.fillRect(W / 2 + 10, by, half, 16); c.fillStyle = a >= b ? p.a : '#fff'; c.fillRect(W / 2 - 10 - half * a / m, by, half * a / m, 16); c.fillStyle = b >= a ? p.a : '#fff'; c.fillRect(W / 2 + 10, by, half * b / m, 16); }); drawLogo(c, s); },
  leaders(c, s, p) { const H = s.H, end = szBase(s, s.b), rows = cells(s.f.rows, 5), h = H * .52, r0 = rows[0] || []; night(c, s, p, W * .7, H * .3); cut1(c, s, 0, { x: W * .34, y: 60, w: W * .7, h: h - 60 }, p, { x: SIDEX, y: 0, w: W - SIDEX, h }); if (whole(s, 0)) { c.fillStyle = p.ground; c.fillRect(0, 0, SIDEX, h); sideFade(c, p, h); } vfade(c, H, h * .55, h + 2, [[0, rgba(p.ground, 0)], [1, p.ground]]); c.fillStyle = p.ground; c.fillRect(0, h, W, H); sTag(c, p, s.f.tag, M, 64); const f = big(c, s.f.head, W * .5, 260, { start: 170, max: 3, lh: .94, hi: s.f.hi }); drawFit(c, f, M, 146, 'left', sHi(p));
    const n = big(c, r0[0], W * .62, 170, { start: 200 }); drawFit(c, n, M, h - 112, 'left', { ink: p.ink }); line(c, r0[1] || '', RX, h - 78, F.gothic(300), p.a, 'right', 330); const y0 = h + 76, rh = (end - y0) / Math.max(1, rows.length - 1), m = num(r0[1]) || 1; rows.slice(1).forEach((r, i) => { const yy = y0 + i * rh, hh = rh - 14, w = (RX - M) * Math.min(1, (num(r[1]) || 0) / m); c.fillStyle = p.line; c.fillRect(M, yy, RX - M, hh); c.save(); c.beginPath(); c.rect(M, yy, RX - M, hh); c.clip(); c.fillStyle = p.light ? 'rgba(18,19,24,.16)' : 'rgba(255,255,255,.16)'; c.fill(slab(M - 16, yy, w, hh, 16)); c.restore(); line(c, String(i + 2), M + 44, yy + hh / 2, F.gothic(70), p.a, 'center'); crest(c, s, r[2], M + 130, yy + hh / 2, hh * .74, p); line(c, r[0].toUpperCase(), M + 130 + hh * .52, yy + hh / 2, F.gothic(66), p.ink, 'left', 520); line(c, r[1] || '', RX - 30, yy + hh / 2, F.gothic(80), p.a, 'right'); }); drawLogo(c, s); }
});
// Name top and bottom: the first name above the player, the surname below, the photo between them.
Object.assign(Sz, {
  sandwich(c, s, p) {
    const H = s.H, q = picOf(s, 0), all = { x: 0, y: 0, w: W, h: H }, top = (s.f.head || '').toUpperCase().trim(), low = (s.f.sub || '').toUpperCase().trim();
    const ft = fit(c, top, s.f.hi, { font: F.gothic, w: W - 90, h: H * .27, start: 560, lh: .86, max: 1 }), fb = fit(c, low, s.f.hi, { font: F.gothic, w: W - 90, h: H * .27, start: 560, lh: .86, max: 1 });
    const yTop = s.t - 24, yBot = szBase(s, s.b) - 30 - fb.height;
    // Red from the middle, dark at the top and bottom, as in the sample.
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, p.ground); g.addColorStop(.42, p.a); g.addColorStop(1, p.ground); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // Back to front: photo, top name, cut-out player, gradient, bottom name, then the crest and logo.
    const geo = q && geoOf(q, all); if (q) drawMedia(c, all, geo, (...a) => c.drawImage(q.img, ...a), s.back);
    c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 30; drawFit(c, ft, W / 2, yTop, 'center', sHi(p)); c.restore();
    if (q?.cut) c.drawImage(q.cut, ...geo);
    vfade(c, H, yBot - 260, H, [[0, rgba(p.ground, 0)], [.45, rgba(p.ground, .6 * Math.min(1, s.shade))], [1, rgba(p.ground, .95 * Math.min(1, s.shade))]]);
    c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 36; drawFit(c, fb, W / 2, yBot, 'center', sHi(p)); c.restore();
    if (s.f.name) { c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; crest(c, s, s.f.name, W * .86, H * .33, 170, p); c.restore(); }
    drawLogo(c, s);
  }
});
// The clubs a design names, in order, so the page can offer a crest for each.
window.clubsIn = (layout, f) => { const r = cells(f.rows, 8), l = layout === 'demand' || layout === 'best' || layout === 'sandwich' ? [f.name] : layout === 'matchday' ? [f.name, f.nameB] : layout === 'linked' ? r.slice(0, 4).map(q => q[0]) : layout === 'fixtures' ? r.slice(0, 6).map(q => q[1]) : layout === 'leaders' ? r.slice(1, 5).map(q => q[2]) : layout === 'duo' ? r.slice(0, 2).map(q => q[3]) : layout === 'trio' ? r.slice(0, 3).map(q => q[3]) : layout === 'sides' ? r.slice(0, 2).map(q => q[2]) : layout === 'table' || layout === 'form' ? r.map(q => q[0]?.replace(/^\*\s*/, '')) : []; return [...new Set(l.filter(Boolean))]; };
}
