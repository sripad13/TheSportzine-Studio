// One headline and one photo, drawn as every size at once. The drawing is done by the Create and Thumbnail code in two hidden frames.
const $ = id => document.getElementById(id), KEY = 'studio-sizes', mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
const st = { whole: !!saved.whole, brand: saved.brand || 'sportzine', text: saved.text || {}, scheme: saved.scheme || {}, pick: saved.pick || {}, photo: null, cut: null, useCut: !saved.whole };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ brand: st.brand, text: st.text, scheme: st.scheme, pick: st.pick, whole: st.whole })); } catch { } }, say = t => { $('msg').textContent = t || ''; };
const SIZES = [
  { id: 'yt', name: 'YouTube thumbnail', note: '3840 × 2160', wide: 1, fmt: 'yt', first: 'cutout' },
  { id: 'post', name: 'Post', note: '1080 × 1440', first: 'headline' },
  { id: 'video', name: 'Video or Story frame', note: '1080 × 1920', video: true, first: 'frame' },
  { id: 'reel', name: 'Reel cover', note: '1080 × 1920', fmt: 'reel', first: 'cutout' }
];
let P, T; const place = {}, postKey = b => b === 'flickotes' ? 'flikotes' : b, kitOf = s => s.fmt ? T : P, accounts = s => s.fmt || P.BRANDS[postKey(st.brand)], bk = s => s.fmt ? st.brand : postKey(st.brand);
const lays = s => kitOf(s).layouts(bk(s)), pick = s => { const l = lays(s), want = st.pick[st.brand + s.id] || s.first; return (l.find(t => t.id === want) || l[0]).id; };
const mine = () => st.text[st.brand] ||= {}, spot = s => place[s.id + pick(s) + st.brand] ||= s.fmt ? { x: 0, y: 0, z: 1 } : { fit: 'fill', zoom: 1, dx: 0, dy: 0 };
// Colours are matched by look, since Create and Thumbnail list them in a different order.
const colours = () => T.BRANDS[st.brand].schemes, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const postScheme = () => { const want = rgb(colours()[st.scheme[st.brand] || 0].g), l = P.BRANDS[postKey(st.brand)].schemes, far = s => rgb(s.ground).reduce((a, v, i) => a + (v - want[i]) ** 2, 0); return l.reduce((b, s, i) => far(s) < far(l[b]) ? i : b, 0); };
// Typed words go to every size. Until something is typed, one sample headline is shared so the sizes match.
function words() { const m = mine(), typed = !!(m.head || '').trim(), s = SAMPLE(); return { head: typed ? m.head : s.head, hi: typed ? m.hi || '' : m.hi ?? s.hi, tag: m.tag ?? (typed ? '' : s.tag) }; }
const SAMPLE = () => { const f = P.BRANDS[postKey(st.brand)]?.samples.headline; return f ? { head: f.head, hi: f.hi || '', tag: f.tag || '' } : { head: 'He was not meant to win this', hi: 'not meant to win', tag: 'Race review' }; };
function make(s, k = 1) {
  const f = words(); if (s.fmt) return T.draw({ brand: st.brand, fmt: s.fmt, tpl: pick(s), scheme: st.scheme[st.brand] || 0, f, slot: st.photo && { img: st.photo, alpha: st.alpha, useCut: st.useCut && !!st.cut, cut: st.cut }, place: spot(s), ring: { x: .62, y: .4, r: 1 } }, k).cv;
  return P.draw({ brand: postKey(st.brand), layout: pick(s), scheme: postScheme(), video: !!s.video, f, place: spot(s) }, st.photo);
}
const timers = {}; function draw(only) { SIZES.filter(s => !only || s === only).forEach(s => { cancelAnimationFrame(timers[s.id]); timers[s.id] = requestAnimationFrame(() => { const c = $('c-' + s.id); if (!c || !accounts(s)) return; const r = make(s, s.fmt === 'yt' ? .75 : 1); c.width = r.width; c.height = r.height; c.getContext('2d').drawImage(r, 0, 0); c.classList.toggle('has', !!st.photo); }); }); }

function build() {
  keep(); document.querySelectorAll('#brands button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.brand)); const row = $('brands'), on = row.querySelector('[aria-pressed=true]'); row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  const w = words(); for (const k of ['head', 'hi', 'tag']) { $(k).value = mine()[k] ?? ''; $(k).placeholder = w[k]; }
  $('schemes').innerHTML = colours().map((s, i) => `<button data-v="${i}" aria-pressed="${i === (st.scheme[st.brand] || 0)}"><i style="background:linear-gradient(135deg,${s.g} 50%,${s.a} 50%)"></i>${s.n}</button>`).join('');
  $('out').innerHTML = SIZES.filter(accounts).map(s => `<article class="card${s.wide ? ' wide' : ''}" data-s="${s.id}"><h2>${s.name}<small>${s.note}</small></h2><canvas id="c-${s.id}" role="img" aria-label="${s.name} preview"></canvas><div class="row stack"><div class="pick"><button data-step="-1" aria-label="Previous template">‹</button><select aria-label="${s.name} template">${lays(s).map(t => `<option value="${t.id}"${t.id === pick(s) ? ' selected' : ''}>${t.name}</option>`).join('')}</select><button data-step="1" aria-label="Next template">›</button></div><label${st.photo ? '' : ' hidden'} class="zoom">Photo size<input type="range" min=".5" max="3" step=".01" value="${spot(s).z || spot(s).zoom}"></label></div><div class="acts"><button data-go="edit">Edit</button><button data-go="save">Download</button></div></article>`).join('') + (accounts(SIZES[1]) ? '' : '<p class="hint" style="grid-column:2/-1">Racing Sector has no post templates in Create yet, so it makes the YouTube thumbnail and the Reel cover.</p>');
  $('add').textContent = st.photo ? 'Change photo' : 'Add photo'; $('cutRow').hidden = !!st.alpha; styleOf(); draw();
}
const styleOf = () => document.querySelectorAll('#cutStyle button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.v === 'whole') === !!st.whole)));
const sizeOf = e => SIZES.find(s => s.id === e.target.closest('[data-s]')?.dataset.s);
function choose(s, id) { st.pick[st.brand + s.id] = id; keep(); const c = document.querySelector(`[data-s=${s.id}]`); c.querySelector('select').value = id; c.querySelector('input').value = spot(s).z || spot(s).zoom; draw(s); cutNow(); }
$('out').onclick = e => { const b = e.target.closest('button'), s = sizeOf(e); if (!b || !s) return; if (b.dataset.step) { const l = lays(s), i = l.findIndex(t => t.id === pick(s)); choose(s, l[(i + +b.dataset.step + l.length) % l.length].id); } else if (b.dataset.go === 'save') save([s]); else edit(s); };
$('out').onchange = e => { if (e.target.matches('select')) choose(sizeOf(e), e.target.value); };
$('out').oninput = e => { if (!e.target.matches('input')) return; const s = sizeOf(e), p = spot(s); p[s.fmt ? 'z' : 'zoom'] = +e.target.value; draw(s); };
let drag = null; $('out').onpointerdown = e => { if (!e.target.matches('canvas') || !st.photo) return; const s = sizeOf(e); drag = { s, x: e.clientX, y: e.clientY }; e.target.setPointerCapture(e.pointerId); };
$('out').onpointermove = e => { if (!drag) return; const c = $('c-' + drag.s.id), k = (drag.s.fmt === 'yt' ? 1920 : 1080) / c.clientWidth, p = spot(drag.s), dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k; drag.x = e.clientX; drag.y = e.clientY; if (drag.s.fmt) { p.x += dx; p.y += dy; } else { p.dx += dx; p.dy += dy; } draw(drag.s); };
$('out').onpointerup = $('out').onpointercancel = () => { drag = null; };
$('out').addEventListener('touchstart', e => { if (st.photo && e.target.matches('canvas') && e.cancelable) e.preventDefault(); }, { passive: false });

// ---- Photo ----
function trim(c) { const k = Math.min(1, 400 / Math.max(c.width, c.height)), s = mk(c.width * k, c.height * k), x = s.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0, s.width, s.height); const d = x.getImageData(0, 0, s.width, s.height).data; let l = 1e9, t = 1e9, r = -1, b = -1; for (let j = 0; j < s.height; j++) for (let i = 0; i < s.width; i++) if (d[(j * s.width + i) * 4 + 3] > 60) { l = Math.min(l, i); r = Math.max(r, i); t = Math.min(t, j); b = Math.max(b, j); } if (r < 0) return null; const X = Math.max(0, (l - 1) / k), Y = Math.max(0, (t - 1) / k), o = mk(Math.min(c.width - X, (r - l + 3) / k), Math.min(c.height - Y, (b - t + 3) / k)); o.getContext('2d').drawImage(c, -X, -Y); return o; }
let job = 0; const needs = () => SIZES.some(s => s.fmt && lays(s).find(t => t.id === pick(s)).cut);
async function load(file) {
  if (!file) return; const me = ++job; say('Opening the photo…'); const u = URL.createObjectURL(file);
  try { const i = new Image(); i.src = u; await i.decode(); const k = Math.min(1, 2200 / Math.max(i.naturalWidth, i.naturalHeight)), c = mk(i.naturalWidth * k, i.naturalHeight * k), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); const p = mk(60, 60), q = p.getContext('2d'); q.drawImage(c, 0, 0, 60, 60); const d = q.getImageData(0, 0, 60, 60).data; let clear = 0; for (let j = 3; j < d.length; j += 4) if (d[j] < 20) clear++; st.photo = c; st.alpha = clear > 180; st.useCut = st.alpha || !st.whole; st.cut = st.alpha ? trim(c) : null; for (const k in place) delete place[k]; }
  catch { return say('That file could not be opened as an image. Try a JPG or PNG.'); } finally { URL.revokeObjectURL(u); }
  say(''); build(); cutNow(me);
}
async function cutNow(me = job) { if (!needs() || !st.photo || st.cut || st.alpha || !st.useCut || st.busy) return; st.busy = true; const photo = st.photo; let ok = true; try { const m = await StudioCutout.find(photo, t => me === job && say(t)); if (me === job) { st.cut = m && trim(StudioCutout.apply(photo, m)); say(st.cut ? '' : 'No clear subject was found, so the full photo is used.'); if (!st.cut) st.useCut = false; draw(); } } catch (e) { console.error(e); ok = false; if (me === job) { say('The cut-out tool did not load, so the full photo is used.'); st.useCut = false; draw(); } } st.busy = false; if (me !== job && ok) cutNow(); }
$('add').onclick = () => $('file').click(); $('file').onchange = e => { load(e.target.files[0]); e.target.value = ''; };
$('cutStyle').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.whole = b.dataset.v === 'whole'; st.useCut = !st.whole; keep(); styleOf(); draw(); cutNow(); };
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); load([...e.dataTransfer.files].find(f => f.type.startsWith('image/'))); });
StudioPaste.button('paste', load, say);
addEventListener('paste', e => load([...e.clipboardData?.files || []].find(f => f.type.startsWith('image/'))));

// ---- Text, colour, saving ----
let wait = 0; for (const k of ['head', 'hi', 'tag']) $(k).oninput = e => { const m = mine(); if (e.target.value || k !== 'head') m[k] = e.target.value; else delete m.head; keep(); clearTimeout(wait); wait = setTimeout(draw, 120); };
$('schemes').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.scheme[st.brand] = +b.dataset.v; keep(); document.querySelectorAll('#schemes button').forEach(q => q.setAttribute('aria-pressed', q === b)); draw(); };
const blob = (c, t, q) => new Promise((y, n) => c.toBlob(b => b ? y(b) : n(new Error('empty')), t, q));
async function file(s) { if (s.fmt !== 'yt') return blob(make(s), s.fmt ? 'image/jpeg' : 'image/png', .94); for (const k of [2, 1]) { const c = make(s, k); for (const q of [.92, .86, .8]) { const b = await blob(c, 'image/jpeg', q); if (b.size <= 2e6 || (k === 1 && q === .8)) return b; } } }
async function save(list) {
  document.querySelectorAll('main button').forEach(b => b.disabled = true); say('Saving…');
  try { for (const s of list) { const b = await file(s), a = document.createElement('a'), slug = words().head.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'post'; a.href = URL.createObjectURL(b); a.download = `${st.brand}-${slug}-${s.id === 'yt' ? 'youtube' : s.id}.${b.type === 'image/png' ? 'png' : 'jpg'}`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); if (list.length > 1) await new Promise(r => setTimeout(r, 600)); } say(list.length > 1 ? `Saved ${list.length} pictures. If some are missing, allow multiple downloads and try again.` : 'Saved.'); }
  catch (e) { console.error(e); say('The download failed. Try again.'); } document.querySelectorAll('main button').forEach(b => b.disabled = false);
}
$('all').onclick = () => save(SIZES.filter(accounts));
// Opens the same text, template, colour and photo in the full editor.
async function edit(s) {
  const w = words(), store = (k, fn) => { let o = {}; try { o = JSON.parse(localStorage.getItem(k)) || {}; } catch { } fn(o); try { localStorage.setItem(k, JSON.stringify(o)); } catch { } }; let url;
  if (s.fmt) { store('studio-thumbnails', o => { o.brand = st.brand; o.fmt = s.fmt; o.tpl = pick(s); o.whole = st.whole; (o.schemes ||= {})[st.brand] = st.scheme[st.brand] || 0; o.text ||= {}; for (const k of ['head', 'hi', 'tag']) o.text[`${st.brand}::${k}`] = w[k]; }); url = `/thumbnail/?brand=${st.brand}&format=${s.fmt === 'yt' ? 'youtube' : 'reel'}`; }
  else if (st.brand === 'sportzine') return void (location.href = '/create/?' + new URLSearchParams({ headline: w.head }));
  else { const b = postKey(st.brand); store('page-templates-v1', o => { o.brand = b; const p = (o.per ||= {})[b] ||= { layout: '', scheme: 0, pos: '', size: 100, shade: 100, handle: '', text: {} }; p.layout = pick(s); p.scheme = postScheme(); p.text[p.layout] = { ...P.BRANDS[b].samples[p.layout], sub: '', ...w }; }); url = `/create/templates/?mode=${s.video ? 'video' : 'photo'}`; }
  if (st.photo) try { await StudioCutout.send(await blob(st.photo, 'image/png')); url += '&photo=1'; } catch { }
  location.href = url + (s.fmt ? '' : '#' + st.brand);
}
const frame = id => new Promise(r => { const f = $(id), go = () => f.contentWindow.kit ? f.contentWindow.kit.ready.then(() => r(f.contentWindow.kit)) : setTimeout(go, 60); go(); });
(async () => {
  say('Loading the templates…'); [P, T] = await Promise.all([frame('posts'), frame('thumbs')]); const want = new URLSearchParams(location.search).get('brand'); if (T.BRANDS[want]) st.brand = want; if (!T.BRANDS[st.brand]) st.brand = 'sportzine';
  $('brands').innerHTML = Object.entries(T.BRANDS).map(([k, b]) => `<button data-v="${k}" aria-label="${b.name}" style="background:${b.schemes[0].g}"><img src="/thumbnail/img/${b.logos[0]}.png" alt=""></button>`).join(''); $('brands').onclick = e => { const b = e.target.closest('button'); if (b) { st.brand = b.dataset.v; build(); } };
  say(''); build(); const f = await StudioCutout.take(); if (f) load(f);
})();
