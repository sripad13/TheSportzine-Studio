// Viral templates. To add one: push it to TEMPLATES and give it sample text in VIRAL_SAMPLES.
// slots: photos. cut: photos are cut out. badges(): names that can have a crest. caps: 1 for capitals, 0 for as typed, left out for the channel's own.
const list = id => V(id).split('|').map(t => t.trim()).filter(Boolean);
TEMPLATES.push(
  { id: 'stand', name: 'Standing on badges', slots: 3, cut: 1, caps: 1, above: 1, fields: ['head', 'hi', 'labels'], pos: 'br', badges: val => val('labels').split('|').map(t => t.trim()).filter(Boolean).slice(0, 3),
    count: val => Math.max(1, Math.min(3, val('labels').split('|').filter(t => t.trim()).length)), draw() {
    studio(W / 2, H * .5); const n = TPL.count(V), names = list('labels'), f = fit(V('head'), Z.r - Z.l, YT ? 190 : 330, { hi: V('hi'), lines: YT ? 1 : 2, max: 420 }), y = Z.t; put(f, W / 2, y, 'center', { ink: sheen(y, f.h, P.ink) });
    const top = y + f.h + (YT ? 4 : 26), tall = S.fmt === 'story', bot = LOGO?.bottom ? LOGO.y - (YT ? 14 : 44) : H - 30;
    // Side by side when wide. Upright sizes put two at the back and one in front.
    const spot = YT || n < 3 ? Array.from({ length: n }, (_, i) => { const w = Math.min(W / n * .92, YT ? 590 : 500), cx = YT ? W * (i + .5) / n : n === 1 ? W / 2 : W * (.255 + .49 * i), cy = bot - w * .34; return { i, cx, cy, w, h: cy + w * .07 - top, m: W / n * (YT ? 1 : 1.05) }; })
      : [[0, .25, 1], [2, .75, 1], [1, .5, 0]].map(([i, u, back]) => { const w = back ? (tall ? 470 : 440) : tall ? 640 : 520, cy = back ? top + (bot - top) * .5 : bot - w * .34; return { i, cx: W * u, cy, w, h: back ? cy + w * .07 - top : (bot - top) * .56, m: back ? (tall ? 510 : 480) : tall ? 680 : 560 }; });
    for (const q of spot) { plinth(names[q.i], q.cx, q.cy, q.w); stander(q.i, q.cx, q.cy + q.w * .07, q.h, q.m); }
  } },
  { id: 'papers', name: 'In the papers', slots: 1, cut: 1, caps: 0, fields: ['head', 'word', 'rows', 'name'], pos: 'bl', badges: val => [val('name').trim()].filter(Boolean), draw() {
    studio(); const whole = uncut(0), f = fit(V('head'), YT ? W * .66 : Z.r - Z.l, YT ? 270 : 360, { lines: YT ? 1 : 2, max: 460 }), y = Z.t;
    // A whole photo starts behind the lower half of the words and fades in, so the face stays clear of them.
    if (whole) { const t = y + f.h * .45; layer(() => { photo(0, 0, t, W, H - t, { fy: .02 }); c.globalCompositeOperation = 'destination-in'; c.fillStyle = grad(0, t, 0, t + f.h * .9, [[0, 'rgba(0,0,0,0)'], [1, '#000']]); c.fillRect(0, 0, W, H); }); }
    const rows = V('rows').split('\n').map(t => t.trim()).filter(Boolean), masts = list('word'), page = i => newspaper(masts[i % masts.length] || 'The Daily', rows[i % rows.length] || V('head'), V('name').trim(), i + 1);
    const U = (x, y) => [x * W, y * H], go = l => l.forEach(([i, x, y, w, r, s, far]) => flying(page(i), ...U(x, y), w, r, s, far));
    go(YT ? [[1, .275, .3, 92, .4, .2, 2.4], [0, .345, .735, 120, .25, .2, 2], [2, .715, .56, 150, .42, .16, 1.6], [3, .775, .25, 80, .5, .2, 2.6], [2, .02, .2, 300, .36, .12, .5], [1, .99, .2, 320, .42, .1, .5]] : [[1, .1, .34, 120, .4, .2, 2], [3, .93, .3, 100, -.35, .2, 2.4], [0, .84, .44, 150, .35, .16, 1.5], [2, .04, .5, 210, .3, .12, .8]]);
    put(f, W / 2, y, 'center', { ink: sheen(y, f.h, P.a) });
    // The head comes up in front of the words.
    if (!whole) { const up = y + f.h * (f.ls.length > 1 ? .8 : .5), h = H + 6 - up; hero(0, { cx: W / 2, bottom: H + 6, h, maxW: YT ? W * .6 : S.fmt === 'story' ? W * 1.5 : W * 1.3, zone: { x: 0, y: 0, w: W, h: H }, fade: 'both' }); }
    go(YT ? [[0, .155, .585, 480, -.28, .06], [1, .875, .6, 500, .2, .08], [2, .045, 1.02, 430, .32, .1, .35], [3, .9, 1.13, 520, -.24, .08, .35]] : S.fmt === 'post' ? [[0, .15, .735, 390, -.26, .06], [1, .87, .81, 400, .2, .08], [2, .1, 1.05, 380, .3, .1, .35]] : [[0, .15, .69, 410, -.26, .06], [1, .87, .76, 420, .2, .08], [2, .1, .98, 400, .3, .1, .35], [3, .94, 1.0, 380, -.24, .08, .35]]);
    const v = c.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .45, W / 2, H * .45, Math.max(W, H) * .72); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H); grain(); logoPatch();
  } }
);
const VFIELD = { head: ['Headline', 2], hi: ['Words to highlight (separate phrases with commas)', 1], labels: ['Clubs or teams, left to right (separate with |)', 1], word: ['Newspaper names (separate with |)', 1], rows: ['Newspaper headlines, one per line', 4], name: ['Club on the newspapers (leave empty for none)', 1] };
// Sample copy, in the order of each template's fields. Placeholder people only.
const VIRAL_SAMPLES = {
  sportzine: { stand: ['Who will win it?', '', 'Real Madrid | Barcelona | PSG'], papers: ['it’s over.', 'The Daily Sport | Football Today', 'Future in doubt\nIs this the end?\nTalks break down\nFans left waiting', 'Arsenal'] },
  footballores: { stand: ['Who goes through?', '', 'Liverpool | Inter Milan | Bayern Munich'], papers: ['found him.', 'Tactics Today | The Football Post', 'The role nobody saw\nNew number ten?\nThe gap is filled\nCoach changes shape', 'Manchester City'] },
  cricketores: { stand: ['Who bats first?', '', 'Team A | Team B | Team C'], papers: ['dropped.', 'The Cricket Post | Wicket Weekly', 'Left out of the squad\nSelectors stay silent\nOne last chance?\nFans want answers', ''] },
  goszips: { stand: ['Who wore it best?', '', 'Look A | Look B | Look C'], papers: ['it’s true.', 'The Daily Gossip | Star Weekly', 'They were seen together\nFriends confirm it\nThe ring is back\nNo comment', ''] },
  racing: { stand: ['Who takes the title?', '', 'Team A | Team B | Team C'], papers: ['he’s out.', 'The Paddock Post | Race Weekly', 'Seat in doubt\nTeam stays silent\nWho replaces him?\nContract torn up', ''] },
  explayined: { stand: ['Which one is right?', '', 'A | B | C'], papers: ['it’s wrong.', 'The Daily Fact | Science Post', 'Everything you learned\nThe study, explained\nWhy it matters\nExperts disagree', ''] },
  crimes: { stand: ['Who did it?', '', 'A | B | C'], papers: ['he knew.', 'The Evening Post | City Chronicle', 'Police have no leads\nWitness changes story\nCase reopened\nTown in shock', ''] },
  detoxic: { stand: ['Which one are you?', '', 'Calm | Busy | Tired'], papers: ['slow down.', 'The Quiet Times | Rest Weekly', 'You are allowed to stop\nSleep wins again\nPhones left at home\nNothing happened today', ''] },
  weird: { stand: ['Which one is real?', '', 'A | B | C'], papers: ['it’s a goose.', 'The Weird Times | Odd Weekly', 'Goose wins election\nMan weds shed\nCheese stolen again\nNobody knows why', ''] },
  flickotes: { stand: ['Who should play him?', '', 'A | B | C'], papers: ['it’s back.', 'The Film Post | Reel Weekly', 'The sequel is real\nFirst cast reunites\nDirector returns\nFans cannot wait', ''] }
};
const vsample = (b, tpl, id) => VIRAL_SAMPLES[b][tpl][TEMPLATES.find(t => t.id === tpl).fields.indexOf(id)] ?? '';
