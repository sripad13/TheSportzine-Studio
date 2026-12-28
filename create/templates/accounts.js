// Footballores, Cricketores, Goszips, Terrible Crimes and Explayined. Loaded after templates.js, whose helpers it uses.
// The five share one set of layouts (kit); each account's look comes from its own logo: type, tag, frame, panel edge, background and row shape.
F.mont = (s, w = 800) => `${w} ${s}px Montserrat, Arial, sans-serif`;
F.abril = s => `400 ${s}px "Abril Fatface", Georgia, serif`;
const sch = (name, ground, g2, ink, a, on, extra) => { const lit = ink !== '#ffffff'; return { name, ground, g2, ink, a, on, muted: lit ? rgba(ink, .72) : 'rgba(255,255,255,.8)', line: lit ? rgba(ink, .1) : 'rgba(255,255,255,.12)', card: lit ? '#ffffff' : null, dark: '#0c0c12', light: lit, ...extra }; };
const five = (one, two, three) => [one, two, three];
Object.assign(BRANDS, {
  footballores: {
    name: 'Footballores', logo: 'img/footballores.png', logoW: 48, cleanW: 74, logoAt: 'top', logoX: 'left', order: ['headline', 'breaking', 'frame', 'quote', 'post', 'number', 'versus', 'list', 'timeline', 'poll', 'score', 'deal', 'lineup', 'carousel', 'clean'],
    schemes: five(sch('Blue', '#0405fe', '#0003a0', '#ffffff', '#bbfe05', '#02027a', { dark: '#02027a' }), sch('Night', '#05061c', '#0b0f63', '#ffffff', '#bbfe05', '#05061c'), sch('Lime', '#bbfe05', '#a0e000', '#02027a', '#0405fe', '#ffffff', { dark: '#02027a', mark: '#0405fe' })),
    samples: {
      headline: { tag: 'Matchday', head: 'The academy kid who changed the derby', hi: 'changed the derby', sub: 'One goal, one assist, 24 minutes' }, breaking: { tag: 'Breaking', head: 'Star midfielder ruled out for six weeks', hi: 'six weeks', sub: 'Club confirms the scan results' },
      frame: { tag: 'Player focus', head: 'Why he never stops running', hi: 'never stops', sub: 'Player name, club' }, quote: { head: 'We knew they would crack before we did', hi: 'crack', name: 'Player name', sub: 'After the final whistle' }, post: { name: 'Player name', sub: '@handle', head: 'Three points. Clean sheet. Home by midnight.' },
      number: { stat: '92%', head: 'Pass accuracy in the final third', hi: 'final third', sub: 'Best in the league this season' }, versus: { tag: 'Who starts?', name: 'Player A', nameB: 'Player B', rows: 'Goals | 14 | 11\nAssists | 6 | 9\nChances made | 41 | 58\nDuels won | 63 | 55' },
      list: { head: 'Most assists this season', hi: 'assists', rows: 'Player one | 13\nPlayer two | 11\nPlayer three | 9\nPlayer four | 8\nPlayer five | 7' }, timeline: { head: 'How the deal got done', hi: 'got done', rows: 'June | First call from the club\nJuly | Two bids turned down\nAug | Fee agreed at midnight\nSept | First start, first goal' },
      poll: { tag: 'You decide', head: 'Who takes the last penalty?', hi: 'last penalty', rows: 'The captain\nThe striker\nThe keeper\nThe new signing' }, score: { tag: 'FT', name: 'Home team', nameB: 'Away team', stat: '2-1', sub: "Player 23', 71' | Player 90'" }, deal: { tag: 'SIGNED', name: 'Player name', sub: 'Old club | New club', rows: 'Fee | 38M\nContract | 4 years\nAge | 22' },
      lineup: { head: 'Starting XI', hi: '', stat: '4-2-3-1', sub: 'Home team v Away team', rows: '1 | Keeper\n3 | Left back\n5 | Centre back\n4 | Centre back\n2 | Right back\n6 | Midfielder\n8 | Midfielder\n11 | Winger\n10 | Playmaker\n7 | Winger\n9 | Striker' },
      carousel: { head: 'Four tactics every fan should know', hi: 'every fan', rows: 'The high press | Win the ball near their goal, before they can turn and look up.\nThe inverted full back | Steps inside to midfield, so there is always one more passer.\nThe false nine | A striker who drops deep and drags a defender with him.\nThe low block | Ten players behind the ball. Boring until it works.' }, clean: {}
    }
  },
  cricketores: {
    name: 'Cricketores', logo: 'img/cricketores.png', icon: 'img/cricketores-icon.png', logoW: 142, iconW: 86, cleanW: 190, logoAt: 'top', logoX: 'left', order: ['headline', 'match', 'breaking', 'frame', 'quote', 'post', 'number', 'versus', 'list', 'timeline', 'poll', 'deal', 'carousel', 'clean'],
    schemes: five(sch('Turf', '#0b3d05', '#1b6a0f', '#ffffff', '#ffdc0a', '#0a2c04', { dark: '#0a2c04' }), sch('Floodlight', '#06120a', '#0d3a1a', '#ffffff', '#ffdc0a', '#06120a'), sch('White ball', '#f5f3ea', '#e4e2d2', '#0b3d05', '#0f6b2a', '#ffffff', { dark: '#0a2c04', mark: '#0b3d05' })),
    samples: {
      headline: { tag: 'Match day', head: 'Forty needed, one over left, and he hit it', hi: 'one over left', sub: 'The finish nobody will forget' }, match: { tag: 'Result', name: 'Team A', nameB: 'Team B', rows: '186/5 | 20 overs\n179/9 | 20 overs', head: 'Team A win by 7 runs', hi: '7 runs', sub: 'Player of the match: Player name, 84 (47)' },
      breaking: { tag: 'Breaking', head: 'Captain steps down from the Test side', hi: 'steps down', sub: 'Board to name a successor this week' }, frame: { tag: 'Player focus', head: 'The spinner nobody can read', hi: 'nobody can read', sub: 'Player name, team' }, quote: { head: 'I just watched the ball and swung', hi: 'watched the ball', name: 'Player name', sub: 'After the chase' }, post: { name: 'Player name', sub: '@handle', head: 'Two wickets before lunch. That will do nicely.' },
      number: { stat: '264', head: 'Highest score in a one-day innings', hi: 'one-day', sub: 'Player name, year' }, versus: { tag: 'Head to head', name: 'Player A', nameB: 'Player B', rows: 'Runs | 742 | 689\nAverage | 53.0 | 57.4\nStrike rate | 148 | 139\nFifties | 7 | 6' },
      list: { head: 'Most runs this season', hi: 'runs', rows: 'Player one | 741\nPlayer two | 688\nPlayer three | 612\nPlayer four | 590\nPlayer five | 574' }, timeline: { head: 'How the chase was won', hi: 'was won', rows: 'Over 2 | Both openers gone\nOver 9 | Fifty partnership\nOver 17 | 38 needed off 18\nOver 20 | Six over long on' },
      poll: { tag: 'Your call', head: 'Bat first or bowl first?', hi: 'bowl first', rows: 'Bat, runs on the board\nBowl, use the moisture\nTrust the captain' }, deal: { tag: 'SOLD', name: 'Player name', sub: 'Old team | New team', rows: 'Price | 11.5 Cr\nBase | 2 Cr\nRole | All-rounder' },
      carousel: { head: 'Four shots that need real nerve', hi: 'real nerve', rows: 'The scoop | Kneel down, turn the wrists, and send it over the keeper.\nThe switch hit | Swap hands and stance while the bowler is running in.\nThe upper cut | Let it rise, lean back, guide it over third man.\nThe helicopter | All wrists, full finish, straight into the stands.' }, clean: {}
    }
  },
  goszips: {
    name: 'Goszips', logo: 'img/goszips.png', logoW: 184, cleanW: 250, logoAt: 'top', logoX: 'left', order: ['headline', 'breaking', 'frame', 'quote', 'post', 'number', 'versus', 'split', 'list', 'timeline', 'poll', 'carousel', 'clean'],
    schemes: five(sch('Marquee', '#120207', '#4d0a28', '#ffffff', '#ffc22e', '#2a0716', { pop: '#e0106a' }), sch('Pink', '#c4075a', '#7a0336', '#ffffff', '#ffd05a', '#2a0716'), sch('Blush', '#ffe1ea', '#ffc4d6', '#2a0716', '#c4075a', '#ffffff')),
    samples: {
      headline: { tag: 'Spotted', head: 'They arrived together and left by the back door', hi: 'the back door', sub: 'Everyone at the party noticed' }, breaking: { tag: 'Just in', head: 'The wedding is back on, say friends', hi: 'back on', sub: 'A new date is already set' }, frame: { tag: 'Style watch', head: 'The dress everyone is asking about', hi: 'everyone', sub: 'Name, event' },
      quote: { head: 'We are just friends. Really good friends.', hi: 'just friends', name: 'Celebrity name', sub: 'On the red carpet' }, post: { name: 'Celebrity name', sub: '@handle', head: 'Some of you need a hobby. Love you though.' }, number: { stat: '72', head: 'Days of marriage before the split', hi: 'before the split', sub: 'And one very big cake' },
      versus: { tag: 'Who wore it better?', name: 'Name one', nameB: 'Name two', rows: 'Your votes | 58% | 42%\nShoes | 9 | 7\nAttitude | 8 | 10' }, split: { tag: 'Then | Now', head: 'Ten years and one very good stylist later', hi: 'very good stylist', sub: 'Name, 2016 and 2026', sx: '50', sy: '30' },
      list: { head: 'Best dressed this week', hi: 'dressed', rows: 'Name one\nName two\nName three\nName four\nName five' }, timeline: { head: 'A very short romance', hi: 'very short', rows: 'March | Seen at the same cafe\nMay | Matching jackets\nJuly | Unfollowed each other\nAug | "No comment"' }, poll: { tag: 'Be honest', head: 'Real couple or good publicity?', hi: 'good publicity', rows: 'Totally real\nPure publicity\nI need more photos' },
      carousel: { head: 'Four looks from last night, ranked', hi: 'ranked', rows: 'The silver gown | Simple, sharp and clearly not hired for the night.\nThe feathered cape | A lot of bird. We respect the commitment.\nThe white suit | Brave, given what was on the menu.\nThe trainers | Comfort won. So did she.' }, clean: {}
    }
  },
  crimes: {
    name: 'Terrible Crimes', logo: 'img/crimes.png', icon: 'img/crimes-icon.png', logoW: 200, iconW: 104, cleanW: 230, logoAt: 'top', logoX: 'left', order: ['headline', 'case', 'evidence', 'breaking', 'frame', 'quote', 'number', 'points', 'list', 'timeline', 'poll', 'carousel', 'clean'],
    schemes: five(sch('Midnight', '#040411', '#2b0709', '#ffffff', '#ff1f1f', '#ffffff'), sch('Blood', '#8d0508', '#5c0204', '#ffffff', '#07060e', '#ffffff', { mark: '#ffffff', line: 'rgba(0,0,0,.26)' }), sch('Evidence', '#e9e2d0', '#d6ccb2', '#0d0c12', '#c50d10', '#ffffff', { mark: 'white:#0d0c12' })),
    samples: {
      headline: { tag: 'Cold case', head: 'He left the lights on and never came back', hi: 'never came back', sub: 'The case that still has no answer' }, case: { tag: 'Unsolved', head: 'The missing eleven minutes', hi: 'eleven minutes', name: 'Last seen 9:42 PM', sub: 'Case 014' }, evidence: { tag: 'Unknown person', head: 'The last time anyone saw her', hi: 'last time', sub: 'CAM 04 CAR PARK', name: '02:17:33', sx: '62', sy: '45', ss: '45' },
      breaking: { tag: 'New evidence', head: 'Police reopen the lake house case', hi: 'reopen', sub: 'A witness has come forward' }, frame: { tag: 'The scene', head: 'One door was never locked', hi: 'never locked', sub: 'Location, year' }, quote: { head: 'I know what I saw that night', hi: 'what I saw', name: 'The only witness', sub: 'Statement, page 3' }, number: { stat: '37', head: 'Years without an answer', hi: 'without an answer', sub: 'The file is still open' },
      points: { tag: 'What we know', head: 'Three clues, one name', hi: 'one name', rows: 'The car | Found two streets away, engine still warm\nThe phone call | Four seconds long, no one spoke\nThe key | It did not fit any door in the house' }, list: { head: 'Five cases still unsolved', hi: 'unsolved', rows: 'Case one | 1974\nCase two | 1986\nCase three | 1991\nCase four | 2003\nCase five | 2015' },
      timeline: { head: 'The last night, hour by hour', hi: 'last night', rows: '7:10 PM | Leaves work alone\n8:25 PM | Buys fuel, pays cash\n9:42 PM | Last seen on camera\n11:03 PM | Phone goes dark' }, poll: { tag: 'Your verdict', head: 'Who was telling the truth?', hi: 'the truth', rows: 'The neighbour\nThe brother\nNobody' },
      carousel: { head: 'Four clues the police missed', hi: 'missed', rows: 'The second cup | Two cups on the table. He lived alone.\nThe wet floor | It had not rained for nine days.\nThe diary | One page was cut out, not torn.\nThe dog | It never barked. It knew the visitor.' }, clean: {}
    }
  },
  explayined: {
    name: 'Explayined', logo: 'img/explayined.png', icon: 'img/explayined-icon.png', logoW: 226, iconW: 126, cleanW: 270, logoAt: 'top', logoX: 'left', order: ['headline', 'points', 'breaking', 'frame', 'quote', 'post', 'number', 'versus', 'list', 'timeline', 'poll', 'statement', 'carousel', 'clean'],
    schemes: five(sch('Black', '#070807', '#20251a', '#ffffff', '#d0ff22', '#0a0a0a'), sch('Lime', '#d0ff22', '#b9e80d', '#0a0a0a', '#0a0a0a', '#d0ff22', { mark: '#0a0a0a' }), sch('Violet', '#2a1066', '#5a2bd0', '#ffffff', '#d0ff22', '#160738')),
    samples: {
      headline: { tag: 'Explained', head: 'Why planes still leave white lines in the sky', hi: 'white lines', sub: 'It is not smoke' }, points: { tag: 'In 3 steps', head: 'How noise cancelling works', hi: 'noise cancelling', rows: 'It listens | A tiny mic hears the noise around you\nIt flips it | The chip makes the opposite sound\nIt plays both | The two cancel out, and you hear nothing' }, breaking: { tag: 'Quick answer', head: 'No, you cannot see the wall from space', hi: 'from space', sub: 'Here is what you can see' },
      frame: { tag: 'Look closer', head: 'What that tiny hole is really for', hi: 'really for', sub: 'Hint: air pressure' }, quote: { head: 'If you cannot explain it simply, keep reading', hi: 'simply', name: 'Expert name', sub: 'Role or book' }, post: { name: 'Curious person', sub: '@handle', head: 'Why is the sky blue but sunsets are red? Asking for me.' }, number: { stat: '8 min', head: 'For sunlight to reach your face', hi: 'your face', sub: 'It left before you sat down' },
      versus: { tag: 'What is the difference?', name: 'This', nameB: 'That', rows: 'Speed | 95 | 60\nCost | 40 | 85\nEasy to use | 70 | 90' }, list: { head: 'Five ideas worth a minute', hi: 'a minute', rows: 'Compound interest\nThe two-minute rule\nOpportunity cost\nSurvivorship bias\nThe spacing effect' }, timeline: { head: 'How we got the internet', hi: 'internet', rows: '1969 | Two computers say "lo"\n1983 | Everyone agrees on one language\n1991 | The first web page\n2007 | It moves into your pocket' },
      poll: { tag: 'Quick quiz', head: 'Which one is heavier?', hi: 'heavier', rows: 'A cloud\nA jumbo jet\nThey weigh the same' }, statement: { head: 'Ask better questions', sub: 'The answers get easier.' },
      carousel: { head: 'Four things your brain does while you sleep', hi: 'while you sleep', rows: 'It files the day | Short memories get moved to long-term storage.\nIt takes out the rubbish | Fluid washes waste from between the cells.\nIt rehearses | Skills you practised get played back, faster.\nIt makes odd links | That is why ideas turn up in the shower.' }, clean: {}
    }
  }
});
Object.assign(LAYOUTS, {
  match: { name: 'Match result', fields: ['tag', 'name', 'nameB', 'rows', 'head', 'hi', 'sub'], labels: { name: 'First team', nameB: 'Second team', rows: 'Scores, one line per team: score | overs', head: 'Result', sub: 'Player of the match' } },
  case: { name: 'Case file', fields: ['tag', 'head', 'hi', 'name', 'sub'], labels: { tag: 'Stamp', name: 'Photo caption', sub: 'File label' } },
  evidence: { name: 'Camera still', noGlow: true, fields: ['tag', 'head', 'hi', 'sub', 'name', 'sx', 'sy', 'ss'], labels: { tag: 'Label on the target', sub: 'Camera name', name: 'Time', sx: 'Target: left to right', sy: 'Target: up and down', ss: 'Target size' } }
});
for (const b of ['footballores', 'cricketores', 'goszips', 'crimes', 'explayined']) { NATIVE[b] = 't'; CORNER[b] = 'tl'; }
Object.assign(NAMES, { footballores: { versus: 'Head to head' }, cricketores: { versus: 'Head to head', deal: 'Auction' }, goszips: { split: 'Then and now', versus: 'Face-off' }, crimes: { points: 'Clues' }, explayined: { points: 'Three steps', versus: 'This or that' } });

// ---- looks ----
const pts = (...a) => { const p = new Path2D(); a.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath(); return p; };
const rrect = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
// Tag: measures the text, fills the shape, returns the width.
function chipTag(c, text, x, y, h, font, pad, bg, fg, shape, align) { if (!text) return 0; c.font = font; const w = c.measureText(text).width + pad * 2, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x; c.fillStyle = bg; c.fill(shape(x0, y, w, h)); line(c, text, x0 + w / 2, y + h / 2, font, fg, 'center', w); return w; }
const wave = (rnd => () => (rnd = rnd * 16807 % 2147483647) / 2147483647);
const TAN = .3; // slope of the Footballores bars, eased from the logo so text has room
const LOOK = {
  footballores: {
    f: F.block, k: .94, lh: 1.09, up: 1, body: (z, w) => F.inter(z, w || 700), tf: F.block(30), hi: p => ({ ink: p.ink, hi: p.a }),
    chip: (x, y, w, h) => pts([x, y], [x + w, y], [x + w, y + h * .62], [x + w - h * .5, y + h], [x, y + h]),
    back(c, s, p) { const bar = (y, h, k) => { c.fillStyle = k; c.fill(pts([0, y], [W, y - W * .56], [W, y - W * .56 + h], [0, y + h])); }; const H = s.H; bar(H * .62, 190, 'rgba(255,255,255,.07)'); bar(H * .84, 210, rgba(p.a, p.light ? .12 : .1)); bar(H * 1.08, 210, 'rgba(0,0,30,.16)'); },
    edge: mh => pts([0, 0], [W, 0], [W, mh - W * .09], [0, mh]), drop: 34,
    trim(c, p, mh) { c.fillStyle = p.a; c.fill(pts([0, mh], [W, mh - W * .09], [W, mh - W * .09 + 22], [0, mh + 22])); },
    win: (x, y, w, h) => pts([x, y + 90], [x + w, y], [x + w, y + h - 90], [x, y + h]),
    ring(c, p, q, b) { c.fillStyle = p.a; const g = 30; c.fill(pts([b.x, b.y + 90 - g - 26], [b.x + b.w * .46, b.y + 90 - b.w * .46 * 90 / b.w - g - 26], [b.x + b.w * .46, b.y + 90 - b.w * .46 * 90 / b.w - g], [b.x, b.y + 90 - g])); c.fill(pts([b.x + b.w * .54, b.y + b.h - 90 * .54 + g], [b.x + b.w, b.y + b.h - 90 + g], [b.x + b.w, b.y + b.h - 90 + g + 26], [b.x + b.w * .54, b.y + b.h - 90 * .54 + g + 26])); }, pad: 58,
    row: (x, y, w, h) => pts([x, y], [x + w, y], [x + w, y + h * .66], [x + w - h * .34, y + h], [x, y + h]),
    mark(c, p, x, y, z, t, hot) { c.fillStyle = hot ? p.on : p.a; line(c, t, x + z / 2, y + z / 2, F.block(z * .52), hot ? p.on : p.a, 'center', z); },
    over(c, s, p, y) { c.fillStyle = p.a; c.fill(pts([RX - 200, y + 34], [RX, y - 26], [RX, y - 4], [RX - 200, y + 56])); c.fillStyle = p.light ? '#02027a' : '#fff'; c.fill(pts([RX - 200, y - 12], [RX, y - 72], [RX, y - 50], [RX - 200, y + 10])); }
  },
  cricketores: {
    f: F.mont, k: .98, lh: 1.08, up: 0, body: (z, w) => F.mont(z, w || 600), tf: F.mont(30, 700), hi: p => ({ ink: p.ink, hi: p.a }),
    chip: (x, y, w, h) => rrect(x, y, w, h, [h / 2, 8, h / 2, 8]),
    back(c, s, p) { const n = 9; for (let i = 0; i < n; i++) if (i % 2) { c.fillStyle = p.light ? 'rgba(11,61,5,.045)' : 'rgba(255,255,255,.035)'; c.fill(pts([i * W / n - 120, 0], [(i + 1) * W / n - 120, 0], [(i + 1) * W / n + 160, s.H], [i * W / n + 160, s.H])); } const r = wave(41)(); c.fillStyle = p.light ? 'rgba(11,61,5,.05)' : 'rgba(0,0,0,.13)'; const rn = wave(77); const q = rn; let v = 77; for (let i = 0; i < 2600; i++) { v = v * 16807 % 2147483647; const x = v % W; v = v * 16807 % 2147483647; c.fillRect(x, v % s.H, 2, 9); } },
    edge(mh) { const p = new Path2D(); p.moveTo(0, 0); p.lineTo(W, 0); p.lineTo(W, mh - 150); p.quadraticCurveTo(W * .42, mh - 120, 0, mh + 20); p.closePath(); return p; }, drop: 40,
    trim(c, p, mh) { swoosh(c, { ...p, light: false }, 0, mh - 92, W, mh - 176, .68); },
    win: (x, y, w, h) => rrect(x, y, w, h, [26, h * .34, 26, h * .34]),
    ring(c, p, q) { c.lineWidth = 10; c.strokeStyle = p.a; c.stroke(q); }, pad: 26,
    row: (x, y, w, h) => rrect(x, y, w, h, [h * .5, 12, h * .5, 12]),
    mark(c, p, x, y, z, t, hot) { c.fillStyle = hot ? p.on : p.a; c.beginPath(); c.arc(x + z / 2, y + z / 2, z * .36, 0, 7); c.fill(); line(c, t, x + z / 2, y + z / 2, F.mont(z * .38), hot ? p.a : p.on, 'center', z * .6); },
    over() { }
  },
  goszips: {
    f: F.abril, k: 1.06, lh: 1.16, up: 0, body: (z, w) => F.inter(z, w || 500), tf: F.inter(30, 700), hi: p => ({ ink: p.ink, hi: p.a }),
    chip: (x, y, w, h) => { const p = rrect(x, y, w, h, h / 2); p.moveTo(x + 34, y + h - 4); p.lineTo(x + 30, y + h + 24); p.lineTo(x + 68, y + h - 4); return p; },
    back(c, s, p) { const k = p.light ? '#e0106a' : '#ff5aa2'; for (const [x, y, z, a] of [[.9, .09, 74, .5], [.76, .2, 30, .4], [.95, .3, 34, .35], [.93, .66, 46, .3], [.82, .95, 28, .3]]) spark(c, x * W, y * s.H, z, k, a); },
    edge(mh) { const p = new Path2D(); p.moveTo(0, 0); p.lineTo(W, 0); p.lineTo(W, mh - 20); p.quadraticCurveTo(CX, mh - 96, 0, mh + 6); p.closePath(); return p; }, drop: 48, // the bowed bar under the logo's name
    trim(c, p, mh) { marquee(c, p, mh); },
    win: (x, y, w, h) => rrect(x, y, w, h, w * .5), ring(c, p, q, b) { c.lineWidth = 34; c.strokeStyle = '#c4075a'; c.stroke(q); c.lineWidth = 24; c.strokeStyle = '#ffc22e'; c.stroke(q); const R = b.w / 2, n = 13, pt = []; for (let i = 0; i <= n; i++) { const a = Math.PI * (1 + i / n); pt.push([b.x + R + Math.cos(a) * R, b.y + R + Math.sin(a) * R]); } const m = Math.max(1, Math.round((b.h - R) / (Math.PI * R / n))); for (let i = 1; i < m; i++) for (const x of [b.x, b.x + b.w]) pt.push([x, b.y + R + (b.h - R) * i / m]); pt.forEach(v => bulb(c, ...v, 7)); }, pad: 26, arch: 1,
    row: (x, y, w, h) => rrect(x, y, w, h, h / 2),
    mark(c, p, x, y, z, t, hot) { c.fillStyle = hot ? p.on : p.a; c.beginPath(); c.arc(x + z / 2, y + z / 2, z * .38, 0, 7); c.fill(); line(c, t, x + z / 2, y + z / 2, F.abril(z * .46), hot ? p.a : p.on, 'center', z * .6); },
    over() { }
  },
  crimes: {
    f: F.anton, k: 1.3, lh: 1.24, up: 1, body: z => F.type(z), tf: F.type(34), hi: p => ({ ink: p.ink, box: p.a, boxInk: p.on, pad: .1 }),
    chip: (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; },
    back(c, s, p) { c.save(); c.strokeStyle = rgba(p.ink, p.light ? .07 : .06); c.lineCap = 'round'; c.lineWidth = 17; for (let i = 1; i < 14; i++) { c.beginPath(); c.arc(W * .78, s.H * .3, i * 46, .5 + i * .55, .5 + i * .55 + 3.7 + i % 3 * .5); c.stroke(); } c.restore(); },
    edge(mh) { const p = new Path2D(); p.moveTo(0, 0); p.lineTo(W, 0); let v = 9, x = W; p.lineTo(W, mh - 10); while (x > 0) { v = v * 16807 % 2147483647; x -= 14 + v % 26; p.lineTo(Math.max(0, x), mh - v % 23); } p.closePath(); return p; }, drop: 30, // torn paper
    trim(c, p, mh) { c.save(); c.translate(0, 13); c.globalCompositeOperation = 'destination-over'; c.restore(); c.fillStyle = p.a; c.fillRect(M, mh + 22, 120, 10); },
    win: (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; }, ring(c, p, q, b) { corners(c, b, 26, 86, 13, p.a, p.light ? p.ink : '#fff'); }, pad: 40,
    row: (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; }, bar: 1,
    mark(c, p, x, y, z, t, hot) { line(c, /^\d$/.test(t) ? '0' + t : t, x + z / 2 + 6, y + z / 2, F.type(z * .5), hot ? p.on : p.a === '#07060e' ? p.ink : p.a, 'center', z); },
    over(c, s, p) { }
  },
  explayined: {
    f: F.sora, k: .96, lh: 1.17, up: 0, body: (z, w) => F.sora(z, w || 500), tf: F.sora(28, 700), hi: p => ({ ink: p.ink, box: p.a, boxInk: p.on, round: .18, pad: .09 }),
    chip: (x, y, w, h) => rrect(x, y, w, h, h / 2),
    back(c, s, p) { c.fillStyle = rgba(p.ink, .13); for (let y = 27; y < s.H; y += 54) for (let x = 27; x < W; x += 54) { c.beginPath(); c.arc(x, y, 2.8, 0, 7); c.fill(); } },
    edge: mh => rrect(-2, -120, W + 4, mh + 120, 76), drop: 34, trim() { },
    win: (x, y, w, h) => { const r = Math.min(h / 2, w * .5), p = new Path2D(); p.moveTo(x, y); p.lineTo(x + w - r, y); p.ellipse(x + w - r, y + h / 2, r, h / 2, 0, -Math.PI / 2, Math.PI / 2); p.lineTo(x, y + h); p.lineTo(x + 60, y + h * .5); p.closePath(); return p; }, // the D and play arrow of the logo
    ring(c, p, q) { c.lineWidth = 20; c.lineJoin = 'round'; c.strokeStyle = p.a; c.stroke(q); }, pad: 30,
    row: (x, y, w, h) => rrect(x, y, w, h, Math.min(28, h / 2)),
    mark(c, p, x, y, z, t, hot) { c.fillStyle = hot ? p.on : p.a; c.fill(rrect(x + z * .14, y + z * .14, z * .72, z * .72, z * .2)); line(c, t, x + z / 2, y + z / 2, F.sora(z * .4), hot ? p.a : p.on, 'center', z * .6); },
    over() { }
  }
};
// Goszips: a lit bulb, a four-point sparkle, and the gold bar with bulbs that edges its panels.
function bulb(c, x, y, r) { const g = c.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, '#fffdf0'); g.addColorStop(.34, '#fff3b8'); g.addColorStop(.5, 'rgba(255,240,170,.55)'); g.addColorStop(1, 'rgba(255,225,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.4, 0, 7); c.fill(); }
function spark(c, x, y, z, k, a = 1) { c.save(); c.globalAlpha = a; c.fillStyle = k; c.beginPath(); c.moveTo(x, y - z); c.quadraticCurveTo(x + z * .08, y - z * .08, x + z * .7, y); c.quadraticCurveTo(x + z * .08, y + z * .08, x, y + z); c.quadraticCurveTo(x - z * .08, y + z * .08, x - z * .7, y); c.quadraticCurveTo(x - z * .08, y - z * .08, x, y - z); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, z * .09, 0, 7); c.fill(); c.restore(); }
function marquee(c, p, mh, x0 = 0, x1 = W) {
  const Y = x => { const u = 1 - x / W, a = mh - 20, b = mh - 96, d = mh + 6, q = u; return (1 - q) * (1 - q) * a + 2 * q * (1 - q) * b + q * q * d; }, band = (o, w, k) => { c.beginPath(); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, Y(x) + o); c.lineWidth = w; c.strokeStyle = k; c.stroke(); };
  c.save(); band(30, 34, '#8d0540'); band(22, 34, '#d00b62'); const g = c.createLinearGradient(0, mh - 70, 0, mh + 20); g.addColorStop(0, '#ffd866'); g.addColorStop(1, '#f0a012'); band(6, 36, g); for (let x = 27; x < W; x += 54) bulb(c, x, Y(x) + 6, 8); c.restore();
}
// The three sweeping lines from the Cricketores logo, from (x0, y0) up to a point at (x1, y1).
function swoosh(c, p, x0, y0, x1, y1, k) {
  const one = (d, t, col) => { const q = new Path2D(), cx = x0 + (x1 - x0) * .42; q.moveTo(x0 - 10, y0 + d); q.quadraticCurveTo(cx, y1 + 30 * k + d * .62, x1 + 10, y1 + d * .2); q.quadraticCurveTo(cx, y1 + 30 * k + d * .62 + t, x0 - 10, y0 + d + t * 1.7); q.closePath(); c.fillStyle = col; c.fill(q); }, w = p.light ? p.ink : '#ffffff';
  one(2, 20 * k, w); one(56 * k, 22 * k, w); one(114 * k, 26 * k, p.light ? p.a : '#ffdc0a');
}
// Camera corners from the Terrible Crimes logo; opposite corners share a colour.
function corners(c, b, o, z, w, k1, k2) { const x0 = b.x - o, y0 = b.y - o, x1 = b.x + b.w + o, y1 = b.y + b.h + o; c.save(); c.lineWidth = w; [[x0, y0, 1, 1, k2], [x1, y0, -1, 1, k1], [x1, y1, -1, -1, k2], [x0, y1, 1, -1, k1]].forEach(([x, y, i, j, k]) => { c.strokeStyle = k; c.beginPath(); c.moveTo(x + i * z, y); c.lineTo(x, y); c.lineTo(x, y + j * z); c.stroke(); }); c.restore(); }

// ---- the shared layouts ----
const topFive = (c, s, p) => vfade(c, s.H, 0, s.t + 220, [[0, rgba(p.ground, .8 * s.shade)], [.45, rgba(p.ground, .5 * s.shade)], [1, rgba(p.ground, 0)]]);
function kit(b) {
  const T = LOOK[b], up = t => T.up ? (t || '').toUpperCase() : t || '', big = (c, t, hi, w, h, start, max) => fit(c, up(t), hi, { font: T.f, w, h, start: start * T.k, lh: T.lh, max }), text = (c, f, x, y, al, p, o) => drawFit(c, f, x, y, al || 'left', o || T.hi(p));
  const solid = (c, s, p, y = 0) => { const g = c.createLinearGradient(0, y, W, s.H); g.addColorStop(0, p.ground); g.addColorStop(.4, p.ground); g.addColorStop(1, p.g2); c.fillStyle = g; c.fillRect(0, 0, W, s.H); T.back(c, s, p); };
  const ft = (c, s, p) => foot(c, s, p.muted, T.body(26, 600)), tag = (c, p, t, x, y, al, inv) => chipTag(c, up(t), x, y, 60, T.tf, 30, inv ? p.on : p.pop || p.a, inv ? p.a : p.pop ? '#ffffff' : p.on, T.chip, al), fade = (c, s, p, y) => botFade(c, s, p, y);
  const sub = (c, s, p, y, ink) => line(c, s.f.sub, M, y, T.body(32, 500), ink || p.muted), hot = p => p.a === '#07060e' ? p.ink : p.a;
  // Photo above, solid panel below with the account's edge. Returns where the logo ends.
  const top = (c, s, p, mh) => { solid(c, s, p); const q = T.edge(mh); punch(c, q); s.box = { x: 0, y: 0, w: W, h: mh + 24 }; c.save(); c.clip(q); topFive(c, s, p); c.restore(); T.trim(c, p, mh); return drawLogo(c, s); };
  const card = (c, p, x, y, w, h, on) => { c.fillStyle = on ? p.a : p.card || p.line; c.fill(T.row(x, y, w, h)); if (T.bar && !on) { c.fillStyle = p.a; c.fillRect(x, y, 10, h); } return on ? p.on : p.card ? p.ink : p.ink; };
  const K = {
    headline(c, s, p) {
      const H = s.H, end = ft(c, s, p), sb = s.f.sub ? 58 : 0, f = big(c, s.f.head, s.f.hi, RX - M, H * .32, 108, 5), y = end - sb - f.height, t = y - (s.f.tag ? 92 : 0); topFive(c, s, p); fade(c, s, p, t);
      const L = drawLogo(c, s); if (b === 'crimes') { const a = Math.max(L.bottom, s.t) + 34; corners(c, { x: M, y: a, w: RX - M, h: t - a - 50 }, 0, 100, 10, p.a, '#ffffff'); } if (b === 'cricketores') { c.save(); c.globalAlpha = .95; swoosh(c, { ...p, light: false }, 0, t - 60, W, t - 330, .8); c.restore(); } T.over(c, s, p, t);
      tag(c, p, s.f.tag, M, t); text(c, f, M, y, 'left', p); sub(c, s, p, end - 18);
    },
    breaking(c, s, p) {
      const H = s.H, end = foot(c, s, p.on, T.body(26, 600)), f = big(c, s.f.head, s.f.hi, RX - M, H * .3, 116, 5), y = end - (s.f.sub ? 64 : 6) - f.height, t = y - 74; topFive(c, s, p); c.save(); const q = new Path2D(); q.rect(0, 0, W, H); q.addPath(T.edge(t)); const g = c.createLinearGradient(0, t, W, H); g.addColorStop(0, p.a); g.addColorStop(1, p.a); c.fillStyle = g; c.fill(q, 'evenodd'); c.restore();
      if (b === 'crimes') { c.save(); c.translate(W / 2, t - 46); c.rotate(-.05); c.fillStyle = p.a === '#07060e' ? '#fff' : p.light ? p.ink : '#fff'; c.fillRect(-W, -38, 2 * W, 76); const k = p.light ? '#e9e2d0' : '#0b0a10'; c.font = F.anton(44); const w = c.measureText('CRIME SCENE   /   ').width; for (let i = -4; i < 5; i++) line(c, 'CRIME SCENE   /', i * w, 0, F.anton(44), i % 2 ? k : p.light ? '#ff5a4d' : '#c50d10', 'left', 900); c.restore(); }
      if (b === 'cricketores') swoosh(c, { ...p, light: p.light }, 0, t - 130, W, t - 300, .8); if (b === 'goszips') marquee(c, p, t);
      tag(c, p, s.f.tag, M, t - (b === 'crimes' ? 150 : b === 'goszips' ? 128 : 34), 'left', true); s.box = { x: 0, y: 0, w: W, h: Math.min(H, t + 30) };
      text(c, f, M, y, 'left', p, T.hi(p).box ? { ink: p.on, box: p.on, boxInk: p.a, round: T.hi(p).round, pad: T.hi(p).pad } : { ink: p.on, hi: p.on === '#2a0716' ? '#c4075a'  : p.on === '#ffffff' ? '#ffe27a' : p.light ? '#bbfe05' : p.ground === '#0405fe' ? '#0405fe' : b === 'cricketores' ? '#0f6b2a' : '#0405fe' }); line(c, s.f.sub, M, end - 16, T.body(32, 600), p.on); drawLogo(c, s);
    },
    frame(c, s, p) {
      solid(c, s, p); const L = drawLogo(c, s), end = ft(c, s, p), mid = b === 'goszips', x = mid ? CX : M, al = mid ? 'center' : 'left'; let y = L.bottom + 36; if (s.f.tag) { tag(c, p, s.f.tag, x, y, al); y += 92; } const f = big(c, s.f.head, s.f.hi, RX - M, s.H * .19, 96, 3); text(c, f, x, y, al, p); y += f.height + 12; if (s.f.sub) { line(c, s.f.sub, x, y + 22, T.body(32, 500), p.muted, al); y += 54; }
      const z = T.pad, w0 = FX - M - (T.pad > 20 && b !== 'footballores' && b !== 'cricketores' ? 2 * z : 0), h = end - y - 24 - 2 * z, w = mid ? Math.min(w0, h * .86) : w0, q = s.box = { x: mid ? CX - w / 2 : M + (FX - M - w0) / 2, y: y + 14 + z, w, h }, path = mid ? rrect(q.x, q.y, q.w, q.h, [w / 2, w / 2, 30, 30]) : T.win(q.x, q.y, q.w, q.h); punch(c, path); T.ring(c, p, path, q);
    },
    quote(c, s, p) {
      const H = s.H, end = ft(c, s, p), at = (s.f.name ? 54 : 0) + (s.f.sub ? 46 : 0), f = big(c, s.f.head, s.f.hi, RX - M, H * .27, 88, 6), y = end - at - 26 - f.height, mh = y - (b === 'goszips' ? 158 : 120); top(c, s, p, mh);
      c.save(); c.fillStyle = p.a; if (b === 'footballores') for (const i of [0, 1]) c.fill(pts([M + i * 62, y - 62], [M + 48 + i * 62, y - 78], [M + 48 + i * 62, y - 34], [M + i * 62, y - 12])); else { c.font = `900 ${b === 'crimes' ? 190 : 220}px ${b === 'goszips' ? '"Abril Fatface", ' : ''}Georgia, serif`; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('\u201C', M - 10, y + (b === 'crimes' ? 58 : 70)); } c.restore();
      text(c, f, M, y, 'left', p); let a = y + f.height + 26; if (s.f.name) { line(c, up(s.f.name), M, a + 24, T.body(38, 800), hot(p)); a += 54; } line(c, s.f.sub, M, a + 18, T.body(29, 500), p.muted);
    },
    number(c, s, p) {
      const H = s.H, end = ft(c, s, p), sb = s.f.sub ? 58 : 0, f = big(c, s.f.head, s.f.hi, RX - M, H * .15, 72, 3), y = end - sb - f.height, n = fit(c, up(s.f.stat || '0'), '', { font: T.f, w: RX - M, h: 420, start: 360 * T.k, lh: T.up ? .86 : .98, max: 1 }), ny = y - n.height - 14; topFive(c, s, p); fade(c, s, p, ny + 40);
      if (b === 'cricketores') { c.save(); c.globalAlpha = .9; swoosh(c, { ...p, light: false }, 0, ny - 40, W, ny - 320, .8); c.restore(); } if (b === 'footballores') T.over(c, s, p, ny); if (b === 'crimes') corners(c, { x: M + 14, y: ny - 10, w: RX - M - 28, h: n.height - 4 }, 14, 70, 10, p.a, p.light ? p.ink : '#fff');
      const two = b === 'crimes'; drawFit(c, n, two ? CX : M - 4, ny, two ? 'center' : 'left', { ink: p.a === '#07060e' ? p.ink : p.a }); text(c, f, M, y, 'left', p); sub(c, s, p, end - 18); drawLogo(c, s);
    },
    versus(c, s, p) {
      const end = ft(c, s, p), n = Math.max(1, rowsOf(s.f.rows).length), rh = 104, y0 = end - n * rh, h = 128, y = y0 - h - 20; s.box = { x: 0, y: 0, w: W, h: y + h / 2 }; solid(c, s, p); const e = new Path2D(); e.rect(0, 0, W, y + h / 2); punch(c, e); c.save(); c.clip(e); topFive(c, s, p); vfade(c, s.H, y - 220, y + h / 2, [[0, rgba(p.ground, 0)], [1, rgba(p.ground, .9)]]); c.restore();
      const w = (RX - M - 16) / 2; c.fillStyle = p.a; c.fill(T.row(M, y, w, h)); c.fillStyle = '#fff'; c.save(); c.translate(2 * CX, 0); c.scale(-1, 1); c.fill(T.row(M, y, w, h)); c.restore(); line(c, up(s.f.name), M + w / 2, y + h / 2, T.f(56 * T.k), p.on, 'center', w - 90); line(c, up(s.f.nameB), RX - w / 2, y + h / 2, T.f(56 * T.k), p.dark, 'center', w - 90);
      c.fillStyle = p.ground; c.beginPath(); c.arc(CX, y + h / 2, 50, 0, 7); c.fill(); line(c, b === 'explayined' ? 'or' : 'VS', CX, y + h / 2, T.f(38 * T.k), p.ink, 'center'); tag(c, p, s.f.tag, M, y - 92);
      vsRows(c, s, y0, end, { max: rh, label: T.body(32, 600), num: T.f(54 * T.k), muted: p.muted, ink: p.ink, win: p.a === '#07060e' ? p.ink : p.a, row: (yy, r, i) => { if (i) { c.fillStyle = p.line; c.fillRect(M, yy, RX - M, 3); } } }); drawLogo(c, s);
    },
    points(c, s, p) {
      const H = s.H, end = ft(c, s, p), rows = rowsOf(s.f.rows, 4), f = big(c, s.f.head, s.f.hi, RX - M, H * .13, 88, 2), rh = Math.min(168, H * .46 / Math.max(1, rows.length)), y0 = end - rows.length * rh + 14, y = y0 - f.height - 26, mh = y - T.drop - 20; top(c, s, p, mh); tag(c, p, s.f.tag, M, mh - 64 - (b === 'explayined' ? 40 : 0)); text(c, f, M, y, 'left', p);
      rows.forEach((r, i) => { const yy = y0 + i * rh, h = rh - 16, ink = card(c, p, M, yy, RX - M, h, 0); T.mark(c, p, M + 12, yy + h / 2 - 52, 104, String(i + 1)); line(c, r[0], M + 136, yy + h * (r[1] ? .32 : .5), T.body(42, 800), ink, 'left', RX - M - 170); line(c, r[1], M + 136, yy + h * .7, T.body(29, 500), p.muted, 'left', RX - M - 170); });
    },
    list(c, s, p) {
      const H = s.H, end = ft(c, s, p), rows = rowsOf(s.f.rows), f = big(c, s.f.head, s.f.hi, RX - M, H * .14, 96, 2), rh = Math.min(124, H * .46 / Math.max(1, rows.length)), y0 = end - rows.length * rh + 14, y = y0 - f.height - 28; top(c, s, p, y - T.drop - 6); text(c, f, M, y, 'left', p);
      rows.forEach((r, i) => { const yy = y0 + i * rh, h = rh - 14, on = !i, ink = card(c, p, M, yy, RX - M, h, on); T.mark(c, p, M + 6, yy, h, String(i + 1), on); line(c, r[0], M + h + 26, yy + h / 2, T.body(40, 700), ink, 'left', RX - M - h - (r[1] ? 270 : 70)); line(c, r[1], RX - 40, yy + h / 2, T.f(44 * T.k), on ? p.on : p.a === '#07060e' ? p.ink : p.a, 'right', 190); });
    },
    timeline(c, s, p) {
      const H = s.H, end = ft(c, s, p), n = Math.max(1, rowsOf(s.f.rows).length), f = big(c, s.f.head, s.f.hi, RX - M, H * .14, 92, 2), rh = Math.min(142, H * .44 / n), y0 = end - n * rh, y = y0 - f.height - 18; top(c, s, p, y - T.drop - 6); text(c, f, M, y, 'left', p); const a = p.a === '#07060e' ? p.ink : p.a;
      timeRows(c, s, y0, end, { col: 224, max: rh, line: p.light ? rgba(p.ink, .2) : 'rgba(255,255,255,.22)', a, ink: p.ink, when: T.up && b !== 'crimes' ? T.f(38) : T.body(38, 800), font: z => T.body(z, 600), size: 38, node: (x, yy) => { c.fillStyle = p.ground; c.beginPath(); c.arc(x, yy, 28, 0, 7); c.fill(); c.fillStyle = a; if (b === 'footballores') c.fill(pts([x - 15, yy - 9], [x + 15, yy - 24], [x + 15, yy + 9], [x - 15, yy + 24])); else if (b === 'crimes') { corners(c, { x: x - 16, y: yy - 16, w: 32, h: 32 }, 0, 12, 6, a, a); } else if (b === 'explayined') c.fill(pts([x - 13, yy - 18], [x + 19, yy], [x - 13, yy + 18])); else { c.beginPath(); c.arc(x, yy, 16, 0, 7); c.fill(); } } });
    },
    poll(c, s, p) {
      const H = s.H, end = ft(c, s, p), n = Math.max(1, rowsOf(s.f.rows, 4).length), rh = 118, y0 = end - n * rh + 14, f = big(c, s.f.head, s.f.hi, RX - M, H * .2, 104, 3), y = y0 - f.height - 28, t = y - (s.f.tag ? 92 : 0); topFive(c, s, p); fade(c, s, p, t); tag(c, p, s.f.tag, M, t); text(c, f, M, y, 'left', p);
      pollRows(s, y0, end + 14, rh, (v, yy, h, L) => { const q = { ...p, card: '#fff' }; c.fillStyle = '#fff'; c.fill(T.row(M, yy, RX - M, h - 16)); if (T.bar) { c.fillStyle = p.a; c.fillRect(M, yy, 10, h - 16); } const z = h - 16, light = p.a === '#bbfe05' || p.a === '#d0ff22' || p.a === '#ffdc0a' || p.a === '#ffe27a'; T.mark(c, { ...p, a: light ? p.dark : p.a, on: light ? p.a : p.on, ink: p.dark }, M + 8, yy, z, L); line(c, v, M + z + 30, yy + z / 2, T.body(40, 700), p.dark, 'left', RX - M - z - 80); }); drawLogo(c, s);
    },
    post(c, s, p) {
      const H = s.H, end = ft(c, s, p), w = RX - M, f = fit(c, s.f.head, '', { font: z => (b === 'goszips' ? F.inter : T.body)(z, 600), w: w - 100, h: H * .24, start: 58, lh: 1.26, max: 6 }), h = f.height + 226, y = end - h - 6; topFive(c, s, p); fade(c, s, p, y + 60);
      c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 50; c.shadowOffsetY = 18; c.fillStyle = '#fff'; c.fill(b === 'footballores' ? pts([M, y], [M + w, y], [M + w, y + h - 70], [M + w - 70, y + h], [M, y + h]) : rrect(M, y, w, h, b === 'cricketores' ? [90, 26, 90, 26] : 44)); c.restore(); const ax = M + 104, ay = y + 96, nm = s.f.name || 'A';
      c.fillStyle = p.light ? p.a : p.ground; c.beginPath(); c.arc(ax, ay, 48, 0, 7); c.fill(); line(c, nm.trim()[0]?.toUpperCase() || 'A', ax, ay, T.f(48 * T.k), p.light ? p.on : p.a, 'center'); line(c, s.f.name, ax + 72, ay - (s.f.sub ? 20 : 0), T.body(38, 800), '#111', 'left', w - 260); line(c, s.f.sub, ax + 72, ay + 24, T.body(29, 500), '#6b6f76', 'left', w - 260); drawFit(c, f, M + 52, y + 170, 'left', { ink: '#111' }); drawLogo(c, s);
    },
    carousel(c, s, p) {
      const H = s.H, rows = rowsOf(s.f.rows, 9), n = Math.max(0, Math.min(rows.length, s.slide | 0)), end = ft(c, s, p), y = end - 46;
      if (!n) {
        const f = big(c, s.f.head, s.f.hi, RX - M, H * .4, 128, 5), t = y - 84 - f.height; topFive(c, s, p); fade(c, s, p, t); T.over(c, s, p, t - 30); text(c, f, M, t, 'left', p); if (!rows.length) return drawLogo(c, s);
        const w = 270, x = RX - w; c.fillStyle = p.a; c.fill(T.row(x, y - 46, w, 92)); line(c, up('Swipe'), x + 44, y, T.f(36 * T.k), p.on, 'left', 128); stroke(c, [[x + 186, y], [x + 228, y]], 8, p.on); stroke(c, [[x + 211, y - 18], [x + 230, y], [x + 211, y + 18]], 8, p.on);
      } else {
        const [h, body] = rows[n - 1], mh = Math.round(H * .4); top(c, s, p, mh); const z = 124; c.fillStyle = p.a; c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 24; c.fill(T.row(M, mh - 74, z + 20, z)); c.restore(); line(c, String(n), M + z / 2 + 10, mh - 74 + z / 2, T.f(74 * T.k), p.on, 'center', z);
        const f = big(c, h, '', RX - M, H * .16, 100, 3), t = mh + 96; drawFit(c, f, M, t, 'left', { ink: p.ink }); const q = fit(c, body || '', '', { font: v => T.body(v, 500), w: RX - M, h: y - 70 - t - f.height - 30, start: 52, lh: 1.36, max: 9 }); drawFit(c, q, M, t + f.height + 28, 'left', { ink: p.muted });
        line(c, `${n} / ${rows.length}`, RX, y, T.body(32, 700), p.muted, 'right');
      }
      for (let i = 0, x = M; i <= rows.length; i++) { const w = i === n ? 48 : 16; c.fillStyle = i === n ? p.a : p.light ? rgba(p.ink, .28) : 'rgba(255,255,255,.4)'; c.fill(rrect(x, y - 8, w, 16, 8)); x += w + 12; } if (!n) drawLogo(c, s);
    },
    clean: cleanFrame
  };
  return K;
}
// Layouts written for The Sportzine, drawn in another account's type. Their logo space is not needed: these accounts keep theirs at the top.
function borrow(fn, font, k, room) { return (c, s, p) => { const was = F.gothic, wi = F.inter; F.gothic = z => font(z * k); const h = s.logo ? BRANDS[s.brand].logoW * s.logoScale * s.logo.height / s.logo.width : 0; try { fn(c, { ...s, free: true, t: room || s.logoX !== 'left' ? s.t + (s.free ? 0 : h) : s.t }, p); } finally { F.gothic = was; } drawLogo(c, s); }; }

const Fb = kit('footballores'), Cr = kit('cricketores'), Go = kit('goszips'), Tc = kit('crimes'), Ex = kit('explayined');
Object.assign(Fb, { score: borrow(Sz.score, F.block, .66), deal: borrow(Sz.deal, F.block, .62), lineup: borrow(Sz.lineup, F.block, .6, true) });
Object.assign(Cr, {
  deal: borrow(Sz.deal, F.mont, .64),
  match(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.mont(26, 600)), [r1 = [], r2 = []] = rowsOf(s.f.rows, 2), sb = s.f.sub ? 62 : 0, f = fit(c, s.f.head || '', s.f.hi, { font: F.mont, w: RX - M, h: H * .12, start: 76, lh: 1.1, max: 2 }), y = end - sb - f.height, rh = 148, y0 = y - 2 * rh - 24, t = y0 - (s.f.tag ? 92 : 0); topFive(c, s, p); botFade(c, s, p, t); c.save(); c.globalAlpha = .95; swoosh(c, { ...p, light: false }, 0, t - 60, W, t - 330, .8); c.restore();
    chipTag(c, s.f.tag, M, t, 60, F.mont(30, 700), 30, p.a, p.on, LOOK.cricketores.chip); const v = r => parseFloat(r[0]) || 0, w1 = v(r1) >= v(r2);
    [[s.f.name, r1, w1], [s.f.nameB, r2, !w1]].forEach(([n, r, win], i) => { const yy = y0 + i * rh, h = rh - 16, ink = win ? p.on : p.dark; c.fillStyle = win ? p.a : '#fff'; c.fill(rrect(M, yy, RX - M, h, [h / 2, 14, h / 2, 14])); line(c, n, M + 56, yy + h / 2, F.mont(54), ink, 'left', (RX - M) * .46); line(c, r[0], RX - 210, yy + h / 2, F.mont(76), ink, 'right', 300); line(c, r[1], RX - 34, yy + h / 2, F.mont(28, 600), ink, 'right', 158); });
    drawFit(c, f, M, y, 'left', { ink: p.ink, hi: p.a }); line(c, s.f.sub, M, end - 20, F.mont(30, 600), p.muted); drawLogo(c, s);
  }
});
Object.assign(Go, {
  // The main photo is "now"; the second photo is "then".
  split(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.inter(26, 600)), [ta, tb] = pair2(s.f.tag), sb = s.f.sub ? 58 : 0, f = fit(c, s.f.head, s.f.hi, { font: F.abril, w: RX - M, h: H * .19, start: 92, lh: 1.14, max: 3 }), y = end - sb - f.height, bot = y + 40, q = pts([0, 0], [W * .56, 0], [W * .44, bot], [0, bot]);
    c.save(); c.clip(q); if (s.photo2) coverIn(c, s.photo2, 0, 0, W * .56, bot, pct(s.f.sx, .5), pct(s.f.sy, .3)); else { c.fillStyle = lin3(c, H); c.fillRect(0, 0, W, bot); } c.restore(); s.box = { x: W * .44, y: 0, w: W * .56, h: H }; topFive(c, s, p); stroke(c, [[W * .56, -20], [W * .44, bot]], 14, p.a);
    botFade(c, s, p, y + 30); const ty = y - 104; chipTag(c, ta, M, ty, 60, F.inter(30, 700), 30, p.pop || p.a, p.pop ? '#ffffff' : p.on, LOOK.goszips.chip); chipTag(c, tb, RX, ty, 60, F.inter(30, 700), 30, p.pop || p.a, p.pop ? '#ffffff' : p.on, LOOK.goszips.chip, 'right'); drawFit(c, f, M, y, 'left', { ink: p.ink, hi: p.a }); line(c, s.f.sub, M, end - 18, F.inter(32, 500), p.muted); drawLogo(c, s);
  }
});
Object.assign(Tc, {
  case(c, s, p) {
    const H = s.H, end = foot(c, s, p.muted, F.type(28)), g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, p.ground); g.addColorStop(.4, p.ground); g.addColorStop(1, p.g2); c.fillStyle = g; c.fillRect(0, 0, W, H); LOOK.crimes.back(c, s, p); const L = drawLogo(c, s), f = fit(c, (s.f.head || '').toUpperCase(), s.f.hi, { font: F.anton, w: RX - M, h: H * .24, start: 150, lh: 1.24, max: 3 }), y = end - f.height, a = Math.max(L.bottom, s.t) + 60, h = y - a - 70, w = Math.min(RX - M - 120, h * .84), cx = CX + 30, cy = a + h / 2, foot2 = 96, red = p.a === '#07060e' ? '#ff2a2a' : p.a, rot = -.045;
    c.save(); c.translate(cx, cy); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 50; c.shadowOffsetY = 20; c.save(); c.rotate(.1); c.fillStyle = '#b9ad8f'; c.fillRect(-w / 2 + 26, -h / 2 + 18, w, h - 14); c.restore(); c.fillStyle = '#f7f3e8'; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); c.save(); c.translate(cx, cy); c.rotate(rot); const q = new Path2D(); q.rect(-w / 2 + 28, -h / 2 + 28, w - 56, h - 28 - foot2); punch(c, q); line(c, s.f.name, 0, h / 2 - foot2 / 2, F.type(40), '#15131a', 'center', w - 70); c.restore();
    s.box = { x: cx - w / 2 - 30, y: cy - h / 2 - 20, w: w + 60, h: h - foot2 + 70 }; const pin = [cx - 6, cy - h / 2 + 22]; c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 8; c.shadowOffsetY = 6; stroke(c, [[-20, pin[1] + 150], pin, [W + 20, pin[1] - 110]], 7, red); c.fillStyle = red; c.beginPath(); c.arc(...pin, 21, 0, 7); c.fill(); c.restore(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(pin[0] - 6, pin[1] - 6, 6, 0, 7); c.fill();
    if (s.f.sub) { c.save(); c.translate(M + 6, cy + h * .02); c.rotate(-Math.PI / 2); line(c, s.f.sub.toUpperCase(), 0, 0, F.type(40), p.muted, 'center', h * .8, 6); c.restore(); }
    if (s.f.tag) { c.save(); c.translate(Math.min(RX - 190, cx + w * .3), cy + h / 2 - foot2 - 60); c.rotate(-.16); c.font = F.type(60); const t = s.f.tag.toUpperCase(), tw = c.measureText(t).width + 56; c.fillStyle = 'rgba(247,243,232,.86)'; c.fillRect(-tw / 2, -52, tw, 104); c.strokeStyle = '#c50d10'; c.lineWidth = 9; c.strokeRect(-tw / 2, -52, tw, 104); line(c, t, 0, 0, F.type(60), '#c50d10', 'center', tw); c.restore(); }
    drawFit(c, f, M, y, 'left', LOOK.crimes.hi(p));
  },
  evidence(c, s, p) {
    const H = s.H; s.box = { x: 0, y: 0, w: W, h: H, tone: 'cctv' }; c.fillStyle = 'rgba(0,0,0,.2)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); const end = foot(c, s, p.muted, F.type(28)), f = fit(c, (s.f.head || '').toUpperCase(), s.f.hi, { font: F.anton, w: RX - M, h: H * .2, start: 136, lh: 1.24, max: 3 }), y = end - f.height; botFade(c, s, p, y - 20); vfade(c, H, 0, s.t + 260, [[0, `rgba(0,0,0,${.7 * s.shade})`], [1, 'rgba(0,0,0,0)']]);
    const L = drawLogo(c, s), own = !s.free && s.logoX === 'right', al = own ? 'left' : 'right', tx = own ? M : RX, ty = s.t + (!s.free && s.logoX === 'center' ? Math.max(0, L.bottom - s.t) + 40 : 26); c.font = F.type(44); const rw = c.measureText('REC').width; line(c, 'REC', own ? tx + 44 : tx, ty, F.type(44), '#fff', al); c.fillStyle = '#ff2b2b'; c.beginPath(); c.arc(own ? tx + 16 : tx - rw - 28, ty, 16, 0, 7); c.fill(); line(c, s.f.sub, tx, ty + 50, F.type(36), '#fff', al, 560); line(c, s.f.name, tx, ty + 94, F.type(36), '#fff', al, 560);
    const R = 90 + pct(s.f.ss, .45) * 260, cx = M + R + pct(s.f.sx, .6) * Math.max(0, RX - M - 2 * R), y1 = ty + 150 + R, cy = y1 + pct(s.f.sy, .45) * Math.max(0, y - 90 - R - y1); corners(c, { x: cx - R, y: cy - R, w: 2 * R, h: 2 * R }, 0, R * .56, 13, '#ff1f1f', '#fff'); if (s.f.tag) chipTag(c, s.f.tag.toUpperCase(), cx, cy + R + 18, 56, F.type(34), 24, '#ff1f1f', '#fff', LOOK.crimes.chip, 'center'); drawFit(c, f, M, y, 'left', LOOK.crimes.hi(p));
  }
});
Ex.statement = D.statement;
Object.assign(DRAW, { footballores: Fb, cricketores: Cr, goszips: Go, crimes: Tc, explayined: Ex });
