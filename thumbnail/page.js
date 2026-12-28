// Page state, controls, photo cut-out and export.
const $ = id => document.getElementById(id), KEY = 'studio-thumbnails';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const saved = read(), params = new URLSearchParams(location.search);
const st = {
  brand: BRANDS[params.get('brand')] ? params.get('brand') : BRANDS[saved.brand] ? saved.brand : 'sportzine', fmt: params.get('format') === 'reel' ? 'reel' : params.get('format') === 'youtube' ? 'yt' : saved.fmt === 'reel' ? 'reel' : 'yt',
  tpl: 'cutout', schemes: saved.schemes || {}, logos: saved.logos || {}, text: saved.text || {}, size: 1, logoSize: saved.logoSize || 1, pos: saved.pos || 'auto', outline: saved.outline ?? true, whole: !!saved.whole,
  slots: [null, null, null], place: {}, ring: { x: .62, y: .4, r: 1 },
  get scheme() { return this.schemes[this.brand] || 0; }, get logo() { return this.logos[this.brand] || 0; }
};
if (forBrand(st.brand).some(t => t.id === saved.tpl)) st.tpl = saved.tpl;
// Headline, highlight and tag carry over between templates; other fields belong to one template.
const textKey = (id, tpl = st.tpl) => `${st.brand}:${['head', 'hi', 'tag'].includes(id) ? '' : tpl}:${id}`;
const valueFor = tpl => id => {
  const own = st.text[textKey(id, tpl)]; if (own !== undefined) return own;
  if (id === 'hi' && st.text[textKey('head', tpl)] !== undefined) return ''; // the sample highlight belongs to the sample headline
  return sample(st.brand, tpl, id);
};
st.val = id => valueFor(st.tpl)(id);
let active = 0, out = { hits: [], ring: null }, raf = 0, tiles = 0;
const cur = () => TEMPLATES.find(t => t.id === st.tpl);
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify({ brand: st.brand, fmt: st.fmt, tpl: st.tpl, schemes: st.schemes, logos: st.logos, text: st.text, logoSize: st.logoSize, pos: st.pos, outline: st.outline, whole: st.whole })); } catch {} };
const say = t => { $('msg').textContent = t || ''; };
const press = (box, v) => $(box).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(v))));

function draw() { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); if (window.StudioCutout && typeof runCheck === 'function') runCheck(); }
function paint() {
  out = render($('art'), st);
  const m = $('mini'), yt = st.fmt === 'yt', w = yt ? 168 : 124, h = yt ? 94.5 : 165, g = m.getContext('2d'); m.width = w * 2; m.height = h * 2; m.style.width = w + 'px'; m.style.height = h + 'px';
  g.imageSmoothingQuality = 'high'; yt ? g.drawImage($('art'), 0, 0, w * 2, h * 2) : g.drawImage($('art'), 0, 240, 1080, 1440, 0, 0, w * 2, h * 2);
}
// Small live previews, drawn a few at a time so typing stays quick.
let tileTimer = 0;
function drawTiles(wait = 350) { clearTimeout(tileTimer); const run = ++tiles; tileTimer = setTimeout(() => { const list = [...$('lays').querySelectorAll('button')]; const next = () => { const b = list.shift(); if (!b || run !== tiles) return; tile(b); setTimeout(next, 0); }; next(); }, wait); }
function tile(b) { const id = b.dataset.v; render(b.querySelector('canvas'), { ...st, scheme: st.scheme, logo: st.logo, tpl: id, val: valueFor(id) }, st.fmt === 'yt' ? .2 : .26); }

function buildBrands() {
  $('brands').innerHTML = Object.entries(BRANDS).map(([k, b]) => `<button data-v="${k}" aria-label="${b.name}" style="background:${b.schemes[0].g}"><img src="img/${b.logos[0]}.png" alt=""></button>`).join('');
  $('brands').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.brand = b.dataset.v; if (!forBrand(st.brand).includes(cur())) st.tpl = 'cutout'; sync(); };
}
// Keep the chosen channel in view on phones, where the row scrolls sideways.
function showBrand() { const r = $('brands'), b = r.querySelector('[aria-pressed=true]'); if (b) r.scrollLeft = b.offsetLeft - r.offsetLeft - (r.clientWidth - b.offsetWidth) / 2; }
function buildLays() {
  const s = st.fmt === 'yt' ? [384, 216] : [281, 499];
  $('lays').className = 'lays' + (st.fmt === 'reel' ? ' tall' : '');
  $('lays').innerHTML = forBrand(st.brand).map(t => `<button data-v="${t.id}"><canvas width="${s[0]}" height="${s[1]}"></canvas>${t.name}</button>`).join('');
}
function buildFields() {
  $('fields').innerHTML = '';
  cur().fields.forEach(id => {
    const [base, rows] = FIELD[id], l = document.createElement('label'), i = document.createElement(rows > 1 ? 'textarea' : 'input'); l.textContent = FIELD_NAME[st.tpl]?.[id] || base; i.id = 'f-' + id; if (rows > 1) i.rows = rows; i.value = st.val(id); i.autocomplete = 'off';
    i.oninput = () => { st.text[textKey(id)] = i.value; if (id === 'head' && st.text[textKey('hi')] === undefined && $('f-hi')) $('f-hi').value = ''; persist(); draw(); drawTiles(900); }; l.append(i); $('fields').append(l);
  });
}
function syncPhotos() {
  const t = cur(), s = st.slots[active]; $('photoBox').hidden = !t.slots; $('add').hidden = !t.slots; if (active >= t.slots) active = 0;
  $('slots').hidden = t.slots < 2; $('slots').innerHTML = Array.from({ length: t.slots }, (_, i) => `<button data-v="${i}" aria-pressed="${i === active}">${st.slots[i] ? `<img src="${st.slots[i].thumb}" alt="">` : ''}Photo ${i + 1}</button>`).join('');
  $('add').textContent = t.slots > 1 ? `${s ? 'Change' : 'Add'} photo ${active + 1}` : s ? 'Change photo' : 'Add photo';
  $('zoom').value = place2().z; ['flip', 'centre', 'remove', 'zoom'].forEach(id => $(id).disabled = !s && id !== 'zoom' && id !== 'centre');
  $('cutRow').hidden = !t.cut || !!s?.alpha; press('cutStyle', st.whole ? 'whole' : 'cut'); $('fixRow').hidden = !t.cut || !s || st.whole || (s.alpha && !s.mask) || active > 0; $('better').hidden = !!s?.fine; $('edgeRow').hidden = !t.cut || (st.whole && !s?.alpha) || !BRANDS[st.brand].outline; $('edge').checked = st.outline; $('ringRow').hidden = !t.ring; $('ringSize').value = st.ring.r;
  $('photoHint').textContent = t.ring ? 'Drag the photo to move it. Drag the circle to place it on the detail.' : t.cut ? st.whole ? 'The whole photo is used, fading into the background. Drag it to move it.' : 'Better cut-out gives cleaner edges and works on cars, animals and objects. It downloads 46 MB the first time.' : 'Drag the photo to move it.';
}
function sync() {
  persist(); press('brands', st.brand); showBrand(); press('fmt', st.fmt); buildLays(); syncTpl();
  const b = BRANDS[st.brand];
  $('schemes').innerHTML = b.schemes.map((s, i) => `<button data-v="${i}" aria-pressed="${i === st.scheme}"><i style="background:linear-gradient(135deg,${s.g} 50%,${s.a} 50%)"></i>${s.n}</button>`).join('');
  $('logos').hidden = b.logos.length < 2; $('logos').innerHTML = ['Wordmark', 'Icon'].map((n, i) => `<button data-v="${i}" aria-pressed="${i === st.logo}">${n}</button>`).join('');
  $('pos').innerHTML = [['auto', 'Auto'], ['tl', 'Top left'], ['tr', 'Top right'], ['off', 'No logo'], ['bl', 'Bottom left'], ['br', 'Bottom right']].map(([v, n]) => `<button data-v="${v}" aria-pressed="${v === st.pos}">${n}</button>`).join('');
  $('size').value = st.size; $('logoSize').value = st.logoSize; guides(); drawTiles(30);
}
function syncTpl() { persist(); press('lays', st.tpl); buildFields(); syncPhotos(); draw(); autoCut(); }
function guides() {
  const g = $('guide'); g.hidden = !$('guides').checked; g.innerHTML = st.fmt === 'yt' ? '<b>12:34</b>' : '<i style="left:0;right:0;top:0;height:12.5%"></i><i style="left:0;right:0;bottom:0;height:12.5%"></i>';
  $('miniText').textContent = st.fmt === 'yt' ? 'Size in the YouTube feed. If you can’t read it here, use fewer words.' : 'Crop on the Instagram profile grid.';
}

// ---- Photos ----
const place2 = () => st.place[`${st.fmt}:${st.tpl}:${active}`] || (st.place[`${st.fmt}:${st.tpl}:${active}`] = { x: 0, y: 0, z: 1 });
function trim(cv) { // crop to the visible part so every cut-out scales the same way
  const k = Math.min(1, 400 / Math.max(cv.width, cv.height)), s = mk(cv.width * k, cv.height * k), x = s.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0, s.width, s.height); const d = x.getImageData(0, 0, s.width, s.height).data; let l = s.width, r = 0, t = s.height, b = 0, n = 0;
  for (let j = 0; j < s.height; j++) for (let i = 0; i < s.width; i++) if (d[(j * s.width + i) * 4 + 3] > 60) { n++; if (i < l) l = i; if (i > r) r = i; if (j < t) t = j; if (j > b) b = j; }
  if (n < s.width * s.height * .02) return null;
  const px = Math.max(0, Math.floor((l - 1) / k)), py = Math.max(0, Math.floor((t - 1) / k)), w = Math.min(cv.width - px, Math.ceil((r - l + 3) / k)), h = Math.min(cv.height - py, Math.ceil((b - t + 3) / k)), o = mk(w, h); o.getContext('2d').drawImage(cv, -px, -py); return o;
}
async function loadPhoto(file, i) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url; await im.decode(); const k = Math.min(1, 2200 / Math.max(im.naturalWidth, im.naturalHeight)), cv = mk(im.naturalWidth * k, im.naturalHeight * k), x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, cv.width, cv.height);
    const p = mk(60, 60), q = p.getContext('2d'); q.drawImage(cv, 0, 0, 60, 60); const d = q.getImageData(0, 0, 60, 60).data; let clear = 0; for (let j = 3; j < d.length; j += 4) if (d[j] < 20) clear++;
    const th = mk(56, 56), g = th.getContext('2d'), m = Math.min(cv.width, cv.height); g.drawImage(cv, (cv.width - m) / 2, 0, m, m, 0, 0, 56, 56);
    const s = { img: cv, thumb: th.toDataURL(), alpha: clear > 180, useCut: clear > 180 || !st.whole, cut: null, flip: false }; if (s.alpha) s.cut = trim(cv);
    st.slots[i] = s; ['yt', 'reel'].forEach(f => TEMPLATES.forEach(t => delete st.place[`${f}:${t.id}:${i}`])); return true;
  } catch { say('That file could not be opened as an image. Try a JPG or PNG.'); return false; } finally { URL.revokeObjectURL(url); }
}
// The quick cut-out only knows people. The better one finds any subject; it is used by itself once its 46 MB have been downloaded.
async function fineCut() {
  const s = st.slots[0]; if (!s || s.busy) return; s.busy = true; $('better').disabled = true;
  try { const m = await StudioCutout.find(s.img, say); if (!m) say('No clear subject was found.'); else { s.mask = m; s.cut = trim(StudioCutout.apply(s.img, m)); s.fine = s.tried = s.useCut = true; say(''); } return !!m; }
  catch (e) { console.error(e); say('The better cut-out did not load. Check your connection and try again.'); return false; }
  finally { s.busy = false; $('better').disabled = false; if (st.slots[0] === s) { syncPhotos(); draw(); drawTiles(); } }
}
async function fixCut() {
  const s = st.slots[0]; if (!s) return; let m = s.mask; if (!m) { m = mk(s.img.width, s.img.height); m.getContext('2d').fillRect(0, 0, m.width, m.height); }
  m = await StudioCutout.edit(s.img, m); if (!m) return; const cut = trim(StudioCutout.apply(s.img, m)); if (!cut) return say('Everything was erased, so nothing changed.'); s.mask = m; s.cut = cut; s.useCut = s.tried = true; syncPhotos(); draw(); drawTiles();
}
let seg = null;
async function segmenter() {
  return seg = seg || (async () => { const v = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm'), f = await v.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'); return v.ImageSegmenter.createFromOptions(f, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite' }, runningMode: 'IMAGE', outputCategoryMask: false, outputConfidenceMasks: true }); })().catch(e => { seg = null; throw e; });
}
const m2full = (m, o) => { const f = mk(o.width, o.height), x = f.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, f.width, f.height); return f; };
async function autoCut() {
  const s = st.slots[0]; if (!cur().cut || !s || s.cut || !s.useCut || s.tried) return; s.tried = true; if (await StudioCutout.has() && await fineCut()) return; say('Cutting out the person…');
  try {
    const sg = await segmenter(), r = sg.segment(s.img), ms = r.confidenceMasks, mask = ms[ms.length - 1], a = mask.getAsFloat32Array(), w = mask.width, h = mask.height, m = mk(w, h), x = m.getContext('2d'), d = x.createImageData(w, h);
    for (let i = 0; i < a.length; i++) { const t = Math.max(0, Math.min(1, (a[i] - .4) / .4)); d.data[i * 4 + 3] = 255 * t * t * (3 - 2 * t); } x.putImageData(d, 0, 0); r.close?.();
    const o = mk(s.img.width, s.img.height), g = o.getContext('2d'); g.drawImage(s.img, 0, 0); g.globalCompositeOperation = 'destination-in'; g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, o.width, o.height);
    s.mask = m2full(m, o); s.cut = trim(o); say(s.cut ? '' : 'No person found, so the full photo is used. Better cut-out also works on cars, animals and objects.'); if (!s.cut) s.useCut = false;
  } catch (e) { console.error(e); s.useCut = false; s.tried = false; say('The cut-out tool did not load, so the full photo is used. Choose Cut-out to try again.'); }
  syncPhotos(); draw(); drawTiles();
}
async function addFiles(files) {
  const list = [...files].slice(0, cur().slots - active); if (!list.length) return; say('Loading photo…'); let ok = false; const first = active;
  for (let i = 0; i < list.length; i++) ok = await loadPhoto(list[i], first + i) || ok;
  if (ok) { say(''); if (cur().slots > 1) active = Math.min(cur().slots - 1, first + list.length); if (st.slots[active]) active = first; } syncPhotos(); draw(); drawTiles(100); autoCut();
}

// ---- Dragging ----
const pts = new Map(); let drag = null, pinch = 0;
const toCanvas = e => { const r = $('art').getBoundingClientRect(), F = FMT[st.fmt]; return { x: (e.clientX - r.left) / r.width * F.W, y: (e.clientY - r.top) / r.height * F.H }; };
$('art').addEventListener('pointerdown', e => {
  const p = toCanvas(e); pts.set(e.pointerId, p); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drag = null; return; }
  if (out.ring && Math.hypot(p.x - out.ring.x, p.y - out.ring.y) < out.ring.r * 1.25) drag = { ring: 1 };
  else { const h = out.hits.filter(h => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h).pop(); if (!h) return; if (active !== h.i) { active = h.i; syncPhotos(); } if (!st.slots[h.i]) return; drag = { photo: 1 }; }
  drag.last = p; $('art').setPointerCapture(e.pointerId); e.preventDefault();
});
$('art').addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const p = toCanvas(e); pts.set(e.pointerId, p);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), q = place2(); if (pinch) q.z = Math.max(.5, Math.min(3, q.z * d / pinch)); pinch = d; $('zoom').value = q.z; draw(); return; }
  if (!drag) return; const F = FMT[st.fmt], dx = p.x - drag.last.x, dy = p.y - drag.last.y; drag.last = p;
  if (drag.ring) { st.ring.x = Math.max(.05, Math.min(.95, st.ring.x + dx / F.W)); st.ring.y = Math.max(.02, Math.min(.98, st.ring.y + dy / F.H / (st.fmt === 'yt' ? 1 : .62))); }
  else { const q = place2(), lim = F.W; q.x = Math.max(-lim, Math.min(lim, q.x + dx)); q.y = Math.max(-lim, Math.min(lim, q.y + dy)); } draw();
});
['pointerup', 'pointercancel'].forEach(n => $('art').addEventListener(n, e => { pts.delete(e.pointerId); if (drag && !pts.size) drawTiles(); drag = null; pinch = 0; }));
// Stop the page scrolling only when a finger is on something that can move.
$('art').addEventListener('touchstart', e => { const t = e.touches[0], p = toCanvas(t), onRing = out.ring && Math.hypot(p.x - out.ring.x, p.y - out.ring.y) < out.ring.r * 1.25; if (onRing || e.touches.length > 1 || out.hits.some(h => st.slots[h.i] && p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h)) e.preventDefault(); }, { passive: false });

// ---- Export ----
// YouTube recommends 3840 x 2160 and phones accept up to 2 MB, so quality steps down before size does.
const blobOf = (cv, q) => new Promise(r => cv.toBlob(r, 'image/jpeg', q));
async function exportOne(fmt) {
  const state = { ...st, scheme: st.scheme, logo: st.logo, fmt, val: st.val }, cv = mk(1, 1), LIMIT = 2e6; let blob = null;
  for (const k of fmt === 'yt' ? [2, 1] : [1]) { render(cv, state, k); for (const q of fmt === 'yt' ? [.92, .86, .8] : [.94]) { blob = await blobOf(cv, q); if (blob && (fmt !== 'yt' || blob.size <= LIMIT)) break; blob = fmt === 'yt' && k === 1 && q === .8 ? blob : null; } if (blob) break; }
  const size = `${cv.width} × ${cv.height}`; cv.width = cv.height = 1; if (!blob) throw new Error('empty export');
  const a = document.createElement('a'), slug = (st.val('head') || st.val('word') || st.tpl).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'thumbnail'; a.href = URL.createObjectURL(blob); a.download = `${st.brand}-${slug}-${fmt === 'yt' ? 'youtube' : 'reel'}.jpg`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return `${size}, ${(blob.size / 1e6).toFixed(1)} MB`;
}
async function download(list) { $('save').disabled = $('both').disabled = true; say('Saving…'); try { const r = []; for (const f of list) { r.push(await exportOne(f)); if (list.length > 1) await new Promise(q => setTimeout(q, 500)); } say('Saved: ' + r.join(' and ')); } catch (e) { console.error(e); say('The download failed. Reload the page and try again.'); } $('save').disabled = $('both').disabled = false; draw(); }

// ---- Controls ----
$('fmt').onclick = e => { const b = e.target.closest('button'); if (b) { st.fmt = b.dataset.v; sync(); } };
$('lays').onclick = e => { const b = e.target.closest('button'); if (b) { st.tpl = b.dataset.v; syncTpl(); } };
$('schemes').onclick = e => { const b = e.target.closest('button'); if (b) { st.schemes[st.brand] = +b.dataset.v; press('schemes', b.dataset.v); persist(); draw(); drawTiles(100); } };
$('logos').onclick = e => { const b = e.target.closest('button'); if (b) { st.logos[st.brand] = +b.dataset.v; press('logos', b.dataset.v); persist(); draw(); drawTiles(100); } };
$('pos').onclick = e => { const b = e.target.closest('button'); if (b) { st.pos = b.dataset.v; press('pos', st.pos); persist(); draw(); drawTiles(100); } };
$('size').oninput = e => { st.size = +e.target.value; draw(); drawTiles(600); }; $('logoSize').oninput = e => { st.logoSize = +e.target.value; persist(); draw(); drawTiles(600); };
$('zoom').oninput = e => { place2().z = +e.target.value; draw(); }; $('ringSize').oninput = e => { st.ring.r = +e.target.value; draw(); };
$('slots').onclick = e => { const b = e.target.closest('button'); if (b) { active = +b.dataset.v; syncPhotos(); } };
$('add').onclick = () => $('file').click(); $('file').onchange = e => { addFiles(e.target.files); e.target.value = ''; };
$('cutStyle').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.whole = b.dataset.v === 'whole'; st.slots.forEach(s => { if (!s || s.alpha) return; s.useCut = !st.whole; s.tried = !!s.cut; }); persist(); syncPhotos(); draw(); drawTiles(100); autoCut(); };
$('better').onclick = fineCut; $('fix').onclick = fixCut;
$('edge').onchange = e => { st.outline = e.target.checked; persist(); draw(); drawTiles(); };
$('flip').onclick = () => { const s = st.slots[active]; if (s) { s.flip = !s.flip; draw(); drawTiles(); } }; $('centre').onclick = () => { delete st.place[`${st.fmt}:${st.tpl}:${active}`]; syncPhotos(); draw(); };
$('remove').onclick = () => { st.slots[active] = null; syncPhotos(); draw(); drawTiles(100); };
$('reset').onclick = () => { cur().fields.forEach(id => delete st.text[textKey(id)]); persist(); buildFields(); draw(); drawTiles(100); };
$('guides').onchange = guides; $('save').onclick = () => download([st.fmt]); $('both').onclick = () => download(['yt', 'reel']);
document.addEventListener('dragover', e => e.preventDefault()); document.addEventListener('drop', e => { e.preventDefault(); if (cur().slots) addFiles([...e.dataTransfer.files].filter(f => f.type.startsWith('image/'))); });
document.addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])].filter(f => f.type.startsWith('image/')); if (f.length && cur().slots) addFiles(f); });

// The preview sticks just below the shared Studio header.
function headerHeight() { const h = document.querySelector('.studio-global-header'); if (h) document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px'); }
addEventListener('resize', headerHeight);
(async () => {
  headerHeight(); buildBrands();
  await Promise.all([...[...new Set(Object.values(BRANDS).flatMap(b => b.logos))].map(n => new Promise(r => { const i = new Image(); i.onload = () => { imgs[n] = i; r(); }; i.onerror = r; i.src = `img/${n}.png`; })),
    ...['400 40px "League Gothic"', '800 40px Inter', '800 40px Sora', '400 40px Anton', '400 40px "Archivo Black"', '700 40px "Courier Prime"', 'italic 800 40px "Barlow Condensed"', '800 40px Montserrat', '700 40px Inter', '400 40px "Abril Fatface"', '900 40px "Playfair Display"', '700 40px UnifrakturCook'].map(f => document.fonts.load(f).catch(() => {}))]);
  headerHeight(); sync(); const f = await StudioCutout.take(); if (f && await loadPhoto(f, 0)) { if (!cur().slots) st.tpl = 'cutout'; syncTpl(); drawTiles(30); }
})();
