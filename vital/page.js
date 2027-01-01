// Vital page: state, controls, crests, cut-outs and export. Photos and crests stay in the browser.
const $ = id => document.getElementById(id), KEY = 'studio-vital', SIZES = ['wide', 'post', 'story'];
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })(), params = new URLSearchParams(location.search), has = (o, k) => Object.hasOwn(o, k);
const st = {
  brand: has(BRANDS, params.get('brand')) ? params.get('brand') : has(BRANDS, saved.brand) ? saved.brand : 'sportzine', fmt: SIZES.includes(saved.fmt) ? saved.fmt : 'wide', tpl: [params.get('template'), saved.tpl].find(id => TEMPLATES.some(t => t.id === id)) || TEMPLATES[0].id,
  schemes: saved.schemes || {}, logos: saved.logos || {}, text: saved.text || {}, type: saved.type === 'brand' ? 'brand' : 'clean', size: 1, logoSize: saved.logoSize || 1, pos: saved.pos || 'auto', whole: !!saved.whole, above: saved.above ?? .6, slots: [], place: {},
  get scheme() { return this.schemes[this.brand] || 0; }, get logo() { return this.logos[this.brand] || 0; }
};
const textKey = (id, tpl = st.tpl) => `${st.brand}:${tpl}:${id}`;
const valueFor = tpl => id => { const own = st.text[textKey(id, tpl)]; if (own !== undefined) return own; if (id === 'hi' && st.text[textKey('head', tpl)] !== undefined) return ''; return vsample(st.brand, tpl, id); };
st.val = id => valueFor(st.tpl)(id);
let active = 0, out = { hits: [] }, raf = 0, tiles = 0, tileTimer = 0;
const cur = () => TEMPLATES.find(t => t.id === st.tpl), used = () => cur().count ? cur().count(st.val) : cur().slots;
const persist = () => { try { const { brand, fmt, tpl, schemes, logos, text, type, logoSize, pos, whole, above } = st; localStorage.setItem(KEY, JSON.stringify({ brand, fmt, tpl, schemes, logos, text, type, logoSize, pos, whole, above })); } catch {} };
const say = t => { $('msg').textContent = t || ''; };
const press = (box, v) => $(box).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(v))));
const on = (box, fn) => { $(box).onclick = e => { const b = e.target.closest('button'); if (b) fn(b.dataset.v, b); }; };
const show = (wait = 100) => { persist(); draw(); drawTiles(wait); };

function draw() { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { out = renderVital($('art'), st, 1); }); }
function drawTiles(wait = 350) { clearTimeout(tileTimer); const run = ++tiles; tileTimer = setTimeout(() => { const l = [...$('lays').querySelectorAll('button')]; const next = () => { const b = l.shift(); if (!b || run !== tiles) return; renderVital(b.querySelector('canvas'), { ...st, scheme: st.scheme, logo: st.logo, tpl: b.dataset.v, val: valueFor(b.dataset.v) }, st.fmt === 'wide' ? .2 : .26); setTimeout(next, 0); }; next(); }, wait); }
function buildFields() {
  $('fields').innerHTML = '';
  cur().fields.forEach(id => {
    const [name, rows] = VFIELD[id], l = document.createElement('label'), i = document.createElement(rows > 1 ? 'textarea' : 'input'); l.textContent = name; i.id = 'f-' + id; if (rows > 1) i.rows = rows; i.value = st.val(id); i.autocomplete = 'off';
    i.oninput = () => { st.text[textKey(id)] = i.value; if (id === 'head' && st.text[textKey('hi')] === undefined && $('f-hi')) $('f-hi').value = ''; if (id === 'labels' || id === 'name') { syncPhotos(); syncCrests(); } show(900); }; l.append(i); $('fields').append(l);
  });
}
function syncPhotos() {
  const t = cur(), n = used(); if (active >= n) active = 0; const s = st.slots[active]; $('photoBox').hidden = $('add').hidden = !n;
  $('slots').hidden = n < 2; $('slots').innerHTML = Array.from({ length: n }, (_, i) => `<button data-v="${i}" aria-pressed="${i === active}">${st.slots[i] ? `<img src="${st.slots[i].thumb}" alt="">` : ''}Photo ${i + 1}</button>`).join('');
  $('add').textContent = n > 1 ? `${s ? 'Change' : 'Add'} photo ${active + 1}` : s ? 'Change photo' : 'Add photo'; $('zoom').value = place2().z; ['flip', 'remove'].forEach(id => $(id).disabled = !s);
  $('cutRow').hidden = !t.cut || !!s?.alpha; press('cutStyle', st.whole ? 'whole' : 'cut'); $('fixRow').hidden = !t.cut || !s || st.whole || (s.alpha && !s.mask); $('better').hidden = !!s?.fine; $('better').disabled = !!s?.busy; $('aboveRow').hidden = !t.above || (st.whole && !s?.alpha); $('above').value = st.above;
  $('photoHint').textContent = t.above && !st.whole ? 'Full-length photos work best here. Waist-up photos stand like a bust. Drag a person to move them.' : 'Drag the photo to move it.';
}
function sync() {
  persist(); press('brands', st.brand); const r = $('brands'), b = r.querySelector('[aria-pressed=true]'); if (b) r.scrollLeft = b.offsetLeft - r.offsetLeft - (r.clientWidth - b.offsetWidth) / 2; press('fmt', st.fmt); press('type', st.type);
  const F = FMT[st.fmt], k = st.fmt === 'wide' ? .2 : .26; $('lays').className = 'lays' + (st.fmt === 'wide' ? '' : ' tall'); $('lays').innerHTML = TEMPLATES.map(t => `<button data-v="${t.id}"><canvas width="${Math.round(F.W * k)}" height="${Math.round(F.H * k)}"></canvas>${t.name}</button>`).join('');
  $('schemes').innerHTML = LOOKS[st.brand].map((s, i) => `<button data-v="${i}" aria-pressed="${i === st.scheme}"><i style="background:linear-gradient(135deg,${s.g} 50%,${s.a} 50%)"></i>${i > 1 && i < 99 && ['White', 'Black'].includes(s.n) ? s.n + ' 2' : s.n}</button>`).join('');
  const L = BRANDS[st.brand].logos; $('logos').hidden = L.length < 2; $('logos').innerHTML = ['Wordmark', 'Icon'].map((n, i) => `<button data-v="${i}" aria-pressed="${i === st.logo}">${n}</button>`).join('');
  $('pos').innerHTML = [['tl', 'Top left'], ['tc', 'Top centre'], ['tr', 'Top right'], ['bl', 'Bottom left'], ['bc', 'Bottom centre'], ['br', 'Bottom right'], ['auto', 'Auto'], ['off', 'No logo']].map(([v, n]) => `<button data-v="${v}" aria-pressed="${v === st.pos}">${n}</button>`).join('');
  $('size').value = st.size; $('logoSize').value = st.logoSize; syncTpl(); drawTiles(30);
}
function syncTpl() { persist(); press('lays', st.tpl); buildFields(); syncPhotos(); syncCrests(); draw(); autoCut(); }

// ---- Crests: the same store as Create, by club ----
const crests = new Map(); let crestFor = ''; st.crest = n => crests.get(Clubs.key(n));
const crestDb = () => new Promise((y, n) => { const r = indexedDB.open('studio-crests', 1); r.onupgradeneeded = () => r.result.createObjectStore('crests'); r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); });
async function keepCrest(k, blob) { try { const d = await crestDb(), t = d.transaction('crests', 'readwrite'), o = t.objectStore('crests'); if (blob) o.put(blob, k); else { const a = o.getAllKeys(); a.onsuccess = () => a.result.filter(q => Clubs.key(q.replace(/^club:/, '')) === k).forEach(q => o.delete(q)); } return await new Promise(y => { t.oncomplete = () => { d.close(); y(true); }; t.onerror = t.onabort = () => { d.close(); y(false); }; }); } catch { return false; } }
async function openCrest(blob) { const u = URL.createObjectURL(blob); try { const i = new Image(); i.src = u; await i.decode(); const w = i.naturalWidth || 500, h = i.naturalHeight || 500, k = Math.min(1, 700 / Math.max(w, h)), q = mk(w * k, h * k), x = q.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, q.width, q.height); return q; } finally { URL.revokeObjectURL(u); } }
async function putCrest(k, q) { crests.set(k, q); const b = await new Promise(y => q.toBlob(y, 'image/png')); return !!b && keepCrest(k, b); }
async function addCrests(files) {
  const done = [], bad = []; let kept = true;
  for (const f of files) try {
    if (/json/i.test(f.type) || /\.json$/i.test(f.name)) { const p = JSON.parse(await f.text()); if (p?.type !== 'studio-crests') throw 0; for (const q of p.crests) if (typeof q.name === 'string' && /^data:image\/png;base64,/.test(q.png)) { kept = await putCrest(Clubs.key(q.name), await openCrest(await (await fetch(q.png)).blob())) && kept; done.push(q.name); } }
    else { const n = Clubs.fromFile(f.name); if (!n) throw 0; kept = await putCrest(Clubs.key(n), await openCrest(f)) && kept; done.push(n); }
  } catch { bad.push(f.name); }
  $('crestNote').textContent = (done.length ? `Added ${done.length}: ${done.slice(0, 40).join(', ')}.` : '') + (bad.length ? ` Could not use ${bad.join(', ')}.` : '') + (done.length && !kept ? ' This browser would not store them, so they will be gone when you close the page.' : ''); syncCrests(); show();
}
function syncCrests() {
  const names = cur().badges ? cur().badges(st.val) : []; $('crestBox').hidden = !cur().badges; $('crests').innerHTML = '';
  for (const n of names) { const im = st.crest(n), d = document.createElement('div'), b = document.createElement('button'), t = document.createElement('span'); t.textContent = (im ? '' : '＋ ') + n; if (im) { const q = mk(56, 56), z = Math.min(56 / im.width, 56 / im.height); q.getContext('2d').drawImage(im, (56 - im.width * z) / 2, (56 - im.height * z) / 2, im.width * z, im.height * z); b.append(q); } b.append(t); b.onclick = () => { crestFor = n; $('crestFile').click(); }; d.append(b); if (im) { const x = document.createElement('button'); x.textContent = '×'; x.setAttribute('aria-label', 'Remove the badge for ' + n); x.onclick = () => { crests.delete(Clubs.key(n)); keepCrest(Clubs.key(n)); syncCrests(); show(); }; d.append(x); } $('crests').append(d); }
}
async function loadCrests() { try { const d = await crestDb(), s = d.transaction('crests').objectStore('crests'), get = r => new Promise((y, n) => { r.onsuccess = () => y(r.result); r.onerror = n; }), [ks, vs] = await Promise.all([get(s.getAllKeys()), get(s.getAll())]); d.close(); for (let i = 0; i < ks.length; i++) try { crests.set(Clubs.key(ks[i].replace(/^club:/, '')), await openCrest(vs[i])); } catch {} } catch {} }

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
    st.slots[i] = s; SIZES.forEach(f => TEMPLATES.forEach(t => delete st.place[`${f}:${t.id}:${i}`])); return true;
  } catch { say('That file could not be opened as an image. Try a JPG or PNG.'); return false; } finally { URL.revokeObjectURL(url); }
}
// Better cut-out finds any subject and is used by itself once its 46 MB have been downloaded.
async function fineCut(i = active) {
  const s = st.slots[i]; if (!s || s.busy) return; s.busy = true; $('better').disabled = true;
  try { const m = await StudioCutout.find(s.img, say); if (!m) say('No clear subject was found.'); else { s.mask = m; s.cut = trim(StudioCutout.apply(s.img, m)); s.fine = s.tried = s.useCut = true; say(''); } return !!m; }
  catch (e) { console.error(e); say('The better cut-out did not load. Check your connection and try again.'); return false; }
  finally { s.busy = false; $('better').disabled = false; if (st.slots[i] === s) { syncPhotos(); draw(); drawTiles(); } }
}
async function fixCut(i = active) {
  const s = st.slots[i]; if (!s) return; let m = s.mask; if (!m) { m = mk(s.img.width, s.img.height); m.getContext('2d').fillRect(0, 0, m.width, m.height); }
  m = await StudioCutout.edit(s.img, m); if (!m) return; const cut = trim(StudioCutout.apply(s.img, m)); if (!cut) return say('Everything was erased, so nothing changed.'); s.mask = m; s.cut = cut; s.useCut = s.tried = true; syncPhotos(); draw(); drawTiles();
}
let seg = null;
async function segmenter() {
  return seg = seg || (async () => { const v = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm'), f = await v.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'); return v.ImageSegmenter.createFromOptions(f, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite' }, runningMode: 'IMAGE', outputCategoryMask: false, outputConfidenceMasks: true }); })().catch(e => { seg = null; throw e; });
}
const m2full = (m, o) => { const f = mk(o.width, o.height), x = f.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, f.width, f.height); return f; };
async function cutSlot(i) {
  const s = st.slots[i]; if (!cur().cut || !s || s.cut || !s.useCut || s.tried) return; s.tried = true; if (await StudioCutout.has() && await fineCut(i)) return; say('Cutting out the person…');
  try {
    const sg = await segmenter(), r = sg.segment(s.img), ms = r.confidenceMasks, mask = ms[ms.length - 1], a = mask.getAsFloat32Array(), w = mask.width, h = mask.height, m = mk(w, h), x = m.getContext('2d'), d = x.createImageData(w, h);
    for (let i = 0; i < a.length; i++) { const t = Math.max(0, Math.min(1, (a[i] - .4) / .4)); d.data[i * 4 + 3] = 255 * t * t * (3 - 2 * t); } x.putImageData(d, 0, 0); r.close?.();
    const o = mk(s.img.width, s.img.height), g = o.getContext('2d'); g.drawImage(s.img, 0, 0); g.globalCompositeOperation = 'destination-in'; g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, o.width, o.height);
    s.mask = m2full(m, o); s.cut = trim(o); say(s.cut ? '' : 'No person found, so the full photo is used. Better cut-out also works on cars, animals and objects.'); if (!s.cut) s.useCut = false;
  } catch (e) { console.error(e); s.useCut = false; s.tried = false; say('The cut-out tool did not load, so the full photo is used. Choose Cut-out to try again.'); }
  syncPhotos(); draw(); drawTiles();
}
// Every person in the template is cut out, one after another.
let cutting = false;
async function autoCut() { if (cutting) return; cutting = true; try { for (let i = 0; i < cur().slots; i++) await cutSlot(i); } finally { cutting = false; } const s = st.slots.slice(0, cur().slots).find(s => s && s.useCut && !s.cut && !s.tried); if (s && cur().cut) autoCut(); }
async function addFiles(files) {
  const list = [...files].slice(0, used() - active); if (!list.length) return; say('Loading photo…'); let ok = false; const first = active;
  for (let i = 0; i < list.length; i++) ok = await loadPhoto(list[i], first + i) || ok;
  if (ok) { say(''); if (used() > 1) active = Math.min(used() - 1, first + list.length); if (st.slots[active]) active = first; } syncPhotos(); draw(); drawTiles(100); autoCut();
}

// ---- Dragging ----
const pts = new Map(); let drag = null, pinch = 0;
const toCanvas = e => { const r = $('art').getBoundingClientRect(), F = FMT[st.fmt]; return { x: (e.clientX - r.left) / r.width * F.W, y: (e.clientY - r.top) / r.height * F.H }; };
$('art').addEventListener('pointerdown', e => {
  const p = toCanvas(e); pts.set(e.pointerId, p); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drag = null; return; }
  { const h = out.hits.filter(h => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h).pop(); if (!h) return; if (active !== h.i) { active = h.i; syncPhotos(); } if (!st.slots[h.i]) return; drag = { photo: 1 }; }
  drag.last = p; $('art').setPointerCapture(e.pointerId); e.preventDefault();
});
$('art').addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const p = toCanvas(e); pts.set(e.pointerId, p);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), q = place2(); if (pinch) q.z = Math.max(.5, Math.min(3, q.z * d / pinch)); pinch = d; $('zoom').value = q.z; draw(); return; }
  if (!drag) return; const F = FMT[st.fmt], dx = p.x - drag.last.x, dy = p.y - drag.last.y; drag.last = p;
  { const q = place2(), lim = F.W; q.x = Math.max(-lim, Math.min(lim, q.x + dx)); q.y = Math.max(-lim, Math.min(lim, q.y + dy)); } draw();
});
['pointerup', 'pointercancel'].forEach(n => $('art').addEventListener(n, e => { pts.delete(e.pointerId); if (drag && !pts.size) drawTiles(); drag = null; pinch = 0; }));
// Stop the page scrolling only when a finger is on something that can move.
$('art').addEventListener('touchstart', e => { const t = e.touches[0], p = toCanvas(t); if (e.touches.length > 1 || out.hits.some(h => st.slots[h.i] && p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h)) e.preventDefault(); }, { passive: false });

// ---- Export ----
async function exportOne(fmt) {
  const cv = mk(1, 1); renderVital(cv, { ...st, scheme: st.scheme, logo: st.logo, fmt, val: st.val }, FMT[fmt].out); const size = `${cv.width} × ${cv.height}`, blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .95)); if (!blob) throw new Error('empty export');
  const a = document.createElement('a'), slug = (st.val('head') || st.tpl).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'vital'; a.href = URL.createObjectURL(blob); a.download = `${st.brand}-${slug}-${FMT[fmt].name}.jpg`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return size;
}
async function download(l) { $('save').disabled = $('all').disabled = true; say('Saving…'); try { const r = []; for (const f of l) { r.push(await exportOne(f)); if (l.length > 1) await new Promise(q => setTimeout(q, 500)); } say('Saved: ' + r.join(', ')); } catch (e) { console.error(e); say('The download failed. Reload the page and try again.'); } $('save').disabled = $('all').disabled = false; draw(); }

// ---- Controls ----
$('brands').innerHTML = Object.entries(BRANDS).map(([k, b]) => `<button data-v="${k}" aria-label="${b.name}" style="background:${b.schemes[0].g}"><img src="/thumbnail/img/${b.logos[0]}.png" alt=""></button>`).join('');
on('brands', v => { st.brand = v; sync(); }); on('fmt', v => { st.fmt = v; sync(); }); on('lays', v => { st.tpl = v; syncTpl(); });
on('type', v => { st.type = v; press('type', v); show(); }); on('schemes', v => { st.schemes[st.brand] = +v; press('schemes', v); show(); }); on('logos', v => { st.logos[st.brand] = +v; press('logos', v); show(); }); on('pos', v => { st.pos = v; press('pos', v); show(); });
on('slots', v => { active = +v; syncPhotos(); });
$('size').oninput = e => { st.size = +e.target.value; show(600); }; $('logoSize').oninput = e => { st.logoSize = +e.target.value; show(600); }; $('above').oninput = e => { st.above = +e.target.value; show(600); }; $('zoom').oninput = e => { place2().z = +e.target.value; draw(); };
$('add').onclick = () => $('file').click(); $('file').onchange = e => { const f = [...e.target.files]; e.target.value = ''; addFiles(f); };
on('cutStyle', v => { st.whole = v === 'whole'; st.slots.forEach(s => { if (!s || s.alpha) return; s.useCut = !st.whole; s.tried = !!s.cut; }); syncPhotos(); show(); autoCut(); });
$('better').onclick = () => fineCut(); $('fix').onclick = () => fixCut(); $('flip').onclick = () => { const s = st.slots[active]; if (s) { s.flip = !s.flip; show(); } }; $('centre').onclick = () => { delete st.place[`${st.fmt}:${st.tpl}:${active}`]; syncPhotos(); show(); }; $('remove').onclick = () => { st.slots[active] = null; syncPhotos(); show(); };
$('reset').onclick = () => { cur().fields.forEach(id => delete st.text[textKey(id)]); buildFields(); syncPhotos(); syncCrests(); show(); };
$('save').onclick = () => download([st.fmt]); $('all').onclick = () => download(SIZES);
$('crestMany').onclick = () => $('crestFiles').click(); $('crestFiles').onchange = e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) addCrests(f); };
$('crestFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { await putCrest(Clubs.key(crestFor), await openCrest(f)); $('crestNote').textContent = ''; } catch { $('crestNote').textContent = 'That badge could not be opened. Try a PNG or JPG.'; } syncCrests(); show(); };
document.addEventListener('dragover', e => e.preventDefault()); document.addEventListener('drop', e => { e.preventDefault(); addFiles([...e.dataTransfer.files].filter(f => f.type.startsWith('image/'))); });
document.addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])].filter(f => f.type.startsWith('image/')); if (f.length) addFiles(f); });
function headerHeight() { const h = document.querySelector('.studio-global-header'); if (h) document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px'); }
addEventListener('resize', headerHeight);
(async () => {
  await Promise.all([loadCrests(), ...[...new Set(Object.values(BRANDS).flatMap(b => b.logos))].map(n => new Promise(r => { const i = new Image(); i.onload = () => { imgs[n] = i; r(); }; i.onerror = r; i.src = `/thumbnail/img/${n}.png`; })),
    ...['400 40px "League Gothic"', '800 40px Inter', '800 40px Sora', '400 40px Anton', '400 40px "Archivo Black"', 'italic 800 40px "Barlow Condensed"', '800 40px Montserrat', '400 40px "Abril Fatface"', '900 40px "Playfair Display"'].map(f => document.fonts.load(f).catch(() => {}))]);
  headerHeight(); sync(); const f = await StudioCutout.take(); if (f && await loadPhoto(f, 0)) { syncTpl(); drawTiles(30); }
})();
