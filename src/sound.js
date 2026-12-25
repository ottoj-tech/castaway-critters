/* All sounds are made with code: no files to load. Silent until the first touch, because phones demand that.
   Two layers, so it never gets too much: SMALL sounds (shots, slams, pops) lie quietly in the back, share the room when there are many of them,
   and step aside for a moment when something BIG happens (power moves, bosses, coins). Everything small is tuned to the same five notes. */
const SND = (() => {
  let ac = null, out = null, fx = null, mus = null, big = null, small = null, music = true, want = 'sea', playing = null, songs = {}, to = null, noise = null, on = true, crowd = 0, crowdT = 0, step = 0, clock = null; const last = {}, now = () => clock ? clock() : ac.currentTime;
  // o: f from Hz, to Hz, d seconds, v volume, w wave, at delay
  const tone = o => { const t = now() + (o.at || 0), n = ac.createOscillator(), g = ac.createGain(); n.type = o.w || 'sine'; n.frequency.setValueAtTime(o.f, t); if (o.to) n.frequency.exponentialRampToValueAtTime(o.to, t + o.d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.v || .2, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + o.d); n.connect(g); g.connect(to); n.start(t); n.stop(t + o.d + .02); };
  const hiss = o => { const t = now() + (o.at || 0), n = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = noise; q.type = o.type || 'lowpass'; q.frequency.setValueAtTime(o.f, t); q.frequency.exponentialRampToValueAtTime(o.to || o.f, t + o.d); g.gain.setValueAtTime(o.v || .2, t); g.gain.exponentialRampToValueAtTime(.0001, t + o.d); n.connect(q); q.connect(g); g.connect(to); n.start(t, Math.random() * .4, o.d + .02); };
  const tune = (notes, step, v = .16, w = 'triangle') => notes.forEach((f, i) => f && tone({ f, d: step * 2.2, v, w, at: i * step }));
  const LEVEL = .27;   // how loud the music is
  const near = () => [1, 1.125, 1.25, 1.5, 1.125][step++ % 5];   // neighbours in the same scale, so repeats do not nag
  const PLAY = {
    tap: () => { const f = 330 * near(); tone({ f, to: f * 1.9, d: .075, v: .13 }); },
    // a shot is only a faint tick, the same for all critters: five different sounds were tried and got too crowded
    tick: () => tone({ f: 880 * near(), to: 620, d: .022, v: .03, w: 'triangle' }),
    // the pop is the end of the shots that hit it: deeper and rounder
    pop: () => { const f = 392 * near(); tone({ f, to: f * .38, d: .13, v: .085 }); hiss({ f: 1600, to: 300, d: .07, v: .035 }); },
    buy: () => { tone({ f: 392, d: .07, v: .06 }); tone({ f: 523, d: .1, v: .06, at: .045 }); },
    double: () => tune([392, 523, 659, 784], .06, .075, 'sine'),
    ice: () => { tune([1900, 1500, 2300, 1700], .05, .07, 'sine'); hiss({ type: 'highpass', f: 5000, d: .35, v: .06 }); },
    bomb: () => { tone({ f: 130, to: 36, d: .45, v: .4 }); hiss({ f: 1300, to: 120, d: .45, v: .28 }); },
    crab: () => tune([1050, 1320, 1050, 1570, 1320, 2100], .05, .09, 'square'),
    jelly: () => { tone({ f: 1500, to: 90, d: .28, v: .1, w: 'sawtooth' }); hiss({ type: 'highpass', f: 2600, to: 700, d: .3, v: .16 }); },
    dent: () => { hiss({ f: 2200, to: 300, d: .16, v: .26 }); tone({ f: 170, to: 80, d: .14, v: .2, w: 'square' }); },
    crack: () => { hiss({ f: 3200, to: 200, d: .4, v: .32 }); tone({ f: 210, to: 45, d: .35, v: .26 }); hiss({ type: 'bandpass', f: 900, to: 300, d: .5, v: .2, at: .12 }); },
    bounce: () => tone({ f: 240, to: 520, d: .16, v: .14 }),
    boss: () => tune([196, 0, 185, 0, 147], .085, .16, 'sawtooth'),
    won: () => tune([523, 659, 784, 1047], .085),
    lost: () => tune([392, 370, 330, 262], .13, .14),
    hop: () => hiss({ type: 'bandpass', f: 500, to: 2600, d: .28, v: .4 }),
    land: () => tune([523, 523, 659, 784, 0, 659, 784, 1047, 0, 1319], .11, .17),
    crate: () => { hiss({ f: 1800, to: 400, d: .1, v: .2 }); tune([784, 988, 1319], .06, .12); },
    pearl: () => tune([1047, 1319, 1568, 2093, 1568, 2093], .08, .12, 'sine'),
    fresh: () => tune([392, 523, 659, 784, 1047, 1319], .07),
    start: () => tune([523, 784, 1047], .08) };
  const SMALL = /^(tap|pop|tick|buy)$/, GAP = { tap: .07, pop: .09, tick: .14, buy: .13, double: .5, hop: .2, won: .4, boss: .5 };
  const make = k => songs[k] ??= SONGS.render(k).catch(() => null);
  // fade to the tune we want. Each tune is made the first time it is needed
  async function tune2() {
    if (!ac || clock) return; const k = music ? want : null; if (playing?.k === k) return; if (!k && !playing) return;
    const buf = k ? await make(k) : null; if ((music ? want : null) !== k || playing?.k === k) return; const t = ac.currentTime;
    if (playing) { const old = playing; old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, .18); old.n.stop(t + 1.2); playing = null; }
    if (!buf) return; const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = buf; n.loop = true; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(LEVEL, t + (k === 'boss' ? .25 : .9)); n.connect(g); g.connect(mus); n.start(t + .05); playing = { k, n, g };
  }
  return {
    get on() { return on; }, set on(v) { on = v; if (fx) fx.gain.value = v ? 1 : 0; },
    get music() { return music; }, set music(v) { music = v; tune2(); },
    // make the tunes ready while the start screen is showing
    prepare() { if (music) make('sea').then(() => make('boss')); },
    // which tune: 'sea' or 'boss'
    song(k) { if (k !== want) { want = k; tune2(); } },
    // call from a touch: starts the sound, and wakes it again after a phone call or a trip to another app
    wake(test, testClock) { try { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A && !test) return; ac = test || new A(); clock = testClock || null; out = ac.createGain(); out.gain.value = .8; fx = ac.createGain(); fx.gain.value = on ? 1 : 0; fx.connect(out); mus = ac.createGain(); mus.gain.value = 1; mus.connect(out); const glue = ac.createDynamicsCompressor(); glue.threshold.value = -16; glue.ratio.value = 5; out.connect(glue); glue.connect(ac.destination); big = ac.createGain(); small = ac.createGain(); big.connect(fx); small.connect(fx); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (!clock && ac.state !== 'running') ac.resume()?.catch?.(() => {}); if (!clock) tune2(); } catch (e) {} },
    rest() { try { ac?.suspend()?.catch?.(() => {}); } catch (e) {} },
    // pan: where on the screen it happens, -1 left to 1 right
    play(k, pan = 0) {
      if (!on || !k || !ac || (!clock && ac.state !== 'running')) return; const t = now(); if (t - (last[k] ?? -9) < (GAP[k] || .03)) return;
      try {
        if (SMALL.test(k)) {
          crowd *= Math.exp(-(t - crowdT) / .4); crowdT = t; if (crowd > 5 && k !== 'tap') return;   // enough going on already
          const g = ac.createGain(); g.gain.value = 1 / (1 + crowd * (k === 'tap' ? .16 : .34)); crowd++;
          if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan * .45; g.connect(p); p.connect(small); } else g.connect(small); to = g;
        } else { to = big; if (k !== 'double') { const q = small.gain; q.cancelScheduledValues(t); q.setTargetAtTime(.22, t, .02); q.setTargetAtTime(1, t + .45, .25); const m = mus.gain; m.cancelScheduledValues(t); m.setTargetAtTime(.45, t, .03); m.setTargetAtTime(1, t + .5, .3); } }
        last[k] = t; PLAY[k]();
      } catch (e) {} } };
})();
