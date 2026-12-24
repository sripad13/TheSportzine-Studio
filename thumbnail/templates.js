// Templates. Each draws both formats: YouTube 16:9 and Reel cover 9:16.
// slots: photos used. fields: inputs shown. only: brands (left out = all brands). pos: default logo corner.
// draw() returns true when the logo sits on a photo.
const rowsOf = n => V('rows').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r[0]).slice(0, n);

// Slanted split between two photos.
function splitPics(o = {}) {
  const s = o.slant ?? (YT ? 110 : 90), at = o.at ?? .5, end = o.end ?? H, e = 13;
  if (YT) {
    const x = W * at; clipped(() => poly([[0, 0], [x + s, 0], [x - s, H], [0, H]]), () => photo(0, 0, 0, x + s, H, { grey: o.grey, fx: .5 }));
    clipped(() => poly([[x + s, 0], [W, 0], [W, H], [x - s, H]]), () => photo(1, x - s, 0, W - x + s, H));
    fillPoly([[x + s - e, 0], [x + s + e, 0], [x - s + e, H], [x - s - e, H]], P.a);
  } else {
    const y = end * at; clipped(() => poly([[0, 0], [W, 0], [W, y - s], [0, y + s]]), () => { photo(0, 0, 0, W, y + s, { grey: o.grey, fy: .1 }); if (o.shade) { c.fillStyle = grad(0, y + s, 0, y - 480, [[0, rgba(P.g, .95)], [.45, rgba(P.g, .7)], [1, rgba(P.g, 0)]]); c.fillRect(0, 0, W, y + s); } });
    clipped(() => poly([[0, y + s], [W, y - s], [W, end], [0, end]]), () => photo(1, 0, y - s, W, end - y + s, { fy: .3 }));
    fillPoly([[0, y + s - e], [W, y - s - e], [W, y - s + e], [0, y + s + e]], P.a);
  }
}
// Round badge on the split.
function badge(t, x, y, r) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40 * K; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = P.a; c.fill(); c.restore();
  c.lineWidth = 10; c.strokeStyle = P.g; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  const f = fit(t, r * 1.3, r * .9, { plain: 1, lines: 1 }); put(f, x, y - f.h / 2, 'center', { ink: P.on });
}
function arrowRight(x, y, r) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40 * K; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = P.a; c.fill(); c.restore();
  c.strokeStyle = P.on; c.lineWidth = r * .2; c.lineCap = c.lineJoin = 'round'; const k = r * .48; c.save(); c.translate(x, y); if (!YT) c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(-k, 0); c.lineTo(k, 0); c.moveTo(k * .1, -k * .85); c.lineTo(k, 0); c.lineTo(k * .1, k * .85); c.stroke(); c.restore();
}
const name = (t, x, y, w, h, al, o) => { const f = fit(t, w, h, { lines: 1, max: h * 2 }); return put(f, x, y + h - f.h, al, { shadow: 1, ...o }); };
// Print with a white border, tilted.
function print(i, x, y, w, h, rot, o = {}) {
  const b = o.b ?? 16, foot = o.foot || b;
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 50 * K; c.shadowOffsetY = 16 * K; rect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + b + foot, o.col || '#ffffff'); c.shadowColor = 'transparent';
  clipped(() => { c.beginPath(); c.rect(-w / 2, -h / 2, w, h); }, () => photo(i, -w / 2, -h / 2, w, h, { grey: o.grey })); if (o.cap) label(o.cap, 0, h / 2 + foot / 2, foot * .44, '#14141a', 'center', w - 30); c.restore();
  Object.assign(hits[hits.length - 1], { x: x - b, y: y - b, w: w + 2 * b, h: h + 2 * b });
}
const heroSide = () => YT ? hero(0, { cx: W * .745, bottom: H + 4, h: H * .95, maxW: W * .58, zone: { x: W * .42, y: 0, w: W * .58, h: H }, fade: 'left' }) : hero(0, { cx: W / 2, bottom: H * .665, h: H * .455, maxW: W * 1.05, zone: { x: 0, y: 0, w: W, h: H * .68 }, fade: 'bottom' });
const lower = (y = .56) => { c.fillStyle = grad(0, H * (y - .13), 0, H * (y + .07), [[0, rgba(P.g, 0)], [1, rgba(P.g, 1)]]); c.fillRect(0, H * (y - .13), W, H); };
const textSide = (w = .5, y = .585) => YT ? area(Z.l, W * w - Z.l) : area(Z.l, Z.r - Z.l, H * y);

// Templates that are always dark, whatever the colour scheme.
const nightOnly = () => { if (isLight(P.g)) P = { ...P, g: '#0b0c10', ink: WHITE, logo: undefined }; };

const TEMPLATES = [
  { id: 'cutout', name: 'Cut-out', slots: 1, cut: 1, fields: ['tag', 'head', 'hi'], draw() {
    ground(YT ? W * .745 : W / 2, YT ? H * .5 : H * .43); heroSide(); if (!YT) lower(); block(textSide(), { v: YT ? 'mid' : 'top' }); } },
  { id: 'full', reelPos: 'bl', name: 'Full photo', onPhoto: 1, slots: 1, fields: ['tag', 'head', 'hi'], draw() {
    photo(0, 0, 0, W, H, { fx: YT ? .5 : .5, fy: YT ? .3 : .1 }); if (YT) { scrim('bottom', H * .85, .95); scrim('left', W * .55, .5); } else scrim('bottom', H * .68, 1);
    const a = YT ? area(Z.l, FMT.yt.badge.x - 20 - Z.l, H * .42) : area(Z.l, Z.r - Z.l, H * .52); block(a, { v: 'bot', shadow: 1, max: YT ? 260 : 260 }); } },
  { id: 'behind', name: 'Word behind', slots: 1, cut: 1, fields: ['word', 'head', 'hi'], pos: 'bl', draw() {
    ground(W / 2, YT ? H * .55 : H * .45, true); const a = area(Z.l, Z.r - Z.l, YT ? Z.t : Z.t, YT ? H * .74 : H * .5);
    const f = fit(V('word'), YT ? Z.r - Z.l : a.w, YT ? H * .5 : H * .3, { lines: 1, max: 1400 }); put(f, W / 2, a.y + (YT ? 0 : 30), 'center', { ink: P.a });
    if (YT) hero(0, { cx: W / 2, bottom: H + 4, h: H * .74, maxW: W * .5, zone: { x: W * .24, y: H * .2, w: W * .52, h: H * .8 }, fade: 'both' });
    else hero(0, { cx: W / 2, bottom: H * .73, h: Math.min(H * .47, H * .73 - (a.y + f.h * .55)), maxW: W, zone: { x: 0, y: H * .26, w: W, h: H * .48 }, fade: 'bottom' });
    if (YT) scrim('bottom', H * .5, 1); else lower(.66);
    const s = YT ? strip(190) : area(Z.l, Z.r - Z.l, H * .665), t = fit(V('head'), s.w, s.h, { hi: V('hi'), lines: YT ? 2 : 3, max: 210 }); put(t, s.x + s.w / 2, YT ? s.b - t.h - 10 : s.y + (s.h - t.h) / 2, 'center', { shadow: 1 }); } },
  { id: 'versus', name: 'Versus', onPhoto: 1, slots: 2, fields: ['a', 'b', 'tag'], draw() {
    splitPics({ shade: 1 }); scrim('bottom', H * (YT ? .5 : .42), .95); const hh = YT ? 150 : 150;
    if (YT) { const w = W * .4, l = area(Z.l, w), r = area(Z.r - w, w), y = Math.min(l.b, r.b) - hh, fa = fit(V('a'), w, hh, { lines: 1 }), fb = fit(V('b'), w, hh, { lines: 1 }), s = Math.min(fa.s, fb.s) / 1; [[fa, Z.l, 'left', V('a')], [fb, Z.r, 'right', V('b')]].forEach(([, x, al, t]) => { const f = fit(t, w, hh, { lines: 1, max: s, plain: 1 }); put(f, x, y + hh - f.h, al, { shadow: 1 }); }); badge('VS', W / 2, H * .47, 118); chip(V('tag'), W / 2, Z.t, 74, { align: 'center', maxW: 700 }); }
    else { const t = area(Z.l, Z.r - Z.l), wa = t.w - 290, s = Math.min(fit(V('a'), wa, hh, { lines: 1 }).s, fit(V('b'), t.w, hh, { lines: 1 }).s), f1 = fit(V('a'), wa, hh, { max: s, plain: 1, lines: 1 }), f2 = fit(V('b'), t.w, hh, { max: s, plain: 1, lines: 1 });
      put(f1, Z.l, H * .5 - 40 - f1.h, 'left', { shadow: 1 }); put(f2, Z.l, t.b - f2.h, 'left', { shadow: 1 }); badge('VS', Z.r - 125, H / 2 - 62, 125); if (V('tag')) chip(V('tag'), Z.l, t.b - f2.h - 112, 70, { maxW: 700 }); }
  } },
  { id: 'then', name: 'Then and now', onPhoto: 1, slots: 2, fields: ['a', 'b', 'head', 'hi'], draw() {
    const end = YT ? H : H * .64; splitPics({ slant: 0, grey: true, end, at: YT ? .5 : .58 });
    if (YT) { scrim('bottom', H * .62, 1); const s = strip(200), f = fit(V('head'), s.w, s.h, { hi: V('hi'), lines: 2, max: 210 }); put(f, s.x, s.b - f.h, 'left', { shadow: 1 }); const cy = s.b - f.h - 130; chip(V('a'), Z.l, cy, 78, { bg: P.ink, fg: P.g, maxW: 760 }); chip(V('b'), W / 2 + 60, cy, 78, { maxW: 700 }); arrowRight(W / 2, H * .4, 92); }
    else { rect(0, end, W, H - end, P.g); scrim('top', H * .3, .7); chip(V('a'), Z.l, end * .58 - 110, 74, { bg: P.ink, fg: P.g, maxW: 380 }); chip(V('b'), Z.l, end - 110, 74, { maxW: 700 }); arrowRight(W / 2, end * .58, 88); const a = area(Z.l, Z.r - Z.l, end + 56), f = fit(V('head'), a.w, a.h, { hi: V('hi'), max: 240, lines: 3 }); put(f, a.x, a.y + (a.h - f.h) / 2, 'left'); }
    } },
  { id: 'number', name: 'Big number', slots: 1, cut: 1, fields: ['stat', 'head', 'hi'], draw() {
    ground(YT ? W * .745 : W / 2, YT ? H * .5 : H * .42); heroSide(); if (!YT) lower(.5);
    const a = textSide(.505, .505), h1 = a.h * (YT ? .56 : .5), n = fit(V('stat'), a.w, h1, { lines: 1, max: 900 }), f = fit(V('head'), a.w, a.h - n.h - 50, { hi: V('hi'), max: 220, lines: 3 }), y = a.y + (a.h - n.h - 50 - f.h) / 2;
    put(n, a.x, y, 'left', { ink: P.a, shadow: 1 }); put(f, a.x, y + n.h + 50, 'left', { shadow: 1 }); } },
  { id: 'spot', reelPos: 'bl', name: 'Circled detail', onPhoto: 1, slots: 1, ring: 1, fields: ['head', 'hi'], draw() {
    photo(0, 0, 0, W, H, { fy: .3 }); const q = S.ring, rx = q.x * W, ry = YT ? q.y * H : (.14 + q.y * .62) * H, r = (YT ? 170 : 190) * q.r; ring = { x: rx, y: ry, r };
    c.fillStyle = rgba(P.g, .42); c.beginPath(); c.rect(0, 0, W, H); c.moveTo(rx + r, ry); c.arc(rx, ry, r, 0, 7); c.fill('evenodd'); scrim('bottom', H * (YT ? .75 : .55), .95);
    const col = P.n === 'Lime' ? WHITE : P.a; c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24 * K; c.strokeStyle = col; c.lineWidth = 18; c.beginPath(); c.arc(rx, ry, r, 0, 7); c.stroke(); c.restore();
    const a = YT ? area(Z.l, W * .6, H * .46) : area(Z.l, Z.r - Z.l, H * .62), t = block(a, { v: 'bot', tag: '', shadow: 1, max: 240 });
    // Curved arrow from the headline to the circle.
    const sx = YT ? Math.min(t.x + t.w * .55, W * .4) : W * .3, sy = t.top - 40, ang = Math.atan2(sy - ry, sx - rx), ex = rx + Math.cos(ang) * (r + 44), ey = ry + Math.sin(ang) * (r + 44);
    if (Math.hypot(ex - sx, ey - sy) > 130 && ry < sy) { const mx = (sx + ex) / 2 - (ey - sy) * -.22, my = (sy + ey) / 2 - Math.abs(ex - sx) * .22, d = Math.atan2(ey - my, ex - mx); c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24 * K; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(mx, my, ex - Math.cos(d) * 40, ey - Math.sin(d) * 40); c.stroke(); poly([[ex + Math.cos(d) * 14, ey + Math.sin(d) * 14], [ex - Math.cos(d - .55) * 74, ey - Math.sin(d - .55) * 74], [ex - Math.cos(d + .55) * 74, ey - Math.sin(d + .55) * 74]]); c.fill(); c.restore(); }
    } },
  { id: 'rank', reelPos: 'bl', name: 'Ranking', get onPhoto() { return !YT; }, slots: 3, fields: ['stat', 'head', 'hi', 'labels'], draw() {
    ground(W * .7, YT ? H * .5 : H * .4, true); const lab = V('labels').split('|').map(x => x.trim()), n = 3, sl = YT ? 130 : 70, x0 = YT ? W * .445 : -sl, x1 = W + (YT ? 20 : 0), pw = (x1 - x0) / n, y0 = 0, y1 = YT ? H : H * .57, g = 9;
    for (let i = 0; i < n; i++) { const x = x0 + i * pw, pts = [[x + sl + g, y0], [x + pw + sl - g, y0], [x + pw - g, y1], [x + g, y1]]; clipped(() => poly(pts), () => { photo(i, x, y0, pw + sl, y1 - y0); c.fillStyle = grad(0, y1, 0, y1 - 420, [[0, rgba(P.g, .8)], [1, rgba(P.g, 0)]]); c.fillRect(x, y0, pw + sl, y1); }); }
    logoShade(); if (!YT) fillPoly([[0, y1 - 8], [W, y1 - 8], [W, y1 + 8], [0, y1 + 8]], P.a);
    for (let i = 0; i < n; i++) { const x = x0 + i * pw + pw / 2 + (YT ? 34 : 16), y = y1 - (YT ? 225 : 105), r = YT ? 74 : 62; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = P.a; c.fill(); const f = fit(lab[i] || '', r * 1.2, r * .95, { lines: 1, plain: 1 }); if (lab[i]) put(f, x, y - f.h / 2, 'center', { ink: P.on }); }
    const a = YT ? area(Z.l, W * .43 - Z.l) : area(Z.l, Z.r - Z.l, y1 + 60), s = fit(V('stat'), YT ? a.w : a.w * .4, YT ? a.h * .5 : a.h, { lines: 1, max: 900 });
    if (YT) { const f = fit(V('head'), a.w, a.h - s.h - 50, { hi: V('hi'), max: 210, lines: 3 }), y = a.y + (a.h - s.h - 50 - f.h) / 2; put(s, a.x, y, 'left', { ink: P.a }); put(f, a.x, y + s.h + 50); }
    else { put(s, a.x, a.y + (a.h - s.h) / 2, 'left', { ink: P.a }); const x = a.x + s.w + 44, f = fit(V('head'), a.r - x, a.h, { hi: V('hi'), max: 210, lines: 4 }); put(f, x, a.y + (a.h - f.h) / 2); }
    } },
  { id: 'inset', reelPos: 'bl', name: 'Inset photo', onPhoto: 1, slots: 2, fields: ['tag', 'head', 'hi'], draw() {
    photo(0, 0, 0, W, H, { fx: .5, fy: .25 }); if (YT) { scrim('bottom', H * .85, .96); scrim('left', W * .4, .5); } else scrim('bottom', H * .66, 1);
    if (YT) print(1, W * .69, 104, W * .245, H * .5, .055, { col: P.a === '#0a0a0a' ? WHITE : P.a, b: 14 }); else print(1, W * .53, 330, W * .37, W * .46, .06, { col: P.a === '#0a0a0a' ? WHITE : P.a, b: 13 });
    block(YT ? area(Z.l, FMT.yt.badge.x - 20 - Z.l, H * .44) : area(Z.l, Z.r - Z.l, H * .54), { v: 'bot', shadow: 1, max: 240 }); } },
  { id: 'quote', name: 'Quote', slots: 1, cut: 1, fields: ['head', 'hi', 'name'], draw() {
    ground(YT ? W * .76 : W / 2, YT ? H * .5 : H * .43); YT ? hero(0, { cx: W * .77, bottom: H + 4, h: H * .93, maxW: W * .54, zone: { x: W * .46, y: 0, w: W * .54, h: H }, fade: 'left' }) : heroSide(); if (!YT) lower(.54);
    const a = textSide(.52, .53), qh = YT ? 96 : 92, nh = V('name') ? 110 : 0, f = fit(V('head'), a.w, a.h - qh - 34 - nh, { hi: V('hi'), max: 210 }), y = a.y + (a.h - qh - 34 - f.h - nh) / 2;
    [0, 1].forEach(i => { const x = a.x + i * qh * .92, w = qh * .7, k = (B.skew || 0) * qh; fillPoly([[x - k, y], [x + w - k, y], [x + w * .62, y + qh], [x, y + qh]], P.a); });
    put(f, a.x, y + qh + 34, 'left', { shadow: 1 }); if (nh) chip(V('name'), a.x, y + qh + 34 + f.h + 42, 68, { maxW: a.w }); } },
  { id: 'type', name: 'Text only', slots: 0, fields: ['tag', 'head', 'hi'], draw() { ground(YT ? W * .8 : W * .62, H * (YT ? .5 : .42)); if (S.brand === 'explayined' || S.brand === 'footballores') { c.fillStyle = rgba(P.g, .72); c.fillRect(0, 0, W, H); } block(area(), { max: YT ? 420 : 380 }); } },

  // ---- Football ----
  { id: 'score', name: 'Scoreline', onPhoto: 1, only: ['sportzine', 'footballores'], slots: 2, fields: ['stat', 'a', 'b', 'tag'], draw() {
    splitPics({ shade: 1 }); scrim('bottom', H * (YT ? .72 : .3), .95);
    const pw = YT ? 660 : 620, ph = YT ? 310 : 310, x = W / 2, y = YT ? 430 : H / 2 - ph / 2, n = fit(V('stat'), pw - 110, ph - 100, { lines: 1, max: 700, plain: 1 });
    c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 50 * K; fillPoly([[x - pw / 2 + 40, y], [x + pw / 2, y], [x + pw / 2 - 40, y + ph], [x - pw / 2, y + ph]], P.a); c.restore(); put(n, x, y + (ph - n.h) / 2, 'center', { ink: P.on }); if (V('tag')) chip(V('tag'), x, y - 48, 72, { align: 'center', bg: P.ink, fg: P.g, maxW: 500 });
    const w = YT ? W * .36 : Z.r - Z.l, h = YT ? 120 : 150, s = Math.min(fit(V('a'), w, h, { lines: 1 }).s, fit(V('b'), w, h, { lines: 1 }).s), fa = fit(V('a'), w, h, { lines: 1, max: s, plain: 1 }), fb = fit(V('b'), w, h, { lines: 1, max: s, plain: 1 });
    if (YT) { const yb = Math.min(area(Z.l, w).b, area(Z.r - w, w).b); put(fa, Z.l, yb - fa.h, 'left', { shadow: 1 }); put(fb, Z.r, yb - fb.h, 'right', { shadow: 1 }); } else { put(fa, x, y - 90 - fa.h, 'center', { shadow: 1 }); put(fb, x, area().b - fb.h, 'center', { shadow: 1 }); }
    } },
  { id: 'transfer', name: 'Transfer', only: ['sportzine', 'footballores'], slots: 1, cut: 1, fields: ['word', 'name', 'a', 'b'], draw() {
    ground(YT ? W * .74 : W / 2, YT ? H * .5 : H * .43); heroSide(); if (!YT) lower(.54); const a = textSide(.505, .535), ch = YT ? 96 : 92, w1 = fit(V('word'), a.w, a.h * .5, { max: 420, lines: 2 }), nm = fit(V('name'), a.w, a.h - w1.h - ch - 110, { max: 150, lines: 2 }), tot = w1.h + 46 + nm.h + 60 + ch; let y = a.y + (a.h - tot) / 2;
    put(w1, a.x, y, 'left', { ink: P.a, shadow: 1 }); y += w1.h + 46; put(nm, a.x, y, 'left', { shadow: 1 }); y += nm.h + 60; const cw = (a.w - 130) / 2, c1 = chip(V('a'), a.x, y, ch, { bg: P.ink, fg: P.g, maxW: cw }), ax = c1.x + c1.w + 26, m = y + ch / 2; c.strokeStyle = P.a; c.lineWidth = 14; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(ax, m); c.lineTo(ax + 74, m); c.moveTo(ax + 46, m - 26); c.lineTo(ax + 74, m); c.lineTo(ax + 46, m + 26); c.stroke(); chip(V('b'), ax + 104, y, ch, { maxW: cw }); } },
  { id: 'stats', name: 'Player stats', only: ['sportzine', 'footballores', 'racing'], slots: 1, cut: 1, fields: ['head', 'hi', 'rows'], draw() {
    ground(YT ? W * .76 : W / 2, YT ? H * .5 : H * .42); heroSide(); if (!YT) lower(.5); const a = textSide(.505, .51), rs = rowsOf(3), n = Math.max(1, rs.length), g = 18, bh = YT ? 250 : 240, f = fit(V('head'), a.w, a.h - bh - 60, { hi: V('hi'), max: 230, lines: 3 }), y = a.y + (a.h - f.h - 60 - bh) / 2; put(f, a.x, y, 'left', { shadow: 1 });
    const bw = (a.w - (n - 1) * g) / n, yb = y + f.h + 60; rs.forEach((r, i) => { const x = a.x + i * (bw + g), hot = !i; rect(x, yb, bw, bh, hot ? P.a : rgba(P.g, .82)); if (!hot) { c.strokeStyle = rgba(P.ink, .35); c.lineWidth = 4; c.strokeRect(x + 2, yb + 2, bw - 4, bh - 4); } const v = fit(r[0], bw - 44, 118, { lines: 1, plain: 1 }); put(v, x + bw / 2, yb + 42 + (118 - v.h) / 2, 'center', { ink: hot ? P.on : P.ink }); label(r[1] || '', x + bw / 2, yb + bh - 42, 36, hot ? P.on : P.ink, 'center', bw - 32); }); } },

  // ---- Racing ----
  { id: 'tower', name: 'Timing tower', onPhoto: 1, only: ['racing'], slots: 1, fields: ['rows', 'head', 'hi'], pos: 'tr', draw() {
    photo(0, 0, 0, W, H, { fx: YT ? .2 : .5, fy: .25 }); scrim('bottom', H * (YT ? .8 : .6), .96); const rs = rowsOf(YT ? 8 : 6), rh = YT ? 92 : 96, w = YT ? 560 : 560, x = Z.l, y0 = Z.t, sk = 16;
    rs.forEach((r, i) => { const y = y0 + i * (rh + 5), hot = !i, bg = hot ? (P.n === 'Red' ? WHITE : P.a) : 'rgba(10,11,14,.88)', fg = hot ? (P.n === 'Red' ? '#b80102' : P.on) : WHITE; fillPoly([[x, y], [x + w + sk, y], [x + w - sk, y + rh], [x, y + rh]], bg); rect(x, y, 82, rh, hot ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.12)'); label(String(i + 1), x + 41, y + rh / 2, 50, fg, 'center'); label(r[0], x + 112, y + rh / 2, 52, fg, 'left', 250); label(r[1] || '', x + w - 26, y + rh / 2, 40, fg, 'right', 170); });
    const a = YT ? (() => { const s = area(x + w + 80, FMT.yt.badge.x - 30 - x - w - 80, H * .5); return s; })() : area(Z.l, Z.r - Z.l, Math.max(H * .62, y0 + rs.length * (rh + 5) + 60)); block(a, { v: 'bot', tag: '', shadow: 1, max: 230 }); } },
  { id: 'lights', name: 'Start lights', onPhoto: 1, only: ['racing'], slots: 1, fields: ['stat', 'head', 'hi'], pos: 'bl', draw() {
    nightOnly(); photo(0, 0, 0, W, H, { fy: .35 }); c.fillStyle = 'rgba(8,8,11,.55)'; c.fillRect(0, 0, W, H); scrim('bottom', H * .7, .96); const on = Math.max(0, Math.min(5, parseInt(V('stat')) || 0)), r = YT ? 92 : 66, g = YT ? 46 : 34, w = 5 * 2 * r + 6 * g, x = W / 2 - w / 2, y = YT ? 0 : 330; const a = area(), top = YT ? Z.t : Math.max(y, a.y);
    c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 50 * K; rr(x, top, w, 2 * r + 2 * g, 34); c.fillStyle = '#131418'; c.fill(); c.restore();
    for (let i = 0; i < 5; i++) { const cx = x + g + r + i * (2 * r + g), cy = top + g + r, lit = i < on; if (lit) glow(cx, cy, r * 2.1, '#ff1d10', .6); c.beginPath(); c.arc(cx, cy, r, 0, 7); const q = c.createRadialGradient(cx - r * .3, cy - r * .3, 0, cx, cy, r); q.addColorStop(0, lit ? '#ff8a76' : '#3a3c44'); q.addColorStop(.55, lit ? '#ff1f10' : '#26282f'); q.addColorStop(1, lit ? '#b80500' : '#1b1c21'); c.fillStyle = q; c.fill(); }
    const y1 = top + 2 * r + 2 * g + 70, b = area(Z.l, Z.r - Z.l, y1), f = fit(V('head'), b.w, b.h, { hi: V('hi'), max: 330, lines: 4 }); put(f, W / 2, b.y + (b.h - f.h) / 2, 'center', { shadow: 1 }); } },

  // ---- Explainers ----
  { id: 'steps', name: 'Three steps', only: ['explayined'], slots: 3, fields: ['head', 'hi', 'labels'], draw() {
    ground(W * 2, H, true); const lab = V('labels').split('|').map(x => x.trim()), a = YT ? area(Z.l, Z.r - Z.l) : area(), hh = YT ? 250 : 330; const top = YT && LOGO && !LOGO.bottom ? { ...a, y: Z.t, x: LOGO.right ? Z.l : LOGO.x + LOGO.w + 70 } : a; if (YT && LOGO && !LOGO.bottom) top.w = LOGO.right ? LOGO.x - 60 - Z.l : Z.r - top.x;
    const f = fit(V('head'), top.w, hh, { hi: V('hi'), max: 170, lines: YT ? 2 : 3 }); put(f, top.x, top.y + (YT ? (hh - f.h) / 2 : 0)); const y = top.y + (YT ? hh + 50 : f.h + 70), end = YT ? Z.b : LOGO?.bottom ? LOGO.y - 40 : Z.b, g = YT ? 76 : 56;
    for (let i = 0; i < 3; i++) { const w = YT ? (Z.r - Z.l - 2 * g) / 3 : Z.r - Z.l, h = YT ? end - y : (end - y - 2 * g) / 3, x = YT ? Z.l + i * (w + g) : Z.l, yy = YT ? y : y + i * (h + g);
      clipped(() => rr(x, yy, w, h, 44), () => { photo(i, x, yy, w, h); c.fillStyle = grad(0, yy, 0, yy + 240, [[0, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(x, yy, w, 240); }); c.strokeStyle = P.a; c.lineWidth = 9; rr(x, yy, w, h, 44); c.stroke(); chip(`${i + 1}${lab[i] ? '  ' + lab[i] : ''}`, x + 28, yy + 28, 78, { maxW: w - 56, bg: P.n === 'Lime' ? '#0a0a0a' : P.a, fg: P.n === 'Lime' ? '#d0fc24' : P.on });
      if (i < 2) { const px = YT ? x + w + g / 2 : W / 2, py = YT ? y + h / 2 : yy + h + g / 2; c.save(); c.translate(px, py); if (!YT) c.rotate(Math.PI / 2); c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fillStyle = P.g; c.fill(); fillPoly([[-22, -34], [2, -34], [30, 0], [2, 34], [-22, 34], [6, 0]], P.n === 'Lime' ? '#0a0a0a' : P.a); c.restore(); } } } },
  { id: 'sum', name: 'A + B = ?', only: ['explayined'], slots: 2, fields: ['a', 'b', 'stat', 'head', 'hi'], draw() {
    ground(W * 2, H, true); const a = area(), hh = YT ? 230 : 330, f = fit(V('head'), YT && LOGO && !LOGO.bottom ? a.w - LOGO.w - 70 : a.w, hh, { hi: V('hi'), max: 180, lines: YT ? 2 : 4 }), x0 = YT && LOGO && !LOGO.bottom && !LOGO.right ? LOGO.x + LOGO.w + 70 : a.x, y0 = YT && LOGO && !LOGO.bottom ? Z.t : a.y; put(f, x0, y0 + (YT ? (hh - f.h) / 2 : 0));
    const col = P.n === 'Lime' ? '#0a0a0a' : P.a, disc = (i, x, y, r) => { clipped(() => { c.beginPath(); c.arc(x, y, r, 0, 7); }, () => photo(i, x - r, y - r, 2 * r, 2 * r)); c.strokeStyle = col; c.lineWidth = 14; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }, sign = (x, y, s, eq) => { const t = s * .26; if (eq) { rr(x - s / 2, y - s * .36, s, t, 8); c.fillStyle = P.ink; c.fill(); rr(x - s / 2, y + s * .1, s, t, 8); c.fill(); } else { c.fillStyle = P.ink; rr(x - s / 2, y - t / 2, s, t, 8); c.fill(); rr(x - t / 2, y - s / 2, t, s, 8); c.fill(); } };
    const ans = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); const q = fit(V('stat'), r * 1.35, r * 1.05, { lines: 2, plain: 1 }); put(q, x, y - q.h / 2, 'center', { ink: P.n === 'Lime' ? '#d0fc24' : P.on }); };
    if (YT) { const r = 252, y = Z.t + hh + 50 + r, x = [Z.l + r + 10, W / 2, Z.r - r - 10]; disc(0, x[0], y, r); disc(1, x[1], y, r); ans(x[2], y, r); sign((x[0] + x[1]) / 2, y, 96); sign((x[1] + x[2]) / 2, y, 96, 1); chip(V('a'), x[0], y + r - 50, 80, { align: 'center', maxW: 460 }); chip(V('b'), x[1], y + r - 50, 80, { align: 'center', maxW: 460 }); }
    else { const top = a.y + f.h + 70, r = Math.min(215, (a.b - top - 70) / 4), y = top + r, x = [W / 2 - r - 50, W / 2 + r + 50]; disc(0, x[0], y, r); disc(1, x[1], y, r); c.beginPath(); c.arc(W / 2, y, 66, 0, 7); c.fillStyle = P.g; c.fill(); sign(W / 2, y, 82); chip(V('a'), x[0], y + r - 46, 72, { align: 'center', maxW: 400 }); chip(V('b'), x[1], y + r - 46, 72, { align: 'center', maxW: 400 }); const y2 = a.b - r; sign(W / 2 - r - 90, y2, 96, 1); ans(W / 2 + 30, y2, r); } } },
  { id: 'myth', name: 'Myth or fact', only: ['explayined'], slots: 0, fields: ['a', 'b', 'la', 'lb'], draw() {
    const v = YT, lit = LOGO && (YT ? LOGO.right : LOGO.bottom); P = { ...P, logo: lit ? 'all:#0a0a0a' : undefined }; const dark = P.n === 'Lime' ? '#0a0a0a' : P.g, hot = P.n === 'Lime' ? '#d0fc24' : P.a, hi = '#0a0a0a'; rect(0, 0, W, H, dark); if (v) rect(W / 2, 0, W / 2, H, hot); else rect(0, H / 2, W, H / 2, hot);
    const mark = (x, y, r, ok) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = ok ? hi : '#ff3b30'; c.fill(); c.strokeStyle = ok ? hot : WHITE; c.lineWidth = r * .24; c.lineCap = c.lineJoin = 'round'; const k = r * .42; c.beginPath(); if (ok) { c.moveTo(x - k, y + k * .1); c.lineTo(x - k * .2, y + k * .8); c.lineTo(x + k * 1.05, y - k * .7); } else { c.moveTo(x - k, y - k); c.lineTo(x + k, y + k); c.moveTo(x + k, y - k); c.lineTo(x - k, y + k); } c.stroke(); };
    const r = v ? 62 : 54, w = v ? W / 2 - Z.l - 90 : Z.r - Z.l, sides = [[V('la'), V('a')], [V('lb'), V('b')]].map(([t, s], i) => { const z = v ? area(i ? W / 2 + 90 : Z.l, w) : i ? area(Z.l, w, H / 2 + 90) : area(Z.l, w, Z.t, H / 2 - 90); if (v) { z.y = LOGO && !LOGO.bottom ? LOGO.y + LOGO.h + 60 : Z.t; z.b = LOGO?.bottom ? LOGO.y - 50 : FMT.yt.badge.y - 20; z.h = z.b - z.y; } return { t, s, z }; });
    const size = Math.min(...sides.map(q => fit(q.s, q.z.w, q.z.h - r * 2 - 50, { max: 150 }).s)); sides.forEach(q => q.f = fit(q.s, q.z.w, q.z.h - r * 2 - 50, { max: size, plain: 1 })); const tall = Math.max(...sides.map(q => q.f.h));
    sides.forEach(({ t, z, f }, i) => { const ink = i ? hi : WHITE, y = z.y + (z.h - r * 2 - 50 - (v ? tall : f.h)) / 2; mark(z.x + r, y + r, r, i); label(t, z.x + r * 2 + 34, y + r, v ? 74 : 66, ink, 'left', z.w - r * 2 - 40); put(f, z.x, y + r * 2 + 50, 'left', { ink }); }); } },

  // ---- Crime ----
  { id: 'case', name: 'Case file', only: ['crimes'], slots: 2, fields: ['stat', 'head', 'hi', 'name'], draw() {
    ground(YT ? W * .74 : W * .5, YT ? H * .45 : H * .36); const p1 = YT ? [W * .655, 150, 470, 560] : [W * .42, 470, 460, 520], p2 = YT ? [W * .53, 96, 300, 350] : [W * .1, 500, 300, 350], pin = (x, y) => { c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14 * K; c.shadowOffsetY = 8 * K; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fillStyle = '#e3110d'; c.fill(); c.restore(); c.beginPath(); c.arc(x - 6, y - 6, 6, 0, 7); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); };
    print(1, ...p2, -.09, { foot: 62, grey: true }); print(0, ...p1, .06, { foot: 100, cap: V('name') });
    const a1 = [p2[0] + p2[2] / 2 + 14, p2[1] + 14], a2 = [p1[0] + p1[2] / 2, p1[1] + 14], a3 = YT ? [W + 10, 40] : [W + 10, 330]; c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 8 * K; c.shadowOffsetY = 6 * K; c.strokeStyle = '#e3110d'; c.lineWidth = 7; c.beginPath(); c.moveTo(YT ? W * .43 : -20, YT ? -10 : H * .3); c.lineTo(...a1); c.lineTo(...a2); c.lineTo(...a3); c.stroke(); c.restore(); pin(...a1); pin(...a2);
    if (!YT) lower(.585); const a = textSide(.5, .595); if (YT) a.w = W * .5 - Z.l, a.r = a.x + a.w;
    const st = V('stat'), sh = st ? 110 : 0, t = YT ? (() => { const y = Math.max(a.y, 0); return { ...a, y: y + sh, h: a.b - y - sh }; })() : { ...a, y: a.y + sh, h: a.h - sh }, f = fit(V('head'), t.w, t.h, { hi: V('hi'), max: 260 }), y = t.y + (t.h - f.h) / 2; put(f, t.x, y, 'left', { shadow: 1 });
    if (st) { c.save(); c.translate(t.x, y - 84); c.rotate(-.035); c.font = B.small(56); const w = c.measureText(caseOf(st)).width + 56, red = P.n === 'Blood' ? WHITE : P.a; c.strokeStyle = red; c.lineWidth = 7; c.strokeRect(4, -44, w, 88); label(st, 32, 2, 56, red); c.restore(); } } },
  { id: 'cctv', name: 'CCTV', onPhoto: 1, only: ['crimes'], slots: 1, ring: 1, fields: ['sub', 'head', 'hi'], pos: 'tr', draw() {
    nightOnly(); photo(0, 0, 0, W, H, { grey: true, fy: .3 }); c.fillStyle = 'rgba(6,22,20,.34)'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,.2)'; for (let y = 0; y < H; y += 7) c.fillRect(0, y, W, 2.6); scrim('bottom', H * (YT ? .75 : .6), .96);
    const q = S.ring, rx = q.x * W, ry = YT ? q.y * H : (.14 + q.y * .62) * H, r = (YT ? 165 : 200) * q.r, k = r * .42; ring = { x: rx, y: ry, r }; c.strokeStyle = '#ff1414'; c.lineWidth = 13; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => { c.beginPath(); c.moveTo(rx + u * (r - k), ry + v * r); c.lineTo(rx + u * r, ry + v * r); c.lineTo(rx + u * r, ry + v * (r - k)); c.stroke(); });
    const top = LOGO && !LOGO.right && !LOGO.bottom ? LOGO.y + LOGO.h + 60 : Z.t + 30; c.save(); c.shadowColor = '#000'; c.shadowBlur = 14 * K; c.beginPath(); c.arc(Z.l + 22, top, 21, 0, 7); c.fillStyle = '#ff1414'; c.fill(); label('REC', Z.l + 64, top, 56, WHITE); V('sub').split('|').map(x => x.trim()).filter(Boolean).slice(0, 2).forEach((t, i) => label(t, Z.l, top + 78 + i * 62, 48, WHITE, 'left', W * .5)); c.restore();
    const a = YT ? area(Z.l, FMT.yt.badge.x - 20 - Z.l, H * .62) : area(Z.l, Z.r - Z.l, H * .64); block(a, { v: 'bot', tag: '', shadow: 1, max: 240 }); } },
  { id: 'redact', name: 'Redacted', only: ['crimes'], slots: 1, fields: ['head', 'hi', 'stat'], draw() {
    ground(); const sheet = '#ece5d4', dark = '#0d0c12'; c.save(); c.translate(W / 2, H / 2); c.rotate(-.018); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 60 * K; rect(-W * .6, YT ? -H * .7 : -H * .6, W * 1.2, YT ? H * 1.4 : H * 1.2, sheet); c.restore();
    c.save(); c.globalAlpha = .17; const ln = (i, y) => { let x = Z.l - 20; const e = W - 40; for (let j = 0; x < e; j++) { const w = 60 + ((i * 53 + j * 97) % 190); rect(x, y, Math.min(w, e - x), 15, dark); x += w + 20; } }; for (let i = 0; i < (YT ? 26 : 44); i++) ln(i, 24 + i * 44); c.restore();
    const oldP = P; P = { ...P, g: sheet, ink: dark, a: '#c50d10', on: WHITE, logo: 'white:#0d0c12' }; const a = YT ? area(Z.l, W * .6 - Z.l) : area(Z.l, Z.r - Z.l, H * .5); if (LOGO) { rect(LOGO.x - 24, LOGO.y - 20, LOGO.w + 48, LOGO.h + 40, sheet); }
    if (YT) print(0, W * .665, 130, 500, 600, .05, { grey: true, b: 18 }); else print(0, W * .37, 340, 520, 520, .05, { grey: true, b: 16 });
    const st = V('stat'), sh = st ? 130 : 0, f = fit(V('head'), a.w - 40, a.h - sh, { hi: V('hi'), hiStyle: 'redact', max: 250 }), y = a.y + sh + (a.h - sh - f.h) / 2; rect(a.x - 26, y - 30, f.w + 62, f.h + 60, sheet);
    P.a = dark; put(f, a.x, y, 'left'); P.a = '#c50d10'; if (st) { c.save(); c.translate(a.x + 6, y - 94); c.rotate(-.05); c.font = B.small(60); const w = c.measureText(caseOf(st)).width + 56; rect(-6, -52, w + 12, 104, sheet); c.strokeStyle = P.a; c.lineWidth = 8; c.strokeRect(0, -46, w, 92); label(st, 28, 2, 60, P.a); c.restore(); }
    drawLogo(); P = oldP; LOGO = null; } }
];
const FIELD = { tag: ['Tag', 1], head: ['Headline', 2], hi: ['Words to highlight (separate phrases with commas)', 1], word: ['Big word', 1], stat: ['Number', 1], a: ['Left name', 1], b: ['Right name', 1], la: ['Left title', 1], lb: ['Right title', 1], name: ['Name', 1], labels: ['Labels (separate with |)', 1], rows: ['Rows, one per line (separate with |)', 4], sub: ['Camera text (separate lines with |)', 1] };
const FIELD_NAME = { score: { stat: 'Score', a: 'Home team', b: 'Away team' }, transfer: { word: 'Big word', a: 'From', b: 'To' }, then: { a: 'First label', b: 'Second label' }, sum: { a: 'First label', b: 'Second label', stat: 'Answer' }, myth: { a: 'Myth', b: 'Fact', la: 'First title', lb: 'Second title' }, case: { stat: 'Stamp', name: 'Photo caption' }, redact: { stat: 'Stamp', hi: 'Words to black out (separate phrases with commas)' }, lights: { stat: 'Red lights on (0 to 5)' }, tower: { rows: 'Order, one per line: code | gap' }, stats: { rows: 'Up to three stats, one per line: value | label' } };

// ---- Sample copy. Placeholder names only. ----
const SAMPLES = {
  sportzine: { tag: 'Exclusive', head: 'Nobody saw this coming', hi: 'this coming', word: 'Why?', name: 'Player name', a: 'Player A', b: 'Player B',
    full: { tag: 'Breaking', head: 'The night it all changed', hi: 'all changed' }, behind: { word: 'Done?', head: 'His time at the top is over', hi: 'over' }, versus: { tag: 'Who wins?' }, then: { a: '2016', b: '2026', head: 'Ten years. Same hunger.', hi: 'Same hunger' }, number: { stat: '100', head: 'Goals in one season', hi: 'one season' }, spot: { head: 'Watch his left foot here', hi: 'left foot' }, rank: { stat: '10', head: 'Greatest finals ever', hi: 'ever', labels: '3 | 2 | ?' }, inset: { tag: 'Reaction', head: 'The coach was furious', hi: 'furious' }, quote: { head: 'I should never have signed', hi: 'never', name: 'Player name' }, type: { tag: 'The big debate', head: 'Is this the best team ever?', hi: 'best team ever?' }, score: { stat: '4-3', a: 'Home', b: 'Away', tag: 'Full time' }, transfer: { word: 'Done deal', name: 'Player name', a: 'Old club', b: 'New club' }, stats: { head: 'Better than anyone', hi: 'anyone', rows: '31 | Goals\n14 | Assists\n9.1 | Rating' } },
  footballores: { tag: 'Tactics', head: 'The pass nobody else sees', hi: 'nobody else', word: 'How?', name: 'Player name', a: 'Player A', b: 'Player B',
    full: { tag: 'Derby day', head: 'Ninety minutes of chaos', hi: 'chaos' }, behind: { word: 'Goat?', head: 'The numbers settle it', hi: 'settle it' }, versus: { tag: 'Who starts?' }, then: { a: 'Academy', b: 'Now', head: 'From the bench to the final', hi: 'the final' }, number: { stat: '0', head: 'Goals conceded in ten games', hi: 'ten games' }, spot: { head: 'This run breaks the press', hi: 'breaks the press' }, rank: { stat: '5', head: 'Midfielders to watch', hi: 'to watch', labels: '3 | 2 | ?' }, inset: { tag: 'Match review', head: 'One change won it', hi: 'won it' }, quote: { head: 'We knew they would crack', hi: 'crack', name: 'Player name' }, type: { tag: 'Hot take', head: 'The number 10 is dead', hi: 'is dead' }, score: { stat: '2-2', a: 'Home', b: 'Away', tag: 'Highlights' }, transfer: { word: 'Signed', name: 'Player name', a: 'Old club', b: 'New club' }, stats: { head: 'Built for big games', hi: 'big games', rows: '92% | Passing\n11 | Chances\n7 | Tackles' } },
  racing: { tag: 'Race review', head: 'The lap that won the title', hi: 'won the title', word: 'Box!', name: 'Driver name', a: 'Driver A', b: 'Driver B',
    full: { tag: 'Lap one', head: 'Carnage at turn one', hi: 'turn one' }, behind: { word: 'Banned', head: 'The car that was too fast', hi: 'too fast' }, versus: { tag: 'Title fight' }, then: { a: 'Launch spec', b: 'Upgrade', head: 'The part that found half a second', hi: 'half a second' }, number: { stat: '0.004', head: 'Seconds from pole', hi: 'pole' }, spot: { head: 'Look at that front wing', hi: 'front wing' }, rank: { stat: '10', head: 'Fastest cars ever built', hi: 'ever built', labels: '3 | 2 | ?' }, inset: { tag: 'Team radio', head: 'He ignored the call', hi: 'ignored' }, quote: { head: 'Leave me alone, I am pushing', hi: 'I am pushing', name: 'Team radio' }, type: { tag: 'Rules explained', head: 'Why the car was banned', hi: 'banned' }, stats: { head: 'A perfect weekend', hi: 'perfect', rows: 'P1 | Grid\n1:21.4 | Best lap\n26 | Points' }, tower: { rows: 'AAA | LEADER\nBBB | +0.8\nCCC | +2.1\nDDD | +4.6\nEEE | +7.3\nFFF | +9.9\nGGG | +12.4\nHHH | +15.0', head: 'One stop changed it all', hi: 'one stop' }, lights: { stat: '5', head: 'Five seconds that decide a race', hi: 'five seconds' } },
  explayined: { tag: 'Explained', head: 'Why this actually works', hi: 'actually works', word: 'Wait', name: 'Expert name', a: 'This', b: 'That',
    full: { tag: 'In 5 minutes', head: 'How cities stay above water', hi: 'above water' }, behind: { word: 'How?', head: 'It is simpler than you think', hi: 'simpler' }, versus: { tag: 'Which is better?', a: 'Option A', b: 'Option B' }, then: { a: 'Before', b: 'After', head: 'One small change did this', hi: 'one small change' }, number: { stat: '1%', head: 'Of people know this trick', hi: 'this trick' }, spot: { head: 'This tiny part does everything', hi: 'does everything' }, rank: { stat: '7', head: 'Ideas that changed the world', hi: 'changed the world', labels: '3 | 2 | ?' }, inset: { tag: 'Deep dive', head: 'What is really inside?', hi: 'really inside?' }, quote: { head: 'We had it wrong for years', hi: 'wrong', name: 'Expert name' }, type: { tag: 'Big question', head: 'What happens if we stop?', hi: 'if we stop?' }, steps: { head: 'How it works in 3 steps', hi: '3 steps', labels: 'Start | Build | Done' }, sum: { a: 'This', b: 'That', stat: '?', head: 'What happens when you mix them?', hi: 'mix them?' }, myth: { a: 'You only use 10% of your brain', b: 'You use nearly all of it, every day', la: 'Myth', lb: 'Fact' } },
  crimes: { tag: 'Unsolved', head: 'He never made it home', hi: 'never', word: 'Who?', name: 'Last seen 9:42 PM', a: 'Suspect A', b: 'Suspect B',
    full: { tag: 'Cold case', head: 'The house at the end of the road', hi: 'the end of the road' }, behind: { word: 'Guilty?', head: 'The jury took nine minutes', hi: 'nine minutes' }, versus: { tag: 'Who is lying?' }, then: { a: 'Day 1', b: 'Day 412', head: 'They finally found the car', hi: 'found the car' }, number: { stat: '37', head: 'Years without an answer', hi: 'without an answer' }, spot: { head: 'Police missed this for years', hi: 'missed this' }, rank: { stat: '5', head: 'Cases still unsolved', hi: 'still unsolved', labels: '3 | 2 | ?' }, inset: { tag: 'New evidence', head: 'One photo broke the case', hi: 'broke the case' }, quote: { head: 'I know what I saw that night', hi: 'what I saw', name: 'The only witness' }, type: { tag: 'Episode 14', head: 'The call came from inside', hi: 'from inside' }, case: { stat: 'Case 014', head: 'The missing 11 minutes', hi: '11 minutes', name: 'Last seen 9:42 PM' }, cctv: { sub: 'CAM 04 | 02:17:33', head: 'The last time anyone saw her', hi: 'last time' }, redact: { stat: 'Declassified', head: 'They always knew the killer was close', hi: 'the killer' } }
};
const sample = (brand, tpl, id) => { const b = SAMPLES[brand], v = b[tpl]?.[id] ?? b[id]; return typeof v === 'string' ? v : ''; };
const forBrand = b => TEMPLATES.filter(t => !t.only || t.only.includes(b));
