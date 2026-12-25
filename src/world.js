/* ============================================================
   WORLD - endless islands, sea colours and silly names, all made from a number.
   The same number always gives the same result, on every phone.
   ============================================================ */
const seeded = n => { let a = (n * 2654435761 ^ 0x9e3779b9) >>> 0; const f = () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f(); f(); return f; };
// walks through a list in a mixed order without repeating until all have been used
const mixed = (list, n, salt) => { const L = list.length, round = Math.floor(n / L), r = seeded(round * 97 + salt), o = list.map((_, i) => i); for (let i = L - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return list[o[((n % L) + L) % L]]; };
const NAMES = {
  first: ['Boris', 'Wanda', 'Norbert', 'Olga', 'Percy', 'Mabel', 'Ziggy', 'Doris', 'Igor', 'Trudy', 'Bruno', 'Gertie', 'Waldo', 'Fergus', 'Hilda'],
  title: [['Captain', 'Skipper', 'Admiral', 'Pirate', 'Sailor'], ['Baron', 'Major', 'Ace', 'Pilot', 'Duchess'], ['Professor', 'Commander', 'Doctor', 'Count', 'Deep-Sea']],
  last: [
    ['Soggysocks', 'Leakybottom', 'Plankface', 'Anchorpants', 'Barnaclebum', 'Rowalot', 'Bilgebreath', 'Mopbeard', 'Sinkyship', 'Wobbleboat', 'Fishfinger', 'Splinterseat', 'Paddlefoot'],
    ['Nosedive', 'Loopington', 'Featherbrain', 'Cloudbonk', 'Flapdoodle', 'Windypants', 'Propellerbeard', 'Crashworth', 'Birdbottom', 'Wobblewing', 'Skyfart', 'Bumpylanding', 'Zoomerang'],
    ['Bubblepants', 'Glubglub', 'Gurglebeard', 'Sinkalot', 'Squidbreath', 'Periscoop', 'Blubberton', 'Seaweedhair', 'Dripnose', 'Burpbubble', 'Deepsnore', 'Clamface', 'Wetwhiskers']],
  giant: ['King', 'Queen', 'Emperor', 'Empress', 'Mighty'],
  isle: ['Wobbly', 'Soggy', 'Sneezy', 'Giggling', 'Sticky', 'Sleepy', 'Bouncy', 'Smelly', 'Grumpy', 'Tickly', 'Burping', 'Upside-Down', 'Hiccup', 'Ticklish', 'Snoring', 'Slippery', 'Dizzy'],
  kind: ['Island', 'Isle', 'Atoll', 'Rock', 'Reef', 'Bay'] };
const bossName = s => { const n = s / 10, ty = E.type(s); if (s % 100 === 0) return mixed(NAMES.giant, n / 10, 5) + ' ' + mixed(NAMES.last[ty], n, 11 + ty); const r = seeded(s + 7); return (r() < .62 ? mixed(NAMES.title[ty], n, 21 + ty) : mixed(NAMES.first, n, 31)) + ' ' + mixed(NAMES.last[ty], n, 41 + ty); };

/* ---------- the sea: one colour world per island, drifting slowly on the way ---------- */
const islandOf = s => Math.ceil(s / 100);
const hsl = (h, s, l) => `hsl(${((h % 360) + 360) % 360 | 0} ${s | 0}% ${l | 0}%)`;
const seaOf = n => { const r = seeded(n + 500), h = n === 1 ? 184 : 184 + (n - 1) * 137.5, dark = n > 1 && n % 4 === 0; return { h, shift: n === 1 ? 22 : (r() < .5 ? -1 : 1) * (25 + r() * 25), sat: n === 1 ? 68 : 46 + r() * 18, dark }; };
function sea(s, j) { const q = seaOf(islandOf(s)), k = (s - 1) % 100 / 99, giant = s % 100 === 0, h = q.h + q.shift * k + [0, 7, 15][j]; let l = [73, 55, 43][j] - k * 4, sat = q.sat; if (q.dark) l = [56, 41, 30][j]; const hh = ((h % 360) + 360) % 360, loud = Math.max(0, 1 - Math.abs(hh - 112) / 55); sat *= 1 - loud * .45; l -= loud * 5; if (giant) { l *= .72; sat *= .9; } return hsl(h, sat, l); }

/* ---------- islands ---------- */
const LAND = {
  Volcano(c, t, q) { P(c, k => { k.moveTo(-19, 2); k.lineTo(-7, -27); k.quadraticCurveTo(0, -24, 7, -27); k.lineTo(19, 2); k.closePath(); }, '#8a6a7c', 2.2); P(c, k => { k.moveTo(-8.5, -24); k.lineTo(-7, -27); k.quadraticCurveTo(0, -24, 7, -27); k.lineTo(9, -21); k.lineTo(5, -15); k.lineTo(2, -20); k.lineTo(-2, -11); k.lineTo(-5, -19); k.closePath(); }, '#ff7a3d', 1.7); for (let i = 0; i < 3; i++) { const u = (t * .3 + i / 3) % 1; c.globalAlpha *= 1; S(c, el(Math.sin(i * 2 + t) * 3, -30 - u * 20, 3 + u * 5, 3 + u * 5), `rgba(255,255,255,${.65 * (1 - u)})`); } },
  Donut(c, t, q) { P(c, el(0, -15, 17, 17), '#e0a35e', 2.2); P(c, el(0, -16, 15, 14.500), q.pop, 1.8); P(c, el(0, -15.500, 5.500, 5.500), q.grass, 1.9); for (let i = 0; i < 9; i++) { const a = i * .7 + .3; line(c, 2, ['#fff', '#ffe04d', '#8ff0ff'][i % 3], Math.cos(a) * 10, -16 + Math.sin(a) * 10, Math.cos(a) * 10 + 2, -17.500 + Math.sin(a) * 10); } },
  Lighthouse(c, t) { P(c, poly(-7, 2, -4.500, -26, 4.500, -26, 7, 2), '#fff', 2); for (const y of [-20, -9]) P(c, poly(-5.500 - (y + 20) * .09, y + 5.500, -5 - (y + 20) * .09, y, 5 + (y + 20) * .09, y, 5.500 + (y + 20) * .09, y + 5.500), '#ff5a4e', 1.2); const a = Math.sin(t * 1.3); S(c, poly(0, -30, 26 * a - 4, -38, 26 * a + 4, -24), 'rgba(255,240,150,.5)'); P(c, k => k.rect(-4, -33, 8, 7), '#ffe04d', 1.8); P(c, poly(-6.500, -33, 0, -40, 6.500, -33), '#ff5a4e', 1.9); },
  Mushroom(c, t, q) { P(c, k => { k.moveTo(-6, 2); k.quadraticCurveTo(-4, -10, -5, -17); k.lineTo(5, -17); k.quadraticCurveTo(4, -10, 6, 2); k.closePath(); }, '#fff1d8', 2); P(c, k => { k.moveTo(-20, -14); k.quadraticCurveTo(-18, -35, 0, -35); k.quadraticCurveTo(18, -35, 20, -14); k.quadraticCurveTo(0, -9, -20, -14); }, q.pop, 2.2); for (const [x, y, r] of [[-9, -21, 3.500], [2, -28, 3], [10, -19, 3.200]]) S(c, el(x, y, r, r * .85), '#fff'); },
  'Ice Cream'(c, t, q) { P(c, poly(-9, -15, 9, -15, 0, 4), '#e0a35e', 2); line(c, 1.200, '#a86f40', -5, -14, 2, -1); line(c, 1.200, '#a86f40', 5, -14, -2, -1); P(c, el(-6, -19, 8, 7.500), q.pop, 2); P(c, el(6, -19, 8, 7.500), '#fff1d8', 2); P(c, el(0, -28, 8, 7.500), '#a5e8ff', 2); P(c, el(1, -36.500, 3, 3), '#ff4d5e', 1.700); },
  Crystal(c, t, q) { for (const [x, h, w, r, col] of [[-10, 20, 5, -.3, '#c9b0ff'], [10, 23, 5, .28, '#8fe6ff'], [0, 33, 7, 0, q.pop]]) { c.save(); c.translate(x, 2); c.rotate(r); P(c, poly(-w, 0, -w, -h * .7, 0, -h, w, -h * .7, w, 0), col, 2); S(c, poly(-w + 1.300, -1, -w + 1.300, -h * .68, -1, -h * .88, -1.500, -1), 'rgba(255,255,255,.5)'); c.restore(); } },
  Castle(c, t, q) { P(c, k => k.rect(-13, -16, 26, 18), '#d9cfe6', 2.100); for (const x of [-15, 9]) { P(c, k => k.rect(x, -23, 6.500, 25), '#c9bcdc', 2); P(c, poly(x - 1.500, -23, x + 3.250, -33, x + 8, -23), q.pop, 1.900); } for (const x of [-8, -1, 5]) P(c, k => k.rect(x, -19.500, 4, 4), '#d9cfe6', 1.500); P(c, k => { k.moveTo(-4, 2); k.lineTo(-4, -6); k.arc(0, -6, 4, Math.PI, 0); k.lineTo(4, 2); k.closePath(); }, '#6b4a3a', 1.700); },
  Teapot(c, t, q) { c.beginPath(); c.ellipse(-15, -12, 6, 7, 0, 0, TAU); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.600; c.strokeStyle = q.pop; c.stroke(); P(c, k => { k.moveTo(10, -9); k.quadraticCurveTo(18, -9, 21, -22); k.lineTo(26, -21); k.quadraticCurveTo(24, -2, 10, -2); k.closePath(); }, q.pop, 2); P(c, el(0, -10, 14.500, 12.500), q.pop, 2.200); S(c, el(-5, -15, 4, 2.400, -.5), HI); P(c, el(0, -21.500, 8, 2.800), '#fff1d8', 1.800); P(c, el(0, -25.500, 2.600, 2.600), '#ffe04d', 1.600); for (let i = 0; i < 2; i++) { const u = (t * .5 + i / 2) % 1; S(c, el(25 + u * 4, -26 - u * 14, 2 + u * 3, 2 + u * 3), `rgba(255,255,255,${.7 * (1 - u)})`); } },
  Skull(c, t) { P(c, k => { k.moveTo(-14, -7); k.quadraticCurveTo(-18, -32, 0, -32); k.quadraticCurveTo(18, -32, 14, -7); k.lineTo(8, -5); k.lineTo(8, 2); k.lineTo(-8, 2); k.lineTo(-8, -5); k.closePath(); }, '#f3ecdd', 2.200); for (const x of [-6, 6]) S(c, el(x, -15, 4.400, 5), INK); S(c, poly(0, -10, -2, -6, 2, -6), INK); for (const x of [-4, 0, 4]) line(c, 1.500, INK, x, -3, x, 2); },
  Pineapple(c, t, q) { for (const a of [-.8, -.4, 0, .4, .8]) { c.save(); c.translate(0, -24); c.rotate(a); P(c, poly(-3, 0, 0, -15, 3, 0), q.leaf, 1.700); c.restore(); } P(c, el(0, -11, 11.500, 14.500), '#ffc93c', 2.200); for (let i = -1; i < 2; i++) { line(c, 1.300, '#d98d2c', -9, -9 + i * 7, 5, -21 + i * 7 + 4); line(c, 1.300, '#d98d2c', 9, -9 + i * 7, -5, -21 + i * 7 + 4); } P(c, k => { k.moveTo(-3.500, 2); k.lineTo(-3.500, -4); k.arc(0, -4, 3.500, Math.PI, 0); k.lineTo(3.500, 2); k.closePath(); }, '#8f5a34', 1.600); },
  Idol(c, t, q) { c.save(); c.translate(0, -1); c.scale(.95, .95); ART.idol(c, t, 1, 0, { stone: '#b9b2cf', leaf: q.leaf, leaf2: q.leaf }); c.restore(); },
  Cheese(c, t) { P(c, poly(-18, 2, -18, -9, 14, -23, 18, -9, 18, 2), '#ffd23e', 2.200); P(c, poly(-18, -9, 14, -23, 18, -9), '#ffe98a', 1.900); for (const [x, y, r] of [[-9, -3, 3], [2, -4.500, 2.200], [10, -2, 3.200]]) P(c, el(x, y, r, r), '#e0a52c', 1.500); },
};
const LANDS = Object.keys(LAND);
const PLANT = [
  (c, t, q) => palm(c, t, .62, { leaf: q.leaf, leaf2: q.leaf2 }),
  (c, t, q) => { P(c, k => k.rect(-1.500, -5, 3, 6), '#a86f40', 1.400); for (const [y, w] of [[-3, 7.500], [-9, 6], [-14, 4.500]]) P(c, poly(-w, y, 0, y - 9, w, y), y < -8 ? q.leaf2 : q.leaf, 1.500); },
  (c, t, q) => { P(c, k => k.roundRect(-2.600, -14, 5.200, 15, 2.600), q.leaf, 1.600); P(c, k => k.roundRect(-8, -11, 3.600, 7, 1.800), q.leaf, 1.400); P(c, k => k.roundRect(4.400, -9, 3.600, 6, 1.800), q.leaf, 1.400); S(c, el(0, -15, 2, 1.800), q.pop); },
  (c, t, q) => { P(c, k => k.rect(-1.400, -6, 2.800, 7), '#fff1d8', 1.300); P(c, k => { k.moveTo(-6, -5); k.quadraticCurveTo(0, -15, 6, -5); k.closePath(); }, q.pop, 1.500); },
  (c, t, q) => { line(c, 3, INK, 0, 1, 0, -11); line(c, 1.300, q.leaf, 0, 1, 0, -11); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + Math.sin(t) * .1; P(c, el(Math.cos(a) * 3.600, -12 + Math.sin(a) * 3.600, 2.700, 2.700), q.pop, 1.200); } P(c, el(0, -12, 2.300, 2.300), '#ffe04d', 1.200); }];
const isleCache = {};
function isleOf(n) {
  if (isleCache[n]) return isleCache[n]; const r = seeded(n + 900), h = n === 1 ? 105 : r() * 360, snow = n > 1 && r() < .15, w = Array.from({ length: 4 }, () => r() * 6);
  const q = { n, land: mixed(LANDS, n - 1, 3), w, wide: .92 + r() * .24, grass: snow ? '#eef8ff' : hsl(h, 55, 62), turf: snow ? '#b9d6ea' : hsl(h, 45, 44), sand: hsl(30 + r() * 25, 85, 82), edge: hsl(22 + r() * 15, 48, 48), leaf: hsl(h + 15 + r() * 30, 50, 46), leaf2: hsl(h + 5 + r() * 30, 58, 58), pop: hsl(h + 140 + r() * 80, 82, 66), plants: [] };
  const kind = n === 1 ? 0 : Math.floor(r() * PLANT.length), kind2 = r() < .4 ? Math.floor(r() * PLANT.length) : kind;
  for (let i = 0, m = 3 + Math.floor(r() * 3); i < m; i++) { const side = i % 2 ? 1 : -1; q.plants.push({ k: i % 3 === 2 ? kind2 : kind, x: side * (21 + r() * 11), y: -3 + r() * 9, s: .85 + r() * .4, f: r() < .5 ? -1 : 1 }); } q.plants.sort((a, b) => a.y - b.y);
  q.name = mixed(NAMES.isle, n - 1, 61) + ' ' + q.land + ' ' + mixed(NAMES.kind, n - 1, 71); return isleCache[n] = q;
}
// drawn around (0,0), about 90 units wide
function drawIsle(c, n, t) {
  const q = isleOf(n), blob = (rx, ry, dy, m) => k => { for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, R = 1 + Math.sin(a * 2 + q.w[0]) * .06 + Math.sin(a * 3 + q.w[1]) * .05 * m + Math.sin(a * 5 + q.w[2]) * .025; k[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rx * R * q.wide, dy + Math.sin(a) * ry * R); } k.closePath(); };
  S(c, blob(51, 20, 5, 1), 'rgba(255,255,255,.5)'); P(c, blob(44, 16, 5, 1), q.edge, 2.400); P(c, blob(44, 16, 1, 1), q.sand, 2.400); S(c, blob(36, 11.500, 0, 1), q.turf); S(c, blob(35, 10.500, -1.500, 1), q.grass);
  const land = () => { c.save(); c.translate(0, -1); c.scale(1.12, 1.12); LAND[q.land](c, t, q); c.restore(); }; let done = false;
  for (const p of q.plants) { if (!done && p.y > 1) { land(); done = true; } c.save(); c.translate(p.x, p.y); c.scale(p.s * p.f, p.s); PLANT[p.k](c, t + p.x, q); c.restore(); } if (!done) land();
}
