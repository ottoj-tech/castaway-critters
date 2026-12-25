/* The music: two small tunes of our own, written as notes. Each is turned into sound once and then just loops, so it costs the phone nothing while playing.
   A bar is 8 half-beats; '.' is a pause. Everything is in C (the boss tune in A minor), so the sound effects always fit. */
const SONGS = (() => {
  const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = s => 440 * 2 ** ((N[s[0]] + (s[1] === '#' ? 1 : 0) + 12 * +s.at(-1) - 57) / 12);
  const CH = { C: ['C3', 'G3', 'E4 G4 C5'], Am: ['A2', 'E3', 'E4 A4 C5'], F: ['F2', 'C3', 'F4 A4 C5'], G: ['G2', 'D3', 'D4 G4 B4'], Em: ['E2', 'B2', 'E4 G4 B4'], Dm: ['D3', 'A2', 'D4 F4 A4'], E: ['E2', 'B2', 'E4 G#4 B4'] };
  const A = ['G4 . C5 . E5 . D5 C5', 'A4 . . C5 . . E5 .', 'D5 . C5 . A4 . F4 .', 'G4 . . A4 B4 . . .', 'G4 . C5 . E5 . G5 E5', 'C5 . . A4 . . C5 .', 'D5 . F5 . E5 . D5 .', 'C5 . . G4 C5 . . .'], Ac = 'C Am F G C Am G C';
  const A2 = [...A.slice(0, 5), 'E5 . . C5 . . A4 .', 'B4 . D5 . G5 . F5 .', 'E5 . . D5 C5 . . .'], O = '. . . . . . . .';
  const B = ['A4 . . A4 C5 . F5 .', 'E5 . D5 . B4 . . .', 'G4 . . G4 B4 . E5 .', 'D5 . C5 . A4 . . .', 'A4 . C5 . F5 . A5 .', 'G5 . . F5 D5 . . .', 'E5 . . D5 C5 . G4 .', O], Bc = 'F G Em Am F G C C';
  const K = ['A4 . C5 . B4 . G#4 .', 'A4 . . E4 . . . .', 'F4 . A4 . C5 . A4 .', 'B4 . . G#4 E4 . . .', 'A4 . C5 . B4 . C5 .', 'E5 . . C5 A4 . . .', 'D5 . F5 . E5 . D5 .', 'C5 . B4 . G#4 . . .'], Kc = 'Am Am F E Am Am Dm E';
  const O4 = [O, O, O, O];
  return {
    sea: { bpm: 100, tune: [...A, ...A2, ...B, ...O4, ...A2.slice(4)], chords: [Ac, Ac, Bc, Ac].join(' ').split(' ') },
    boss: { bpm: 132, boss: true, tune: [...O4, ...O4, ...K], chords: [Kc, Kc].join(' ').split(' ') },
    async render(name) {
      const q = this[name], half = 30 / q.bpm, len = q.chords.length * 8 * half, tail = 1.2, O = window.OfflineAudioContext || window.webkitOfflineAudioContext; let c;
      try { c = new O(1, Math.ceil((len + tail) * 22050), 22050); } catch (e) { c = new O(1, Math.ceil((len + tail) * 44100), 44100); }
      const R = c.sampleRate, soft = c.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 5200; soft.connect(c.destination);
      const nb = c.createBuffer(1, R / 4 | 0, R), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
      const note = (f, t, d, v, w) => { const o = c.createOscillator(), g = c.createGain(); o.type = w; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(v * .01, t + d); g.gain.linearRampToValueAtTime(0, t + d + .02); o.connect(g); g.connect(soft); o.start(t); o.stop(t + d + .03); };
      const shake = (t, v) => { const s = c.createBufferSource(), h = c.createBiquadFilter(), g = c.createGain(); s.buffer = nb; h.type = 'highpass'; h.frequency.value = 5000; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + .05); s.connect(h); h.connect(g); g.connect(c.destination); s.start(t); s.stop(t + .06); };
      const marimba = (f, t, v) => { note(f, t, .5, v, 'sine'); note(f * 4, t, .09, v * .22, 'sine'); };
      q.chords.forEach((ch, b) => {
        const [root, fifth, top] = CH[ch], at = i => (b * 8 + i + (i % 2 && !q.boss ? .16 : 0)) * half;   // a little swing
        const bass = (n, i, d) => { note(hz(n), at(i), d, .2, 'triangle'); note(hz(n) * 2, at(i), d * .6, .05, 'sine'); };
        if (q.boss) { for (const [i, n] of [[0, root], [1, root], [3, fifth], [4, root], [6, fifth]]) bass(n, i, .17); for (const i of [2, 6]) top.split(' ').forEach(n => note(hz(n), at(i), .1, .035, 'triangle')); for (let i = 0; i < 8; i++) shake(at(i), i % 4 === 2 ? .05 : .02); }
        else { bass(root, 0, .5); bass(fifth, 4, .4); for (const i of [2, 3, 6]) top.split(' ').forEach((n, k) => note(hz(n), at(i) + k * .014, i === 3 ? .12 : .24, i === 3 ? .022 : .036, 'triangle')); for (let i = 0; i < 8; i += 1) if (i % 2 === 0 || i === 7) shake(at(i), i % 4 === 2 ? .028 : .013); }
        q.tune[b].split(' ').forEach((n, i) => n !== '.' && marimba(hz(n) * (q.boss ? 1 : 1), at(i), i === 0 ? .17 : .14));
      });
      const r = await c.startRendering(), d = r.getChannelData(0), L = Math.round(len * R), out = c.createBuffer(1, L, R), o = out.getChannelData(0);
      o.set(d.subarray(0, L)); for (let i = L; i < d.length; i++) o[i - L] += d[i];   // the last notes ring into the beginning, so the loop has no seam
      return out;
    } };
})();
