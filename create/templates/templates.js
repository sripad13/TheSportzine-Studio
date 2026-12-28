// Templates for the account pages. Five more accounts are in accounts.js. Every layout is an overlay with a transparent area; the photo or video frame is painted underneath.
// Canvas: 1080 x 1440 for photos, 1080 x 1920 for videos.
const W = 1080;
// Content edges. Photos use the full width. Videos stop short of the like/comment icons on the right,
// and end above the username and caption at the bottom (see setEdges).
let M = 72, RX = 1008, CX = 540;
const FX = 1008; // right edge for pictures and shapes, which may sit under the icons
const SAFE = { top: 250, bottom: 420, right: 150 };
function setEdges(brand, video) { M = 72; RX = FX; if (video) { RX = W - SAFE.right; if (brand === 'flikotes') M = SAFE.right; } CX = (M + RX) / 2; }
const F = {
  gothic: s => `400 ${s}px "League Gothic", Impact, sans-serif`,
  inter: (s, w = 600) => `${w} ${s}px Inter, Arial, sans-serif`,
  type: s => `700 ${s}px "Courier Prime", "Courier New", monospace`,
  sora: (s, w = 800) => `${w} ${s}px Sora, Arial, sans-serif`,
  block: s => `400 ${s}px "Archivo Black", Impact, sans-serif`,
  pixel: s => `400 ${Math.round(s * .72)}px "Press Start 2P", monospace`,
  anton: s => `400 ${s}px Anton, Impact, sans-serif`,
  serif: s => `italic 700 ${s}px "Playfair Display", Georgia, serif`
};
const BRANDS = {
  sportzine: {
    name: 'The Sportzine', logo: 'img/sportzine.png', logo2: 'img/sportzine-icon.png', logoW: 188, logoAt: 'bottom', logoX: 'left', order: ['headline', 'breaking', 'frame', 'quote', 'post', 'number', 'versus', 'list', 'timeline', 'poll', 'score', 'deal', 'lineup', 'carousel', 'clean'],
    schemes: ['Midnight #0c0a11', 'Navy #0b1f3a', 'Crimson #4a0a14'].map(q => ({ name: q.split(' ')[0], ground: q.split(' ')[1], ink: '#ffffff', muted: 'rgba(226,230,240,.8)', a: '#ffeb00', av: '#ffeb00', on: '#0c0a11', dark: '#0c0a11', line: 'rgba(255,255,255,.12)' })),
    samples: {
      score: { tag: 'FT', name: 'Home team', nameB: 'Away team', stat: '3-1', sub: "Player 12', 61', Player 78' | Player 44'" },
      deal: { tag: 'DONE DEAL', name: 'Player name', sub: 'Old club | New club', rows: 'Fee | 45M\nContract | 5 years\nShirt | No. 10' },
      lineup: { head: 'Starting XI', hi: '', stat: '4-3-3', sub: 'Home team v Away team', rows: '1 | Keeper\n3 | Left back\n5 | Centre back\n4 | Centre back\n2 | Right back\n8 | Midfielder\n6 | Midfielder\n10 | Playmaker\n11 | Winger\n9 | Striker\n7 | Winger' },
      carousel: { head: 'Five stats that explain the title race', hi: 'title race', rows: 'One home defeat all season | Thirteen home games, eleven wins, and only one side has left with all three points.\nThe late goals | Nine points have come from goals after the 80th minute.\nA settled back four | The same defence has started ten games in a row.' },
      clean: {},
      headline: { tag: 'TRANSFER NEWS', head: 'Striker set to sign new deal at the club', hi: 'new deal', sub: 'Supporting line with the key detail' },
      frame: { tag: 'PLAYER FEATURE', head: 'The season that changed everything', hi: 'changed everything', sub: 'Player name, club' },
      quote: { head: 'We showed tonight what this team is made of', hi: 'this team', name: 'Club captain', sub: 'After the derby win' },
      number: { stat: '12', head: 'Games unbeaten in all competitions', hi: 'unbeaten', sub: 'Six wins, six draws' },
      list: { head: 'Most goals this season', hi: 'goals', rows: 'Player one | 15\nPlayer two | 10\nPlayer three | 9\nPlayer four | 8\nPlayer five | 7' },
      breaking: { tag: 'BREAKING', head: 'Manager leaves club after three seasons', hi: 'leaves club', sub: 'Club statement expected today' },
      versus: { tag: 'HEAD TO HEAD', name: 'Home team', nameB: 'Away team', rows: 'Wins | 7 | 5\nGoals | 21 | 18\nClean sheets | 6 | 4\nPoints | 24 | 19' },
      timeline: { head: 'How the match was won', hi: 'won', rows: "12' | Early header opens the scoring\n38' | Penalty saved\n61' | Equaliser from the edge of the box\n90+3' | Late winner in stoppage time" },
      post: { name: 'Player name', sub: '@handle', head: 'What a night. Thank you for the support, on to the next one.' },
      poll: { tag: 'FAN POLL', head: 'Who was your player of the match?', hi: 'player of the match', rows: 'Goalkeeper\nCentre back\nMidfielder\nStriker' }
    }
  },
  detoxic: {
    name: 'Detoxic', logo: 'img/d.png', logoW: 66, logoAt: 'top', logoX: 'left', order: ['headline', 'breaking', 'frame', 'quote', 'post', 'number', 'points', 'list', 'timeline', 'poll', 'split', 'statement', 'carousel', 'clean'],
    schemes: [
      { name: 'Night', ground: '#020517', ink: '#ffffff', muted: 'rgba(222,220,255,.78)', g: ['#4a86ff', '#8f4dff', '#ff4df0'], line: 'rgba(255,255,255,.14)' },
      { name: 'Violet', ground: '#3a08c9', ink: '#ffffff', muted: 'rgba(240,232,255,.86)', g: ['#8ec5ff', '#e3b5ff', '#ff9bf5'], line: 'rgba(255,255,255,.22)' },
      { name: 'White', ground: '#ffffff', ink: '#0a0b2e', muted: 'rgba(10,11,46,.7)', g: ['#2f62ff', '#6a0bff', '#d312d8'], line: 'rgba(10,11,46,.14)' }
    ],
    samples: {
      split: { tag: 'Before | After', head: 'Thirty nights without a phone in bed', hi: 'without a phone', sub: 'What actually changed', sx: '50', sy: '30' },
      statement: { head: 'Rest is a skill', sub: 'Treat it like one.' },
      carousel: { head: 'Five small habits for a calmer morning', hi: 'calmer morning', rows: 'Leave the phone in another room | If the first thing you reach for is water, the whole hour goes differently.\nOpen a window | Fresh air and daylight tell your body the day has started.\nWrite one line | One thing you want from today. Nothing longer.' },
      clean: {},
      headline: { tag: 'JUST IN', head: 'The story everyone is talking about goes right here', hi: 'everyone is talking', sub: 'One supporting line with the key detail' },
      frame: { tag: 'EXPLAINED', head: 'What changed this week, in one post', hi: 'this week', sub: 'Swipe for the full breakdown' },
      quote: { head: 'We are only at the start of what this can become', hi: 'only at the start', name: 'Speaker name', sub: 'Role or company' },
      number: { stat: '+48%', head: 'Growth in a single year', hi: '', sub: 'Source and date go here' },
      list: { head: 'Top five this month', hi: 'five', rows: 'First name | 92\nSecond name | 81\nThird name | 67\nFourth name | 54\nFifth name | 40' },
      breaking: { tag: 'BREAKING', head: 'A big announcement in one clear headline', hi: '', sub: 'What we know so far' },
      points: { tag: 'KEY POINTS', head: 'Three things to know', hi: 'Three things', rows: 'First point | One short line that explains it\nSecond point | One short line that explains it\nThird point | One short line that explains it' },
      timeline: { head: 'How we got here', hi: 'here', rows: '2020 | The first version launches\n2022 | A million people sign up\n2024 | The big redesign\n2026 | What happens next' },
      post: { name: 'Account name', sub: '@handle', head: 'The post or comment everyone is sharing goes in this card.' },
      poll: { tag: 'YOUR CALL', head: 'Would you use this every day?', hi: 'every day', rows: 'Yes, already do\nMaybe later\nNo chance' }
    }
  },
  weird: {
    name: 'Weird News', logo: 'img/weird.png', logoW: 165, logoAt: 'top', logoX: 'left', order: ['headline', 'breaking', 'frame', 'quote', 'post', 'number', 'meter', 'list', 'timeline', 'poll', 'paper', 'cctv', 'carousel', 'clean'],
    schemes: [
      { name: 'Pink', ground: '#fb0483', ink: '#ffffff', a: '#ffdb00', on: '#000000', ray: '#ffdb00' },
      { name: 'Yellow', ground: '#ffdb00', ink: '#000000', a: '#fb0483', on: '#ffffff', ray: '#fb0483' },
      { name: 'Black', ground: '#0a0a0a', ink: '#ffffff', a: '#ffdb00', on: '#000000', ray: '#fb0483' }
    ],
    samples: {
      paper: { tag: 'The Weird Times', head: 'Goat elected mayor, eats speech', name: 'Landslide win', sub: 'Mayor Gary greets voters shortly before lunch.', rows: 'A goat named Gary swept to power last night with every vote but one. His rival, a scarecrow, has asked for a recount. Gary marked the moment by eating his own acceptance speech, the microphone cover and part of a chair. Supporters called it his clearest policy yet.\nWeather: suspicious | Light confusion in the morning, with a strong chance of geese.\nLost: one hat | Last seen near the mayor. Owner is not hopeful.' },
      cctv: { tag: 'WHO IS THAT?', head: 'Goat returns to same house every night', hi: 'every night', sub: 'CAM 04 BACK DOOR', name: '24-12-2026 03:14:07', sx: '72', sy: '50', ss: '50' },
      carousel: { head: 'Five animals with real jobs', hi: 'real jobs', rows: 'Goats that mow the lawn | Some towns rent whole herds to clear steep banks. They work for snacks.\nThe station cat | Wears a hat. Greets commuters. Does not sell tickets.\nDucks on slug duty | They march through the vineyard every morning and eat the problem.' },
      clean: {},
      headline: { tag: 'WAIT, WHAT?', head: 'Goat elected mayor of small town, again', hi: 'again', sub: '' },
      frame: { tag: 'TRUE STORY', head: 'Man returns library book 63 years late', hi: '63 years late', sub: 'The fine was waived' },
      quote: { head: 'I only went out to buy milk', hi: 'milk', name: 'Man with 14 llamas', sub: '' },
      number: { stat: '412', head: 'Rubber ducks found in one garden pond', hi: 'one garden pond', sub: '' },
      list: { head: '5 weirdest things this week', hi: 'weirdest', rows: 'Goat wins election\nCheese rolls down motorway\nTown bans the letter Q\nParrot orders pizza\nStatue gets parking ticket' },
      breaking: { tag: 'WEIRD ALERT', head: 'Town wakes up to 300 garden gnomes', hi: '300 garden gnomes', sub: '' },
      meter: { tag: 'WEIRD-O-METER', stat: '9.5', head: 'Man marries his own garden shed', hi: 'garden shed' },
      timeline: { head: 'How did this happen?', hi: 'this', rows: '9 am | Man buys one duck\n11 am | Duck invites friends\n2 pm | Pond is full\n5 pm | Police direct duck traffic' },
      post: { name: 'comment.exe', sub: 'Neighbour, 54', head: 'I thought it was a sheep. It was not a sheep.' },
      poll: { tag: 'YOU DECIDE', head: 'Is this real or did we make it up?', hi: 'real', rows: 'Totally real\nMade up\nI saw it happen' }
    }
  },
  flikotes: { // the original spelling stays as the internal name, so saved settings and old links keep working
    name: 'Flickotes', logo: 'img/flickotes.png', logoW: 165, logoAt: 'bottom', logoX: 'center', order: ['quote', 'post', 'headline', 'breaking', 'frame', 'number', 'versus', 'list', 'timeline', 'poll', 'poster', 'stills', 'carousel', 'clean'],
    schemes: [
      { name: 'Red', ground: '#4d1114', edge: '#050000', ink: '#fff6e2', muted: 'rgba(255,238,206,.8)', shade: '16,2,3' },
      { name: 'Black', ground: '#1b1715', edge: '#000000', ink: '#fff6e2', muted: 'rgba(255,238,206,.76)', shade: '0,0,0' },
      { name: 'Velvet', ground: '#8d1a1e', edge: '#3b0709', ink: '#fff6e2', muted: 'rgba(255,238,206,.86)', shade: '46,4,7' }
    ],
    samples: {
      poster: { tag: 'Some endings ask to be watched twice', head: 'The last rewind', rows: 'a film by DIRECTOR NAME   starring ACTOR ONE   ACTOR TWO   ACTOR THREE\nmusic by COMPOSER NAME   written by WRITER NAME   produced by PRODUCER NAME', sub: 'In cinemas Friday' },
      stills: { name: 'Film title', stat: '2026', head: 'You said this street was empty.', sub: 'It was, until I got here.', tag: 'Tag someone who would say this', sx: '50', sy: '35', ss: '25' },
      carousel: { head: 'Five endings we still argue about', hi: 'still argue about', rows: 'The one with the spinning top | It wobbles. It might fall. The film cuts to black, and the arguing starts.\nThe one on the beach | He walks away. We never find out if anyone followed.\nThe one with the letter | She reads it, smiles, and burns it. We never see a word.' },
      clean: {},
      quote: { head: 'Every ending is just a scene we have not finished', hi: 'a scene', name: 'Character name', sub: 'Film title (2026)' },
      headline: { tag: 'NOW STREAMING', head: 'The film everyone will be quoting this weekend', hi: 'everyone will be quoting', sub: 'Release date and platform' },
      frame: { tag: 'SCENE OF THE DAY', head: 'The scene that stole the whole film', hi: 'stole', sub: 'Film title (2026)' },
      number: { stat: '8.7', head: 'Film title goes here', hi: '', sub: 'One line on why it earned the score' },
      list: { head: 'Five films to watch tonight', hi: 'tonight', rows: 'First film | 2026\nSecond film | 2019\nThird film | 2011\nFourth film | 2004\nFifth film | 1998' },
      breaking: { tag: 'ADMIT ONE', head: 'The sequel finally has a release date', hi: 'release date', sub: 'In cinemas soon' },
      versus: { tag: 'FILM FACE-OFF', name: 'First film', nameB: 'Second film', rows: 'Story | 9 | 8\nActing | 8 | 9\nMusic | 10 | 7\nRewatch | 9 | 6' },
      timeline: { head: 'The story of a classic', hi: 'classic', rows: '1994 | The script is turned down\n1996 | Filming begins\n1998 | Opening night\n2026 | Back in cinemas' },
      post: { sub: 'INT. DINER - NIGHT', name: 'CHARACTER', head: 'You came all this way to order the same coffee?' },
      poll: { tag: 'PICK ONE', head: 'Which ending was better?', hi: 'better', rows: 'The original\nThe remake\nThe director\'s cut' }
    }
  }
};
const LAYOUTS = {
  headline: { name: 'Headline', fields: ['tag', 'head', 'hi', 'sub'] },
  frame: { name: 'Framed', fields: ['tag', 'head', 'hi', 'sub'] },
  quote: { name: 'Quote', fields: ['head', 'hi', 'name', 'sub'] },
  number: { name: 'Big number', fields: ['stat', 'head', 'hi', 'sub'] },
  list: { name: 'List', fields: ['head', 'hi', 'rows'] },
  breaking: { name: 'Breaking', fields: ['tag', 'head', 'hi', 'sub'] },
  versus: { name: 'Versus', fields: ['tag', 'name', 'nameB', 'rows'], labels: { name: 'Left side', rows: 'Rows: label | left | right' } },
  points: { name: 'Key points', fields: ['tag', 'head', 'hi', 'rows'], labels: { rows: 'Points, one per line: title | detail (up to 4)' } },
  meter: { name: 'Meter', fields: ['tag', 'stat', 'head', 'hi'], labels: { stat: 'Score out of 10' } },
  timeline: { name: 'Timeline', fields: ['head', 'hi', 'rows'], labels: { rows: 'Steps, one per line: when | what' } },
  post: { name: 'Social post', fields: ['name', 'sub', 'head'], labels: { name: 'Account name', sub: 'Handle', head: 'Post text' } },
  clean: { name: 'Clean frame', fields: [] },
  carousel: { name: 'Carousel', photoOnly: true, pos: 'tr', fields: ['head', 'hi', 'rows'], labels: { head: 'Cover headline', rows: 'Slides, one per line: title | text (up to 9)' } },
  score: { name: 'Full-time score', pos: 'tl', fields: ['name', 'nameB', 'stat', 'tag', 'sub'], labels: { name: 'Home team', nameB: 'Away team', stat: 'Score, such as 3-1', tag: 'Badge, such as FT or HT', sub: 'Scorers: home | away' } },
  deal: { name: 'Done deal', fields: ['name', 'sub', 'tag', 'rows'], labels: { name: 'Player name', sub: 'Old club | new club', tag: 'Stamp', rows: 'Details, one per line: label | value (up to 3)' } },
  lineup: { name: 'Starting XI', fields: ['head', 'hi', 'stat', 'sub', 'rows'], labels: { head: 'Title', stat: 'Formation, such as 4-3-3', sub: 'Match', rows: 'Players: number | name. Keeper first, then each line from the back, left to right' } },
  split: { name: 'Before and after', fields: ['tag', 'head', 'hi', 'sub', 'sx', 'sy'], photo2: 'Before photo', labels: { tag: 'Labels: before | after', sx: 'Before photo: left to right', sy: 'Before photo: up and down' } },
  statement: { name: 'Bold statement', noGlow: true, fields: ['head', 'sub'], labels: { head: 'Statement, 2 to 6 words. Press Enter to choose the line breaks' } },
  paper: { name: 'Newspaper', pos: 'br', fields: ['tag', 'head', 'name', 'sub', 'rows'], labels: { tag: 'Newspaper name', name: 'Side headline', sub: 'Photo caption', rows: 'Story on the first line, then up to 2 small ads: title | text' } },
  cctv: { name: 'CCTV', noGlow: true, fields: ['tag', 'head', 'hi', 'sub', 'name', 'sx', 'sy', 'ss'], labels: { tag: 'Label beside the circle', sub: 'Camera name', name: 'Date and time', sx: 'Circle: left to right', sy: 'Circle: up and down', ss: 'Circle size' } },
  poster: { name: 'Movie poster', fields: ['tag', 'head', 'rows', 'sub'], labels: { tag: 'Tagline', head: 'Film title', rows: 'Credits, up to 3 lines', sub: 'Release line' } },
  stills: { name: 'Subtitle stills', fields: ['head', 'sub', 'name', 'stat', 'tag', 'sx', 'sy', 'ss'], labels: { head: 'First subtitle', sub: 'Second subtitle', name: 'Film title', stat: 'Year', tag: 'Line under the frames', sx: 'Close-up: left to right', sy: 'Close-up: up and down', ss: 'Close-up zoom' } },
  poll: { name: 'Poll', fields: ['tag', 'head', 'hi', 'rows'], labels: { head: 'Question', rows: 'Answers, one per line (up to 4)' } }
};
// Clean frame: where the logo starts out for each account.
const CORNER = { sportzine: 'bl', detoxic: 'tl', weird: 'tl', flikotes: 'br' };
const NAMES = {
  sportzine: { frame: 'Shield', versus: 'Head to head', timeline: 'Match timeline', poll: 'Fan poll' }, detoxic: { breaking: 'Colour block' },
  weird: { number: 'Weird fact', meter: 'Weird-o-meter', breaking: 'Weird alert', post: 'Pop-up' }, flikotes: { quote: 'Movie quote', number: 'Rating', frame: 'Film strip', breaking: 'Ticket', post: 'Script page', versus: 'Face-off' }
};
const layoutName = (b, l) => NAMES[b][l] || LAYOUTS[l].name;

// ---- text ----
function toWords(text, hi) {
  const up = text.toUpperCase(), marks = [];
  for (const p of (hi || '').toUpperCase().split(',').map(s => s.trim()).filter(Boolean)) {
    for (let i = up.indexOf(p); i >= 0; i = up.indexOf(p, i + p.length)) {
      const edge = k => k < 0 || k >= up.length || !/[\p{L}\p{N}]/u.test(up[k]);
      if (edge(i - 1) && edge(i + p.length)) marks.push([i, i + p.length]);
    }
  }
  return [...text.matchAll(/\n|[^\s]+/g)].map(m => m[0] === '\n' ? { br: true } : { t: m[0], hi: marks.some(([a, b]) => m.index < b && m.index + m[0].length > a) });
}
function wrap(c, words, w) {
  const out = []; let line = [], str = '';
  for (const o of words) {
    if (o.br) { if (line.length) out.push(line); line = []; str = ''; continue; }
    const t = str ? str + ' ' + o.t : o.t;
    if (line.length && c.measureText(t).width > w) { out.push(line); line = [o]; str = o.t; } else { line.push(o); str = t; }
  }
  if (line.length) out.push(line);
  return out;
}
// Largest size that fits the given width, height and line count.
function fit(c, text, hi, o) {
  const words = toWords(text.trim(), hi); let s = o.start, lines;
  for (; ; s -= 2) {
    c.font = o.font(s); lines = wrap(c, words, o.w);
    const ok = lines.length <= (o.max || 9) && lines.length * s * o.lh <= o.h && lines.every(l => c.measureText(l.map(x => x.t).join(' ')).width <= o.w);
    if (ok || s <= (o.min || 26)) break;
  }
  return { s, lines, font: o.font(s), lh: s * o.lh, height: lines.length * s * o.lh };
}
// o.hi: colour or function(x, w, y, size); o.box: background colour behind highlighted words, with o.boxInk.
function drawFit(c, f, x, y, align, o) {
  c.font = f.font; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const sp = c.measureText(' ').width, cap = c.measureText('H').actualBoundingBoxAscent;
  f.lines.forEach((l, i) => {
    const runs = [];
    for (const wd of l) { const r = runs.at(-1); if (r && r.hi === wd.hi) r.t += ' ' + wd.t; else runs.push({ ...wd }); }
    runs.forEach(r => r.w = c.measureText(r.t).width);
    const total = runs.reduce((a, r) => a + r.w, 0) + sp * (runs.length - 1), mid = y + i * f.lh + f.lh / 2, base = mid + cap / 2;
    let cx = align === 'left' ? x : align === 'right' ? x - total : x - total / 2;
    for (const r of runs) {
      if (r.hi && o.box) { c.fillStyle = o.box; const p = f.s * (o.pad ?? .12); if (o.round) { c.beginPath(); c.roundRect(cx - p, mid - f.lh * .5 + 2, r.w + 2 * p, f.lh - 4, f.s * o.round); c.fill(); } else c.fillRect(cx - p, mid - f.lh * .5 + 2, r.w + 2 * p, f.lh - 4); }
      c.fillStyle = r.hi ? (o.box ? o.boxInk : typeof o.hi === 'function' ? o.hi(cx, r.w, base - cap, f.s) : o.hi) : (typeof o.ink === 'function' ? o.ink(cx, r.w, base - cap, f.s) : o.ink);
      c.fillText(r.t, cx, base); cx += r.w + sp;
    }
  });
}
function line(c, text, x, midY, font, colour, align = 'left', maxW = (RX - M), spacing = 0) {
  if (!text) return 0;
  c.save(); c.font = font; try { c.letterSpacing = spacing + 'px'; } catch { }
  const w = c.measureText(text).width, k = Math.min(1, maxW / w), cap = c.measureText('H').actualBoundingBoxAscent;
  c.translate(x, midY); c.scale(k, k); c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillStyle = colour; c.fillText(text, 0, cap / 2); c.restore();
  return w * k;
}
const rowsOf = (t, n = 5) => (t || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r[0]).slice(0, n);
const punch = (c, path) => { c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.fill(path); c.restore(); };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };
let PLAIN = false; // true leaves out the gradients behind the logo: its corner glow and the fade across the top
const vfade = (c, H, y0, y1, stops) => { if (PLAIN && y0 === 0 && y1 < H * .6) return; const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, k]) => g.addColorStop(o, k)); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
const xOf = a => a === 'left' ? M : a === 'right' ? RX : CX;

// Logos and icons sit a small gap from the edge of the post or video, outside the safe area on purpose. Text stays inside it.
const EDGE = 20;
const logoEdge = (s, o = EDGE) => ({ l: o, r: W - o, c: W / 2, t: o, b: s.H - o });
function drawLogo(c, s) {
  if (s.free) return { top: s.b, bottom: s.t - 30 }; // drawn later by drawOverlay
  const b = BRANDS[s.brand], im = s.logo; const e = logoEdge(s); let y = b.logoAt === 'top' ? e.t : s.b, h = 0;
  if (im) {
    const w = b.logoW * s.logoScale, x = s.logoX === 'left' ? e.l : s.logoX === 'right' ? e.r - w : e.c - w / 2;
    h = w * im.height / im.width; if (b.logoAt !== 'top') y = s.b - h; c.drawImage(im, x, b.logoAt === 'top' ? e.t : e.b - h, w, h);
  }
  if (s.logo2) { const z = 58 * s.iconScale, zh = z * s.logo2.height / s.logo2.width; c.drawImage(s.logo2, e.r - z, e.t, z, zh); return { top: y, bottom: s.t + zh }; }
  return { top: y, bottom: (b.logoAt === 'top' ? s.t : y) + h }; // text keeps its own place, whichever edge the logo is on
}
// Handle: small line at the foot. Returns the y above which content may sit.
function foot(c, s, colour, font) {
  if (!s.f.handle) return s.b;
  line(c, s.f.handle, CX, s.b - 16, font, colour, 'center'); return s.b - 60;
}

// ---- D ----
const dGrad = p => (x, w) => { const g = CTX.createLinearGradient(x, 0, x + Math.max(w, 1), 0); p.g.forEach((k, i) => g.addColorStop(i / 2, k)); return g; };
let CTX;
function dShape(x, y, w, h) { const r = Math.min(h / 2, w * .62), p = new Path2D(); p.moveTo(x, y); p.lineTo(x + w - r, y); p.ellipse(x + w - r, y + h / 2, r, h / 2, 0, -Math.PI / 2, Math.PI / 2); p.lineTo(x, y + h); p.closePath(); return p; }
// The rising line from the logo, scaled to a box.
function spike(x, y, w, h) {
  const q = (a, b) => [x + (a - 294) / 676 * w, y + (b - 280) / 679 * h], p = new Path2D();
  p.moveTo(...q(294, 959)); p.lineTo(...q(527, 562)); p.quadraticCurveTo(...q(541, 540), ...q(567, 540)); p.quadraticCurveTo(...q(593, 540), ...q(606, 562));
  p.lineTo(...q(670, 668)); p.quadraticCurveTo(...q(684, 687), ...q(698, 668)); p.lineTo(...q(970, 280)); p.lineTo(...q(730, 705)); p.quadraticCurveTo(...q(714, 730), ...q(684, 730));
  p.quadraticCurveTo(...q(655, 730), ...q(641, 705)); p.lineTo(...q(581, 597)); p.quadraticCurveTo(...q(567, 578), ...q(553, 597)); p.closePath(); return p;
}
function dTag(c, p, text, x, y) {
  if (!text) return 0; c.font = F.sora(28, 700); const w = c.measureText(text.toUpperCase()).width + 64, sh = dShape(x, y, w, 56);
  c.fillStyle = (() => { const g = c.createLinearGradient(x, 0, x + w, 0); ['#2f62ff', '#6a0bff', '#c71fe0'].forEach((k, i) => g.addColorStop(i / 2, k)); return g; })(); c.fill(sh);
  line(c, text.toUpperCase(), x + 24, y + 28, F.sora(28, 700), '#fff'); return 56;
}
const D = {
  headline(c, s, p) {
    const H = s.H, k = s.shade; vfade(c, H, 0, s.t + 260, [[0, rgba(p.ground, .55 * k)], [1, rgba(p.ground, 0)]]);
    const end = foot(c, s, p.muted, F.sora(26, 600)), sub = s.f.sub ? 58 : 0;
    const f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M), h: H * .34, start: 104, lh: 1.12, max: 5 });
    const y = end - sub - f.height, top = y - (s.f.tag ? 84 : 0);
    vfade(c, H, top - 330, H, [[0, rgba(p.ground, 0)], [330 / (H - top + 330), rgba(p.ground, .8 * k)], [Math.min(1, 560 / (H - top + 330)), rgba(p.ground, .97 * k)], [1, rgba(p.ground, k)]]);
    dTag(c, p, s.f.tag, M, top); drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    line(c, s.f.sub, M, end - 18, F.sora(32, 500), p.muted); drawLogo(c, s);
  },
  frame(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const L = drawLogo(c, s), end = foot(c, s, p.muted, F.sora(26, 600));
    let y = L.bottom + 40; if (s.f.tag) { dTag(c, p, s.f.tag, M, y); y += 84; }
    const f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M), h: s.H * .2, start: 92, lh: 1.12, max: 3 }); drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    y += f.height + 14; if (s.f.sub) { line(c, s.f.sub, M, y + 24, F.sora(32, 500), p.muted); y += 58; }
    const b = s.box = { x: M, y: y + 74, w: FX - M - 30, h: end - y - 130 }, sh = dShape(b.x, b.y, b.w, b.h);
    punch(c, sh); const g = c.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h * .4); p.g.forEach((q, i) => g.addColorStop(i / 2, q)); c.lineWidth = 8; c.strokeStyle = g; c.stroke(sh);
    const sp = spike(b.x - 40, b.y + b.h * .56, b.w + 78, b.h * .52); c.save(); c.shadowColor = 'rgba(40,0,120,.55)'; c.shadowBlur = 30; const w = c.createLinearGradient(0, b.y, 0, b.y + b.h); w.addColorStop(0, '#fff'); w.addColorStop(1, '#e2b6ff'); c.fillStyle = w; c.fill(sp); c.restore();
  },
  quote(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const h = s.H * .5, b = s.box = { x: 0, y: 0, w: FX, h }, sh = dShape(b.x, b.y, b.w, b.h); punch(c, sh);
    c.save(); c.clip(sh); vfade(c, s.H, 0, s.t + 240, [[0, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]); c.restore(); drawLogo(c, s);
    const end = foot(c, s, p.muted, F.sora(26, 600)), attr = (s.f.name ? 54 : 0) + (s.f.sub ? 46 : 0), y = h + 150, room = end - attr - 34 - y;
    c.fillStyle = dGrad(p)(M, 120); c.font = '900 230px Georgia, serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('\u201C', M - 12, h + 206);
    const f = fit(c, s.f.head, s.f.hi, { font: q => F.sora(q, 700), w: (RX - M), h: room, start: 78, lh: 1.2, max: 6 }); drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    let a = y + f.height + 34; if (s.f.name) { line(c, s.f.name, M, a + 22, F.sora(38, 800), dGrad(p)(M, 420)); a += 54; } line(c, s.f.sub, M, a + 18, F.sora(29, 500), p.muted);
  },
  number(c, s, p) {
    const H = s.H, k = s.shade, end = foot(c, s, p.muted, F.sora(26, 600)); vfade(c, H, 0, H, [[0, rgba(p.ground, .5 * k)], [.34, rgba(p.ground, .25 * k)], [.66, rgba(p.ground, .94 * k)], [1, rgba(p.ground, k)]]);
    const f = fit(c, s.f.head, s.f.hi, { font: q => F.sora(q, 700), w: (RX - M), h: H * .15, start: 68, lh: 1.16, max: 3 }), sub = s.f.sub ? 60 : 0, y = end - sub - f.height;
    const n = fit(c, s.f.stat || '0', '', { font: F.sora, w: (RX - M), h: 420, start: 330, lh: 1, max: 1 }), ny = y - n.height - 6;
    c.save(); c.globalAlpha = .95; const sp = spike(-60, ny - H * .27, W + 90, H * .27), g = c.createLinearGradient(0, 0, W, 0); p.g.forEach((q, i) => g.addColorStop(i / 2, q)); c.shadowColor = p.g[1]; c.shadowBlur = 50; c.fillStyle = g; c.fill(sp); c.restore();
    drawFit(c, n, M - 8, ny, 'left', { ink: dGrad(p) }); drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) }); line(c, s.f.sub, M, end - 18, F.sora(30, 500), p.muted); drawLogo(c, s);
  },
  list(c, s, p) {
    const H = s.H, mh = H * .4; s.box = { x: 0, y: 0, w: W, h: mh + 4 }; c.fillStyle = p.ground; c.fillRect(0, mh, W, H - mh);
    vfade(c, H, mh * .35, mh + 1, [[0, rgba(p.ground, 0)], [1, p.ground]]); vfade(c, H, 0, s.t + 200, [[0, rgba(p.ground, .55 * s.shade)], [1, rgba(p.ground, 0)]]); drawLogo(c, s);
    const end = foot(c, s, p.muted, F.sora(26, 600)), f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M), h: H * .13, start: 88, lh: 1.1, max: 2 }), y = mh - f.height + 40; drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    const rows = rowsOf(s.f.rows), y0 = y + f.height + 34, rh = Math.min(150, (end - y0) / Math.max(1, rows.length)), nums = rows.map(r => parseFloat((r[1] || '').replace(/[^\d.]/g, ''))), top = Math.max(...nums.filter(Number.isFinite), 1), bars = nums.length && nums.every(Number.isFinite);
    rows.forEach((r, i) => {
      const yy = y0 + i * rh, mid = yy + rh * (bars ? .4 : .5); line(c, String(i + 1), M, mid, F.sora(40, 800), dGrad(p)(M, 40));
      line(c, r[0], M + 72, mid, F.sora(40, 700), p.ink, 'left', (RX - M) - 300); line(c, r[1], RX, mid, F.sora(42, 800), p.ink, 'right', 210);
      if (bars) { const bw = (RX - M) - 72, by = yy + rh * .74; c.fillStyle = p.line; c.fill(dShape(M + 72, by, bw, 14)); c.fillStyle = dGrad(p)(M + 72, bw); c.fill(dShape(M + 72, by, Math.max(20, bw * nums[i] / top), 14)); }
      else if (i) { c.fillStyle = p.line; c.fillRect(M, yy, (RX - M), 2); }
    });
  }
};

// ---- Weird News ----
function cut(x, y, w, h, k) { const p = new Path2D();[[x + k, y], [x + w - k, y], [x + w, y + k], [x + w, y + h - k], [x + w - k, y + h], [x + k, y + h], [x, y + h - k], [x, y + k]].forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath(); return p; }
// Speech bubble with cut corners. tail: 'down' or 'up'.
function bubble(x, y, w, h, k, tail) {
  const t = 84, p = new Path2D(), pts = [[x + k, y]];
  if (tail === 'up') pts.push([x + w * .62, y], [x + w * .74, y - t], [x + w * .76, y]);
  pts.push([x + w - k, y], [x + w, y + k], [x + w, y + h - k], [x + w - k, y + h]);
  if (tail === 'down') pts.push([x + w * .32, y + h], [x + w * .17, y + h + t], [x + w * .2, y + h]);
  pts.push([x + k, y + h], [x, y + h - k], [x, y + k]); pts.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath(); return p;
}
function outlined(c, path, fill, rings) { c.save(); c.lineJoin = 'round'; for (const [w, k] of rings) { c.lineWidth = w; c.strokeStyle = k; c.stroke(path); } if (fill) { c.fillStyle = fill; c.fill(path); } c.restore(); }
let FLIP = 0, BARE = 0; // height of the top-right area to keep clear: FLIP moves the shapes to the left, BARE leaves them out
function px(c, x, y, z, fill, fill2) { if (x > W - 330 && y < BARE) return; if (x > W - 330 && y < FLIP) x = W - x - z; c.fillStyle = '#000'; c.beginPath(); c.roundRect(x, y, z, z, z * .14); c.fill(); const i = z * .2, q = z - 2 * i; c.fillStyle = fill; c.fillRect(x + i, y + i, q, q); if (fill2) { const u = q / 3; c.fillStyle = fill2; c.fillRect(x + i + 2 * u, y + i, u, q); c.fillRect(x + i + u, y + i + u, u, 2 * u); c.fillRect(x + i, y + i + 2 * u, u, u); } }
function ray(c, tip, a, b, fill) { if (tip[0] > W - 330 && tip[1] < BARE) return; if (tip[0] > W - 330 && tip[1] < FLIP) [tip, a, b] = [tip, a, b].map(q => [W - q[0], q[1]]); c.save(); c.beginPath(); c.moveTo(...tip); c.lineTo(...a); c.lineTo(...b); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#000'; c.stroke(); c.fillStyle = fill; c.fill(); c.restore(); }
function wTag(c, p, text, x, y, rot = 0) {
  if (!text) return; c.save(); c.translate(x, y); c.rotate(rot); c.font = F.pixel(42); const w = c.measureText(text.toUpperCase()).width + 48;
  c.fillStyle = '#000'; c.fillRect(-7, -7, w + 14, 84); c.fillStyle = p.a; c.fillRect(0, 0, w, 70); line(c, text.toUpperCase(), 24, 35, F.pixel(42), p.on); c.restore();
}
const wOn = p => ({ ink: '#fff', box: '#ffdb00', boxInk: '#000' });
const wText = p => ({ ink: p.ink, box: p.a, boxInk: p.on });
const Wd = {
  headline(c, s, p) {
    const H = s.H, end = foot(c, s, '#fff', F.pixel(34)) - 96; vfade(c, H, H * .55, H, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${.6 * s.shade})`]]);
    ray(c, [W - 170, s.t + 60], [W + 20, s.t - 40], [W + 20, s.t + 60], '#ffdb00'); ray(c, [W - 130, s.t + 150], [W + 20, s.t + 120], [W + 20, s.t + 220], '#fff'); px(c, W - 236, s.t + 96, 46, '#fff', '#ffdb00');
    const x = M - 6, w = (RX - M) + 12, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: w - 104, h: H * .3, start: 116, lh: 1.08, max: 5 }), h = f.height + 84 + (s.f.sub ? 54 : 0), y = end - h;
    c.save(); c.translate(CX, y + h / 2); c.rotate(-.045); c.translate(-CX, -y - h / 2);
    outlined(c, bubble(x, y, w, h, 46, 'down'), '#000', [[60, p.a === '#ffdb00' ? '#ffdb00' : p.a], [28, '#fff']]); drawFit(c, f, x + 52, y + 42, 'left', wOn(p)); line(c, s.f.sub, x + 52, y + h - 50, F.pixel(36), '#fff', 'left', w - 104);
    if (s.f.tag) wTag(c, { a: '#fb0483', on: '#fff' }, s.f.tag, x + 40, y - 78); px(c, x + w - 34, y - 46, 58, '#fff'); px(c, x + w - 76, y - 82, 48, '#fff', '#ffdb00'); px(c, x - 34, y + h * .55, 46, '#fff', '#ffdb00'); c.restore(); drawLogo(c, s);
  },
  frame(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const H = s.H;
    ray(c, [W - 200, s.t + 20], [W + 20, s.t - 90], [W + 20, s.t + 30], p.ray); ray(c, [W - 150, s.t + 120], [W + 20, s.t + 90], [W + 20, s.t + 190], '#fff'); px(c, W - 270, s.t + 70, 50, '#fff', '#ffdb00');
    const L = drawLogo(c, s), end = foot(c, s, p.ink, F.pixel(34)), f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M), h: H * .22, start: 104, lh: 1.1, max: 3 }); let y = L.bottom + 26;
    drawFit(c, f, M, y, 'left', wText(p)); y += f.height + 14; if (s.f.sub) { line(c, s.f.sub, M, y + 24, F.pixel(38), p.ink); y += 56; }
    const b = s.box = { x: M, y: y + 34, w: FX - M, h: end - y - 70 }, sh = cut(b.x, b.y, b.w, b.h, 54); punch(c, sh); outlined(c, sh, null, [[44, p.a], [28, '#fff'], [14, '#000']]); punch(c, cut(b.x + 7, b.y + 7, b.w - 14, b.h - 14, 52));
    wTag(c, p, s.f.tag, b.x + 46, b.y + b.h - 56, -.045); px(c, b.x + b.w - 44, b.y - 30, 62, '#fff'); px(c, b.x + b.w - 92, b.y + 20, 52, '#fff', '#ffdb00'); px(c, b.x - 30, b.y + b.h * .42, 50, '#fff', '#ffdb00');
  },
  quote(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const H = s.H, L = drawLogo(c, s), end = foot(c, s, p.ink, F.pixel(34)); ray(c, [W - 200, s.t + 60], [W + 20, s.t - 60], [W + 20, s.t + 60], p.ray); px(c, W - 250, s.t + 110, 50, '#fff', '#ffdb00');
    const bh = Math.min(H * .34, 560), f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M) - 110, h: bh - 80, start: 112, lh: 1.1, max: 5 }), h = f.height + 90, nm = s.f.name ? 70 : 10, y = end - nm - h;
    const b = s.box = { x: M, y: L.bottom + 30, w: FX - M, h: y - L.bottom - 60 }, sh = cut(b.x, b.y, b.w, b.h, 54); punch(c, sh); outlined(c, sh, null, [[16, '#000']]);
    outlined(c, bubble(M, y, (RX - M), h, 46, 'up'), '#fff', [[52, p.a], [28, '#000']]); drawFit(c, f, M + 55, y + 45, 'left', { ink: '#000', box: '#fb0483', boxInk: '#fff' });
    if (s.f.name) wTag(c, { a: '#000', on: '#ffdb00' }, s.f.name, M + 50, y + h - 14, -.03);
  },
  number(c, s, p) {
    const H = s.H, end = foot(c, s, '#fff', F.pixel(34)); vfade(c, H, H * .3, H, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${.7 * s.shade})`]]);
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M) - 104, h: H * .18, start: 84, lh: 1.1, max: 3 }), h = f.height + 80 + (s.f.sub ? 50 : 0), y = end - 26 - h, cx = CX, R = 430, cy = y - 230;
    const star = r => { const q = new Path2D(); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, k = i % 2 ? .76 : [1, .9, .96][i / 2 % 3]; q.lineTo(cx + Math.cos(a) * r * k * 1.08, cy + Math.sin(a) * r * k * .72); } q.closePath(); return q; };
    outlined(c, star(R), p.ground === '#0a0a0a' ? '#fb0483' : p.ground, [[52, p.a], [30, '#000']]); const n = fit(c, s.f.stat || '0', '', { font: F.pixel, w: 660, h: 400, start: 340, lh: 1, max: 1 });
    c.save(); c.lineJoin = 'round'; c.lineWidth = 26; c.strokeStyle = '#000'; c.font = n.font; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const cap = c.measureText('0').actualBoundingBoxAscent, by = cy - 26 + cap / 2; c.fillStyle = '#000'; c.fillText(s.f.stat || '0', cx + 12, by + 14); c.strokeText(s.f.stat || '0', cx, by); c.fillStyle = '#fff'; c.fillText(s.f.stat || '0', cx, by); c.restore();
    c.save(); c.translate(cx, y + h / 2); c.rotate(-.025); c.translate(-cx, -y - h / 2); outlined(c, cut(M, y, (RX - M), h, 40), '#000', [[48, '#ffdb00'], [24, '#fff']]); drawFit(c, f, cx, y + 40, 'center', wOn(p)); line(c, s.f.sub, cx, y + h - 46, F.pixel(34), '#fff', 'center', (RX - M) - 90); c.restore(); drawLogo(c, s);
  },
  list(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const H = s.H, end = foot(c, s, p.ink, F.pixel(34)), mh = H * (s.low ? .25 : .33); s.box = { x: 0, y: 0, w: W, h: mh }; const z = 54, edge = new Path2D(); edge.moveTo(-30, -30); edge.lineTo(W + 30, -30); // stepped pixel edge
    for (let i = 0, x = W + 30; x > -30; i++, x -= z) { const y = mh - [0, 27, 54, 27, 0, 0, 27][i % 7]; edge.lineTo(x, y); edge.lineTo(x - z, y); } edge.closePath(); punch(c, edge); outlined(c, edge, null, [[14, '#000']]); drawLogo(c, s);
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M), h: H * .15, start: 92, lh: 1.1, max: 2 }), y = mh + 30; drawFit(c, f, M, y, 'left', wText(p));
    const rows = rowsOf(s.f.rows), y0 = y + f.height + 30, rh = Math.min(142, (end - y0) / Math.max(1, rows.length));
    rows.forEach((r, i) => { const yy = y0 + i * rh, h = rh - 18, dx = i % 2 ? 22 : 0, dark = p.ground === '#0a0a0a'; c.fillStyle = dark ? '#fff' : '#000'; c.fill(cut(M + dx, yy, (RX - M) - 22, h, 18)); c.fillStyle = p.a; c.fill(cut(M + dx + 8, yy + 8, h - 2, h - 16, 12)); line(c, String(i + 1), M + dx + 7 + h / 2, yy + h / 2, F.pixel(64), p.on, 'center'); line(c, r[0], M + dx + h + 32, yy + h / 2, F.block(40), dark ? '#000' : '#fff', 'left', (RX - M) - h - 90 - (r[1] ? 170 : 0)); line(c, r[1], RX - 50 + dx, yy + h / 2, F.pixel(44), dark ? '#fb0483' : '#ffdb00', 'right', 160); });
  }
};

// ---- Flickotes ----
const gold = (x, w, y, s) => { const g = CTX.createLinearGradient(0, y, 0, y + s * .8); g.addColorStop(0, '#fff3cf'); g.addColorStop(.5, '#f3cf8a'); g.addColorStop(1, '#c98f3c'); return g; };
function velvet(c, s, p) { const g = c.createRadialGradient(CX, s.H * .45, 0, CX, s.H * .45, s.H * .72); g.addColorStop(0, p.ground); g.addColorStop(1, p.edge); c.fillStyle = g; c.fillRect(0, 0, W, s.H); }
const sh = (p, a) => `rgba(${p.shade},${Math.max(0, Math.min(1, a))})`;
function fTag(c, text, y, x = CX) { if (!text) return; c.font = F.anton(34); try { c.letterSpacing = '5px'; } catch { } const w = c.measureText(text.toUpperCase()).width; try { c.letterSpacing = '0px'; } catch { } line(c, text.toUpperCase(), x, y, F.anton(34), gold(0, 0, y - 17, 40), 'center', 700, 5); c.fillStyle = '#d9a650'; for (const d of [-1, 1]) c.fillRect(d < 0 ? x - w / 2 - 120 : x + w / 2 + 30, y - 1, 90, 3); }
// Play button from the O in the logo.
function play(c, x, y, z) { c.save(); c.fillStyle = gold(0, 0, y - z / 2, z * 1.2); c.beginPath(); c.roundRect(x - z / 2, y - z / 2, z, z, z * .34); c.fill(); c.fillStyle = '#6d1518'; c.strokeStyle = '#6d1518'; c.lineJoin = 'round'; c.lineWidth = z * .08; c.beginPath(); c.moveTo(x - z * .13, y - z * .19); c.lineTo(x + z * .2, y); c.lineTo(x - z * .13, y + z * .19); c.closePath(); c.fill(); c.stroke(); c.restore(); }
const Fk = {
  quote(c, s, p) {
    const H = s.H, k = s.shade, end = foot(c, s, p.muted, F.anton(28)); const base = s.free ? end : end - BRANDS.flikotes.logoW * s.logoScale * .339 - 40;
    const at = (s.f.name ? 58 : 0) + (s.f.sub ? 46 : 0), f = fit(c, s.f.head, s.f.hi, { font: F.serif, w: (RX - M) - 20, h: H * .3, start: 100, lh: 1.18, max: 6 }), y = base - at - 64 - f.height, top = y - 96;
    vfade(c, H, top - 380, H, [[0, sh(p, 0)], [380 / (H - top + 380), sh(p, .74 * k)], [Math.min(1, 640 / (H - top + 380)), sh(p, .95 * k)], [1, sh(p, k)]]);
    play(c, CX, top + 26, 74); c.fillStyle = '#d9a650'; c.fillRect(M, top + 25, CX - M - 66, 3); c.fillRect(CX + 66, top + 25, CX - M - 66, 3);
    drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold }); let a = y + f.height + 32; if (s.f.name) { line(c, s.f.name.toUpperCase(), CX, a + 24, F.anton(42), gold(0, 0, a, 48), 'center', (RX - M), 3); a += 58; } line(c, s.f.sub, CX, a + 18, F.serif(34), p.muted, 'center'); drawLogo(c, { ...s, b: end });
  },
  headline(c, s, p) {
    const H = s.H, k = s.shade, end = foot(c, s, p.muted, F.anton(28)), base = s.free ? end : end - BRANDS.flikotes.logoW * s.logoScale * .339 - 36, sub = s.f.sub ? 60 : 0;
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: (RX - M), h: H * .3, start: 148, lh: 1.16, max: 4 }), y = base - sub - f.height, top = y - (s.f.tag ? 66 : 0);
    vfade(c, H, top - 360, H, [[0, sh(p, 0)], [360 / (H - top + 360), sh(p, .78 * k)], [Math.min(1, 600 / (H - top + 360)), sh(p, .96 * k)], [1, sh(p, k)]]);
    fTag(c, s.f.tag, top + 26); drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold }); line(c, s.f.sub, CX, base - 26, F.serif(36), p.muted, 'center'); drawLogo(c, { ...s, b: end });
  },
  frame(c, s, p) {
    velvet(c, s, p); const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = s.free ? end : end - BRANDS.flikotes.logoW * s.logoScale * .339 - 36; let y = s.t; if (s.f.tag) { fTag(c, s.f.tag, y + 24); y += 66; }
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: (RX - M), h: H * .2, start: 128, lh: 1.16, max: 2 }); drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold }); y += f.height + 26;
    const bot = base - (s.f.sub ? 66 : 10), st = 62; c.fillStyle = '#0b0807'; c.fillRect(0, y, W, bot - y); c.fillStyle = '#d9a650'; c.fillRect(0, y, W, 4); c.fillRect(0, bot - 4, W, 4);
    c.fillStyle = '#f0cf94'; for (let x = 18; x < W; x += 74) for (const yy of [y + 17, bot - st + 13]) { c.beginPath(); c.roundRect(x, yy, 40, 30, 7); c.fill(); }
    const b = s.box = { x: 0, y: y + st, w: W, h: bot - y - 2 * st }, q = new Path2D(); q.roundRect(26, b.y, W - 52, b.h, 18); punch(c, q); line(c, s.f.sub, CX, bot + 38, F.serif(36), p.muted, 'center'); drawLogo(c, { ...s, b: end });
  },
  number(c, s, p) {
    const H = s.H, k = s.shade, end = foot(c, s, p.muted, F.anton(28)), base = s.free ? end : end - BRANDS.flikotes.logoW * s.logoScale * .339 - 36, sub = s.f.sub ? 60 : 0;
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: (RX - M), h: H * .13, start: 92, lh: 1.16, max: 2 }), y = base - sub - f.height, n = fit(c, s.f.stat || '0', '', { font: F.anton, w: (RX - M), h: 420, start: 360, lh: 1, max: 1 }), v = parseFloat(s.f.stat), stars = Number.isFinite(v) && v >= 0 && v <= 10 && !/%/.test(s.f.stat), ny = y - n.height - (stars ? 110 : 20);
    vfade(c, H, ny - 300, H, [[0, sh(p, 0)], [300 / (H - ny + 300), sh(p, .7 * k)], [.62, sh(p, .95 * k)], [1, sh(p, k)]]); c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; drawFit(c, n, CX, ny, 'center', { ink: gold }); c.restore();
    if (stars) { const z = 66, x0 = CX - 2 * z * 1.25, sy = y - 58, star = x => { const q = new Path2D(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? z * .22 : z * .52; q.lineTo(x + Math.cos(a) * r, sy + Math.sin(a) * r); } q.closePath(); return q; }; for (let i = 0; i < 5; i++) { const x = x0 + i * z * 1.25, q = star(x), a = Math.max(0, Math.min(1, v / 2 - i)); c.fillStyle = 'rgba(255,238,206,.22)'; c.fill(q); c.save(); c.beginPath(); c.rect(x - z * .52, sy - z, z * 1.04 * a, 2 * z); c.clip(); c.fillStyle = gold(0, 0, sy - z / 2, z * 1.2); c.fill(q); c.restore(); } }
    drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold }); line(c, s.f.sub, CX, base - 26, F.serif(36), p.muted, 'center'); drawLogo(c, { ...s, b: end });
  },
  list(c, s, p) {
    velvet(c, s, p); const H = s.H, mh = H * .38; s.box = { x: 0, y: 0, w: W, h: mh + 2 }; c.save(); c.globalCompositeOperation = 'destination-out'; const g = c.createLinearGradient(0, mh * .45, 0, mh); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, mh); c.restore();
    const end = foot(c, s, p.muted, F.anton(28)), base = s.free ? end : end - BRANDS.flikotes.logoW * s.logoScale * .339 - 30, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: (RX - M), h: H * .16, start: 120, lh: 1.14, max: 2 }), y = mh - f.height * .55; drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold });
    const rows = rowsOf(s.f.rows), y0 = y + f.height + 22, rh = Math.min(136, (base - y0) / Math.max(1, rows.length));
    rows.forEach((r, i) => { const yy = y0 + i * rh, mid = yy + rh / 2; if (i) { c.fillStyle = 'rgba(217,166,80,.4)'; c.fillRect(M, yy, (RX - M), 2); } line(c, String(i + 1), M + 34, mid, F.anton(76), gold(0, 0, mid - 38, 80), 'center'); line(c, r[0], M + 104, mid, F.serif(48), p.ink, 'left', (RX - M) - 290); line(c, r[1], RX, mid, F.anton(40), p.muted, 'right', 170); }); drawLogo(c, { ...s, b: end });
  }
};

// ---- shared parts for the versus, timeline and poll layouts ----
const num = v => parseFloat(String(v || '').replace(/[^\d.]/g, ''));
// Rows of label | left | right; the higher number gets the o.win colour.
function vsRows(c, s, y0, end, o) {
  const rows = rowsOf(s.f.rows, 5), rh = Math.min(o.max || 118, (end - y0) / Math.max(1, rows.length));
  rows.forEach((r, i) => {
    const y = y0 + i * rh, mid = y + rh / 2, a = num(r[1]), b = num(r[2]); o.row?.(y, rh, i, a, b);
    line(c, r[0], CX, mid, o.label, o.muted, 'center', 380); line(c, r[1], M + 34, mid, o.num, a >= b ? o.win : o.ink, 'left', 220); line(c, r[2], RX - 34, mid, o.num, b >= a ? o.win : o.ink, 'right', 220);
  });
}
function timeRows(c, s, y0, end, o) {
  const rows = rowsOf(s.f.rows, 5), rh = Math.min(o.max || 165, (end - y0) / Math.max(1, rows.length)), x = M + o.col;
  if (rows.length > 1) { c.fillStyle = o.line; c.fillRect(x - 3, y0 + rh / 2, 6, rh * (rows.length - 1)); }
  rows.forEach((r, i) => { const mid = y0 + i * rh + rh / 2; o.node(x, mid, i); line(c, r[0], x - 44, mid, o.when, o.a, 'right', o.col - 44); const f = fit(c, r[1] || '', '', { font: o.font, w: RX - x - 54, h: rh - 12, start: o.size, lh: 1.16, max: 2 }); drawFit(c, f, x + 54, mid - f.height / 2, 'left', { ink: o.ink }); });
}
const pollRows = (s, y0, end, max, draw) => { const rows = rowsOf(s.f.rows, 4), rh = Math.min(max, (end - y0) / Math.max(1, rows.length)); rows.forEach((r, i) => draw(r[0], y0 + i * rh, rh, 'ABCD'[i])); };
// Two halves of a name bar, with VS drawn by the caller.
const names = (c, s, y, h, font, ink, inkB, up = true) => { const f = t => up ? t.toUpperCase() : t; line(c, f(s.f.name || ''), M + (CX - M - 50) / 2, y + h / 2, font, ink, 'center', CX - M - 90); line(c, f(s.f.nameB || ''), RX - (CX - M - 50) / 2, y + h / 2, font, inkB, 'center', CX - M - 90); };

Object.assign(D, {
  points(c, s, p) {
    const H = s.H, mh = H * .36, end = foot(c, s, p.muted, F.sora(26, 600)); s.box = { x: 0, y: 0, w: W, h: mh }; c.fillStyle = p.ground; c.fillRect(0, 0, W, H); const q = new Path2D(), k = mh * .55; q.moveTo(0, 0); q.lineTo(W, 0); q.lineTo(W, mh - k); q.arcTo(W, mh, W - k, mh, k); q.lineTo(0, mh); q.closePath(); punch(c, q); c.save(); c.clip(q); vfade(c, H, 0, s.t + 200, [[0, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]); c.restore(); drawLogo(c, s);
    if (s.f.tag) dTag(c, p, s.f.tag, M, mh - 28); const f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M), h: H * .13, start: 84, lh: 1.1, max: 2 }), y = mh + 50; drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    const rows = rowsOf(s.f.rows, 4), y0 = y + f.height + 24, rh = Math.min(172, (end - y0) / Math.max(1, rows.length)); rows.forEach((r, i) => { const yy = y0 + i * rh, h = rh - 18, mid = yy + h / 2; c.fillStyle = p.line; c.fill(dShape(M, yy, RX - M, h)); c.fillStyle = dGrad(p)(M, 110); c.fillRect(M, yy, 104, h); c.strokeStyle = p.ground; c.lineWidth = 13; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(M + 32, mid + 2); c.lineTo(M + 47, mid + 18); c.lineTo(M + 74, mid - 18); c.stroke();
      line(c, r[0], M + 136, mid - (r[1] ? h * .17 : 0), F.sora(40, 800), p.ink, 'left', RX - M - 210); line(c, r[1], M + 136, mid + h * .2, F.sora(28, 500), p.muted, 'left', RX - M - 210); });
  },
  breaking(c, s, p) {
    const H = s.H, end = foot(c, s, '#fff', F.sora(26, 600)); vfade(c, H, 0, s.t + 220, [[0, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]);
    const f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M) - 60, h: H * .3, start: 108, lh: 1.1, max: 4 }), y = end - 20 - (s.f.sub ? 62 : 0) - f.height, top = y - (s.f.tag ? 142 : 64), q = new Path2D(), R = 250;
    q.moveTo(0, top); q.lineTo(W - R, top); q.arcTo(W, top, W, top + R, R); q.lineTo(W, H); q.lineTo(0, H); q.closePath(); const g = c.createLinearGradient(0, top, W, H);['#2f62ff', '#5a10f5', '#c81fe0'].forEach((k, i) => g.addColorStop(i / 2, k)); c.fillStyle = g; c.fill(q);
    c.save(); c.clip(q); c.globalAlpha = .13; c.fillStyle = '#fff'; c.fill(spike(60, top + 10, W, H - top)); c.restore();
    if (s.f.tag) { c.font = F.sora(30, 800); const w = c.measureText(s.f.tag.toUpperCase()).width + 70; c.fillStyle = '#fff'; c.fill(dShape(M, y - 86, w, 60)); line(c, s.f.tag.toUpperCase(), M + 26, y - 56, F.sora(30, 800), '#4a10e0'); }
    drawFit(c, f, M, y, 'left', { ink: '#fff', hi: '#ffc9fb' }); line(c, s.f.sub, M, end - 24, F.sora(32, 500), 'rgba(255,255,255,.9)'); drawLogo(c, s);
  },
  timeline(c, s, p) {
    const H = s.H, mh = H * .36; s.box = { x: M, y: 0, w: W - M, h: mh }; c.fillStyle = p.ground; c.fillRect(0, 0, W, H); const q = new Path2D(); q.moveTo(M, 0); q.lineTo(W, 0); q.lineTo(W, mh); q.lineTo(M + mh * .6, mh); q.ellipse(M + mh * .6, mh * .4, mh * .6, mh * .6, 0, Math.PI / 2, Math.PI); q.closePath(); punch(c, q); c.save(); c.clip(q); vfade(c, H, 0, s.t + 200, [[0, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]); c.restore(); drawLogo(c, s);
    const end = foot(c, s, p.muted, F.sora(26, 600)), f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M), h: H * .13, start: 84, lh: 1.1, max: 2 }), y = mh + 34; drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    timeRows(c, s, y + f.height + 20, end, { col: 210, max: 170, line: (() => { const g = c.createLinearGradient(0, y, 0, end); p.g.forEach((k, i) => g.addColorStop(i / 2, k)); return g; })(), a: p.ink, ink: p.ink, when: F.sora(42, 800), font: q => F.sora(q, 600), size: 40, node: (x, yy) => { c.fillStyle = p.ground; c.beginPath(); c.arc(x, yy, 24, 0, 7); c.fill(); c.fillStyle = dGrad(p)(x - 16, 32); c.beginPath(); c.arc(x, yy, 16, 0, 7); c.fill(); } });
  },
  post(c, s, p) {
    const H = s.H, end = foot(c, s, '#fff', F.sora(26, 600)); vfade(c, H, 0, s.t + 220, [[0, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]); vfade(c, H, H * .45, H, [[0, rgba(p.ground, 0)], [1, rgba(p.ground, .92 * s.shade)]]);
    postCard(c, s, end - 10, { fill: '#fff', ink: '#0a0b2e', muted: '#5c5f80', font: q => F.sora(q, 600), bold: F.sora(36, 800), small: F.sora(28, 500), av: dGrad({ g: ['#2f62ff', '#6a0bff', '#c71fe0'] }), avInk: '#fff', path: (x, y, w, h) => { const q = new Path2D(); q.roundRect(x, y, w, h, [0, 110, 110, 0]); return q; }, stroke: 0 }); drawLogo(c, s);
  },
  poll(c, s, p) {
    const H = s.H, k = s.shade, end = foot(c, s, p.muted, F.sora(26, 600)), n = Math.max(1, rowsOf(s.f.rows, 4).length), rh = 116, y0 = end - n * rh, f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: (RX - M), h: H * .2, start: 92, lh: 1.12, max: 3 }), y = y0 - f.height - 26;
    vfade(c, H, y - 380, H, [[0, rgba(p.ground, 0)], [.4, rgba(p.ground, .85 * k)], [1, rgba(p.ground, k)]]); if (s.f.tag) dTag(c, p, s.f.tag, M, y - 84); drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) });
    pollRows(s, y0, end, rh, (t, yy, h, L) => { const q = dShape(M, yy, (RX - M), h - 18); c.fillStyle = rgba(p.ground, .8); c.fill(q); c.lineWidth = 5; c.strokeStyle = dGrad(p)(M, (RX - M)); c.stroke(q); c.fillStyle = dGrad(p)(M, 98); c.fillRect(M, yy, 98, h - 18); line(c, L, M + 49, yy + h / 2 - 9, F.sora(44, 800), p.ground, 'center'); line(c, t, M + 132, yy + h / 2 - 9, F.sora(42, 700), p.ink, 'left', (RX - M) - 220); }); drawLogo(c, s);
  }
});
// Post card: avatar initials, name, handle and text. bottom is the lower edge.
function postCard(c, s, bottom, o) {
  const f = fit(c, s.f.head, s.f.hi, { font: o.font, w: (RX - M) - 96, h: s.H * .26, start: 64, lh: 1.24, max: 7 }), h = f.height + 216, y = bottom - h, q = o.path(M, y, (RX - M), h);
  c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = o.fill; c.fill(q); c.restore();
  c.fillStyle = typeof o.av === 'function' ? o.av(M + 48, 96) : o.av; c.beginPath(); c.arc(M + 96, y + 92, 48, 0, 7); c.fill(); line(c, (s.f.name || '').split(/\s+/).map(w => w[0] || '').slice(0, 2).join('').toUpperCase(), M + 96, y + 92, o.bold, o.avInk, 'center');
  line(c, s.f.name, M + 168, y + (s.f.sub ? 72 : 92), o.bold, o.ink, 'left', (RX - M) - 260); line(c, s.f.sub, M + 168, y + 116, o.small, o.muted, 'left', (RX - M) - 260); drawFit(c, f, M + 48, y + 166, 'left', { ink: o.ink, hi: o.ink }); return y;
}

Object.assign(Wd, {
  meter(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const H = s.H, L = drawLogo(c, s), end = foot(c, s, p.ink, F.pixel(34)), f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M), h: H * .19, start: 96, lh: 1.1, max: 3 }), y = end - f.height, cy = y - 92, R = 300;
    const by = Math.max(L.bottom, s.t) + 30, b = s.box = { x: M, y: by, w: FX - M, h: cy - 110 - by }, q = cut(b.x, b.y, b.w, b.h, 54); punch(c, q); outlined(c, q, null, [[16, '#000']]); wTag(c, p, s.f.tag, b.x + 44, b.y - 30, -.03); drawFit(c, f, CX, y, 'center', wText(p));
    const v = Math.max(0, Math.min(10, num(s.f.stat) || 0)), arc = (a0, a1, r0, r1) => { const g = new Path2D(); g.arc(CX, cy, r1, a0, a1); g.arc(CX, cy, r0, a1, a0, true); g.closePath(); return g; }, dial = arc(Math.PI, 2 * Math.PI, 0, R); outlined(c, dial, '#000', [[52, p.a], [30, '#000']]);
    const col = ['#fff', '#fff6c2', '#ffee85', '#ffe341', '#ffdb00', '#ffb800', '#ff9000', '#ff6200', '#ff3a2a', '#fb0483']; for (let i = 0; i < 10; i++) { c.fillStyle = col[i]; c.globalAlpha = i < Math.ceil(v) ? 1 : .35; c.fill(arc(Math.PI * (1 + i / 10) + .02, Math.PI * (1 + (i + 1) / 10) - .02, R * .6, R - 8)); } c.globalAlpha = 1;
    c.save(); c.translate(CX, cy); c.rotate(Math.PI * (1 + v / 10)); c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, -20); c.lineTo(R * .86, 0); c.lineTo(0, 20); c.closePath(); c.stroke(); c.fill(); c.restore();
    const t = (s.f.stat || '0') + '/10'; c.font = F.pixel(76); const w = c.measureText(t).width + 64; c.fillStyle = '#000'; c.fill(cut(CX - w / 2 - 8, cy - 58, w + 16, 116, 24)); c.fillStyle = '#ffdb00'; c.fill(cut(CX - w / 2, cy - 50, w, 100, 20)); line(c, t, CX, cy, F.pixel(76), '#000', 'center');
  },
  breaking(c, s, p) {
    const H = s.H, end = foot(c, s, '#fff', F.pixel(34)); vfade(c, H, H * .5, H, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${.75 * s.shade})`]]);
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M) - 40, h: H * .26, start: 112, lh: 1.2, max: 4 }), y = end - 20 - (s.f.sub ? 60 : 0) - f.height;
    const tape = (yy, rot, fill, ink) => { c.save(); c.translate(CX, yy); c.rotate(rot); c.fillStyle = '#000'; c.fillRect(-W, -58, 2 * W, 116); c.fillStyle = fill; c.fillRect(-W, -50, 2 * W, 100); c.font = F.pixel(50); const t = (s.f.tag || 'WEIRD ALERT').toUpperCase(), w = c.measureText(t).width + 120; for (let x = -Math.ceil(W / w) * w; x < W; x += w) { line(c, t, x, 0, F.pixel(50), ink, 'left', 1e4); px(c, x + w - 86, -24, 48, '#fff', '#fb0483'); } c.restore(); };
    tape(y - 128, .07, '#fb0483', '#fff'); tape(y - 128, -.05, '#ffdb00', '#000');
    c.font = f.font; const sp = c.measureText(' ').width; f.lines.forEach((l, i) => { const w = l.reduce((a, o) => a + c.measureText(o.t).width, 0) + sp * (l.length - 1), yy = y + i * f.lh; c.fillStyle = '#000'; c.fillRect(M - 20, yy - 1, w + 40, f.lh + 2); }); drawFit(c, f, M, y, 'left', wOn(p)); line(c, s.f.sub, M, end - 30, F.pixel(36), '#fff'); drawLogo(c, s);
  },
  timeline(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const H = s.H, end = foot(c, s, p.ink, F.pixel(34)), L = drawLogo(c, s), b = s.box = s.free ? { x: M, y: s.t, w: FX - M, h: H * .24 } : s.logoX === 'right' ? { x: M, y: s.t, w: 580, h: H * .24 } : s.logoX === 'center' ? { x: M, y: L.bottom + 34, w: FX - M, h: H * .2 } : { x: 400, y: s.t, w: FX - 400, h: H * .24 }, q = cut(b.x, b.y, b.w, b.h, 46); punch(c, q); outlined(c, q, null, [[44, p.a], [28, '#fff'], [14, '#000']]); punch(c, cut(b.x + 7, b.y + 7, b.w - 14, b.h - 14, 44)); px(c, b.x - 40, b.y + b.h - 60, 60, '#fff', '#ffdb00'); px(c, b.x - 88, b.y + b.h - 16, 48, '#fff');
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M), h: H * .15, start: 92, lh: 1.1, max: 2 }), y = Math.max(L.bottom, b.y + b.h) + 50; drawFit(c, f, M, y, 'left', wText(p));
    timeRows(c, s, y + f.height + 24, end, { col: 250, max: 160, line: p.ground === '#0a0a0a' ? '#fff' : '#000', a: p.ink, ink: p.ink, when: F.pixel(42), font: F.block, size: 42, node: (x, yy, i) => px(c, x - 26, yy - 26, 52, i % 2 ? '#fff' : '#ffdb00') });
  },
  // Old desktop pop-up window
  post(c, s, p) {
    const H = s.H, end = foot(c, s, '#fff', F.pixel(34)) - 30, x = M - 6, w = (RX - M) - 20; vfade(c, H, H * .5, H, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${.55 * s.shade})`]]);
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: w - 110, h: H * .24, start: 86, lh: 1.16, max: 5 }), h = f.height + 88 + 60 + 124, y = end - h; for (let i = 3; i >= 0; i--) { const o = i * 24; c.fillStyle = '#000'; c.fillRect(x + o - 8, y - o - 8, w + 16, h + 16); c.fillStyle = i ? '#fff' : '#fff'; c.fillRect(x + o, y - o, w, h); c.fillStyle = [p.ground === '#0a0a0a' ? '#fb0483' : p.ground, '#ffdb00', '#fb0483', '#ffdb00'][i]; c.fillRect(x + o, y - o, w, 80); c.fillStyle = '#000'; c.fillRect(x + o, y - o + 80, w, 8); }
    const ti = p.ground === '#ffdb00' ? '#000' : '#fff'; line(c, s.f.name, x + 30, y + 40, F.pixel(40), ti, 'left', w - 280);['x', '□', '–'].forEach((k, i) => { const bx = x + w - 74 - i * 68; c.fillStyle = '#000'; c.fillRect(bx, y + 12, 58, 56); c.fillStyle = '#fff'; c.fillRect(bx + 6, y + 18, 46, 44); c.strokeStyle = '#000'; c.lineWidth = 7; c.beginPath(); if (!i) { c.moveTo(bx + 18, y + 29); c.lineTo(bx + 40, y + 51); c.moveTo(bx + 40, y + 29); c.lineTo(bx + 18, y + 51); } else if (i === 1) c.rect(bx + 18, y + 29, 22, 22); else { c.moveTo(bx + 16, y + 50); c.lineTo(bx + 42, y + 50); } c.stroke(); });
    drawFit(c, f, x + 55, y + 122, 'left', { ink: '#000', box: '#ffdb00', boxInk: '#000' }); const by = y + h - 104; line(c, s.f.sub, x + 55, by + 36, F.pixel(34), '#000', 'left', w - 330); c.fillStyle = '#000'; c.fillRect(x + w - 236, by - 6, 192, 86); c.fillStyle = '#ffdb00'; c.fillRect(x + w - 230, by, 172, 66); line(c, 'OK', x + w - 144, by + 33, F.pixel(44), '#000', 'center'); drawLogo(c, s);
  },
  poll(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const H = s.H, end = foot(c, s, p.ink, F.pixel(34)), n = Math.max(1, rowsOf(s.f.rows, 4).length), rh = 122, y0 = end - n * rh, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.block, w: (RX - M), h: H * .18, start: 92, lh: 1.1, max: 3 }), y = y0 - f.height - 26, mh = y - 40; s.box = { x: 0, y: 0, w: W, h: mh };
    const q = new Path2D(); q.moveTo(-30, -30); q.lineTo(W + 30, -30); q.lineTo(W + 30, mh - 70); q.lineTo(-30, mh); q.closePath(); punch(c, q); outlined(c, q, null, [[40, p.a], [18, '#000']]); drawLogo(c, s); wTag(c, p, s.f.tag, M, mh - 112, -.066); drawFit(c, f, M, y, 'left', wText(p));
    pollRows(s, y0, end, rh, (t, yy, h, L) => { c.fillStyle = '#000'; c.fill(cut(M, yy + 8, (RX - M), h - 18, 20)); c.fillStyle = '#fff'; c.fill(cut(M + 8, yy + 8, (RX - M) - 16, h - 32, 16)); c.fillStyle = p.ground === '#ffdb00' ? '#fb0483' : '#ffdb00'; c.fillRect(M + 26, yy + 24, h - 64, h - 64); c.lineWidth = 7; c.strokeStyle = '#000'; c.strokeRect(M + 26, yy + 24, h - 64, h - 64); line(c, t.toUpperCase(), M + h + 10, yy + h / 2 - 7, F.block(44), '#000', 'left', (RX - M) - h - 50); }); px(c, W - 130, mh - 104, 60, '#fff', '#ffdb00');
  }
});

const fkBase = (s, end) => s.free ? end : end - BRANDS.flikotes.logoW * s.logoScale * .332 - 36;
Object.assign(Fk, {
  // Cinema ticket with a tear-off edge
  breaking(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end) - 10; vfade(c, H, H * .4, H, [[0, sh(p, 0)], [1, sh(p, .96 * s.shade)]]);
    const x = M - 26, w = RX - M + 52, stub = 170, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: w - stub - 110, h: H * .27, start: 122, lh: 1.18, max: 4 }), h = f.height + 110 + (s.f.sub ? 56 : 0), y = base - h, sx = x + w - stub;
    c.save(); c.translate(CX, y + h / 2); c.rotate(-.02); c.translate(-CX, -y - h / 2); const q = new Path2D(), n = Math.max(3, Math.round(h / 62)), st = h / n; q.moveTo(x, y); q.lineTo(sx - 26, y); q.arc(sx, y, 26, Math.PI, 0, true); q.lineTo(x + w, y); for (let i = 0; i < n; i++) { const m = y + (i + .5) * st; q.lineTo(x + w, m - 16); q.arc(x + w, m, 16, -Math.PI / 2, Math.PI / 2, true); } q.lineTo(x + w, y + h); q.lineTo(sx + 26, y + h); q.arc(sx, y + h, 26, 0, Math.PI, true); q.lineTo(x, y + h); for (let i = n - 1; i >= 0; i--) { const m = y + (i + .5) * st; q.lineTo(x, m + 16); q.arc(x, m, 16, Math.PI / 2, -Math.PI / 2, true); } q.closePath();
    c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = gold(0, 0, y, h * 1.25); c.fill(q); c.restore(); c.strokeStyle = '#6d1518'; c.lineWidth = 3; c.strokeRect(x + 34, y + 22, w - stub - 62, h - 44); c.setLineDash([14, 14]); c.lineWidth = 5; c.beginPath(); c.moveTo(sx, y + 34); c.lineTo(sx, y + h - 30); c.stroke(); c.setLineDash([]);
    drawFit(c, f, x + 62, y + 55, 'left', { ink: '#2a0709', hi: '#b3161c' }); line(c, s.f.sub, x + 62, y + h - 66, F.serif(36), '#5d1317', 'left', w - stub - 110); c.save(); c.translate(sx + stub / 2 - 6, y + h / 2); c.rotate(-Math.PI / 2); line(c, (s.f.tag || '').toUpperCase(), 0, 0, F.anton(74), '#6d1518', 'center', h - 80, 4); c.restore(); c.restore(); drawLogo(c, { ...s, b: end });
  },
  versus(c, s, p) {
    velvet(c, s, p); const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end), n = Math.max(1, rowsOf(s.f.rows).length), rh = 104, y0 = base - n * rh, y = y0 - 150, mh = y + 20; s.box = { x: 0, y: 0, w: W, h: mh };
    c.save(); c.globalCompositeOperation = 'destination-out'; const g = c.createLinearGradient(0, mh * .5, 0, mh); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, mh); c.restore(); fTag(c, s.f.tag, y - 40); names(c, s, y, 130, F.anton(76), p.ink, p.ink);
    c.save(); c.lineWidth = 4; c.strokeStyle = '#d9a650'; c.fillStyle = p.edge; c.beginPath(); c.arc(CX, y + 65, 52, 0, 7); c.fill(); c.stroke(); c.restore(); line(c, 'VS', CX, y + 65, F.anton(44), gold(0, 0, y + 45, 50), 'center');
    vsRows(c, s, y0, base, { max: rh, label: F.serif(40), num: F.anton(64), muted: p.muted, ink: 'rgba(255,238,206,.55)', win: '#f3cf8a', row: yy => { c.fillStyle = 'rgba(217,166,80,.45)'; c.fillRect(M, yy, (RX - M), 2); } }); drawLogo(c, { ...s, b: end });
  },
  timeline(c, s, p) {
    velvet(c, s, p); const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end), mh = H * .36; s.box = { x: 0, y: 0, w: W, h: mh + 2 }; c.save(); c.globalCompositeOperation = 'destination-out'; const g = c.createLinearGradient(0, mh * .5, 0, mh); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, mh); c.restore();
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: (RX - M), h: H * .14, start: 112, lh: 1.14, max: 2 }), y = mh - f.height * .5; drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold });
    timeRows(c, s, y + f.height + 16, base, { col: 200, max: 150, line: '#d9a650', a: '#f3cf8a', ink: p.ink, when: F.anton(56), font: F.serif, size: 46, node: (x, yy) => play(c, x, yy, 50) }); drawLogo(c, { ...s, b: end });
  },
  // Screenplay page
  post(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end) - 16; vfade(c, H, H * .4, H, [[0, sh(p, 0)], [1, sh(p, .95 * s.shade)]]); const x = M + 24, w = RX - M - 48, f = fit(c, s.f.head, s.f.hi, { font: F.type, w: w - 210, h: H * .24, start: 60, lh: 1.24, max: 6 }), h = f.height + 300, y = base - h;
    c.save(); c.translate(CX, y + h / 2); c.rotate(-.025); c.translate(-CX, -y - h / 2); c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = '#e4d3ac'; c.fillRect(x + 14, y - 12, w, h); c.fillStyle = '#fbf3df'; c.fillRect(x, y, w, h); c.restore();
    c.fillStyle = '#5d1317'; for (const k of [.2, .5, .8]) { c.beginPath(); c.arc(x + 42, y + h * k, 15, 0, 7); c.fill(); } line(c, (s.f.sub || '').toUpperCase(), x + 96, y + 70, F.type(36), '#5d1317', 'left', w - 150); line(c, (s.f.name || '').toUpperCase(), CX + 30, y + 160, F.type(44), '#1c0b08', 'center', w - 200); drawFit(c, f, CX + 30, y + 204, 'center', { ink: '#1c0b08', hi: '#b3161c' }); line(c, 'CUT TO:', x + w - 48, y + h - 44, F.type(30), '#7d5a4c', 'right'); c.restore(); drawLogo(c, { ...s, b: end });
  },
  poll(c, s, p) {
    const H = s.H, k = s.shade, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end), n = Math.max(1, rowsOf(s.f.rows, 4).length), rh = 116, y0 = base - n * rh, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.anton, w: (RX - M), h: H * .2, start: 122, lh: 1.16, max: 2 }), y = y0 - f.height - 18;
    vfade(c, H, y - 380, H, [[0, sh(p, 0)], [.4, sh(p, .84 * k)], [1, sh(p, k)]]); fTag(c, s.f.tag, y - 34); drawFit(c, f, CX, y, 'center', { ink: p.ink, hi: gold });
    pollRows(s, y0, base, rh, (t, yy, h, L) => { c.fillStyle = `rgba(${p.shade},.7)`; c.beginPath(); c.roundRect(M + 40, yy, (RX - M) - 80, h - 20, 20); c.fill(); c.lineWidth = 4; c.strokeStyle = '#d9a650'; c.stroke(); play(c, M + 96, yy + h / 2 - 10, 60); line(c, t, CX + 24, yy + h / 2 - 10, F.serif(48), p.ink, 'center', (RX - M) - 250); }); drawLogo(c, { ...s, b: end });
  }
});

// ---- The Sportzine ----
const shield = (x, y, w, h) => { const p = new Path2D(); p.moveTo(x, y); p.lineTo(x + w, y); p.lineTo(x + w, y + h * .68); p.lineTo(x + w / 2, y + h); p.lineTo(x, y + h * .68); p.closePath(); return p; };
const slab = (x, y, w, h, k = 18) => { const p = new Path2D(); p.moveTo(x + k, y); p.lineTo(x + w + k, y); p.lineTo(x + w, y + h); p.lineTo(x, y + h); p.closePath(); return p; };
function sTag(c, p, text, x, y) { if (!text) return; c.font = F.gothic(46); const w = c.measureText(text.toUpperCase()).width + 52; c.fillStyle = p.a; c.fill(slab(x, y, w, 62)); line(c, text.toUpperCase(), x + 35, y + 31, F.gothic(46), p.on, 'left', 800); }
const szBase = (s, end) => s.free ? end : end - BRANDS.sportzine.logoW * s.logoScale * .174 - 34;
const sHi = p => ({ ink: p.ink, hi: p.a }), sFoot = (c, s, p) => foot(c, s, p.muted, F.inter(26));
const topFade = (c, s, p) => vfade(c, s.H, 0, s.t + 200, [[0, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]);
const botFade = (c, s, p, y) => vfade(c, s.H, y - 360, s.H, [[0, rgba(p.ground, 0)], [360 / (s.H - y + 360), rgba(p.ground, .8 * s.shade)], [Math.min(1, 600 / (s.H - y + 360)), rgba(p.ground, .97 * s.shade)], [1, rgba(p.ground, s.shade)]]);
const Sz = {
  headline(c, s, p) {
    const end = sFoot(c, s, p), base = szBase(s, end), sub = s.f.sub ? 54 : 0, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M), h: s.H * .33, start: 190, lh: .98, max: 4 }), y = base - sub - f.height, top = y - (s.f.tag ? 84 : 0);
    topFade(c, s, p); botFade(c, s, p, top); sTag(c, p, s.f.tag, M, top); drawFit(c, f, M, y, 'left', sHi(p)); line(c, s.f.sub, M, base - 22, F.inter(32, 500), p.muted); drawLogo(c, { ...s, b: end });
  },
  breaking(c, s, p) {
    const H = s.H, end = foot(c, s, p.on, F.inter(26)), f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M), h: Math.min(H * .3, 440), start: 184, lh: 1, max: 4 }), dark = s.free ? 0 : 118, floor = end - (s.H > 1500 ? 0 : 0), base = floor - dark, y = base - 24 - (s.f.sub ? 58 : 0) - f.height, top = y - 60;
    topFade(c, s, p); const q = new Path2D(); q.moveTo(0, top); q.lineTo(W, top - 90); q.lineTo(W, H); q.lineTo(0, H); q.closePath(); c.fillStyle = p.a; c.fill(q);
    c.save(); c.translate(0, top - 6); c.rotate(-Math.atan(90 / W)); c.fillStyle = p.ground; c.fillRect(-60, -84, W + 160, 78); c.font = F.gothic(56); const t = (s.f.tag || 'BREAKING').toUpperCase(), w = c.measureText(t).width + 76; for (let x = -30, i = 0; x < W + 60; x += w, i++) { line(c, t, x, -45, F.gothic(56), i % 2 ? p.ink : p.a, 'left', 1e4); c.fillStyle = p.a; c.fill(slab(x + w - 56, -62, 18, 34, 10)); } c.restore();
    drawFit(c, f, M, y, 'left', { ink: p.on, box: p.on, boxInk: p.a, pad: .055 }); line(c, s.f.sub, M, base - 48, F.inter(34, 700), p.on); if (!s.free || s.low) { c.fillStyle = p.ground; c.fillRect(0, base, W, H - base); } drawLogo(c, { ...s, b: end - 14 });
  },
  frame(c, s, p) {
    const H = s.H; c.fillStyle = p.ground; c.fillRect(0, 0, W, H); const end = sFoot(c, s, p), base = szBase(s, end); let y = s.t; if (s.f.tag) { sTag(c, p, s.f.tag, M, y); y += 84; }
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M) - (s.f.tag ? 0 : 110), h: H * .2, start: 160, lh: .98, max: 2 }); drawFit(c, f, M, y, 'left', sHi(p)); y += f.height + 40; const h = base - y + (s.free || s.cols.includes('c') || s.cols.length > 1 ? 0 : 40), w = Math.min(FX - 72, h * 1.02), x = (W - w) / 2, b = s.box = { x, y, w, h }, q = shield(x, y, w, h);
    punch(c, q); outlined(c, q, null, [[64, p.ground], [40, p.a], [20, p.ground]]); punch(c, shield(x + 10, y + 10, w - 20, h - 23)); drawLogo(c, { ...s, b: end }); if (s.f.sub) { const at = s.cols.includes('r') ? (s.cols.includes('l') ? 'center' : 'left') : 'right'; const lw = s.cols.length ? BRANDS.sportzine.logoW * s.logoScale : 0, room = Math.min(400, at === 'center' ? RX - M - 2 * lw - 60 : s.cols.includes('c') ? (RX - M - lw) / 2 - 30 : RX - M - lw - 40); if (room > 130) line(c, s.f.sub, at === 'left' ? M : at === 'right' ? RX : CX, end - 22, F.inter(30, 600), p.muted, at, room); }
  },
  quote(c, s, p) {
    const end = sFoot(c, s, p), base = szBase(s, end), at = (s.f.name ? 58 : 0) + (s.f.sub ? 44 : 0), f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M) - 50, h: s.H * .32, start: 160, lh: 1.02, max: 5 }), y = base - at - 24 - f.height; topFade(c, s, p); botFade(c, s, p, y - 90);
    c.fillStyle = p.a; c.fillRect(M, y + 8, 14, f.height + at + 10); c.font = '900 220px Georgia, serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('\u201C', M - 10, y + 100); drawFit(c, f, M + 50, y, 'left', sHi(p)); let a = y + f.height + 18; if (s.f.name) { line(c, s.f.name, M + 50, a + 24, F.inter(42, 800), p.a); a += 58; } line(c, s.f.sub, M + 50, a + 14, F.inter(30, 500), p.muted); drawLogo(c, { ...s, b: end });
  },
  post(c, s, p) {
    const end = sFoot(c, s, p), base = szBase(s, end); topFade(c, s, p); vfade(c, s.H, s.H * .45, s.H, [[0, rgba(p.ground, 0)], [1, rgba(p.ground, .95 * s.shade)]]); const rect = (x, y, w, h) => { const q = new Path2D(); q.rect(x, y, w, h); return q; };
    const y = postCard(c, s, base - 24, { fill: '#fff', ink: p.dark, muted: '#5b6070', font: q => F.inter(q, 600), bold: F.inter(38, 800), small: F.inter(30, 500), av: p.dark, avInk: p.av, path: rect }); c.fillStyle = p.a; c.fillRect(M, y - 14, (RX - M), 14); drawLogo(c, { ...s, b: end });
  },
  number(c, s, p) {
    const end = sFoot(c, s, p), base = szBase(s, end), sub = s.f.sub ? 54 : 0, st = s.f.stat || '0', n = fit(c, st, '', { font: F.gothic, w: (RX - M) * .58, h: 520, start: 560, lh: .86, max: 1 }); c.font = n.font; const nw = c.measureText(st).width, x = M + nw + 44, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: RX - x, h: n.height * .94, start: 170, lh: .98, max: 5 }), y = base - sub - n.height - 10;
    topFade(c, s, p); botFade(c, s, p, y); drawFit(c, n, M, y, 'left', { ink: p.a }); drawFit(c, f, x, y + (n.height - f.height) / 2, 'left', sHi(p)); line(c, s.f.sub, M, base - 24, F.inter(32, 500), p.muted); drawLogo(c, { ...s, b: end });
  },
  versus(c, s, p) {
    const H = s.H, end = sFoot(c, s, p), base = szBase(s, end), n = Math.max(1, rowsOf(s.f.rows).length), rh = 104, y0 = base - n * rh, h = 140, y = y0 - h - 16, mh = y + h / 2; s.box = { x: 0, y: 0, w: W, h: mh }; c.fillStyle = p.ground; c.fillRect(0, mh, W, H - mh); vfade(c, H, mh * .55, mh + 1, [[0, rgba(p.ground, 0)], [1, rgba(p.ground, .9)]]); topFade(c, s, p); sTag(c, p, s.f.tag, M, y - 84);
    const q = new Path2D(); q.moveTo(0, y); q.lineTo(CX + 34, y); q.lineTo(CX - 34, y + h); q.lineTo(0, y + h); q.closePath(); c.fillStyle = '#fff'; c.fillRect(0, y, W, h); c.fillStyle = p.a; c.fill(q); names(c, s, y, h, F.gothic(100), p.on, p.dark); const z = 104; outlined(c, shield(CX - z / 2, y + h / 2 - z * .52, z, z * 1.12), p.ground, [[10, p.ground]]); line(c, 'VS', CX, y + h / 2 - 6, F.gothic(56), p.a, 'center');
    vsRows(c, s, y0, base, { max: rh, label: F.inter(32, 600), num: F.gothic(82), muted: p.muted, ink: p.ink, win: p.a, row: (yy, r, i) => { if (i) { c.fillStyle = p.line; c.fillRect(M, yy, (RX - M), 2); } } }); drawLogo(c, { ...s, b: end });
  },
  list(c, s, p) {
    const H = s.H, mh = H * .42, end = sFoot(c, s, p), base = szBase(s, end); s.box = { x: 0, y: 0, w: W, h: mh + 4 }; c.fillStyle = p.ground; c.fillRect(0, mh, W, H - mh); vfade(c, H, mh * .4, mh + 1, [[0, rgba(p.ground, 0)], [1, p.ground]]); topFade(c, s, p); const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M), h: H * .14, start: 160, lh: .98, max: 2 }), y = mh - f.height + 20; drawFit(c, f, M, y, 'left', sHi(p));
    const rows = rowsOf(s.f.rows), y0 = y + f.height + 24, rh = Math.min(132, (base - y0) / Math.max(1, rows.length)); rows.forEach((r, i) => { const yy = y0 + i * rh, m = yy + (rh - 12) / 2, one = !i; c.fillStyle = one ? p.a : p.line; c.fillRect(M, yy, (RX - M), rh - 12); line(c, String(i + 1), M + 48, m, F.gothic(72), one ? p.on : p.a, 'center'); line(c, r[0], M + 108, m, F.inter(40, 700), one ? p.on : p.ink, 'left', (RX - M) - 320); line(c, r[1], RX - 32, m, F.gothic(76), one ? p.on : p.a, 'right', 180); }); drawLogo(c, { ...s, b: end });
  },
  timeline(c, s, p) {
    const H = s.H, mh = H * .37, end = sFoot(c, s, p), base = szBase(s, end); s.box = { x: 0, y: 0, w: W, h: mh }; c.fillStyle = p.ground; c.fillRect(0, 0, W, H); const q = new Path2D(); q.moveTo(0, 0); q.lineTo(W, 0); q.lineTo(W, mh - 90); q.lineTo(0, mh); q.closePath(); punch(c, q); topFade(c, s, p); c.strokeStyle = p.a; c.lineWidth = 14; c.beginPath(); c.moveTo(-10, mh + 1); c.lineTo(W + 10, mh - 91); c.stroke();
    const f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M), h: H * .13, start: 150, lh: .98, max: 2 }), y = mh + 26; drawFit(c, f, M, y, 'left', sHi(p)); timeRows(c, s, y + f.height + 12, base, { col: 210, max: 160, line: p.line, a: p.a, ink: p.ink, when: F.gothic(76), font: q => F.inter(q, 600), size: 40, node: (x, yy) => { outlined(c, shield(x - 20, yy - 21, 40, 44), p.a, [[14, p.ground]]); } }); drawLogo(c, { ...s, b: end });
  },
  poll(c, s, p) {
    const H = s.H, end = sFoot(c, s, p), base = szBase(s, end), n = Math.max(1, rowsOf(s.f.rows, 4).length), rh = 110, y0 = base - n * rh, f = fit(c, s.f.head.toUpperCase(), s.f.hi, { font: F.gothic, w: (RX - M), h: H * .2, start: 160, lh: .98, max: 3 }), y = y0 - f.height - 22; topFade(c, s, p); botFade(c, s, p, y - 84); sTag(c, p, s.f.tag, M, y - 84); drawFit(c, f, M, y, 'left', sHi(p));
    pollRows(s, y0, base, rh, (t, yy, h, L) => { c.fillStyle = '#fff'; c.fillRect(M, yy, (RX - M), h - 16); c.fillStyle = p.a; c.fill(slab(M - 0, yy, 92, h - 16, 24)); c.fillRect(M, yy, 40, h - 16); line(c, L, M + 50, yy + h / 2 - 8, F.gothic(70), p.on, 'center'); line(c, t, M + 150, yy + h / 2 - 8, F.inter(42, 700), p.dark, 'left', (RX - M) - 190); }); drawLogo(c, { ...s, b: end });
  }
};
// A logo recoloured for light backgrounds: '#hex' for the whole mark, 'white:#hex' for its white parts only.
const INKED = new WeakMap();
function inkOf(im, how) {
  const all = INKED.get(im) || {}; INKED.set(im, all); if (all[how]) return all[how]; const [a, b] = how.split(':'), q = document.createElement('canvas'); q.width = im.naturalWidth || im.width; q.height = im.naturalHeight || im.height; const x = q.getContext('2d'); x.drawImage(im, 0, 0);
  if (!b) { x.globalCompositeOperation = 'source-in'; x.fillStyle = a; x.fillRect(0, 0, q.width, q.height); } else { const d = x.getImageData(0, 0, q.width, q.height), n = parseInt(b.slice(1), 16); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 1] > 128) { d.data[i] = n >> 16; d.data[i + 1] = n >> 8 & 255; d.data[i + 2] = n & 255; } x.putImageData(d, 0, 0); }
  return all[how] = q;
}
// ---- logo placement ----
// Positions are two letters: t or b for the row, then l, c or r for the column. NATIVE is the row each account's templates are built around.
const NATIVE = { sportzine: 'b', detoxic: 't', weird: 't', flikotes: 'b' };
const SIDE = { l: 'left', c: 'center', r: 'right' };
// Lines up the marks that share a position (the icon goes on the outer side) and finds where they sit.
function group(pos, marks, edge) {
  const list = pos[1] === 'l' ? [...marks].reverse() : marks, w = list.reduce((a, m) => a + m.w, 0) + 20 * (list.length - 1), h = Math.max(...list.map(m => m.h));
  return { pos, list, w, h, x: pos[1] === 'l' ? edge.l : pos[1] === 'r' ? edge.r - w : edge.c - w / 2, y: pos[0] === 't' ? edge.t : edge.b - h };
}
const paintGroup = (c, g) => { let x = g.x; for (const m of g.list) { c.drawImage(m.im, x, g.y + (g.h - m.h) / 2, m.w, m.h); x += m.w + 20; } };
// Gradient from the corner (or the middle of the edge) that always reaches past the logo.
function glow(c, g, p, H, shade, under) {
  if (PLAIN) return;
  const l = g.pos[1], top = g.pos[0] === 't', cx = l === 'l' ? 0 : l === 'r' ? W : g.x + g.w / 2, cy = top ? 0 : H, dx = l === 'l' ? g.x + g.w : l === 'r' ? W - g.x : g.w / 2, dy = top ? g.y + g.h : H - g.y, R = Math.max(l === 'c' ? 340 : 520, 1.55 * Math.hypot(dx, dy)), f = c.createRadialGradient(cx, cy, 0, cx, cy, R);
  for (const [o, a] of [[0, 1], [.35, .92], [.6, .66], [.8, .24], [.92, .06], [1, 0]]) f.addColorStop(o, rgba(p.ground, a * Math.min(1, shade)));
  c.save(); if (under) c.globalCompositeOperation = 'destination-over'; c.fillStyle = f; c.fillRect(0, 0, W, H); c.restore();
}
const mark = (im, w) => ({ im, w, h: w * im.height / im.width });

// Clean frame: the picture, a border in the logo's colours, and the logo over a gradient from its corner.
function cleanFrame(c, s, p) {
  const H = s.H, b = s.brand, T = 28, at = s.pos || CORNER[b], edge = logoEdge(s, (b === 'weird' ? 36 : T + 3) + EDGE), by = {};
  if (s.logo) (by[at] ??= []).push(mark(s.logo, ({ sportzine: 225, detoxic: 102, weird: 202, flikotes: 232 }[b] || BRANDS[b].cleanW) * s.logoScale));
  if (s.logo2) (by[s.ipos || at] ??= []).push(mark(s.logo2, (s.logo ? 57 : 90) * s.iconScale));
  const gs = Object.entries(by).map(([k, m]) => group(k, m, edge)); gs.forEach(g => glow(c, g, p, H, s.shade)); gs.forEach(g => paintGroup(c, g));
  const ring = (o, w, k) => { c.lineWidth = w; c.strokeStyle = k; c.strokeRect(o + w / 2, o + w / 2, W - 2 * o - w, H - 2 * o - w); };
  if (BRANDS[b].cleanW) { ring(0, T, p.a); if (b === 'crimes') ring(T, 4, p.light ? p.ink : '#fff'); if (b === 'goszips') { ring(0, T, '#ffc22e'); ring(T, 5, '#c4075a'); const n = Math.round((W - T) / 57), m = Math.round((H - T) / 57); for (let i = 0; i < n; i++) for (const y of [T / 2, H - T / 2]) bulb(c, T / 2 + (W - T) * (i + (y > T ? 1 : 0)) / n, y, 6.5); for (let i = 1; i < m; i++) for (const x of [T / 2, W - T / 2]) bulb(c, x, T / 2 + (H - T) * i / m, 6.5); } }
  else if (b === 'sportzine') ring(0, T, p.a);
  else if (b === 'detoxic') { const g = c.createLinearGradient(0, 0, W, H);['#2f7bff', '#6a0bff', '#ff4df0'].forEach((q, i) => g.addColorStop(i / 2, q)); ring(0, T, g); }
  else if (b === 'weird') { ring(0, 18, '#ffdb00'); ring(18, 8, '#fff'); ring(26, 10, '#000'); }
  else { const g = c.createLinearGradient(0, 0, W, H);['#fff3cf', '#d9a650', '#f8dc9e', '#b97f2f', '#f3cf8a'].forEach((q, i) => g.addColorStop(i / 4, q)); ring(0, T, g); ring(T, 3, 'rgba(60,20,5,.6)'); }
}
for (const d of [Sz, D, Wd, Fk]) d.clean = cleanFrame;
// ---- one-account layouts and the carousel ----
const areaEnd = (s, end) => s.brand === 'sportzine' ? szBase(s, end) : s.brand === 'flikotes' ? fkBase(s, end) : end;
const pair2 = t => { const a = String(t || '').split('|').map(x => x.trim()); return [a[0] || '', a[1] || '']; };
const pct = (v, d) => { const n = parseFloat(v); return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) / 100 : d; };
const coverIn = (c, im, x, y, w, h, fx, fy) => { const iw0 = im.videoWidth || im.naturalWidth || im.width, ih0 = im.videoHeight || im.naturalHeight || im.height, k = Math.max(w / iw0, h / ih0), iw = iw0 * k, ih = ih0 * k; c.drawImage(im, x + (w - iw) * fx, y + (h - ih) * fy, iw, ih); };
const stroke = (c, pts, w, k) => { c.save(); c.strokeStyle = k; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); c.restore(); };

Object.assign(Sz, {
  score(c, s, p) {
    const H = s.H, end = szBase(s, sFoot(c, s, p)), [a, b] = String(s.f.stat || '0-0').split(/\s*[-–:]\s*/), [sa, sb] = pair2(s.f.sub), low = sa || sb ? 60 : 10, ny = end - low - 150, y = ny - 262, w = CX - 14;
    topFade(c, s, p); vfade(c, H, y - 380, H, [[0, rgba(p.ground, 0)], [380 / (H - y + 380), rgba(p.ground, .84 * s.shade)], [Math.min(1, 520 / (H - y + 380)), rgba(p.ground, .97 * s.shade)], [1, p.ground]]);
    c.fillStyle = p.a; c.fill(slab(-40, y, w + 40, 104, 26)); c.fillStyle = '#fff'; c.fill(slab(w + 16, y, W, 104, 26));
    const lx = (M - 20 + CX) / 2, rx = (CX + RX + 20) / 2, tw = CX - M - 40; line(c, (s.f.name || '').toUpperCase(), lx, y + 52, F.gothic(94), p.on, 'center', tw); line(c, (s.f.nameB || '').toUpperCase(), rx, y + 52, F.gothic(94), p.dark, 'center', tw);
    const win = num(a) >= num(b), lose = num(b) >= num(a); line(c, a, lx, ny, F.gothic(350), win ? p.a : p.ink, 'center', tw - 60); line(c, b || '0', rx, ny, F.gothic(350), lose ? p.a : p.ink, 'center', tw - 60);
    if (s.f.tag) { const q = shield(CX - 70, ny - 76, 140, 158); outlined(c, q, '#fff', [[14, p.ground]]); line(c, s.f.tag.toUpperCase(), CX, ny - 12, F.gothic(80), p.dark, 'center', 116); }
    line(c, sa, lx, end - 26, F.inter(28), p.ink, 'center', tw + 20); line(c, sb, rx, end - 26, F.inter(28), p.muted, 'center', tw + 20); drawLogo(c, { ...s, b: s.f.handle ? s.b - 60 : s.b });
  },
  // Pitch from above; names go goalkeeper first, then line by line as the formation reads
  lineup(c, s, p) {
    const H = s.H, end = szBase(s, sFoot(c, s, p)); c.fillStyle = rgba(p.ground, .9); c.fillRect(0, 0, W, H); let y = s.t; const right = (s.f.stat ? 250 : 0) + (s.logo2 ? 58 * s.iconScale + 36 : 0), f = fit(c, (s.f.head || '').toUpperCase(), s.f.hi, { font: F.gothic, w: RX - M - right, h: 170, start: 170, lh: .96, max: 1 });
    drawFit(c, f, M, y, 'left', sHi(p)); line(c, s.f.stat, RX - (s.logo2 ? 58 * s.iconScale + 36 : 0), y + f.height / 2, F.gothic(110), p.a, 'right', 230); y += f.height + 6; if (s.f.sub) { line(c, s.f.sub, M, y + 20, F.inter(30, 600), p.muted); y += 46; } y += 14;
    const B = end - 6, wT = (RX - M) * .8, wB = RX - M, X = (u, t) => CX + (u - .5) * (wT + (wB - wT) * t), Y = t => y + (B - y) * t, P = (...a) => { const q = new Path2D(); a.forEach(([u, t], i) => i ? q.lineTo(X(u, t), Y(t)) : q.moveTo(X(u, t), Y(t))); return q; };
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#175c34' : '#1b6b3d'; c.fill(P([0, i / 8], [1, i / 8], [1, (i + 1) / 8 + .002], [0, (i + 1) / 8 + .002])); }
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 5; for (const a of [[[.02, .015], [.98, .015], [.98, .985], [.02, .985], [.02, .012]], [[.02, .47], [.98, .47]], [[.26, .015], [.26, .14], [.74, .14], [.74, .015]], [[.26, .985], [.26, .84], [.74, .84], [.74, .985]]]) c.stroke(P(...a)); c.beginPath(); c.ellipse(CX, Y(.47), wB * .13, (B - y) * .085, 0, 0, 7); c.stroke();
    const lines = (String(s.f.stat || '').match(/\d+/g) || []).map(Number).filter(n => n > 0 && n < 7), form = lines.length > 1 && lines.reduce((a, b) => a + b, 0) === 10 ? lines : [4, 3, 3], spots = [[.5, .905]];
    form.forEach((n, i) => { const t = .7 - (form.length > 1 ? i / (form.length - 1) : 0) * .6; for (let k = 0; k < n; k++) { const u = n === 1 ? .5 : .5 + (k / (n - 1) - .5) * (n === 2 ? .4 : n === 3 ? .66 : .76); spots.push([u, t - (n > 3 ? .035 * (1 - Math.abs(u - .5) * 2.6) * -1 : 0)]); } });
    const names = (s.f.rows || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, 11), z = Math.min(84, (B - y) * .078); spots.forEach(([u, t], i) => { const q = (names[i] || '').split('|').map(k => k.trim()), no = q.length > 1 ? q[0] : String(i + 1), nm = q.length > 1 ? q[1] : q[0], x = X(u, t), yy = Y(t);
      c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 14; c.shadowOffsetY = 8; c.fillStyle = i ? p.a : '#fff'; c.fill(shield(x - z / 2, yy - z / 2, z, z * 1.12)); c.restore(); line(c, no, x, yy - 1, F.gothic(z * .74), i ? p.on : p.dark, 'center', z - 16); if (nm) { c.font = F.inter(25, 700); const nw = Math.min(196, c.measureText(nm).width + 24); c.fillStyle = '#0c0a11'; c.fillRect(x - nw / 2, yy + z * .62, nw, 38); line(c, nm, x, yy + z * .62 + 19, F.inter(25, 700), '#fff', 'center', nw - 16); } }); drawLogo(c, { ...s, b: s.f.handle ? s.b - 60 : s.b });
  },
  deal(c, s, p) {
    const H = s.H, end = szBase(s, sFoot(c, s, p)), rows = rowsOf(s.f.rows, 3), [from, to] = pair2(s.f.sub), ry = end - (rows.length ? 118 : 0), cy = ry - (from || to ? 150 : 10), f = fit(c, (s.f.name || '').toUpperCase(), '', { font: F.gothic, w: RX - M, h: 230, start: 230, lh: .95, max: 1, min: 80 }), y = cy - f.height - 8; topFade(c, s, p); botFade(c, s, p, y); drawFit(c, f, M, y, 'left', { ink: p.ink });
    if (from || to) { const w = (RX - M - 80) / 2; c.fillStyle = p.light ? 'rgba(18,19,24,.16)' : 'rgba(255,255,255,.18)'; c.fill(slab(M - 14, cy, w, 118, 24)); c.fillStyle = p.a; c.fill(slab(RX - w - 10, cy, w, 118, 24)); line(c, from.toUpperCase(), M - 2 + w / 2, cy + 59, F.gothic(88), p.ink, 'center', w - 50); line(c, to.toUpperCase(), RX + 2 - w / 2, cy + 59, F.gothic(88), p.on, 'center', w - 50); const m = (M + RX) / 2; stroke(c, [[m - 26, cy + 59], [m + 28, cy + 59]], 11, p.ink); stroke(c, [[m + 8, cy + 38], [m + 29, cy + 59], [m + 8, cy + 80]], 11, p.ink); }
    const cw = (RX - M) / Math.max(1, rows.length); rows.forEach((r, i) => { const x = M + i * cw; if (i) { c.fillStyle = p.light ? 'rgba(18,19,24,.25)' : 'rgba(255,255,255,.25)'; c.fillRect(x - 26, ry + 6, 3, 100); } line(c, r[0], x, ry + 18, F.inter(28), p.muted, 'left', cw - 40); line(c, (r[1] || '').toUpperCase(), x, ry + 74, F.gothic(84), p.ink, 'left', cw - 44); });
    if (s.f.tag) { const top = s.t + (s.logo2 ? 64 * s.iconScale + 50 : 0) + 106; c.save(); c.translate(FX - 190, top); c.rotate(.13); c.strokeStyle = p.a; c.lineWidth = 11; c.strokeRect(-190, -86, 380, 172); c.lineWidth = 4; c.strokeRect(-174, -70, 348, 140); line(c, s.f.tag.toUpperCase(), 0, 0, F.gothic(122), p.a, 'center', 320); c.restore(); } drawLogo(c, { ...s, b: s.f.handle ? s.b - 60 : s.b });
  }
});

Object.assign(D, {
  // The main picture is "after"; s.photo2 is "before" and is painted into the overlay
  split(c, s, p) {
    const k = (s.b + 64) / 1440, Y = y => y * k, end = foot(c, s, p.muted, F.sora(26, 600)), [ta, tb] = pair2(s.f.tag), mid = [[0, 1130], [350, 640], [560, 830], [1080, 130]].map(([x, y]) => [x, Y(y)]); c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); [...mid].reverse().forEach(q => c.lineTo(...q)); c.closePath(); c.clip();
    if (s.photo2) coverIn(c, s.photo2, -200, 0, W + 200, Y(1130), pct(s.f.sx, .5), pct(s.f.sy, .3)); else { c.fillStyle = lin3(c, s.H); c.fillRect(0, 0, W, Y(1140)); } vfade(c, s.H, 0, s.t + 220, [[0, rgba(p.ground, .55 * s.shade)], [1, rgba(p.ground, 0)]]); c.restore();
    const sub = s.f.sub ? 60 : 0, f = fit(c, s.f.head, s.f.hi, { font: F.sora, w: RX - M, h: Y(270), start: 92, lh: 1.1, max: 3 }), y = end - sub - f.height; vfade(c, s.H, y - 340, s.H, [[0, rgba(p.ground, 0)], [340 / (s.H - y + 340), rgba(p.ground, .84 * s.shade)], [Math.min(1, 560 / (s.H - y + 340)), rgba(p.ground, .98)], [1, p.ground]]);
    c.save(); c.shadowColor = '#7a2bff'; c.shadowBlur = 46; const q = new Path2D(); [[-20, 1160], [335, 612], [365, 605], [560, 785], [1100, 80], [585, 868], [552, 872], [358, 690]].forEach(([a, b], i) => i ? q.lineTo(a, Y(b)) : q.moveTo(a, Y(b))); q.closePath(); c.fillStyle = '#fff'; c.fill(q); c.restore();
    const L = drawLogo(c, s); dTag(c, p, ta, M, Math.max(L.bottom, s.t) + 44); if (tb) { c.font = F.sora(28, 700); dTag(c, p, tb, RX - c.measureText(tb.toUpperCase()).width - 64, Y(640)); } drawFit(c, f, M, y, 'left', { ink: p.ink, hi: dGrad(p) }); line(c, s.f.sub, M, end - 20, F.sora(32, 500), p.muted);
  },
  // The picture shows through the letters
  statement(c, s, p) {
    c.fillStyle = p.ground; c.fillRect(0, 0, W, s.H); const L = drawLogo(c, s), end = foot(c, s, p.muted, F.sora(26, 600)) - (s.f.sub ? 78 : 0), y0 = L.bottom + 40, hh = end - y0, words = (s.f.head || ' ').toUpperCase().split(/\n/).map(l => l.trim()).filter(Boolean); let lines = words;
    c.font = F.sora(200); const wOf = t => c.measureText(t).width, cap = c.measureText('H').actualBoundingBoxAscent, gap = 26;
    if (words.length < 2) { // choose the line breaks that stretch the letters least
      const w = (words[0] || ' ').split(/\s+/), best = { e: 1e9 }; for (let m = 0; m < 1 << Math.min(9, w.length - 1); m++) { const L2 = [[w[0]]]; for (let i = 1; i < w.length; i++) m >> (i - 1) & 1 ? L2.push([w[i]]) : L2.at(-1).push(w[i]); if (L2.length > 6) continue; const T = L2.map(a => a.join(' ')), h = (hh - gap * (T.length - 1)) / T.length, e = Math.max(...T.map(t => Math.abs(Math.log(h / cap / ((RX - M) / wOf(t)))))); if (e < best.e) Object.assign(best, { e, T }); } lines = best.T; }
    const h0 = (hh - gap * (lines.length - 1)) / lines.length, hs = lines.map(t => Math.min(h0, cap * (RX - M) / wOf(t) * 1.5)), tot = hs.reduce((a, b) => a + b, 0) + gap * (lines.length - 1); let y = y0 + (hh - tot) / 2; c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = F.sora(200);
    lines.forEach((t, i) => { const m = c.measureText(t), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight; c.save(); c.translate(M, y + hs[i]); c.scale((RX - M) / w, hs[i] / cap); c.fillText(t, m.actualBoundingBoxLeft, 0); c.restore(); y += hs[i] + gap; }); c.restore(); line(c, s.f.sub, M, end + 52, F.sora(38, 600), p.ink);
  }
});
const lin3 = (c, H) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2a3038'); g.addColorStop(1, '#12151a'); return g; };

const PF = (z, w = 900) => `${w} ${z}px "Playfair Display", Georgia, serif`;
Object.assign(Wd, {
  paper(c, s, p) {
    const K = '#17120c', x0 = s.video ? M : 56, x1 = s.video ? RX : 1024, w = x1 - x0, mx = (x0 + x1) / 2, H = s.H; c.fillStyle = '#f1e6cc'; c.fillRect(0, 0, W, H); let r = 77; const rn = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 4200; i++) { c.fillStyle = `rgba(90,60,20,${rn() * .09})`; c.fillRect(rn() * W, rn() * H, 3, 3); }
    const L = drawLogo(c, s); let y = s.free ? s.t - (s.video ? 0 : 6) : L.bottom + 10; const rule = (yy, h = 3) => { c.fillStyle = K; c.fillRect(x0, yy, w, h); }, text = (t, x, yy, tw, maxY) => { c.font = PF(26, 400); c.fillStyle = K; c.textAlign = 'left'; c.textBaseline = 'top'; wrap(c, toWords(t || '', ''), tw).slice(0, Math.max(0, Math.floor((maxY - yy) / 33))).forEach((l, i) => c.fillText(l.map(o => o.t).join(' '), x, yy + i * 33)); };
    line(c, s.f.tag, mx, y + 60, `700 166px UnifrakturCook, "Playfair Display", serif`, K, 'center', w - 10); y += 146; rule(y, 5); line(c, new Date().toLocaleDateString('en-GB', { weekday: 'long' }), x0 + 8, y + 30, PF(26, 400), K, 'left', w * .22); line(c, 'All the news nobody asked for', mx, y + 30, PF(26, 400), K, 'center', w * .46); line(c, 'Price: one turnip', x1 - 8, y + 30, PF(26, 400), K, 'right', w * .24); rule(y + 54); y += 68;
    const f = fit(c, (s.f.head || '').toUpperCase(), '', { font: q => PF(q), w, h: H * .155, start: 156, lh: 1, max: 2 }); drawFit(c, f, mx, y, 'center', { ink: K }); y += f.height + 16; rule(y); y += 20;
    const [story, ...ads] = (s.f.rows || '').split('\n').filter(q => q.trim()), end = foot(c, s, K, PF(28, 400)), ad = ads.slice(0, 2).map(pair2), low = ad.length ? 176 : 0, ph = Math.max(200, end - low - y - (s.f.sub ? 44 : 10)), side = story || s.f.name, pw = side ? w * .66 : w, b = s.box = { x: x0, y, w: pw, h: ph, tone: 'news' }, q = new Path2D(); q.rect(b.x, b.y, b.w, b.h); punch(c, q);
    c.save(); c.clip(q); c.fillStyle = 'rgba(0,0,0,.17)'; c.beginPath(); for (let a = 0; a < b.w; a += 8) for (let d = 0; d < b.h; d += 8) c.rect(b.x + a + (d / 8 % 2) * 4, b.y + d, 3.4, 3.4); c.fill(); c.restore(); c.strokeStyle = K; c.lineWidth = 3; c.stroke(q); if (side) { const sx = x0 + pw + 26, sw = x1 - sx; const n = s.f.name ? fit(c, s.f.name.toUpperCase(), '', { font: z => PF(z), w: sw, h: 96, start: 40, lh: 1.08, max: 2, min: 20 }) : null; if (n) drawFit(c, n, sx, y - 4, 'left', { ink: K }); text(story, sx, y + (n ? n.height + 10 : 0), sw, y + ph + 30); }
    line(c, s.f.sub, x0, y + ph + 24, F.serif(26), K, 'left', w); if (ad.length) { const ay = end - low + 8; rule(ay); ad.forEach(([a, t], i) => { const aw = w / ad.length, ax = x0 + i * aw; line(c, a.toUpperCase(), ax, ay + 32, PF(32), K, 'left', aw - 30); text(t, ax, ay + 60, aw - 40, end + 4); }); }
  },
  cctv(c, s, p) {
    const H = s.H; c.fillStyle = 'rgba(0,0,0,.2)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); const g = c.createRadialGradient(540, H * .48, H * .28, 540, H * .48, H * .7); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${.8 * s.shade})`); c.fillStyle = g; c.fillRect(0, 0, W, H); s.box = { x: 0, y: 0, w: W, h: H, tone: 'cctv' };
    c.strokeStyle = '#fff'; c.lineWidth = 6; for (const [x, a] of [[40, 1], [W - 40, -1]]) { const y = s.video ? s.t - 26 : 40; c.beginPath(); c.moveTo(x, y + 80); c.lineTo(x, y); c.lineTo(x + 80 * a, y); c.stroke(); }
    const T = z => `700 ${z}px "Courier Prime", monospace`, L = drawLogo(c, s), own = !s.free, al = own && s.logoX === 'left' ? 'right' : 'left', tx = al === 'right' ? RX : M, ty = own && s.logoX === 'center' ? L.bottom + 40 : s.t + 34, mw = own && s.logoX !== 'center' ? RX - M - 250 : RX - M; c.font = T(44); const rw = c.measureText('REC').width; line(c, 'REC', al === 'right' ? tx : tx + 44, ty, T(44), '#fff', al); c.fillStyle = '#ff2b2b'; c.beginPath(); c.arc(al === 'right' ? tx - rw - 28 : tx + 16, ty, 16, 0, 7); c.fill(); line(c, s.f.sub, tx, ty + 50, T(38), '#fff', al, mw); line(c, s.f.name, tx, ty + 96, T(38), '#fff', al, mw);
    const end = foot(c, s, '#fff', F.pixel(34)) - 28, f = fit(c, (s.f.head || '').toUpperCase(), s.f.hi, { font: F.block, w: RX - M - 70, h: H * .16, start: 72, lh: 1.1, max: 3 }), h = f.height + 52, y = end - h, cx = 60 + pct(s.f.sx, .7) * 960, cy = ty + 150 + pct(s.f.sy, .5) * Math.max(100, y - ty - 260), R = 60 + pct(s.f.ss, .5) * 260;
    c.save(); c.strokeStyle = '#ff2030'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); for (let a = 0; a < 6.75; a += .12) c.lineTo(cx + Math.cos(a - 1) * (R + a * R * .025), cy + Math.sin(a - 1) * (R * .88 + a * R * .022)); c.stroke(); c.restore();
    if (s.f.tag) { c.font = F.pixel(42); const w = c.measureText(s.f.tag.toUpperCase()).width + 48, left = cx > W / 2, lx = left ? M + 6 : RX - w - 6, up = cy - R - 210 > ty + 130, ly = up ? cy - R - 190 : Math.min(y - 130, cy + R + 100), ax = Math.max(lx + 30, Math.min(lx + w - 30, cx + (left ? -1 : 1) * R * 1.5)), ay = up ? ly + 92 : ly - 24, d = Math.hypot(cx - ax, cy - ay), ex = cx - (cx - ax) / d * (R + 44), ey = cy - (cy - ay) / d * (R + 44), t = Math.atan2(ey - ay, ex - ax);
      if (d > R + 70) { stroke(c, [[ax, ay], [ex, ey]], 14, '#ff2030'); stroke(c, [[ex - 48 * Math.cos(t - .5), ey - 48 * Math.sin(t - .5)], [ex, ey], [ex - 48 * Math.cos(t + .5), ey - 48 * Math.sin(t + .5)]], 14, '#ff2030'); } wTag(c, { a: '#ffdb00', on: '#000' }, s.f.tag, lx, ly, left ? -.04 : .04); }
    if (s.f.head) { outlined(c, cut(M, y, RX - M, h, 30), '#000', [[44, '#ffdb00'], [22, '#fff']]); drawFit(c, f, CX, y + 26, 'center', wOn(p)); }
  }
});

Object.assign(Fk, {
  poster(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end), cr = (s.f.rows || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, 3), rel = s.f.sub ? 66 : 0, yc = base - rel - cr.length * 38 - 6; vfade(c, H, 0, s.t + 260, [[0, sh(p, .85 * s.shade)], [1, sh(p, 0)]]);
    const words = (s.f.head || ' ').toUpperCase(); c.font = F.anton(200); const one = c.measureText(words).width, two = one > 1900 || words.includes('\n'), L = two && !words.includes('\n') ? (() => { const w = words.split(/\s+/); let b = 1, e = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(c.measureText(w.slice(0, i).join(' ')).width - c.measureText(w.slice(i).join(' ')).width); if (d < e) { e = d; b = i; } } return [w.slice(0, b).join(' '), w.slice(b).join(' ')].filter(Boolean); })() : words.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 3);
    c.font = F.anton(200); const cap = c.measureText('H').actualBoundingBoxAscent, hs = L.map(t => Math.min(L.length > 1 ? 210 : 270, cap * (RX - M) / c.measureText(t).width * 1.6)), tot = hs.reduce((a, b) => a + b, 0) + 22 * (L.length - 1); let y = yc - 28 - tot; vfade(c, H, y - 420, H, [[0, sh(p, 0)], [.42, sh(p, .86 * s.shade)], [1, sh(p, 1)]]);
    L.forEach((t, i) => { c.save(); c.font = F.anton(200); const m = c.measureText(t), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight; c.translate(M, y + hs[i]); c.scale(Math.min((RX - M) / w, hs[i] / cap * 1.15), hs[i] / cap); c.fillStyle = gold(0, 0, -cap, cap * 1.25); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; const slack = (RX - M) / Math.min((RX - M) / w, hs[i] / cap * 1.15) - w; c.fillText(t, m.actualBoundingBoxLeft + slack / 2, 0); c.restore(); y += hs[i] + 22; });
    cr.forEach((t, i) => line(c, t, CX, yc + 19 + i * 38, F.anton(26), p.muted, 'center', RX - M, 2)); line(c, (s.f.sub || '').toUpperCase(), CX, base - 28, F.anton(46), gold(0, 0, base - 50, 50), 'center', RX - M, 4); line(c, (s.f.tag || '').toUpperCase(), CX, s.t + 24, F.anton(34), '#fff3cf', 'center', RX - M, 6); drawLogo(c, { ...s, b: end });
  },
  // Two widescreen frames from one picture: the whole shot, then a close-up
  stills(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.anton(28)), base = fkBase(s, end); velvet(c, s, p); let y = s.t; if (s.f.name || s.f.stat) { line(c, (s.f.name || '').toUpperCase(), M, y + 34, F.anton(62), gold(0, 0, y, 70), 'left', RX - M - 190, 2); line(c, s.f.stat, RX, y + 34, F.anton(46), p.ink, 'right', 170); y += 92; }
    const low = s.f.tag ? 84 : 12, h = Math.min(470, (base - low - y - 32) / 2), a = { x: 0, y: y + 8, w: W, h }, b = { x: 0, y: y + h + 22, w: W, h, zoom: 1.4 + pct(s.f.ss, .5) * 2.2, fx: pct(s.f.sx, .5), fy: pct(s.f.sy, .35) }; for (const q of [a, b]) { const r = new Path2D(); r.rect(q.x, q.y, q.w, q.h); punch(c, r); vfade(c, H, q.y + h * .55, q.y + h, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.5)']]); } s.box = { ...a, also: b }; c.fillStyle = '#d9a650'; for (const yy of [y, y + h + 12, y + 2 * h + 26]) c.fillRect(0, yy, W, 6);
    const sub = (t, bot) => { if (!t) return; const f = fit(c, t, '', { font: z => F.inter(z, 600), w: RX - M - 40, h: h * .5, start: 46, lh: 1.22, max: 3 }); c.font = f.font; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; f.lines.forEach((l, i) => { const q = l.map(o => o.t).join(' '), yy = bot - 34 - (f.lines.length - 1 - i) * f.lh; c.strokeStyle = '#000'; c.lineWidth = 11; c.strokeText(q, CX, yy); c.fillStyle = '#ffe45c'; c.fillText(q, CX, yy); }); }; sub(s.f.head, a.y + h); sub(s.f.sub, b.y + h);
    line(c, s.f.tag, CX, y + 2 * h + 76, F.serif(38), p.ink, 'center'); drawLogo(c, { ...s, b: end });
  }
});

// Carousel: slide 0 is the cover, the rest come from the rows
const slideCount = f => rowsOf(f.rows, 9).length + 1;
function carousel(c, s, p) {
  const b = s.brand, H = s.H, rows = rowsOf(s.f.rows, 9), n = Math.max(0, Math.min(rows.length, s.slide | 0)), end = areaEnd(s, foot(c, s, p.muted || p.ink, F.inter(26))), up = t => b === 'detoxic' ? t || '' : (t || '').toUpperCase();
  const Q = { sportzine: { h: F.gothic, z: 210, lh: .97, body: z => F.inter(z, 500), o: sHi(p), sw: 72, no: 170 }, detoxic: { h: F.sora, z: 124, lh: 1.08, body: z => F.sora(z, 500), o: { ink: p.ink, hi: dGrad(p) }, sw: 36, no: 116 }, weird: { h: F.block, z: 132, lh: 1.08, body: F.block, o: wText(p), sw: 36, no: 116 }, flikotes: { h: F.anton, z: 170, lh: 1.15, body: F.serif, o: { ink: p.ink, hi: gold }, sw: 42, no: 116 } }[b];
  const acc = (x = M, w = RX - M) => { if (b !== 'detoxic') return b === 'flikotes' ? '#e3b566' : p.a; const g = c.createLinearGradient(x, 0, x + w, 0); ['#2f62ff', '#6a0bff', '#d021e0'].forEach((k, i) => g.addColorStop(i / 2, k)); return g; }, on = b === 'detoxic' ? '#fff' : b === 'flikotes' ? '#2a0709' : p.on, ink = b === 'weird' && !n ? '#fff' : p.ink, y = end - 46;
  if (!n) {
    const f = fit(c, up(s.f.head), s.f.hi, { font: Q.h, w: RX - M, h: H * .42, start: Q.z, lh: Q.lh, max: 5 }), ty = y - 78 - f.height, g = b === 'weird' ? '#000000' : b === 'flikotes' ? '#160304' : p.ground; vfade(c, H, ty - 420, H, [[0, rgba(g, 0)], [420 / (H - ty + 420), rgba(g, .72 * s.shade)], [Math.min(1, 720 / (H - ty + 420)), rgba(g, .94 * s.shade)], [1, g]]); vfade(c, H, 0, s.t + 180, [[0, 'rgba(0,0,0,.45)'], [1, 'rgba(0,0,0,0)']]); drawFit(c, f, M, ty, 'left', b === 'weird' ? { ink: '#fff', box: p.a, boxInk: p.on } : Q.o);
    if (rows.length) { const w = 266, x = RX - w; c.fillStyle = acc(x, w); if (b === 'sportzine') c.fill(slab(x - 4, y - 46, w - 14, 92)); else if (b === 'detoxic') c.fill(dShape(x, y - 46, w, 92)); else if (b === 'weird') c.fill(cut(x, y - 46, w, 92, 20)); else { c.beginPath(); c.roundRect(x, y - 46, w, 92, 46); c.fill(); } line(c, up('Swipe'), x + 34, y, Q.h(Q.sw), on, 'left', 130); stroke(c, [[x + 184, y], [x + 230, y]], 8, on); stroke(c, [[x + 212, y - 18], [x + 231, y], [x + 212, y + 18]], 8, on); }
  } else {
    const mh = Math.round(H * .39); if (b === 'flikotes') velvet(c, s, p); else { c.fillStyle = p.ground; c.fillRect(0, 0, W, H); } const q = new Path2D(); q.rect(0, 0, W, mh); punch(c, q); s.box = { x: 0, y: 0, w: W, h: mh }; if (b === 'weird') { c.fillStyle = '#000'; c.fillRect(0, mh, W, 14); c.fillStyle = p.a; c.fillRect(0, mh + 14, W, 20); } else { c.fillStyle = acc(0, W); c.fillRect(0, mh, W, 10); }
    c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 24; c.fillStyle = acc(M, 700); if (b === 'sportzine') c.fill(shield(M, mh - 96, 176, 200)); else if (b === 'detoxic') c.fill(dShape(M, mh - 90, 190, 190)); else if (b === 'weird') c.fillRect(M, mh - 90, 180, 190); else { c.beginPath(); c.roundRect(M, mh - 90, 186, 186, 62); c.fill(); } c.restore(); line(c, String(n), M + (b === 'detoxic' ? 80 : b === 'sportzine' ? 88 : 91), mh - (b === 'sportzine' ? 8 : 0) + 4, Q.h(Q.no), on, 'center', 130);
    const f = fit(c, up(rows[n - 1][0]), '', { font: Q.h, w: RX - M, h: H * .2, start: Q.z * .84, lh: Q.lh, max: 3 }), ty = mh + 150; drawFit(c, f, M, ty, 'left', Q.o); const room = y - 60 - ty - f.height - 30; if (rows[n - 1][1] && room > 40) { const d = fit(c, rows[n - 1].slice(1).join(' | '), '', { font: Q.body, w: RX - M, h: room, start: b === 'weird' ? 44 : 50, lh: 1.34, max: 8 }); drawFit(c, d, M, ty + f.height + 30, 'left', { ink }); }
  }
  let x = M; for (let i = 0; i <= rows.length; i++) { const w = i === n ? 54 : 18; c.fillStyle = i === n ? acc(x, 200) : ink; c.globalAlpha = i === n ? 1 : .38; c.beginPath(); c.roundRect(x, y - 8, w, 16, b === 'sportzine' || b === 'weird' ? 0 : 8); c.fill(); x += w + 16; } c.globalAlpha = 1; drawLogo(c, { ...s, b: s.f.handle ? s.b - 60 : s.b });
}
for (const d of [Sz, D, Wd, Fk]) d.carousel = carousel;

// ---- placing the picture ----
// The part of the box the text, colour blocks and gradients leave clear, read from the finished overlay.
let PROBE;
function clearArea(over, box) {
  const n = 160, w = 24, p = PROBE ??= document.createElement('canvas'); p.width = w; p.height = n; const x = p.getContext('2d', { willReadFrequently: true }); x.drawImage(over, box.x, box.y, box.w, box.h, 0, 0, w, n);
  const a = x.getImageData(0, 0, w, n).data; let best = [0, 0], from = -1;
  for (let i = 0; i <= n; i++) { let sum = 0; if (i < n) for (let k = 0; k < w; k++) sum += a[(i * w + k) * 4 + 3]; const open = i < n && sum / w < 128; if (open && from < 0) from = i; if (!open && from >= 0) { if (i - from > best[1] - best[0]) best = [from, i]; from = -1; } }
  const h = best[1] - best[0]; return h < n * .15 ? { ...box } : { x: box.x, y: box.y + box.h * best[0] / n, w: box.w, h: box.h * h / n };
}
// m: fit 'fill' covers the whole box, 'clear' covers the clear area, 'whole' shows all of the picture inside it; then zoom, and dx, dy to move it.
// Keeps the picture in view, and writes the limited dx and dy back to m.
const newPlace = () => ({ fit: 'fill', zoom: 1, dx: 0, dy: 0 });
function placeMedia(w, h, box, m, clear, high = .3) {
  const A = m.fit === 'fill' ? box : clear || box, k = Math[m.fit === 'whole' ? 'min' : 'max'](A.w / w, A.h / h) * m.zoom, pw = w * k, ph = h * k;
  const x0 = A.x + (A.w - pw) / 2, y0 = A.y + (A.h - ph) * (ph > A.h ? high : .5), lim = (v, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), v));
  let x = x0 + m.dx, y = y0 + m.dy; const seeW = Math.min(pw, box.w) * .3, seeH = Math.min(ph, box.h) * .3;
  x = m.fit === 'fill' && pw >= box.w - 1 ? lim(x, box.x + box.w - pw, box.x) : lim(x, box.x + seeW - pw, box.x + box.w - seeW); y = lim(y, box.y + seeH - ph, box.y + box.h - seeH);
  // A gap under 16px closes, so a small slip leaves no thin strip.
  const shut = (v, size, a, b) => size < b - a ? v : v > a && v < a + 16 ? a : v + size < b && v + size > b - 16 ? b - size : v; x = shut(x, pw, box.x, box.x + box.w); y = shut(y, ph, box.y, box.y + box.h);
  m.dx = x - x0; m.dy = y - y0; return [x, y, pw, ph];
}
// Paints the photo or video frame. draw(x, y, w, h) places it; geo is where the main picture lands. Some layouts show it twice or tint it.
// Where the picture does not reach the box's edge, its edge softens into a blurred copy of itself, or into the colour already there ('plain').
const MIX = {}, sheet = (k, w, h) => { const q = MIX[k] ??= document.createElement('canvas'); if (q.width !== w || q.height !== h) { q.width = w; q.height = h; } else { const x = q.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); } return q; };
function drawMedia(c, box, geo, draw, back) {
  const [x, y, w, h] = geo, r = box.x + box.w, d = box.y + box.h, gap = [x > box.x + 1, y > box.y + 1, x + w < r - 1, y + h < d - 1];
  if (!gap.some(Boolean)) draw(...geo);
  else {
    const cv = c.canvas; c.save(); c.beginPath(); c.rect(box.x, box.y, box.w, box.h); c.clip(); c.imageSmoothingQuality = 'high';
    if (back !== 'plain') {
      const k = Math.max(box.w / w, box.h / h) * 1.1; draw(box.x + (box.w - w * k) / 2, box.y + (box.h - h * k) / 2, w * k, h * k); let src = [cv, box.x, box.y, box.w, box.h];
      [270, 70, 20, 71, 271].forEach(z => { const q = sheet('b' + z, z, Math.max(6, Math.round(z * box.h / box.w))), o = q.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(...src, 0, 0, q.width, q.height); src = [q, 0, 0, q.width, q.height]; });
      c.drawImage(...src, box.x, box.y, box.w, box.h); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(box.x, box.y, box.w, box.h);
    }
    const B = sheet('over', cv.width, cv.height), o = B.getContext('2d'), key = [x, y, w, h, box.x, box.y, box.w, box.h, cv.height].map(Math.round).join();
    if (MIX.key !== key) { // the picture's shape, soft on the sides that show
      const q = sheet('mask', cv.width, cv.height).getContext('2d'), f = Math.min(60, w * .12, h * .12), X = gap[0] ? x : box.x - 2, Y = gap[1] ? y : box.y - 2, R = gap[2] ? x + w : r + 2, D = gap[3] ? y + h : d + 2; q.fillStyle = '#000'; q.fillRect(X, Y, R - X, D - Y); q.globalCompositeOperation = 'destination-out';
      [[X, 0, X + f, 0], [0, Y, 0, Y + f], [R, 0, R - f, 0], [0, D, 0, D - f]].forEach((e, i) => { if (!gap[i]) return; const g = q.createLinearGradient(...e); g.addColorStop(0, '#000'); g.addColorStop(.5, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; i % 2 ? q.fillRect(X, Math.min(e[1], e[3]), R - X, f) : q.fillRect(Math.min(e[0], e[2]), Y, f, D - Y); }); MIX.key = key;
    }
    o.drawImage(cv, 0, 0); o.globalCompositeOperation = 'destination-out'; o.drawImage(MIX.mask, 0, 0); draw(...geo); c.drawImage(B, 0, 0); c.restore();
  }
  const b = box.also;
  if (b) { c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip(); const z = Math.max(b.zoom * Math.max(1, box.w / geo[2]), b.w / geo[2], b.h / geo[3]), w = geo[2] * z, h = geo[3] * z; draw(b.x + (b.w - w) * b.fx, b.y + (b.h - h) * b.fy, w, h); c.restore(); }
  tone(c, box);
}
function tone(c, box) {
  if (!box.tone) return; c.save(); c.beginPath(); c.rect(box.x, box.y, box.w, box.h); c.clip(); const lay = (op, k) => { c.globalCompositeOperation = op; c.fillStyle = k; c.fillRect(box.x, box.y, box.w, box.h); };
  if (box.tone === 'news') { lay('saturation', '#808080'); lay('soft-light', 'rgba(255,255,255,.35)'); lay('multiply', '#f1e6cc'); } else { lay('saturation', 'rgba(128,128,128,.88)'); lay('multiply', '#8fbfa6'); } c.restore();
}

const DRAW = { sportzine: Sz, detoxic: D, weird: Wd, flikotes: Fk };

// Paints the overlay for a design; returns the box the photo or video fills. d.plain leaves out the gradient behind the logo.
// The film poster keeps its top fade while a line of text sits on it.
function drawOverlay(canvas, d) {
  PLAIN = !!d.plain && !(d.layout === 'poster' && d.f.tag);
  try { return paintOverlay(canvas, d); } finally { PLAIN = false; }
}
function paintOverlay(canvas, d) {
  const H = d.video ? 1920 : 1440; setEdges(d.brand, d.video); canvas.width = W; canvas.height = H; const c = CTX = canvas.getContext('2d');
  const s = { ...d, H, t: d.video ? SAFE.top : 64, b: H - (d.video ? SAFE.bottom : 64), box: { x: 0, y: 0, w: W, h: H }, cols: [], free: false, iconScale: d.iconScale ?? d.logoScale }, p = typeof d.scheme === 'object' ? d.scheme : BRANDS[d.brand].schemes[d.scheme];
  if (p.mark && s.logo && !(d.layout === 'evidence' && p.light)) s.logo = inkOf(s.logo, p.mark);
  if (d.layout === 'clean') { cleanFrame(c, s, p); return s.box; }
  // d.pos and d.ipos place the logo and the icon; empty means the template's own spot.
  const B = BRANDS[d.brand], row = NATIVE[d.brand], home = LAYOUTS[d.layout].pos, pos = d.pos || home || row + (d.logoX || B.logoX)[0], ipos = d.ipos || 'tr', own = s.logo && pos[0] === row && !(s.logo2 && ipos === pos), edge = logoEdge(s), by = {};
  s.free = !own; s.logoX = SIDE[pos[1]];
  if (s.logo && !own) (by[pos] ??= []).push(mark(s.logo, B.logoW * s.logoScale));
  if (s.logo2 && !(own && ipos === 'tr')) { (by[ipos] ??= []).push(mark(s.logo2, (ipos[0] === 'b' || ipos === pos ? 46 : 58) * s.iconScale)); s.logo2 = null; }
  const gs = Object.entries(by).map(([k, m]) => group(k, m, edge)), tall = q => Math.max(0, ...gs.filter(g => g.pos[0] === q).map(g => g.h));
  // Text makes room for whatever is not in its own spot. An icon beside the template's own logo needs no extra space.
  const up = tall('t'), low = tall('b'); if (up && !(own && row === 't')) s.t = Math.max(s.t, edge.t + up + 28);
  if (own && row === 'b') { if (!d.video) s.b = H - 32; if (s.f.handle) s.b = Math.min(s.b, edge.b - B.logoW * s.logoScale * s.logo.height / s.logo.width - 12); } // the handle goes above the logo
  else if (low) s.b = Math.min(s.b, edge.b - low - 30);
  s.low = !!low; s.cols = own && row === 'b' ? [pos[1], ...gs.filter(g => g.pos[0] === 'b').map(g => g.pos[1])] : [];
  const t0 = d.video ? SAFE.top : 64; FLIP = d.brand === 'weird' && pos === 'tr' ? t0 + 270 : 0; BARE = d.brand === 'weird' && pos[0] === 'b' && (d.layout === 'frame' || d.layout === 'quote') ? t0 + 170 : 0; DRAW[d.brand][d.layout](c, s, p); FLIP = BARE = 0;
  // A logo the person placed over the picture gets the same soft gradient as the Clean frame.
  const lit = [...gs]; if (own && d.pos) lit.push(group(pos, [mark(s.logo, B.logoW * s.logoScale)], edge));
  if (!LAYOUTS[d.layout].noGlow) for (const g of lit) { const x = g.x + g.w / 2, y = g.y + g.h / 2, q = s.box; if (x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h) glow(c, g, p, H, s.shade, true); }
  for (const g of gs) {
    if (d.brand === 'detoxic' && d.layout === 'breaking' && g.pos[0] === 'b') { c.fillStyle = '#020517'; c.beginPath(); c.roundRect(g.x - 14, g.y - 12, g.w + 28, g.h + 24, [0, 44, 44, 0]); c.fill(); }
    paintGroup(c, g);
  }
  return s.box;
}
