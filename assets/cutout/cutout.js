// Background removal shared by Cut-out, Thumbnail and All Sizes. Photos stay in the browser.
// find(canvas, say) -> mask canvas; apply(canvas, mask) -> cut-out canvas; edit(canvas, mask) -> corrected mask, or null if cancelled.
window.StudioCutout = (() => {
  const SIZE = 768, mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  let worker = null, n = 0, tell = null; const waiting = new Map();
  function start() {
    if (worker) return worker; worker = new Worker('/assets/cutout/worker.js?v=1', { type: 'module' });
    const fail = msg => { waiting.forEach(p => p.no(new Error(msg))); waiting.clear(); worker?.terminate(); worker = null; };
    worker.onmessage = e => { const d = e.data; if (d.step) return tell?.(d.step === 'download' ? `Getting the cut-out tool, ${Math.round(d.part * 100)}% of 46 MB. This happens once.` : 'Removing the background…'); const p = waiting.get(d.id); waiting.delete(d.id); if (!p) return; d.error ? p.no(new Error(d.error)) : p.yes(d.mask); };
    worker.onerror = e => fail(e.message || 'worker'); return worker;
  }
  async function find(cv, say) {
    tell = say; say?.('Removing the background…'); const s = mk(SIZE, SIZE), x = s.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, SIZE, SIZE); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, SIZE, SIZE);
    const id = ++n, a = await new Promise((yes, no) => { waiting.set(id, { yes, no }); start().postMessage({ id, pixels: x.getImageData(0, 0, SIZE, SIZE).data }); });
    const d = x.createImageData(SIZE, SIZE); let sum = 0; for (let i = 0; i < a.length; i++) { d.data[i * 4 + 3] = a[i]; sum += a[i]; } if (sum < 255 * a.length * .004) return null; x.putImageData(d, 0, 0);
    const m = mk(cv.width, cv.height), g = m.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, m.width, m.height); return m;
  }
  const has = () => caches.open('studio-cutout-1').then(s => s.keys()).then(k => k.length > 0).catch(() => false);
  function masked(cv, mask) { const o = mk(cv.width, cv.height), x = o.getContext('2d'); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'destination-in'; x.drawImage(mask, 0, 0); return o; }
  // Soft edges keep some of the old background's colour. Replace it with colour spread out from the solid part of the subject.
  function apply(cv, mask) {
    const o = masked(cv, mask), w = o.width, h = o.height, x = o.getContext('2d', { willReadFrequently: true }), im = x.getImageData(0, 0, w, h), d = im.data, solid = mk(w, h), sx = solid.getContext('2d'), q = new ImageData(new Uint8ClampedArray(d), w, h);
    for (let i = 3; i < d.length; i += 4) if (d[i] < 242) q.data[i] = 0; sx.putImageData(q, 0, 0);
    const spread = k => { const a = mk(w / k, h / k), g = a.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(solid, 0, 0, a.width, a.height); const b = mk(w, h), y = b.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(a, 0, 0, w, h); return y.getImageData(0, 0, w, h).data; };
    const u = Math.max(w, h) / 300, near = spread(Math.max(2, u)), far = spread(Math.max(5, u * 4));
    for (let i = 0; i < d.length; i += 4) { const a = d[i + 3]; if (!a || a >= 242) continue; const s = near[i + 3] > 12 ? near : far[i + 3] > 4 ? far : null; if (!s) continue; const t = 1 - a / 255 * .75; for (let k = 0; k < 3; k++) d[i + k] += (s[i + k] - d[i + k]) * t; }
    x.putImageData(im, 0, 0); return o;
  }
  // ---- Fix by hand: a full-screen brush ----
  function edit(cv, mask) {
    return new Promise(done => {
      const dlg = document.createElement('dialog'); dlg.className = 'co-dlg'; dlg.setAttribute('aria-label', 'Fix the cut-out');
      dlg.innerHTML = `<div class="co-view"><canvas></canvas><i class="co-dot" hidden></i></div><div class="co-bar"><div class="co-seg" role="group" aria-label="Brush"><button data-m="erase" aria-pressed="true">Erase</button><button data-m="keep" aria-pressed="false">Bring back</button></div><label>Brush size<input type="range" min="6" max="140" value="46"></label><label>Zoom<input type="range" min="1" max="6" step=".05" value="1"></label><div class="co-acts"><button data-a="undo" disabled>Undo</button><button data-a="cancel">Cancel</button><button data-a="ok" class="co-ok">Done</button></div><p>Drag to paint. Use two fingers, or hold Space and drag, to move around.</p></div>`;
      document.body.append(dlg); dlg.showModal();
      const view = dlg.querySelector('.co-view'), art = dlg.querySelector('canvas'), dot = dlg.querySelector('.co-dot'), [brush, zoom] = dlg.querySelectorAll('input'), undo = dlg.querySelector('[data-a=undo]'), x = art.getContext('2d');
      const m = mk(cv.width, cv.height), mx = m.getContext('2d'); mx.drawImage(mask, 0, 0); const cut = mk(cv.width, cv.height), cx = cut.getContext('2d'), past = [];
      let mode = 'erase', z = 1, px = 0, py = 0, fit = 1, raf = 0, last = null, space = false, hold = null; const pts = new Map(), dpr = Math.min(2, devicePixelRatio || 1);
      const tile = mk(24, 24), tx = tile.getContext('2d'); tx.fillStyle = '#d9dcd4'; tx.fillRect(0, 0, 24, 24); tx.fillStyle = '#b9beb2'; tx.fillRect(0, 0, 12, 12); tx.fillRect(12, 12, 12, 12);
      const geo = () => { const r = view.getBoundingClientRect(), k = fit * z; const mxX = Math.max(0, (cv.width * k - r.width) / 2 + 40), mxY = Math.max(0, (cv.height * k - r.height) / 2 + 40); px = Math.max(-mxX, Math.min(mxX, px)); py = Math.max(-mxY, Math.min(mxY, py)); return { r, k, x: (r.width - cv.width * k) / 2 + px, y: (r.height - cv.height * k) / 2 + py }; };
      function paint() { raf = 0; const g = geo(); cx.globalCompositeOperation = 'copy'; cx.drawImage(cv, 0, 0); cx.globalCompositeOperation = 'destination-in'; cx.drawImage(m, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, g.r.width, g.r.height); x.save(); x.translate(g.x, g.y); x.fillStyle = x.createPattern(tile, 'repeat'); x.fillRect(0, 0, cv.width * g.k, cv.height * g.k); x.scale(g.k, g.k); if (mode === 'keep') { x.globalAlpha = .28; x.drawImage(cv, 0, 0); x.globalAlpha = 1; } x.drawImage(cut, 0, 0); x.restore(); }
      const draw = () => { raf ||= requestAnimationFrame(paint); };
      function size() { const r = view.getBoundingClientRect(); art.width = r.width * dpr; art.height = r.height * dpr; fit = Math.min((r.width - 16) / cv.width, (r.height - 16) / cv.height); draw(); }
      const at = p => { const g = geo(); return [(p.x - g.r.left - g.x) / g.k, (p.y - g.r.top - g.y) / g.k, brush.value / g.k]; };
      function stroke(a, b) { mx.globalCompositeOperation = mode === 'erase' ? 'destination-out' : 'source-over'; mx.lineCap = mx.lineJoin = 'round'; mx.strokeStyle = '#000'; mx.lineWidth = a[2]; mx.shadowColor = '#000'; mx.shadowBlur = a[2] * .12; mx.beginPath(); mx.moveTo(a[0], a[1]); mx.lineTo(b[0] + .01, b[1]); mx.stroke(); mx.shadowBlur = 0; draw(); }
      const save = () => { const s = mk(m.width, m.height); s.getContext('2d').drawImage(m, 0, 0); past.push(s); if (past.length > (m.width * m.height > 3e6 ? 6 : 12)) past.shift(); undo.disabled = false; };
      const back = () => { const s = past.pop(); if (!s) return; mx.globalCompositeOperation = 'copy'; mx.drawImage(s, 0, 0); undo.disabled = !past.length; draw(); };
      const ring = e => { const b = +brush.value; dot.hidden = e.pointerType === 'touch' && !pts.size; dot.style.cssText = `width:${b}px;height:${b}px;transform:translate(${e.clientX - view.getBoundingClientRect().left - b / 2}px,${e.clientY - view.getBoundingClientRect().top - b / 2}px)`; };
      view.onpointerdown = e => { e.preventDefault(); try { view.setPointerCapture(e.pointerId); } catch { } pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pts.size === 2) { if (last?.fresh) back(); last = null; const [a, b] = [...pts.values()]; hold = { d: Math.hypot(a.x - b.x, a.y - b.y), z, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, px, py }; return; } if (space || e.button === 1) { hold = { x: e.clientX, y: e.clientY, px, py }; return; } save(); const p = at(pts.get(e.pointerId)); stroke(p, p); last = p; last.fresh = true; ring(e); };
      view.onpointermove = e => { ring(e); if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (hold) { const [a, b] = [...pts.values()], q = b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : a; if (b && hold.d) { z = Math.max(1, Math.min(6, hold.z * Math.hypot(a.x - b.x, a.y - b.y) / hold.d)); zoom.value = z; } px = hold.px * (b ? z / hold.z : 1) + q.x - hold.x; py = hold.py * (b ? z / hold.z : 1) + q.y - hold.y; draw(); return; } if (!last) return; for (const c of e.getCoalescedEvents?.() || [e]) { const p = at({ x: c.clientX, y: c.clientY }), moved = Math.hypot(p[0] - last[0], p[1] - last[1]); const fresh = last.fresh && moved * fit * z < 8; stroke(last, p); last = p; last.fresh = fresh; } };
      view.onpointerup = view.onpointercancel = e => { pts.delete(e.pointerId); if (!pts.size) { hold = last = null; if (e.pointerType === 'touch') dot.hidden = true; } };
      view.onpointerleave = () => { dot.hidden = true; };
      view.addEventListener('wheel', e => { e.preventDefault(); const r = view.getBoundingClientRect(), z1 = Math.max(1, Math.min(6, z * Math.exp(-e.deltaY / 400))), cx0 = e.clientX - r.left - r.width / 2, cy0 = e.clientY - r.top - r.height / 2; px = cx0 - (cx0 - px) * z1 / z; py = cy0 - (cy0 - py) * z1 / z; z = z1; zoom.value = z; draw(); }, { passive: false });
      zoom.oninput = () => { px *= zoom.value / z; py *= zoom.value / z; z = +zoom.value; draw(); };
      const key = e => { if (e.code === 'Space') { if (e.target.matches?.('button,input')) return; space = e.type === 'keydown'; e.preventDefault(); } else if (e.type === 'keydown' && (e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); back(); } };
      const end = v => { removeEventListener('resize', size); removeEventListener('keydown', key); removeEventListener('keyup', key); dlg.close(); dlg.remove(); done(v); };
      dlg.oncancel = e => { e.preventDefault(); end(null); }; addEventListener('resize', size); addEventListener('keydown', key); addEventListener('keyup', key);
      dlg.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m) { mode = b.dataset.m; dlg.querySelectorAll('[data-m]').forEach(q => q.setAttribute('aria-pressed', q === b)); draw(); } else if (b.dataset.a === 'undo') back(); else end(b.dataset.a === 'ok' ? m : null); };
      size();
    });
  }
  const css = document.createElement('style'); css.textContent = `.co-dlg{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#17191d;color:#f5f6f2;font:300 15px/1.4 Azetica,Arial,sans-serif}.co-dlg[open]{display:grid;grid-template-rows:minmax(0,1fr) auto}.co-view{position:relative;overflow:hidden;touch-action:none;cursor:none}.co-view canvas{position:absolute;inset:0;width:100%;height:100%}.co-dot{position:absolute;left:0;top:0;border:2px solid #fff;outline:1px solid #000;border-radius:50%;pointer-events:none;box-sizing:border-box}.co-bar{display:grid;grid-template-columns:auto minmax(110px,1fr) minmax(110px,1fr) auto;gap:10px 18px;align-items:center;padding:12px 16px max(12px,env(safe-area-inset-bottom));background:#23262c}.co-bar p{grid-column:1/-1;margin:0;font-size:14px;color:#c3c8bd}.co-bar button{font:500 15px Azetica,Arial,sans-serif;color:#f5f6f2;background:#363a42;border:0;border-radius:8px;min-height:44px;padding:8px 14px;cursor:pointer}.co-bar button:disabled{opacity:.45}.co-bar .co-ok,.co-bar [aria-pressed=true]{background:#b7d957;color:#0b0b0d;font-weight:600}.co-bar :focus-visible{outline:3px solid #fff;outline-offset:2px}.co-seg,.co-acts{display:flex;gap:6px}.co-dlg.co-dlg.co-dlg .co-bar label{display:grid;gap:2px;font-size:14px;color:#f5f6f2!important}.co-bar input{width:100%;height:30px;margin:0;accent-color:#b7d957}@media(max-width:760px){.co-bar{grid-template-columns:1fr 1fr}.co-seg,.co-acts{grid-column:1/-1}.co-seg button,.co-acts button{flex:1}}`; document.head.append(css);

  // ---- Passing a photo to another Studio page ----
  const db = () => new Promise((yes, no) => { const r = indexedDB.open('studio', 1); r.onupgradeneeded = () => r.result.createObjectStore('handoff'); r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); });
  const run = async (mode, fn) => { const d = await db(); return new Promise((yes, no) => { const t = d.transaction('handoff', mode), r = fn(t.objectStore('handoff')); t.oncomplete = () => { d.close(); yes(r?.result); }; t.onerror = () => { d.close(); no(t.error); }; }); };
  const send = blob => run('readwrite', s => s.put({ blob, at: Date.now() }, 'photo'));
  // Takes the photo that ?photo=1 promised, and clears it from the address so a reload does not bring it back.
  async function take() { if (new URLSearchParams(location.search).get('photo') !== '1') return null; const u = new URL(location.href); u.searchParams.delete('photo'); history.replaceState(null, '', u); try { const v = await run('readonly', s => s.get('photo')); run('readwrite', s => s.delete('photo')).catch(() => { }); return v && Date.now() - v.at < 6e5 ? new File([v.blob], 'photo', { type: v.blob.type }) : null; } catch { return null; } }
  return { find, apply, edit, has, send, take };
})();
