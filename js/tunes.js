// Hintergrundmusik der Fest-Welten – live erzeugt. Weihnachtslieder und „Auld Lang Syne“ sind
// traditionelle, gemeinfreie Melodien; Party- und Boutique-Musik sind eigene Kompositionen.
import { getAudio } from './sound.js';

const S = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
/** "e4:1 g4:.5 -:1" → [[Halbton, Dauer], …] */
const mel = (str) => str.trim().split(/\s+/).map((x) => {
  const [n, d] = x.split(':');
  return [n === '-' ? null : S[n[0]] + 12 * (+n.slice(-1) + 1) + (n[1] === '#' ? 1 : 0), +d];
});

const JINGLE = mel(`e4:1 e4:1 e4:2 e4:1 e4:1 e4:2 e4:1 g4:1 c4:1.5 d4:.5 e4:4
  f4:1 f4:1 f4:1.5 f4:.5 f4:1 e4:1 e4:1 e4:.5 e4:.5 e4:1 d4:1 d4:1 e4:1 d4:2 g4:2
  e4:1 e4:1 e4:2 e4:1 e4:1 e4:2 e4:1 g4:1 c4:1.5 d4:.5 e4:4
  f4:1 f4:1 f4:1.5 f4:.5 f4:1 e4:1 e4:1 e4:.5 e4:.5 g4:1 g4:1 f4:1 d4:1 c4:4`);
const TANNE_A = 'c4:.75 c4:.25 c4:1 d4:1 e4:.75 e4:.25 e4:1.5 e4:.5 d4:.5 e4:.5 f4:1 b3:1 d4:1 c4:1';
const TANNE = mel(`-:2 g3:1 ${TANNE_A} g3:1 ${TANNE_A} -:.5 g4:.5 g4:.5 e4:.5 a4:1.5 g4:.5 g4:.5 f4:.5 f4:1.5 f4:.5
  f4:.5 d4:.5 g4:1.5 f4:.5 f4:.5 e4:.5 e4:1 g3:1 ${TANNE_A} -:1`);
const STILLE = mel(`g4:1.5 a4:.5 g4:1 e4:3 g4:1.5 a4:.5 g4:1 e4:3 d5:2 d5:1 b4:3 c5:2 c5:1 g4:3
  a4:2 a4:1 c5:1.5 b4:.5 a4:1 g4:1.5 a4:.5 g4:1 e4:3 a4:2 a4:1 c5:1.5 b4:.5 a4:1 g4:1.5 a4:.5 g4:1 e4:3
  d5:2 d5:1 f5:1.5 d5:.5 b4:1 c5:3 e5:3 c5:1.5 g4:.5 e4:1 g4:1.5 f4:.5 d4:1 c4:6`);
const AULD = mel(`-:3 g3:1 c4:1.5 c4:.5 c4:1 e4:1 d4:1.5 c4:.5 d4:1 e4:1 c4:1.5 c4:.5 e4:1 g4:1 a4:3 a4:1
  g4:1.5 e4:.5 e4:1 c4:1 d4:1.5 c4:.5 d4:1 e4:1 c4:1.5 a3:.5 a3:1 g3:1 c4:3 a4:1
  g4:1.5 e4:.5 e4:1 c4:1 d4:1.5 c4:.5 d4:1 a4:1 g4:1.5 e4:.5 e4:1 g4:1 a4:3 c5:1
  g4:1.5 e4:.5 e4:1 c4:1 d4:1.5 c4:.5 d4:1 e4:1 c4:1.5 a3:.5 a3:1 g3:1 c4:4`);

const CH = { C: [48, 52, 55], F: [53, 57, 60], G: [55, 59, 62], D: [50, 54, 57], Am: [57, 60, 64], Dm: [50, 53, 57], Em: [52, 55, 59], Cj: [48, 55, 59, 64], Aj: [45, 55, 60, 64], Dj: [50, 57, 60, 65], Gj: [43, 53, 59, 64] };
const seq = (s) => s.split(' ');

function song(name) {
  const ev = [];
  const put = (b, i, n, d, v = 1) => ev.push([b, i, n, d, v]);
  const lay = (m, inst, oct = 0, v = 1) => { let b = 0; for (const [n, d] of m) { if (n != null) put(b, inst, n + oct, d, v); b += d; } return b; };
  if (name === 'jingle') {
    const len = lay(JINGLE, 'bell', 12);
    lay(JINGLE, 'box', 24, 0.35);
    seq('C C C C F C D G C C C C F C G C').forEach((c, i) => {
      put(i * 4, 'bass', CH[c][0] - 12, 1.6); put(i * 4 + 2, 'bass', CH[c][2] - 12, 1.4);
      for (const o of [1, 3]) CH[c].forEach((n) => put(i * 4 + o, 'pluck', n + 12, 0.5, 0.5));
    });
    for (let b = 0; b < len; b += 0.5) put(b, 'sleigh', 0, 0.1, b % 1 ? 0.45 : 1);
    return { ev, len, bpm: 176 };
  }
  if (name === 'tanne' || name === 'stille') {
    const m = name === 'tanne' ? TANNE : STILLE;
    const len = Math.ceil(lay(m, 'bell', 12) / 3) * 3;
    const ch = seq(name === 'tanne' ? 'C C C G C C C G C F G G C C C G C' : 'C C C C G G C C F F C C F F C C G G C C C G C C');
    ch.forEach((c, i) => {
      if (i * 3 >= len) return;
      put(i * 3, 'bass', CH[c][0] - 12, 2.6);
      for (let j = 0; j < 6; j++) put(i * 3 + j * 0.5, 'box', CH[c][[0, 1, 2, 1, 2, 1][j]] + 12, 0.6, 0.45);
      CH[c].forEach((n) => put(i * 3, 'pad', n, 3, 0.7));
    });
    return { ev, len, bpm: name === 'tanne' ? 108 : 92 };
  }
  if (name === 'auld') {
    const len = lay(AULD, 'bell', 12);
    lay(AULD, 'lead', 0, 0.5);
    seq('C C G C F C G F C C G C F C G F C').forEach((c, i) => {
      put(i * 4, 'bass', CH[c][0] - 12, 3.4);
      CH[c].forEach((n) => put(i * 4, 'pad', n, 4));
    });
    return { ev, len, bpm: 104 };
  }
  if (name === 'party') {
    const chords = seq('Am F C G Am F C G Dm F Am G Dm F G G');
    const hook = [[0, 0], [0.75, 2], [1.5, 1], [2, 2], [2.75, 0], [3.5, 1]];
    chords.forEach((c, i) => {
      const b = i * 4, n = CH[c];
      for (let q = 0; q < 4; q++) {
        put(b + q, 'kick', 0, 0.2);
        put(b + q + 0.5, 'hat', 0, 0.1);
        put(b + q + 0.5, 'bass', n[0] - 12, 0.4, 1.1);
        if (q % 2) put(b + q, 'clap', 0, 0.2);
      }
      for (const [o, j] of hook) put(b + o, 'lead', n[j] + 12 + (i % 4 === 3 && o > 2 ? 12 : 0), 0.4, 0.8);
      for (let s = 0; s < 16; s++) put(b + s / 4, 'pluck', n[s % 3] + 12 * (1 + (s % 2)), 0.2, 0.26);
      n.forEach((x) => put(b, 'pad', x, 4, 0.6));
    });
    return { ev, len: chords.length * 4, bpm: 124 };
  }
  // Boutique: leise Lounge
  const chords = seq('Cj Aj Dj Gj Cj Aj Dj Gj');
  const tune = [[1, 3], [1.67, 2], [2.5, 3], [3.67, 1]];
  chords.forEach((c, i) => {
    const b = i * 4, n = CH[c];
    [0, 1.67, 2, 3.67].forEach((o, j) => put(b + o, 'bass', n[0] - (n[0] > 47 ? 12 : 0) + [0, 7, 12, 7][j], 0.8, 0.8));
    n.slice(1).forEach((x, j) => { put(b + 0.02 * j, 'pad', x, 3.8, 0.8); put(b + 2.67, 'pluck', x + 12, 0.5, 0.35); });
    for (const [o, j] of tune) put(b + o + (i % 2 ? 0.33 : 0), 'vibe', n[j] + 12 + (i % 4 === 3 ? 5 : 0), 1.4, 0.8);
    for (let q = 0; q < 4; q++) { put(b + q, 'brush', 0, 0.1, q % 2 ? 1 : 0.5); put(b + q + 0.67, 'brush', 0, 0.1, 0.35); }
  });
  return { ev, len: chords.length * 4, bpm: 88 };
}

let noise = null;
let bus = null;
function setup(ctx, out) {
  if (bus) return;
  noise = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  bus = ctx.createGain();
  bus.gain.value = 0.5;
  bus.connect(out);
  // kleines Echo für Raumklang
  const dl = ctx.createDelay(1);
  dl.delayTime.value = 0.29;
  const fb = ctx.createGain();
  fb.gain.value = 0.3;
  const wet = ctx.createGain();
  wet.gain.value = 0.28;
  bus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(out);
}
function osc(ctx, type, f, t, dur, v, { a = 0.005, lp = 0, slide = 0 } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  let end = g;
  if (lp) { end = ctx.createBiquadFilter(); end.type = 'lowpass'; end.frequency.value = lp; g.connect(end); }
  end.connect(bus);
  o.start(t);
  o.stop(t + dur + 0.03);
}
function hiss(ctx, t, dur, v, f, type = 'highpass') {
  const s = ctx.createBufferSource(), g = ctx.createGain(), q = ctx.createBiquadFilter();
  s.buffer = noise;
  q.type = type;
  q.frequency.value = f;
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(q); q.connect(g); g.connect(bus);
  s.start(t);
  s.stop(t + dur + 0.02);
}
function playNote(ctx, inst, n, t, dur, v) {
  const f = 440 * 2 ** ((n - 69) / 12);
  switch (inst) {
    case 'bell': osc(ctx, 'sine', f, t, 1.1, 0.2 * v); osc(ctx, 'sine', f * 2.76, t, 0.5, 0.06 * v); osc(ctx, 'sine', f * 4, t, 0.25, 0.04 * v); break;
    case 'box': osc(ctx, 'sine', f, t, 0.7, 0.13 * v); osc(ctx, 'sine', f * 3, t, 0.2, 0.03 * v); break;
    case 'vibe': osc(ctx, 'sine', f, t, dur + 0.5, 0.17 * v); osc(ctx, 'sine', f * 4, t, 0.3, 0.03 * v); break;
    case 'bass': osc(ctx, 'triangle', f, t, dur, 0.26 * v, { a: 0.01 }); break;
    case 'pluck': osc(ctx, 'triangle', f, t, 0.22, 0.13 * v); break;
    case 'lead': osc(ctx, 'sawtooth', f, t, dur + 0.05, 0.085 * v, { a: 0.01, lp: 2600 }); osc(ctx, 'sawtooth', f * 1.006, t, dur + 0.05, 0.06 * v, { a: 0.01, lp: 2200 }); break;
    case 'pad': osc(ctx, 'sawtooth', f, t, dur, 0.028 * v, { a: dur * 0.3, lp: 900 }); osc(ctx, 'triangle', f * 1.004, t, dur, 0.05 * v, { a: dur * 0.3 }); break;
    case 'kick': osc(ctx, 'sine', 150, t, 0.24, 0.5, { slide: 45 }); break;
    case 'hat': hiss(ctx, t, 0.05, 0.1, 8000); break;
    case 'clap': hiss(ctx, t, 0.14, 0.2, 1700, 'bandpass'); break;
    case 'brush': hiss(ctx, t, 0.09, 0.05 * v, 6000); break;
    case 'sleigh': hiss(ctx, t, 0.07, 0.09 * v, 7500); osc(ctx, 'square', 5200, t, 0.04, 0.008 * v); break;
  }
}

const LISTS = { xmas: ['jingle', 'tanne', 'stille'], silvester: ['party'], boutique: ['lounge'], auld: ['auld'] };
let timer = null;
let cur = null;
const cache = {};

/** Musik eines Orts starten (null = aus). Startet erst, wenn der Ton freigeschaltet ist. */
export function play(list, once = null) {
  if (cur && cur.list === list) return;
  stop();
  if (!LISTS[list]) return;
  cur = { list, i: 0, pos: 0, t0: 0, song: null, once };
  timer = setInterval(pump, 90);
}
export function stop() {
  clearInterval(timer);
  timer = null;
  cur = null;
  if (bus) {
    // schon eingeplante Töne schnell ausblenden
    const b = bus;
    try { b.gain.cancelScheduledValues(0); b.gain.setTargetAtTime(0, b.context.currentTime, 0.08); } catch (e) { /* egal */ }
    bus = null;
    setTimeout(() => b.disconnect(), 900);
  }
}
export const playing = () => cur && cur.list;
function pump() {
  const { ctx, music } = getAudio();
  if (!ctx || ctx.state !== 'running' || !cur) return;
  setup(ctx, music);
  if (!cur.song) {
    const n = LISTS[cur.list][cur.i % LISTS[cur.list].length];
    cur.song = cache[n] || (cache[n] = song(n));
    cur.song.ev.sort((a, b) => a[0] - b[0]);
    cur.pos = 0;
    cur.t0 = Math.max(ctx.currentTime + 0.1, cur.t0);
  }
  const s = cur.song, beat = 60 / s.bpm;
  if (cur.t0 + (s.ev[cur.pos] ? s.ev[cur.pos][0] : s.len) * beat < ctx.currentTime - 1) cur.t0 = ctx.currentTime - (s.ev[cur.pos] ? s.ev[cur.pos][0] : s.len) * beat; // nach Pause aufholen
  while (cur.pos < s.ev.length && cur.t0 + s.ev[cur.pos][0] * beat < ctx.currentTime + 0.35) {
    const [b, inst, n, d, v] = s.ev[cur.pos++];
    playNote(ctx, inst, n, Math.max(ctx.currentTime, cur.t0 + b * beat), d * beat, v);
  }
  if (cur.pos >= s.ev.length && cur.t0 + s.len * beat < ctx.currentTime + 0.35) {
    cur.t0 += s.len * beat + (cur.list === 'xmas' ? 1.2 : 0);
    cur.song = null;
    cur.i++;
    if (cur.once && cur.i >= LISTS[cur.list].length) { const f = cur.once; stop(); f(); }
  }
}
