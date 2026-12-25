const TAU = Math.PI * 2, SLOTS = { sub: [] };
/* ============================================================
   ART - every character, gun and effect is drawn with code
   ============================================================ */
const INK = '#2a2145';
// one look per island: sea near -> far at wave 1 and at wave 100, then the island's own colours
const SCHEMES = [
  { sea: ['#7ff0e0', '#26b9d9', '#1186c4'], late: ['#a5f3c4', '#35bfae', '#17829a'], sand: '#ffe2a0', edge: '#c98d50', spot: '#f3c878', grass: '#86dc66', turf: '#4fae56', leaf: '#4cbf5b', leaf2: '#7fdf63', bloom: ['#ff7fb0', '#fff', '#ffd23e'], stone: '#b9b2cf' },
  { sea: ['#ffe6a6', '#f9ad74', '#df6f6a'], late: ['#ffd0a8', '#f0838a', '#b5538f'], sand: '#fff0d6', edge: '#b8694f', spot: '#f0cfa6', grass: '#f2b63c', turf: '#c9792b', leaf: '#e2573f', leaf2: '#ff8650', bloom: ['#fff', '#ff5f7e', '#fff0a8'], stone: '#d9b79a' },
  { sea: ['#d8f6ff', '#8fd6fb', '#5aa9ec'], late: ['#fff3cf', '#ffc9a8', '#e793a8'], sand: '#fffdf2', edge: '#9db0cf', spot: '#dfe6f2', grass: '#9be38a', turf: '#58b174', leaf: '#ffb23e', leaf2: '#ffd66b', bloom: ['#ff7fb0', '#fff', '#5aa9ec'], stone: '#cfd8ee' },
  { sea: ['#c3dcd9', '#84aeb4', '#587f90'], late: ['#b3c3cc', '#728f9f', '#475f74'], sand: '#e6dcc4', edge: '#8c7a64', spot: '#cbbd9f', grass: '#7fae83', turf: '#4d7f68', leaf: '#3f8a72', leaf2: '#69b58c', bloom: ['#ffe97a', '#fff', '#ff9d7d'], stone: '#a9b3bd' },
  { sea: ['#9ff0d8', '#2fb6ab', '#157f86'], late: ['#ffd9a0', '#d98f5c', '#96543f'], sand: '#f2b184', edge: '#8f4b36', spot: '#d98f62', grass: '#5cc3a0', turf: '#2f8a7a', leaf: '#ff8a4d', leaf2: '#ffb46b', bloom: ['#fff', '#ffe04d', '#ff6a5c'], stone: '#d99a6b' },
  { sea: ['#f1dcff', '#b79bf0', '#7f6bd2'], late: ['#ffd9ee', '#c98be0', '#7a55b8'], sand: '#ffd9e6', edge: '#a8638f', spot: '#f2b3cc', grass: '#4fd0c0', turf: '#259a98', leaf: '#d85bb0', leaf2: '#ff8ccb', bloom: ['#fff', '#ffe04d', '#ff8ccb'], stone: '#c3c9ee' },
  { sea: ['#a9c3e6', '#5f7fb8', '#3c558f'], late: ['#8fa0c9', '#4c5f98', '#2d3b70'], sand: '#c9cfe0', edge: '#5e678f', spot: '#aab2cc', grass: '#6fb58f', turf: '#3f7f78', leaf: '#4f8fd0', leaf2: '#86bdf0', bloom: ['#ffe04d', '#fff', '#8ff5ff'], stone: '#93a0c4' },
  { sea: ['#6f8cf0', '#3f50b8', '#272f7e'], late: ['#8a6fe8', '#4b3aa0', '#2a1c5e'], sand: '#8f86b8', edge: '#4a3f73', spot: '#756b9f', grass: '#38b0a0', turf: '#1f7480', leaf: '#5fe0b8', leaf2: '#a4ffd6', bloom: ['#ffe97a', '#8ff5ff', '#ff9de0'], stone: '#8c94c9' },
  { sea: ['#ffc6e0', '#e2699f', '#8f3f8c'], late: ['#9ef0ff', '#4f8fe0', '#4a3fa8'], sand: '#fff0b8', edge: '#c08a3e', spot: '#f2d47f', grass: '#ffd23e', turf: '#e09a2b', leaf: '#ff6fa5', leaf2: '#ffa6cb', bloom: ['#fff', '#6fe0ff', '#ff6a5c'], stone: '#ffd98a' },
];
// one boss per stage: name, body, belly, horns
const KINGS = [
  ['Baron Blub', '#ff8f6b', '#ffd9c2', '#ffeec4'], ['Duchess Toot', '#e65f9e', '#ffc7de', '#fff1d8'], ['Sir Flapsalot', '#4fa8f5', '#cfe9ff', '#ffe04d'], ['The Fog Duke', '#8f9fb0', '#dde6ee', '#cfd8e6'],
  ['Count Clank', '#d9793a', '#ffd3a0', '#cfd6e6'], ['Lady Undertow', '#8a63e8', '#d9c7ff', '#8ff5cf'], ['The Storm Regent', '#3f6fc9', '#bcd6ff', '#ffe04d'], ['The Midnight King', '#5b3da8', '#c9b0ff', '#ff6fa5'],
];
const ART = (() => {
  const P = (c, fn, fill, lw = 2.2) => { c.beginPath(); fn(c); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } };
  const S = (c, fn, fill) => P(c, fn, fill, 0);
  const el = (x, y, rx, ry, rot = 0, a = 0, b = TAU) => c => c.ellipse(x, y, rx, ry, rot, a, b);
  const poly = (...p) => c => { c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); };
  const line = (c, w, col, ...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
  const SH = 'rgba(48,20,90,.2)', HI = 'rgba(255,255,255,.5)';

  // big sparkly anime eye
  function eye(c, x, y, r, iris, t, o = {}) {
    const blink = !o.noBlink && (t * .37 + (o.ph || 0)) % 1 > .965;
    if (o.x || blink) { // squeezed shut
      line(c, 2, INK, x - r * .7, y - (o.x ? r * .5 : 0), x + r * .3, y, x - r * .7, y + (o.x ? r * .5 : 0)); return;
    }
    P(c, el(x, y, r * .86, r), '#fff', 1.7);
    c.save(); c.beginPath(); c.ellipse(x, y, r * .8, r * .94, 0, 0, TAU); c.clip();
    S(c, el(x + r * .18, y + r * .12, r * .66, r * .8), iris);
    S(c, el(x + r * .2, y + r * .14, r * .38, r * .52), INK);
    if (o.lid) { S(c, k => k.rect(x - r, y - r * 1.1, r * 2, r * o.lid), o.lidCol || INK); }
    c.restore();
    S(c, el(x - r * .08, y - r * .28, r * .26, r * .3), '#fff');
    S(c, el(x + r * .38, y + r * .42, r * .13, r * .14), '#fff');
    if (o.brow) line(c, 2.4, INK, x - r * .9, y - r * (1.1 + (o.brow > 0 ? .35 : 0)), x + r * .8, y - r * (1.1 - (o.brow > 0 ? .35 : 0)) );
  }
  const blush = (c, x, y) => S(c, el(x, y, 3, 1.8), 'rgba(255,80,120,.45)');
  function crown(c, y) {
    P(c, poly(-9, y, -11, y - 11, -5, y - 6, 0, y - 14, 5, y - 6, 11, y - 11, 9, y), '#ffd23e', 2);
    S(c, el(0, y - 4, 1.8, 1.8), '#ff4d6d');
  }

  /* All creatures face right, are about 16 units in radius. m = mouth open 0..1 */
  const beasts = {
    blimble(c, t, m) {
      const b = Math.sin(t * 5) * .8;
      P(c, k => { k.moveTo(-2, -13 + b); k.quadraticCurveTo(-13, -24, -14, -13 + b); k.quadraticCurveTo(-9, -10, -2, -13); }, '#7ddb5a', 1.8);
      P(c, k => { k.moveTo(0, -13 + b); k.quadraticCurveTo(6, -27, 13, -18 + b); k.quadraticCurveTo(8, -11, 0, -13); }, '#9bea6d', 1.8);
      P(c, el(0, b, 16, 14), '#ff7d8f');
      S(c, el(-3, 6 + b, 12, 6), SH); S(c, el(3, 5 + b, 10, 6.5), '#ffd0c9');
      S(c, el(-7, -7 + b, 4, 2.4, -.6), HI);
      P(c, el(-15, 4 + b, 5, 3.4, .5 + Math.sin(t * 9) * .4), '#ff6078', 1.8);
      eye(c, 1, -3 + b, 5.2, '#8a3df0', t); eye(c, 11, -3 + b, 4.4, '#8a3df0', t);
      P(c, el(7, 5.5 + b, 3.6, 1.6 + m * 3.4), '#7c1f4a', 1.6);
      P(c, poly(3.6, 4.4 + b, 5.6, 4.4 + b, 4.4, 9 + b), '#fff', 1); P(c, poly(8.6, 4.4 + b, 10.6, 4.4 + b, 9.8, 9 + b), '#fff', 1);
      blush(c, -4, 4 + b);
    },
    skitter(c, t, m) {
      const f = Math.sin(t * 16);
      P(c, k => { k.moveTo(-5, -7); k.quadraticCurveTo(-22, -20 - f * 3, -25, -8 - f * 3); k.quadraticCurveTo(-16, -3, -6, -1); }, '#ffa726', 1.8);
      P(c, k => { k.moveTo(-1, -9); k.quadraticCurveTo(-10, -27 + f * 3, -17, -22 + f * 3); k.quadraticCurveTo(-13, -12, -5, -5); }, '#ffca45', 1.8);
      P(c, k => { k.moveTo(16, 0); k.quadraticCurveTo(10, -13, -3, -12); k.quadraticCurveTo(-15, -8, -20, 4 + f); k.quadraticCurveTo(-6, 13, 7, 10); k.quadraticCurveTo(15, 8, 16, 0); }, '#ffe04d');
      S(c, el(-3, 7, 11, 3.6), SH); S(c, el(-4, -8, 5, 2, -.3), HI);
      line(c, 2.4, '#f08a1d', -9, -6, -11, 2); line(c, 2.4, '#f08a1d', -4, -8, -6, 0);
      eye(c, 6, -2, 7, '#12b5a6', t, { brow: 1 });
      P(c, el(10, 6.6, 3, .9 + m * 2.6), '#7c1f4a', 1.4);
    },
    grumbok(c, t, m) {
      const b = Math.sin(t * 2.4) * .6;
      P(c, k => { k.moveTo(-15, 2); k.quadraticCurveTo(-17, -19 + b, 0, -19 + b); k.quadraticCurveTo(15, -18 + b, 14, 2); }, '#4e9b74');
      S(c, el(-6, -13 + b, 5, 2.4, -.5), 'rgba(190,255,170,.55)');
      P(c, k => k.rect(-9, -24 + b, 3.4, 7), '#fff1d8', 1.5); P(c, el(-7.4, -24 + b, 5.6, 4, 0, Math.PI, TAU), '#ff5a5a', 1.6);
      P(c, k => k.rect(0, -23 + b, 2.6, 5), '#fff1d8', 1.4); P(c, el(1.4, -23 + b, 4, 3, 0, Math.PI, TAU), '#ffb23e', 1.5);
      P(c, k => { k.moveTo(-16, 1); k.quadraticCurveTo(-17, 14, -3, 14); k.quadraticCurveTo(18, 15, 18, 2); k.quadraticCurveTo(17, -9, 6, -9); k.quadraticCurveTo(-12, -9, -16, 1); }, '#a177e8');
      S(c, el(0, 10, 13, 3.6), SH); S(c, el(9, 6, 8, 5), '#cdb2ff');
      P(c, k => { k.moveTo(-2, -8); k.quadraticCurveTo(-7, -18, -1, -20); k.quadraticCurveTo(1, -13, 4, -9); }, '#ffeec4', 1.8);
      P(c, k => { k.moveTo(11, -8); k.quadraticCurveTo(14, -18, 20, -17); k.quadraticCurveTo(18, -10, 16, -5); }, '#ffeec4', 1.8);
      eye(c, 3, -2, 3.8, '#ff8a00', t, { lid: .75, lidCol: '#7f55cb', noBlink: 1 }); eye(c, 12.5, -2, 3.5, '#ff8a00', t, { lid: .75, lidCol: '#7f55cb', noBlink: 1 });
      P(c, el(8.6, 7, 5.6, 1.2 + m * 3.6), '#5a1744', 1.6);
      P(c, poly(3.4, 7.6, 6.2, 7.6, 4.6, 2.2), '#fff', 1.2); P(c, poly(11, 7.6, 13.8, 7.6, 12.8, 2.2), '#fff', 1.2);
    },
    fluffdart(c, t, m) {
      const f = Math.sin(t * 14);
      line(c, 6, INK, -11, 3, -19, 6, -21, 0, -16, -1); line(c, 3, '#ffc27a', -11, 3, -19, 6, -21, 0, -16, -1);
      P(c, k => { k.moveTo(-7, -2); k.quadraticCurveTo(-20, -13 - f * 9, -15, 1 - f * 9); k.quadraticCurveTo(-13, 6 - f * 3, -5, 5); }, '#ff8f3f', 1.8);
      P(c, k => { for (let i = 0; i <= 11; i++) { const a = i / 11 * TAU, a0 = a - TAU / 22; if (!i) k.moveTo(Math.cos(a) * 13, Math.sin(a) * 13); else k.quadraticCurveTo(Math.cos(a0) * 17, Math.sin(a0) * 17, Math.cos(a) * 13, Math.sin(a) * 13); } }, '#ffa552');
      S(c, el(-2, 8, 9, 4), SH); S(c, el(5, 4, 7.5, 7), '#fff0d2');
      P(c, k => { k.moveTo(-2, -13); k.quadraticCurveTo(-7, -25, 2, -23); k.quadraticCurveTo(0, -18, 3, -13); }, '#ff6b4a', 1.8);
      eye(c, 2, -3, 5.4, '#1f9bff', t); eye(c, 11, -3, 4.6, '#1f9bff', t);
      P(c, k => { k.moveTo(4.4, 3); k.lineTo(12, 3); k.lineTo(8.6, 7 + m * 5); k.closePath(); }, '#ffd23e', 1.6);
      P(c, k => { k.moveTo(-3, 1); k.quadraticCurveTo(-17, -8 - f * 12, -14, 6 - f * 10); k.quadraticCurveTo(-9, 10 - f * 2, -1, 7); }, '#ffb870', 1.8);
      blush(c, -1, 4);
    },
    swoopkin(c, t, m) {
      const f = Math.sin(t * 11);
      P(c, k => { k.moveTo(-2, -2); k.quadraticCurveTo(-8, -20 - f * 8, -25, -15 - f * 9); k.quadraticCurveTo(-17, -6 - f * 3, -18, 0 - f * 3); k.quadraticCurveTo(-11, 0, -4, 5); }, '#16b3b8', 1.8);
      P(c, k => { k.moveTo(-9, 3); k.lineTo(-23, 9); k.lineTo(-17, 10); k.lineTo(-20, 15); k.quadraticCurveTo(-8, 13, -3, 8); }, '#0f8fa0', 1.8);
      P(c, k => { k.moveTo(17, 2); k.quadraticCurveTo(12, -11, 0, -10); k.quadraticCurveTo(-12, -7, -12, 4); k.quadraticCurveTo(-6, 12, 6, 10); k.quadraticCurveTo(13, 9, 17, 2); }, '#34d6cd');
      P(c, k => { k.moveTo(16, 1); k.quadraticCurveTo(12, -8, 3, -8); k.quadraticCurveTo(-3, -2, 2, 6); k.quadraticCurveTo(11, 9, 16, 1); }, '#fffbe9', 1.6);
      P(c, poly(-1, -9, -7, -19, 5, -10), '#ff5fa2', 1.8);
      eye(c, 7, -1, 5, '#ff3d7f', t, { brow: 1 });
      P(c, poly(14, 1, 21, 4 + m * 2, 13, 6 + m * 3), '#ff9d2e', 1.6);
      P(c, k => { k.moveTo(1, 3); k.quadraticCurveTo(-8, 16 + f * 12, -22, 14 + f * 12); k.quadraticCurveTo(-14, 7 + f * 4, -8, 1); }, '#7df0e4', 1.8);
    },
    thunderplume(c, t, m) {
      const f = Math.sin(t * 6);
      for (const s of [-1, 1]) P(c, k => { const x = s * 8; k.moveTo(x, -3); k.quadraticCurveTo(s * 20, -20 - f * 7, s * 31, -8 - f * 9); k.lineTo(s * 24, -4 - f * 5); k.lineTo(s * 26, 2 - f * 6); k.lineTo(s * 18, 1 - f * 3); k.lineTo(s * 17, 7 - f * 2); k.quadraticCurveTo(s * 10, 7, x, 5); }, '#4a58c9', 1.9);
      P(c, el(0, 1, 13, 13.5), '#6474ea');
      for (const [x, y, r] of [[-11, 3, 5.4], [-7, 9, 5.6], [0, 11, 6], [8, 9, 5.6], [12, 3, 5.2]]) P(c, el(x, y, r, r * .9), '#eef2ff', 1.8);
      S(c, el(1, 7, 11, 5), '#eef2ff');
      P(c, poly(-8, -9, -13, -22, -5, -16, -1, -26, 3, -16, 12, -21, 8, -9), '#a9b6ff', 1.9);
      eye(c, -2, -3, 4.8, '#ffb300', t, { brow: 1 }); eye(c, 8, -3, 4.3, '#ffb300', t);
      P(c, k => { k.moveTo(0, 3); k.quadraticCurveTo(5, 0, 11, 3); k.lineTo(6, 9 + m * 5); k.closePath(); }, '#ff8a3d', 1.7);
      if (Math.sin(t * 7) > .55) line(c, 2, '#fff27a', -12, 14, -9, 18, -13, 19, -9, 25);
    },
    gloopfin(c, t, m) {
      const w = Math.sin(t * 3) * 3;
      line(c, 4, INK, 0, -12, 1 + w, -22, 9 + w, -23); line(c, 1.8, '#53c07c', 0, -12, 1 + w, -22, 9 + w, -23);
      S(c, el(10 + w, -22, 7, 7), 'rgba(255,245,120,.35)'); P(c, el(10 + w, -22, 3.8, 3.8), '#fff27a', 1.7);
      for (const s of [-1, 1]) P(c, k => { k.moveTo(s * 12, -4); k.lineTo(s * 23, -9); k.lineTo(s * 21, -2); k.lineTo(s * 24, 4); k.lineTo(s * 12, 6); }, '#2fa36b', 1.8);
      P(c, k => { k.moveTo(-16, 13); k.quadraticCurveTo(-18, -13, 0, -13); k.quadraticCurveTo(18, -13, 16, 13); k.closePath(); }, '#5fdc8c');
      S(c, el(-7, -8, 4.5, 2, -.5), HI); S(c, el(0, 11, 15, 3), SH);
      eye(c, -5, -4, 5.2, '#ff5a3d', t); eye(c, 7, -4, 5.2, '#ff5a3d', t);
      P(c, k => { k.moveTo(-10, 3); k.quadraticCurveTo(1, 7, 12, 3); k.quadraticCurveTo(10, 10 + m * 4, 1, 11 + m * 3); k.quadraticCurveTo(-8, 10 + m * 4, -10, 3); }, '#5a1744', 1.7);
      for (const x of [-6, -1, 4, 8]) P(c, poly(x - 1.6, 4.6, x + 1.8, 4.6, x, 8), '#fff', .9);
    },
    snorklet(c, t, m) {
      const w = Math.sin(t * 4) * 1.5;
      P(c, k => { k.moveTo(-10, 14); k.quadraticCurveTo(-13, -5, -4, -8); k.lineTo(-4 + w, -17); k.lineTo(5 + w, -17); k.lineTo(5, -8); k.quadraticCurveTo(14, -4, 11, 14); k.closePath(); }, '#c46bf2');
      S(c, el(1, 12, 10, 3), SH);
      for (const s of [-1, 1]) P(c, k => { k.moveTo(s * 10, 2); k.quadraticCurveTo(s * 20, -2, s * 19, 8); k.quadraticCurveTo(s * 14, 10, s * 11, 9); }, '#9a3fd1', 1.7);
      P(c, el(1 + w, -18, 9.5, 8), '#e4a6ff', 2);
      eye(c, 3 + w, -18, 6.6, '#2ad17e', t, { noBlink: 1 });
      P(c, el(3, 3, 3 + m, 1.6 + m * 3), '#5a1744', 1.5); blush(c, -5, 2);
    },
    abyssnark(c, t, m) {
      for (const [x, h] of [[-11, 9], [-4, 13], [4, 13], [11, 9]]) P(c, poly(x - 4, -8, x + Math.sin(t * 2) * 1.2, -12 - h, x + 4, -8), '#ffb23e', 1.8);
      for (const s of [-1, 1]) P(c, k => { k.moveTo(s * 13, -2); k.quadraticCurveTo(s * 27, -14, s * 26, 0); k.lineTo(s * 21, 1); k.lineTo(s * 23, 8); k.lineTo(s * 13, 8); }, '#a81e46', 1.9);
      P(c, k => { k.moveTo(-17, 14); k.quadraticCurveTo(-20, -13, 0, -14); k.quadraticCurveTo(20, -13, 17, 14); k.closePath(); }, '#e63b5c');
      S(c, el(-8, -9, 5, 2, -.5), HI); S(c, el(0, 12, 16, 3), SH);
      eye(c, -7, -5, 4.2, '#ffe04d', t, { brow: 1, noBlink: 1 }); eye(c, 8, -5, 4.2, '#ffe04d', t, { noBlink: 1 }); line(c, 2.4, INK, 4, -9, 12, -11.5); eye(c, .6, -9.5, 2.8, '#ffe04d', t + .5);
      P(c, k => { k.moveTo(-13, 2); k.lineTo(14, 2); k.quadraticCurveTo(12, 12 + m * 5, 0, 12 + m * 5); k.quadraticCurveTo(-11, 12 + m * 5, -13, 2); }, '#4a0f35', 1.8);
      for (const x of [-9, -3, 3, 9]) { P(c, poly(x - 2.6, 2.4, x + 2.6, 2.4, x, 7), '#fff', 1); }
    },
  };

  // a shooter: round, with a trumpet for a nose
  beasts.tootler = (c, t, m) => {
    const b = Math.sin(t * 4) * .7, k = m * 3;
    P(c, q => { q.moveTo(-9, -8 + b); q.quadraticCurveTo(-19, -18, -20, -7 + b); q.quadraticCurveTo(-15, -5, -9, -3); }, '#3fc4b4', 1.8);
    P(c, q => { q.moveTo(-3, -12 + b); q.quadraticCurveTo(-8, -26, 1, -22 + b); q.quadraticCurveTo(2, -17, 3, -12); }, '#5fe0cc', 1.8);
    P(c, el(-2, b, 14, 13), '#4fd6c4'); S(c, el(-4, 7 + b, 11, 5), SH); S(c, el(-7, -7 + b, 4, 2.2, -.6), HI);
    P(c, q => { q.moveTo(8, -1 + b); q.lineTo(16 - k, -3 + b); q.quadraticCurveTo(20 - k, -6, 23 - k, -8 + b); q.lineTo(23 - k, 9 + b); q.quadraticCurveTo(20 - k, 7, 16 - k, 5 + b); q.lineTo(8, 4 + b); q.closePath(); }, '#ffc93c', 2);
    P(c, el(23 - k, .5 + b, 3.2, 8.4), '#8a4b1d', 1.8); for (const x of [11, 14]) line(c, 1.3, INK, x - k * .5, -2 + b, x - k * .5, 4.5 + b);
    eye(c, -3, -4 + b, 4.6, '#ff5a7d', t); eye(c, 5.4, -5 + b, 4.2, '#ff5a7d', t); blush(c, -7, 3 + b);
  };
  // stage bosses: one body that swims, flies and dives
  beasts.king = (c, t, m, o = {}) => {
    const [, body, belly, horn] = KINGS[(o.look || 0) % KINGS.length], b = Math.sin(t * 2) * .5, f = Math.sin(t * 7);
    if (o.layer === 'air') for (const s of [-1, 1]) P(c, q => { q.moveTo(s * 10, -2); q.quadraticCurveTo(s * 20, -20 - f * 5, s * 31, -9 - f * 8); q.lineTo(s * 25, -4 - f * 5); q.lineTo(s * 26, 3 - f * 5); q.lineTo(s * 19, 2 - f * 2); q.quadraticCurveTo(s * 14, 8, s * 9, 6); }, body, 1.7);
    if (o.layer === 'sub') for (const s of [-1, 1]) P(c, q => { q.moveTo(s * 12, -5); q.lineTo(s * 25, -11); q.lineTo(s * 22, -2); q.lineTo(s * 25, 6); q.lineTo(s * 12, 7); }, horn, 1.6);
    for (const s of [-1, 1]) P(c, q => { q.moveTo(s * 7, -11 + b); q.quadraticCurveTo(s * 18, -15, s * 17, -24 + b); q.quadraticCurveTo(s * 9, -20, s * 3, -13 + b); }, horn, 1.6);
    P(c, q => { q.moveTo(-17, 3 + b); q.quadraticCurveTo(-17, -15, 0, -15 + b); q.quadraticCurveTo(17, -15, 17, 3 + b); q.quadraticCurveTo(17, 15, 0, 15); q.quadraticCurveTo(-17, 15, -17, 3 + b); }, body, 1.8);
    S(c, el(3, 8, 11, 6), belly); S(c, el(-9, -8 + b, 4, 2, -.6), HI);
    if (!o.open) {                                // armor: a plate per part that is left
      for (let i = 0; i < (o.seg || 0); i++) { const x = -11 + i * 8.6, y = -11.5 + Math.abs(i - 1) * 2.4 + b; P(c, q => q.roundRect(x - 4.6, y - 3.6, 9.4, 8, 2), '#c9d2e6', 1.5); S(c, q => q.rect(x - 3, y - 2.2, 6, 1.8), '#fff'); S(c, el(x, y + 2, .9, .9), INK); }
      if ((o.seg || 0) > 0) { P(c, q => { q.moveTo(-17, 5); q.quadraticCurveTo(-18, 14, -8, 15); q.lineTo(-7, 8); q.quadraticCurveTo(-12, 9, -13, 3); q.closePath(); }, '#aeb9d3', 1.5); }
      eye(c, -1.5, -1.6 + b, 4.4, '#ffe04d', t, { brow: 1, noBlink: 1 }); eye(c, 9, -1.6 + b, 4.1, '#ffe04d', t, { noBlink: 1 }); line(c, 2, INK, 5.6, -5 + b, 12.6, -7.6 + b);
    } else {                                      // stunned
      for (const x of [-1.5, 9]) { line(c, 1.8, INK, x - 3, -4.6 + b, x + 3, 1.4 + b); line(c, 1.8, INK, x + 3, -4.6 + b, x - 3, 1.4 + b); }
      for (let i = 0; i < 4; i++) { const a = t * 4 + i * TAU / 4; c.save(); c.translate(Math.cos(a) * 14, -20 + Math.sin(a) * 4); S(c, q => { for (let j = 0; j < 10; j++) { const w = j / 10 * TAU, R = j % 2 ? 1.3 : 3; q[j ? 'lineTo' : 'moveTo'](Math.cos(w) * R, Math.sin(w) * R); } }, '#ffe04d'); c.restore(); }
    }
    P(c, q => { q.moveTo(-6, 5); q.quadraticCurveTo(4, 8, 14, 5); q.quadraticCurveTo(12, 10 + m * 4, 4, 11 + m * 4); q.quadraticCurveTo(-4, 10 + m * 4, -6, 5); }, '#5a1744', 1.5);
    for (const x of [-2, 3, 8]) P(c, poly(x - 1.4, 6.2, x + 1.6, 6.2, x, 9), '#fff', .8);
    c.save(); c.translate(0, b); c.scale(.8, .8); crown(c, -17); c.restore();
  };
  function helmet(c, r) { c.save(); c.translate(1, -1); P(c, q => { q.moveTo(-15, -3); q.quadraticCurveTo(-14, -18, 1, -18); q.quadraticCurveTo(15, -18, 16, -5); q.quadraticCurveTo(1, -11, -15, -3); }, '#c3cce0', 2); S(c, el(-5, -13, 4.6, 1.8, -.4), '#fff'); for (const x of [-9, 1, 11]) S(c, el(x, -8.600 + Math.abs(x - 1) * .16, 1, 1), INK); P(c, poly(-1, -18, 1, -24, 4, -18), '#ffb23e', 1.5); c.restore(); }
  function beast(c, kind, t, m, o = {}) {
    beasts[kind](c, t, m, o); if (o.armor) helmet(c);
    if (o.boss && kind !== 'king') crown(c, { grumbok: -23, thunderplume: -18, abyssnark: -23 }[kind] ?? -16);
  }

  // dark shape swimming below the surface, glowing eyes
  function shadowBeast(c, kind, t, boss) {
    const w = Math.sin(t * 6) * 3;
    c.fillStyle = 'rgba(12,20,72,.7)'; c.lineWidth = 2.4; c.strokeStyle = 'rgba(255,255,255,.38)';
    c.beginPath(); c.ellipse(2, 0, 16, 10.5, 0, 0, TAU); c.stroke(); c.fill();
    c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(-18, w, -28, -9 + w); c.quadraticCurveTo(-23, w, -28, 9 + w); c.quadraticCurveTo(-18, w, -10, 0); c.fill();
    if (kind === 'gloopfin') { c.beginPath(); c.moveTo(-3, -8); c.lineTo(-11, -18 + w); c.lineTo(5, -9); c.moveTo(-3, 8); c.lineTo(-11, 18 + w); c.lineTo(5, 9); c.fill(); S(c, el(23, w * .6, 6, 6), 'rgba(255,245,120,.4)'); S(c, el(23, w * .6, 3, 3), '#fff27a'); }
    if (kind === 'snorklet') { c.beginPath(); c.ellipse(16, 0, 7, 7, 0, 0, TAU); c.fill(); }
    if (kind === 'abyssnark') { c.beginPath(); for (const x of [-8, -1, 6]) { c.moveTo(x - 4, -8); c.lineTo(x - 5, -18); c.lineTo(x + 4, -8); c.moveTo(x - 4, 8); c.lineTo(x - 5, 18); c.lineTo(x + 4, 8); } c.fill(); }
    const col = kind === 'abyssnark' ? '#ffd23e' : kind === 'snorklet' ? '#7dffb8' : '#ff9b7d';
    if (kind === 'snorklet') S(c, el(17, 0, 3.4, 3.4), col); else { S(c, el(11, -4, 2.6, 2.2), col); S(c, el(11, 4, 2.6, 2.2), col); }
    if (boss) { c.save(); c.globalAlpha *= .75; c.rotate(Math.PI / 2); crown(c, 13); c.restore(); }
    if (kind === 'king') for (const s of [-1, 1]) { c.fillStyle = 'rgba(12,20,72,.7)'; c.beginPath(); c.moveTo(2, s * 9); c.lineTo(-7, s * 20); c.lineTo(8, s * 9); c.fill(); }
  }

  /* ---------- guns: x,y = foot, ang = aim, k = recoil, tier 0..3 ---------- */
  const BAND = [null, '#dfe6f5', '#ffd23e', '#ff7be0'];
  function gun(c, g, ang, k, tier, t) {
    const flip = Math.cos(ang) < 0, a = flip ? Math.PI - ang : ang;   // draw facing right, then mirror
    c.save(); if (flip) c.scale(-1, 1);
    S(c, el(0, 3, 12, 5), 'rgba(40,20,60,.25)');
    if (g === 'normal') {
      P(c, k => { k.moveTo(-9, -3); k.lineTo(9, -3); k.lineTo(11, 4); k.lineTo(-11, 4); k.closePath(); }, '#c98548', 2); line(c, 1.4, '#8d5529', -7, .5, 7, .5);
      c.translate(0, -8); c.save(); c.rotate(a * .85); c.translate(-k * 4, 0);
      P(c, q => { q.moveTo(-2, -6.5); q.lineTo(12, -5); q.lineTo(12, 5); q.lineTo(-2, 6.5); q.closePath(); }, '#ff5a4e', 2);
      S(c, q => q.rect(0, -4.6, 11, 2), HI);
      if (BAND[tier]) P(c, q => q.rect(4, -6, 3.4, 12), BAND[tier], 1.6);
      P(c, q => q.roundRect(11, -7, 5.4, 14, 2.4), '#ff8a5c', 2); S(c, q => q.rect(13.6, -4, 2, 8), '#5b1e33');
      c.restore();
      P(c, el(-1, 0, 8.4, 8.2), '#ff5a4e', 2); S(c, el(-4, -4, 3, 1.8, -.6), HI);
      eye(c, -1.5, -1, 3.5, '#5b3df0', t); eye(c, 4.6, -1, 3.1, '#5b3df0', t);
    } else if (g === 'air') {
      P(c, q => { q.moveTo(-8, 4); q.lineTo(-4, -5); q.lineTo(4, -5); q.lineTo(8, 4); q.closePath(); }, '#e9eefb', 2);
      c.translate(0, -9); c.save(); c.rotate(a * .8 - .12); c.translate(-k * 3, 0);
      for (const y of [-5, 3]) { P(c, q => q.roundRect(0, y - 1.2, 17, 4.4, 1.6), '#7cc8ff', 1.9); P(c, q => q.roundRect(14.6, y - 2, 3.6, 6, 1.4), BAND[tier] || '#ffb23e', 1.6); }
      P(c, poly(-6, -5, -15, -11, -11, 0, -15, 9, -6, 5), '#ffd23e', 1.8);
      c.restore();
      P(c, el(0, 0, 7.8, 7.6), '#2f8df5', 2); S(c, el(-3, -4, 2.8, 1.6, -.6), HI);
      eye(c, 2.2, -.6, 4.5, '#ff7a1f', t);
    } else {
      P(c, el(0, 2, 10.5, 5), '#8d5f3a', 2);
      c.translate(0, -7); c.save(); c.rotate(a * .55 - .55); c.translate(-k * 4, 0);
      P(c, q => q.roundRect(0, -6.4, 13, 12.8, 3), '#12a883', 2); S(c, q => q.rect(2, -4.4, 9, 2), HI);
      P(c, q => q.roundRect(10.4, -8, 5, 16, 2.4), BAND[tier] || '#c9f266', 1.9);
      if (k < .5) P(c, el(16, 0, 4.6, 4.6), '#ff9d2e', 1.6);
      c.restore();
      P(c, el(-1, 0, 8.4, 8), '#1cc79a', 2); P(c, el(-.4, -.4, 5.6, 5.6), '#c9f266', 1.7); eye(c, .4, -.4, 4, '#1f6bff', t);
    }
    c.restore();
  }

  function idol(c, t, hp, hurt, Q = SCHEMES[0], o = {}) {            // the stone guardian in the middle of the island
    const sad = hp < .35;
    S(c, el(0, 5, 15, 6), 'rgba(40,20,60,.25)');
    P(c, k => { k.moveTo(-12, 5); k.quadraticCurveTo(-14, -20, -9, -26); k.quadraticCurveTo(0, -31, 9, -26); k.quadraticCurveTo(14, -20, 12, 5); k.quadraticCurveTo(0, 9, -12, 5); }, Q.stone);
    S(c, k => { k.moveTo(5, 6); k.quadraticCurveTo(8, -14, 6, -27); k.quadraticCurveTo(15, -22, 12, 5); }, SH);
    S(c, el(-6, -22, 3.6, 1.8, -.5), HI);
    P(c, k => { k.moveTo(-1, -28); k.quadraticCurveTo(-13, -38, -15, -28); k.quadraticCurveTo(-9, -27, -1, -28); }, Q.leaf, 1.8);
    P(c, k => { k.moveTo(0, -28); k.quadraticCurveTo(9 + Math.sin(t * 2), -41, 15, -30); k.quadraticCurveTo(8, -27, 0, -28); }, Q.leaf2, 1.8);
    P(c, el(1, -31, 3, 3), '#ff6fa5', 1.6);
    P(c, k => k.roundRect(-10.4, -19, 20.8, 3.4, 1.6), '#8f87ad', 1.6);
    if (hurt > 0) { line(c, 2, INK, -8, -14, -3, -11.5, -8, -9); line(c, 2, INK, 8, -14, 3, -11.5, 8, -9); }
    else { eye(c, -4.8, -11, 4, '#17a2a2', t); eye(c, 5, -11, 4, '#17a2a2', t); }
    P(c, k => k.roundRect(-2, -8.4, 4, 5, 1.8), '#cfc9e0', 1.5);
    if (sad || hurt > 0) P(c, el(0, 1.2, 4, 2.6, 0, Math.PI, TAU), '#5a1744', 1.6);
    else P(c, k => { k.moveTo(-5.4, -1.4); k.lineTo(5.4, -1.4); k.quadraticCurveTo(4, 4, 0, 4); k.quadraticCurveTo(-4, 4, -5.4, -1.4); }, '#5a1744', 1.6);
    if (sad) S(c, el(9.6, -6 + (t * 9 % 7), 1.6, 2.4), '#7fd4ff');
    const L = o.level || 0, GOLD = '#ffd23e';
    if (L >= 1) P(c, k => k.roundRect(-10.6, -19.2, 21.2, 3.8, 1.6), GOLD, 1.6);
    if (L >= 2) for (const s of [-1, 1]) P(c, el(s * 13.4, -8, 2.6, 3.4), GOLD, 1.5);
    if (L >= 3) P(c, poly(0, -21.5, 3.4, -17.4, 0, -13.300, -3.4, -17.4), '#ff4d8f', 1.4);
    if (L >= 4) for (const s of [-1, 1]) P(c, k => { k.moveTo(s * 11, -2); k.quadraticCurveTo(s * 21, -8, s * 19, 3); k.quadraticCurveTo(s * 15, 6, s * 11.500, 4); k.closePath(); }, Q.stone, 1.8);
    if (L >= 5) for (const [x, h, col] of [[-8, 9, '#ff6a5c'], [-3, 13, GOLD], [3, 13, '#34d6cd'], [8, 9, '#c46bf2']]) P(c, k => { k.moveTo(x - 2.600, -25); k.quadraticCurveTo(x * 1.500 - 2, -25 - h, x * 1.500 + 1, -26 - h); k.quadraticCurveTo(x + 4, -29, x + 2.200, -25); k.closePath(); }, col, 1.4);
    if (L >= 6) { const g = .55 + Math.sin(t * 3) * .3; c.globalAlpha = g; for (const s of [-1, 1]) line(c, 1.8, '#8ff5ff', s * 9.500, -3, s * 7.500, 1, s * 9, 4); c.globalAlpha = 1; }
    if (L >= 7) { P(c, k => k.roundRect(-11.500, 3, 23, 4, 2), GOLD, 1.6); for (let i = 0; i < 3; i++) { const a = t * 1.6 + i * TAU / 3; S(c, el(Math.cos(a) * 22, -14 + Math.sin(a) * 7, 1.8, 1.8), '#fff6c2'); } }
    if (o.radar) { c.save(); c.translate(13, -27); line(c, 3.4, INK, 0, 5, 0, 0); c.scale(Math.cos(t * 1.8), 1); P(c, k => { k.arc(0, -3, 6, .3, Math.PI - .3); k.closePath(); }, '#e9eefb', 1.6); line(c, 1.5, INK, 0, -2, 0, -7); S(c, el(0, -7.500, 1.6, 1.6), '#ff6a5c'); c.restore(); }
    if (o.sonar) { P(c, el(-14, 3, 4.4, 4.4), '#2bcf9f', 1.6); S(c, el(-14, 3, 1.5 + (t * .8 % 1) * 2, 1.5 + (t * .8 % 1) * 2), `rgba(255,255,255,${1 - t * .8 % 1})`); }
  }

  function crate(c, t, pearl) {                 // drifts by, waiting to be tapped
    const b = Math.sin(t * 3) * 1.6; c.save(); c.translate(0, b); c.rotate(Math.sin(t * 2.2) * .09);
    S(c, el(0, 13 - b, 21, 6), 'rgba(16,60,140,.28)');
    P(c, k => k.roundRect(-14, -13, 28, 25, 4), '#dca066', 2.4); for (const y of [-5, 4]) line(c, 1.5, '#a86f40', -12, y, 12, y);
    P(c, k => k.roundRect(-15.500, -13.500, 6, 26, 2), '#b97a45', 1.8); P(c, k => k.roundRect(9.500, -13.500, 6, 26, 2), '#b97a45', 1.8); S(c, el(-5, -10, 5, 1.500, 0), HI);
    eye(c, -3.600, -2, 3.500, pearl ? '#c46bf2' : '#1f9bff', t); eye(c, 4.200, -2, 3.500, pearl ? '#c46bf2' : '#1f9bff', t); P(c, el(.5, 4.200, 2.200, 1.600), '#5a1744', 1.300);
    c.beginPath(); c.ellipse(0, 11, 18, 4.200, 0, .1, Math.PI - .1); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.9)'; c.stroke();
    for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1, x = [-17, 16, 3][i], y = [-12, -16, -21][i], R = Math.sin(k * Math.PI) * (pearl ? 5 : 3.600); S(c, q => { for (let j = 0; j < 8; j++) { const a = j / 8 * TAU, z = j % 2 ? R * .35 : R; q[j ? 'lineTo' : 'moveTo'](x + Math.cos(a) * z, y + Math.sin(a) * z); } }, pearl ? '#ffd6ff' : '#fff6a8'); }
    c.restore();
  }

  function palm(c, t, s, Q = SCHEMES[0]) {
    c.save(); c.scale(s, Math.abs(s));
    for (const [w, col] of [[8, INK], [4.6, '#c58a52']]) { c.beginPath(); c.moveTo(0, 2); c.quadraticCurveTo(1, -14, 8, -25); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
    c.translate(8, -26); c.rotate(Math.sin(t * 1.3) * .05);
    for (const [a, l] of [[2.75, 17], [.35, 17], [-2.5, 17], [-.55, 17], [-1.5, 13]]) {
      c.save(); c.rotate(a); P(c, k => { k.moveTo(0, 0); k.quadraticCurveTo(l * .5, -8, l, 2); k.quadraticCurveTo(l * .5, 1, 0, 3); }, a < -1 && a > -2 ? Q.leaf2 : Q.leaf, 1.8); c.restore();
    }
    P(c, el(-1, 3, 2.8, 2.8), '#a3643a', 1.4); P(c, el(4, 3, 2.8, 2.8), '#a3643a', 1.4);
    c.restore();
  }

  function island(c, t, subGuns, Q = SCHEMES[0]) {
    for (let i = 0; i < 3; i++) {            // foam rings
      const k = (t * .28 + i / 3) % 1;
      c.beginPath(); c.ellipse(0, 9, 80 + k * 18, 58 + k * 14, 0, 0, TAU); c.lineWidth = 3.4 * (1 - k) + .4; c.strokeStyle = `rgba(255,255,255,${.6 * (1 - k)})`; c.stroke();
    }
    S(c, el(0, 10, 82, 60), 'rgba(255,255,255,.55)');
    for (let i = 0; i < subGuns; i++) {       // little jetties for the sub guns
      const [x, y] = SLOTS.sub[i]; P(c, k => k.roundRect(x - 14, y - 3, 28, 12, 3), '#a86f40', 2); P(c, k => k.roundRect(x - 14, y - 6, 28, 11, 3), '#dca066', 2);
      line(c, 1.3, '#a86f40', x - 5, y - 5, x - 5, y + 4); line(c, 1.3, '#a86f40', x + 5, y - 5, x + 5, y + 4);
    }
    const shape = (rx, ry, dy, wob) => k => { for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, r = 1 + Math.sin(a * 3 + wob) * .035 + Math.sin(a * 5 + wob * 2) * .02, a0 = a - TAU / 28, r0 = 1.03 + Math.sin(a0 * 3 + wob) * .035; const x = Math.cos(a) * rx * r, y = dy + Math.sin(a) * ry * r; if (!i) k.moveTo(x, y); else k.quadraticCurveTo(Math.cos(a0) * rx * r0, dy + Math.sin(a0) * ry * r0, x, y); } };
    P(c, shape(72, 52, 9, 1), Q.edge, 2.6);
    P(c, shape(72, 52, 1, 1), Q.sand, 2.6);
    S(c, el(-38, 32, 5, 2.2, .4), Q.spot); S(c, el(46, 26, 6, 2.4, -.4), Q.spot); S(c, el(12, 46, 7, 2, 0), Q.spot);
    P(c, shape(55, 39, -1, 2.4), Q.turf, 2.2);
    S(c, shape(53.5, 37, -4, 2.4), Q.grass);
    for (const [x, y] of [[-34, 6], [28, 12], [-8, 27], [8, -30], [-30, -20], [36, 2]]) line(c, 1.8, Q.turf, x - 3, y - 3, x, y, x + 1, y - 4, x + 2, y, x + 5, y - 3);
    for (const [x, y, col] of [[-12, 25, Q.bloom[0]], [33, -2, Q.bloom[1]], [-40, 2, Q.bloom[2]], [10, -26, Q.bloom[1]]]) { for (let i = 0; i < 5; i++) S(c, el(x + Math.cos(i * 1.257) * 1.9, y + Math.sin(i * 1.257) * 1.6, 1.3, 1.2), col); S(c, el(x, y, 1, 1), '#ff9d2e'); }
    // starfish
    c.save(); c.translate(-60, 16); c.rotate(.3); P(c, k => { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = i % 2 ? 2.6 : 6; k[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r * .8); } k.closePath(); }, '#ff7d5c', 1.5); c.restore();
  }
  function trophy(c) {
    for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 11, -9, 6, 6.5, 0, 0, TAU); c.lineWidth = 5.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#ffd23e'; c.stroke(); }
    P(c, k => k.roundRect(-9, 8, 18, 6, 2), '#8a5bd6', 1.6); P(c, poly(-2.4, 1, 2.4, 1, 4.6, 8, -4.6, 8), '#f2a41f', 1.6);
    P(c, k => { k.moveTo(-12, -18); k.lineTo(12, -18); k.quadraticCurveTo(12, 3, 0, 3); k.quadraticCurveTo(-12, 3, -12, -18); }, '#ffd23e', 1.8);
    S(c, k => { k.moveTo(-9.5, -16.5); k.lineTo(-6, -16.5); k.quadraticCurveTo(-6, -4, -3, 0); k.quadraticCurveTo(-9.5, -3, -9.5, -16.5); }, HI);
    eye(c, -2.6, -10, 3.4, '#1f9bff', .1, { noBlink: 1 }); eye(c, 4.6, -10, 3.4, '#1f9bff', .1, { noBlink: 1 });
    P(c, k => { k.moveTo(-2, -4.8); k.lineTo(5, -4.8); k.quadraticCurveTo(4, -1, 1.5, -1); k.quadraticCurveTo(-1, -1, -2, -4.8); }, '#5a1744', 1.1);
    SCHEMES.slice(0, 4).forEach((q, i) => P(c, el(-6 + i * 4, 11, 1.4, 1.4), [q.sea[1], q.grass, q.leaf, q.leaf2][i], .8));
  }
  return { trophy, crate, P, S, el, poly, line, beast, shadowBeast, gun, idol, palm, island, eye };
})();
