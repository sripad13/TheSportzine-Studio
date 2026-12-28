// Finds the subject of a photo. Runs off the page so the page stays usable. Model: IS-Net general use, see README.
import * as ort from 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort.wasm.bundle.min.mjs';
ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const SIZE = 768, STORE = 'studio-cutout-1', URL_ = new URL('isnet.onnx', import.meta.url).href;
async function model() {
  const store = await caches.open(STORE).catch(() => null), hit = await store?.match(URL_); if (hit) return hit.arrayBuffer();
  const r = await fetch(URL_); if (!r.ok) throw new Error('model ' + r.status);
  const total = +r.headers.get('content-length') || 45.6e6, parts = [], reader = r.body.getReader(); let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; postMessage({ step: 'download', part: Math.min(1, got / total) }); }
  const blob = new Blob(parts); await store?.put(URL_, new Response(blob)).catch(() => { }); return blob.arrayBuffer();
}
let session = null;
onmessage = async e => {
  const { id, pixels } = e.data;
  try {
    session ??= model().then(m => { postMessage({ step: 'start' }); return ort.InferenceSession.create(m, { executionProviders: ['wasm'], graphOptimizationLevel: 'all', extra: { session: { disable_quant_qdq: '1' } } }); }).catch(x => { session = null; throw x; });
    const s = await session, n = SIZE * SIZE, x = new Float32Array(3 * n); postMessage({ step: 'work' });
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) x[i + k * n] = pixels[i * 4 + k] / 255 - .5;
    const out = Object.values(await s.run({ input_image: new ort.Tensor('float32', x, [1, 3, SIZE, SIZE]) }))[0].data, a = new Uint8ClampedArray(n);
    // Push nearly clear and nearly solid areas all the way, so no haze is left behind.
    for (let i = 0; i < n; i++) a[i] = 255 * Math.max(0, Math.min(1, (out[i] - .06) / .86));
    postMessage({ id, mask: a }, [a.buffer]);
  } catch (err) { postMessage({ id, error: String(err?.message || err) }); }
};
