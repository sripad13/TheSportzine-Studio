// Shared video export for the Create pages. Everything runs in the browser; nothing is uploaded.
const VIDEO_LIB = 'https://cdn.jsdelivr.net/npm/mediabunny@1.66.8/dist/bundles/mediabunny.min.mjs';
const canExportVideo = () => !!window.VideoEncoder;
// Opens a video file as a muted, looping-ready <video>.
async function openVideo(file) {
  const url = URL.createObjectURL(file), e = document.createElement('video'); e.muted = e.playsInline = true; e.preload = 'auto'; e.src = url;
  try {
    await new Promise((r, j) => { e.onloadeddata = r; e.onerror = j; e.load(); });
    if (!isFinite(e.duration)) { e.currentTime = 1e7; await new Promise(r => e.ondurationchange = () => isFinite(e.duration) && r()); e.currentTime = 0; }
    return { el: e, url };
  } catch (err) { URL.revokeObjectURL(url); throw err; }
}
// frame(ctx, drawTo, w, h) paints one 1080 x 1920 frame; drawTo(x, y, w, h) places the video in it.
// job.cancel() stops the export. Resolves to { blob, silent }.
async function exportVideo({ file, start, end, sound, frame, onProgress, job }) {
  const L = await import(VIDEO_LIB), input = new L.Input({ source: new L.BlobSource(file), formats: L.ALL_FORMATS }), target = new L.BufferTarget(), output = new L.Output({ format: new L.Mp4OutputFormat({ fastStart: 'in-memory' }), target });
  const codec = await L.getFirstEncodableVideoCodec(['avc', 'hevc', 'vp9', 'av1'], { width: 1080, height: 1920, bitrate: 1e7 }); if (!codec) throw Error('no encoder');
  const aac = await L.canEncodeAudio('aac').catch(() => false), c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d', { alpha: false });
  const conv = await L.Conversion.init({ input, output, showWarnings: false, trim: { start, end },
    video: { codec, bitrate: 1e7, forceTranscode: true, processedWidth: 1080, processedHeight: 1920, process: s => { frame(x, (...a) => s.draw(x, ...a), s.displayWidth, s.displayHeight); return c; } },
    audio: sound ? (aac ? { codec: 'aac', bitrate: 160000 } : {}) : { discard: true } });
  if (job.halted) throw Error('stopped'); job.conv = conv;
  if (!conv.isValid || conv.discardedTracks.some(d => d.track.type === 'video')) throw Error('unreadable');
  const silent = sound && conv.discardedTracks.some(d => d.track.type === 'audio' && d.reason !== 'discarded_by_user');
  conv.onProgress = onProgress; await conv.execute();
  return { blob: new Blob([target.buffer], { type: 'video/mp4' }), silent };
}
const newVideoJob = () => ({ halted: false, conv: null, cancel() { this.halted = true; this.conv?.cancel(); } });
const videoError = (e, job) => job.halted ? 'Export cancelled.' : e.message === 'unreadable' ? 'This browser cannot read that video format. Try an MP4 (H.264).' : 'The export did not finish. Try a shorter clip or another browser.';
