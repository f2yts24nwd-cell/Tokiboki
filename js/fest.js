// Fest-Gameplay: Missionen & Toki-Taler, Weihnachtsdorf, Silvester-Party, Luxus-Boutique und Mini-Spiele.
import * as A from './art.js';
import * as FX from './fx.js';
import * as Tunes from './tunes.js';
import { DANCE, RUNWAY, MIRROR, onTree } from './welten.js';

const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const FLOOR = 700;
const YEAR = A.festYear();
let M; // Zugriff auf die Spielwelt (aus main.js)
let F; // gespeicherter Fest-Zustand
let run = 0; // läuft hoch, wenn laufende Abläufe abgebrochen werden
const sc = () => M.state().scene;
const later = (ms, fn) => { const r = run; setTimeout(() => { if (r === run && !document.hidden) fn(); }, ms); };
const objs = () => Object.values(M.state().objs);
const chars = (s = sc()) => objs().filter((o) => o.t === 'c' && o.sc === s && !o._stored);
const near = (x, s = sc()) => chars(s).filter((c) => !c._dragging).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
const prop = (id) => M.sceneEls[M.PROPS[id].sc].propEls[id];
const G = (k) => A.glyph(k);

// ---------------- Laden & Taler ----------------
export const SHOP = [
  ['diva', 'glasses', 15, 'Diva-Brille', ':diva'], ['kette', 'extra', 20, 'Perlenkette', ':kette'], ['tasche', 'extra', 20, 'Handtasche', ':tasche'],
  ['mantel', 'style', 25, 'Plüschmantel', ':mantel'], ['boa', 'extra', 25, 'Federboa', ':boa'], ['glitzer', 'style', 30, 'Glitzerkleid', ':glitzer'],
  ['anzug', 'style', 30, 'Anzug mit Fliege', ':anzug'], ['tiara', 'hat', 35, 'Diamant-Diadem', ':tiara'], ['ballkleid', 'style', 40, 'Ballkleid', ':ballkleid'], ['schmetterling', 'extra', 50, 'Feenflügel', ':schmetterling'],
];
const owned = (v) => F.owned.includes(v);
/** Ist ein Teil im Editor noch nicht gekauft? */
export const locked = (key, v) => { const s = SHOP.find((x) => x[1] === key && x[0] === v); return s && !owned(s[0]) ? 'shop:' + s[0] : ''; };
export function addTaler(n, x, y) {
  F.taler += n;
  hud(true);
  M.sfx.coin();
  const b = $('#bFest').getBoundingClientRect();
  for (let i = 0; i < Math.min(n, 10); i++) {
    const c = document.createElement('i');
    c.className = 'tcoin';
    c.textContent = '🪙';
    c.style.left = (x ?? innerWidth / 2) + rand(-50, 50) + 'px';
    c.style.top = (y ?? innerHeight / 2) + rand(-40, 40) + 'px';
    document.body.append(c);
    const tx = b.left + 24, ty = b.top + 24;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      c.style.transitionDelay = i * 0.06 + 's';
      c.style.transform = `translate(${tx - parseFloat(c.style.left)}px,${ty - parseFloat(c.style.top)}px) scale(.6)`;
      c.style.opacity = '.2';
    }));
    setTimeout(() => c.remove(), 1500);
  }
  M.save();
}
function hud(pop) {
  $('#bFest .tal').textContent = F.taler;
  const b = $('#bFest');
  if (pop) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
}

// ---------------- Missionen ----------------
const MISSIONS = [
  // [id, Ereignis, Anzahl, Text, Ort, Taler, Bild]
  ['schneemann', 'snowman', 1, 'Baue einen Schneemann', 'xmas', 6, '⛄'], ['baum', 'tree', 3, 'Hänge 3 Sachen an den Weihnachtsbaum', 'xmas', 5, '🎄'],
  ['schlitten', 'sleigh', 1, 'Fliege mit dem Schlitten', 'xmas', 5, '🛷'], ['eis', 'skate', 2, 'Stelle 2 Figuren aufs Eis', 'xmas', 5, '⛸️'],
  ['fangen', 'catch', 15, 'Fange 15 Geschenke', 'xmas', 8, '🎁'], ['auspacken', 'gift', 3, 'Packe 3 Geschenke aus', 'xmas', 5, '🎀'],
  ['ball', 'snowball', 2, 'Triff 2-mal mit einem Schneeball', 'xmas', 6, ':schneeball'], ['tuer', 'advent', 1, 'Öffne ein Türchen im Adventskalender', 'xmas', 4, ':lebkuchen'],
  ['countdown', 'countdown', 1, 'Starte den Mitternachts-Countdown', 'silvester', 6, '🕛'], ['herz', 'heart', 1, 'Zünde ein Herz-Feuerwerk', 'silvester', 5, '❤️'],
  ['rakete', 'rocket', 8, 'Zünde 8 Raketen', 'silvester', 6, '🎆'], ['tanz', 'dance', 2, 'Bring 2 Figuren auf die Tanzfläche', 'silvester', 5, '🕺'],
  ['orakel', 'orakel', 1, 'Frag das Glücks-Orakel', 'silvester', 4, '🔮'],
  ['show', 'show', 1, 'Mach bei der Modenschau mit', 'boutique', 8, '👗'], ['kabine', 'makeover', 2, 'Zaubere 2 neue Looks in der Umkleide', 'boutique', 5, '✨'],
  ['kleiden', 'wear', 3, 'Zieh Figuren 3 Sachen an', 'boutique', 5, '👒'],
  ['fuettern', 'feed', 3, 'Füttere 3-mal eine Figur oder ein Tier', 'haus', 4, '🍎'], ['kochen', 'cook', 1, 'Koche etwas auf dem Herd', 'haus', 6, '🍳'],
  ['cafe', 'order', 1, 'Bring einem Café-Gast seine Bestellung', 'cafe', 7, '☕'], ['friseur', 'wish', 1, 'Erfülle einen Friseur-Wunsch', 'friseur', 7, '💇'],
  ['quiz', 'quiz', 1, 'Spiel das Schul-Quiz', 'schule', 7, '🎓'], ['tier', 'pet', 1, 'Finde einen tierischen Freund', 'zoo', 5, '🐾'],
  ['fahren', 'ride', 1, 'Fahr mit einem Fahrzeug', 'park', 5, '🚗'], ['foto', 'photo', 2, 'Mach 2 Fotos', 'park', 4, '📸'],
];
const mdef = (id) => MISSIONS.find((m) => m[0] === id);
function newMission() {
  const have = F.miss.map((m) => m.id);
  const scenes = F.miss.map((m) => mdef(m.id)[4]);
  const free = MISSIONS.filter((m) => !have.includes(m[0]) && !(F.last || []).includes(m[0]));
  const m = pick(free.filter((x) => !scenes.includes(x[4])).concat()) || pick(free);
  F.miss.push({ id: m[0], n: 0 });
}
function fillMissions() {
  F.miss = F.miss.filter((m) => mdef(m.id));
  while (F.miss.length < 3) newMission();
}
/** Etwas ist passiert – zählt für die passenden Missionen. */
export function event(name, n = 1) {
  if (!F) return;
  for (const m of [...F.miss]) {
    const d = mdef(m.id);
    if (!d || d[1] !== name || m.done) continue;
    m.n = Math.min(d[2], m.n + n);
    if (m.n >= d[2]) {
      m.done = true;
      setTimeout(() => {
        F.miss = F.miss.filter((x) => x !== m);
        F.last = [m.id, ...(F.last || [])].slice(0, 8);
        F.doneN = (F.doneN || 0) + 1;
        fillMissions();
        banner(d);
        addTaler(d[5]);
        if (!$('#missions').classList.contains('hidden')) renderMissions();
      }, 900);
    } else chip(d, m.n);
  }
  M.save();
}
function banner(d) {
  const b = $('#mbanner');
  b.innerHTML = `<span>${G(d[6])}</span><div><b>Mission geschafft!</b><i>${d[3]}</i></div><em>+${d[5]} 🪙</em>`;
  b.classList.remove('go');
  void b.offsetWidth;
  b.classList.add('go');
  clearTimeout(banner.t);
  banner.t = setTimeout(() => b.classList.remove('go'), 3400);
  M.sfx.trumpet();
  FX.confetti(M.state().scroll[sc()] + M.VW() / 2, 220, 70);
}
function chip(d, n) {
  const b = $('#bFest');
  b.dataset.chip = `${n}/${d[2]}`;
  b.classList.add('chip');
  clearTimeout(chip.t);
  chip.t = setTimeout(() => b.classList.remove('chip'), 1800);
}
function renderMissions() {
  const S = M.SC;
  $('#missions .card').innerHTML = `<h2>🎯 Missionen</h2><p class="mtal">Du hast <b>${F.taler} 🪙</b> Toki-Taler</p>
    <div class="mlist">${F.miss.map((m) => { const d = mdef(m.id); return `<button class="mis" data-go="${d[4]}"><span class="mi">${G(d[6])}</span><span class="mt"><b>${d[3]}</b><span class="mbar"><i style="width:${(m.n / d[2]) * 100}%"></i></span><small>${m.n} von ${d[2]} · ${S[d[4]].icon} ${S[d[4]].name}</small></span><em>+${d[5]} 🪙</em></button>`; }).join('')}</div>
    <p class="small">Mit Talern kaufst du in der Luxus-Boutique 👜 tolle Kleider. Du kannst dir Zeit lassen – Missionen laufen nie ab.</p>
    <button class="btn" data-shop="1">🛍️ Zum Laden</button><button class="btn primary" data-x="1">Weiterspielen</button>`;
}
function openMissions() {
  M.closeAll();
  renderMissions();
  $('#missions').classList.remove('hidden');
  M.sfx.pop();
}

// ---------------- Laden ----------------
let shopSel = null;
export function openShop(sel) {
  M.closeAll();
  shopSel = sel || (SHOP.find((s) => !owned(s[0])) || SHOP[0])[0];
  renderShop();
  $('#shop').classList.remove('hidden');
  M.sfx.ding();
}
function renderShop() {
  const s = SHOP.find((x) => x[0] === shopSel);
  const c = near(M.state().scroll[sc()] + M.VW() / 2) || objs().find((o) => o.t === 'c');
  const look = { ...(c ? c.look : A.randomLook()), [s[1]]: s[0] };
  const has = owned(s[0]), ok = F.taler >= s[2];
  $('#shop .card').innerHTML = `<div class="shl"><div class="shprev">${M.miniSVG(look, '-40 -44 200 264', 250)}</div><b>${s[3]}</b>
      ${has ? '<button class="btn primary" data-take="1">🛍️ In die Welt holen</button>' : `<button class="btn primary${ok ? '' : ' no'}" data-buy="1">Kaufen · ${s[2]} 🪙</button>`}
      <small>${has ? 'Gehört dir! Auch im Figuren-Editor.' : ok ? 'Reicht genau – gönn es dir!'.replace('genau', F.taler === s[2] ? 'genau' : 'locker') : `Dir fehlen noch ${s[2] - F.taler} 🪙 – spiel Missionen!`}</small></div>
    <div class="shr"><h2>🛍️ Maison Toki <span>${F.taler} 🪙</span></h2><div class="shg">${SHOP.map((x) => `<button class="shi${x[0] === shopSel ? ' sel' : ''}${owned(x[0]) ? ' has' : ''}" data-s="${x[0]}"><span>${G(x[4])}</span><i>${owned(x[0]) ? '✓' : x[2] + ' 🪙'}</i></button>`).join('')}</div>
    <button class="btn" data-x="1">Fertig</button></div>`;
}

// ---------------- Musik am Ort ----------------
let tuneOver = null; // z. B. nach dem Countdown
let quiet = false;
export function syncMusic() {
  const S = M.state(), b = document.body.classList;
  const off = document.hidden || S.muted || F.tuneOff || quiet || M.radioOn() || M.djOn() || ['map-open', 'learn-open', 'dj-open', 'pt-locked'].some((k) => b.contains(k));
  Tunes.play(off ? null : tuneOver || M.SC[S.scene].music || null);
}
export function stopAll() {
  run++;
  Tunes.stop();
  tuneOver = null;
  quiet = false;
  endCountdown();
  if (sleigh) landSleigh();
  if (show) { document.body.classList.remove('showtime'); if (show.c) show.c._show = null; show = null; }
  if (game) endCatch(true);
  closeFw();
}

// ---------------- Antippen: alle Aktionen ----------------
const sayAt = (s, x, y, t) => M.bubbleAt(s, x, y, t);
const ACT = {
  knabber(p) {
    M.remember();
    M.bump(p);
    M.sfx.chomp();
    FX.sparkle(p.x + 200, p.y + 60, 24, ['#ff6fb5', '#ffca3a', '#ffffff', '#4be37a']);
    M.spawn('xmas', pick([':lebkuchen', ':zuckerstange', '🍪', '🍭', '🍩', ':lebkuchen']), p.x + 200 + rand(-60, 60), p.y + 140, rand(-240, 240), -620);
    if (Math.random() < 0.35) sayAt('xmas', 280, 470, pick(['Knusper, knusper, Knäuschen! 🧙‍♀️', 'Wer knuspert an meinem Häuschen?', 'Hihi, lecker!']));
  },
  schneemann(p, st) {
    M.remember();
    const n = st.stage || 0;
    const x = p.x + 90;
    if (n < 5) {
      st.stage = n + 1;
      FX.snowPuff(x, [660, 580, 520, 520, 540][n], 34);
      M.sfx.snow();
      M.apply(p.id);
      M.bump(p);
      if (st.stage === 5) {
        st.taps = 0;
        M.sfx.trumpet();
        FX.confetti(x, 460, 60);
        sayAt('xmas', x, 385, 'Hallo! Ich bin Flocki! ⛄');
        event('snowman');
        flocki(p);
      }
    } else if ((st.taps = (st.taps || 0) + 1) >= 6) {
      sayAt('xmas', x, 385, 'Ich schmelze! Bau mich neu! 😄');
      later(900, () => { st.stage = 0; FX.snowPuff(x, 620, 50); M.sfx.poof(); M.apply(p.id); M.save(); });
    } else {
      sayAt('xmas', x, 385, pick(['Tanzen macht warm! 🎵', 'Brrr-illiant! ❄️', 'Hast du meine Karotte gesehen? 🥕', 'Umarmen? Aber nur kurz! 🤗']));
      flocki(p);
      M.sfx.bell2();
    }
  },
  baum(p, st) {
    M.remember();
    st.mode = ((st.mode || 0) + 1) % 5;
    st.on = st.mode !== 4;
    M.apply(p.id);
    M.sfx.sparkle();
    if (st.on) FX.sparkle(1390, 90, 26);
    M.toast(['🌈 Bunte Lichter', '✨ Warmes Gold', '⚡ Blinklichter', '🎶 Lauflichter', '🌙 Lichter aus'][st.mode]);
  },
  schmuck(p) {
    M.remember();
    M.bump(p);
    M.sfx.sparkle();
    M.spawn('xmas', pick(A.ORNAMENTS), p.x + 70, p.y + 10, rand(-190, 190), -700);
    if (!F.hintTree) { F.hintTree = 1; M.toast('Zieh den Schmuck an den Baum! 🎄'); }
  },
  schlitten() { startSleigh(); },
  fangen() { startCatch(); },
  kamin(p, st) { st.on = !st.on; M.apply(p.id); if (st.on) M.sfx.sizzle(); else M.sfx.poof(); },
  socken(p) {
    M.remember();
    M.bump(p);
    M.sfx.ding();
    M.spawn('xmas', pick(['🎁', ':zuckerstange', '🧸', '🍫', ':kugelr', '🍊', ':lebkuchen']), p.x + pick([32, 134, 234]), p.y + 10, rand(-120, 120), -430);
  },
  advent() { openAdvent(); },
  countdown() { startCountdown(); },
  disco(p, st) { st.on = !st.on; M.apply(p.id); M.sfx[st.on ? 'laser' : 'click'](); if (st.on) M.toast('🪩 Disco! Stell Figuren auf die Tanzfläche'); },
  orakel() { openOrakel(); },
  feuerwerk() { openFw(); },
  zahl(p, st) {
    st.on = true;
    M.apply(p.id);
    M.sfx.crackle();
    [2760, 2900, 3090, 3240].forEach((x, i) => later(i * 160, () => FX.fountain(x, 650, ['gold', 'pink', 'blau', 'gruen'][i], 4)));
  },
  stange(p) {
    M.remember();
    M.bump(p);
    M.sfx.whoosh();
    const mine = SHOP.filter((s) => owned(s[0])).map((s) => s[4]);
    M.spawn('boutique', pick(['👗', '👕', '👖', '👠', '👒', '🎀', ':barett', ':schal', ':bommel', ...mine, ...mine]), p.x + rand(60, 300), p.y + 160, rand(-160, 160), -420);
  },
  spiegel() {
    const c = near(MIRROR.x + MIRROR.w / 2, 'boutique');
    FX.sparkle(MIRROR.x + 115, 400, 34);
    M.sfx.sparkle();
    if (c && Math.abs(c.x - MIRROR.x - 115) < 260) { M.bubble(c, pick(['Wow, bin das ich? 😍', 'Umwerfend! ✨', 'Spieglein, Spieglein … 🪞', 'Ich seh fantastisch aus! 💖'])); M.setMood(c, 'happy', 1800); M.jump(c); } else M.toast('Stell eine Figur vor den Spiegel 🪞');
  },
  kabine(p) {
    const c = near(p.x + 52, 'boutique');
    if (!c || p._busy) return;
    M.remember();
    p._busy = true;
    if (c.seat) M.leaveSeat(c);
    c.x = p.x + 52; c.y = FLOOR;
    M.place(c);
    const e = prop(p.id);
    e.classList.add('magic');
    M.els.get(c.id).classList.add('hiding');
    M.sfx.whoosh();
    for (let i = 0; i < 6; i++) setTimeout(() => { FX.sparkle(p.x + rand(0, 104), p.y + rand(60, 420), 12); M.sfx.pop(); }, i * 190);
    setTimeout(() => {
      p._busy = false;
      e.classList.remove('magic');
      const el = M.els.get(c.id);
      if (el) el.classList.remove('hiding');
      if (!M.state().objs[c.id]) return;
      glam(c);
      c.x = p.x + 170;
      M.place(c);
      M.jump(c);
      M.setMood(c, 'happy', 2200);
      M.bubble(c, pick(['Tadaaa! ✨', 'Ein Traum! 😍', 'Schaut mal her! 💃', 'Ich fühl mich wie ein Star! 🌟']));
      FX.sparkle(c.x, c.y - 110, 44);
      FX.confetti(c.x, c.y - 140, 30);
      M.sfx.sparkle();
      event('makeover');
    }, 1250);
  },
  kasse() { openShop(); },
  show() { openShow(); },
  jury(p) {
    M.bump(p);
    M.sfx.talk();
    sayAt('boutique', p.x + pick([50, 135, 220]), p.y - 4, pick(['Oh là là! 😍', 'Mehr Glitzer, bitte! ✨', 'Tippt auf SHOW AB! 🎬', 'Wo bleibt das Model? 🧐', 'Très chic! 👒']));
  },
};
export function act(id) {
  const p = M.PROPS[id];
  const f = ACT[p.act];
  if (f) f(p, M.state().props[id]);
  M.save();
}
function flocki(p) {
  const e = prop(p.id);
  e.classList.add('dancing');
  clearTimeout(p._t);
  p._t = setTimeout(() => e.classList.remove('dancing'), 5200);
  chars('xmas').filter((c) => Math.abs(c.x - p.x) < 500 && !c.seat).forEach((c, i) => later(200 + i * 160, () => { M.jump(c); M.setMood(c, 'happy', 1500); }));
}
const free = (list, key) => list.map((x) => x[0]).filter((v) => !locked(key, v));
function glam(c) {
  const L = c.look;
  L.style = pick(free(A.STYLES_FEST.concat([['kleid']]), 'style').filter((x) => x !== L.style && x !== 'santa'));
  L.shirt = pick(A.CLOTH_COLORS.slice(0, 8).filter((x) => x !== L.shirt));
  L.pants = pick(A.CLOTH_COLORS);
  L.shoes = pick(A.CLOTH_COLORS);
  L.hat = pick(['', 'krone', 'schleife', 'zylinder', 'barett', 'barett', ...free(A.HATS_FEST, 'hat').slice(-2)]);
  L.glasses = Math.random() < 0.5 ? pick(['sonne', 'rund', ...free(A.GLASSES_FEST, 'glasses').filter((x) => x === 'diva')]) : '';
  L.extra = pick(['', ...free(A.EXTRAS_FEST, 'extra')]);
  M.rerender(c);
}

// ---------------- Schlittenflug ----------------
let sleigh = null;
const PIV = { x: 2815, y: 690 };
function sleighPos(t) {
  // 0–8,5 s: nach links über das Dorf; dann von rechts zurück und sanft landen
  const ss = (u) => u * u * (3 - 2 * u);
  if (t < 8.5) {
    const u = t / 8.5;
    return { dx: -3250 * Math.pow(u, 1.45), dy: -330 * ss(Math.min(1, u * 2.3)) + Math.sin(t * 2.1) * 22 * Math.min(1, u * 4), r: u < 0.35 ? 7 * Math.sin((u / 0.35) * Math.PI) : Math.sin(t * 2.1) * 2 };
  }
  const u = Math.min(1, (t - 8.5) / 4.5), e = 1 - Math.pow(1 - u, 2.2);
  return { dx: 1650 * (1 - e), dy: -330 * (1 - ss(u)), r: -5 * Math.sin(u * Math.PI) };
}
function sleighApply(p) {
  const tf = p ? `translate(${p.dx}px,${p.dy}px) rotate(${p.r}deg)` : '';
  const a = prop('xm:schlitten'), b = M.sceneEls.xmas.root.querySelector('.fgp.slfg');
  a.style.transformOrigin = `${PIV.x - 2580}px ${PIV.y - 430}px`;
  b.style.transformOrigin = `${PIV.x - 2832}px ${PIV.y - 552}px`;
  a.style.transform = b.style.transform = tf;
  for (const c of chars('xmas')) {
    if (!c.seat || !c.seat.startsWith('xmas:schlitten')) continue;
    if (p) {
      const a2 = (p.r * Math.PI) / 180, x = c.x - PIV.x, y = c.y - PIV.y;
      c._ox = p.dx + x * Math.cos(a2) - y * Math.sin(a2) - x;
      c._oy = p.dy + x * Math.sin(a2) + y * Math.cos(a2) - y;
    } else c._ox = c._oy = 0;
    M.place(c);
  }
}
function startSleigh() {
  if (sleigh) { M.sfx.bell2(); return; }
  M.remember();
  const riders = chars('xmas').filter((c) => c.seat && c.seat.startsWith('xmas:schlitten'));
  sleigh = { t: 0, cam: true, gift: 1.4 };
  prop('xm:schlitten').classList.add('fly');
  M.sfx.bell2();
  setTimeout(M.sfx.bell2, 350);
  M.sfx.whooshUp();
  riders.forEach((c) => { M.setMood(c, 'happy', 13000); M.bubble(c, pick(['Ho ho hooo! 🎅', 'Wir fliegen! 😍', 'Juhuuu! ✨'])); });
  if (!riders.length) M.toast('🛷 Setz Figuren rein – dann fliegen sie mit!');
  event('sleigh');
}
function landSleigh() {
  sleigh = null;
  sleighApply(null);
  prop('xm:schlitten').classList.remove('fly');
}
export const userPan = () => { if (sleigh) sleigh.cam = false; };
function stepSleigh(dt) {
  if (!sleigh) return;
  sleigh.t += dt;
  const t = sleigh.t;
  if (t >= 13 || sc() !== 'xmas') { landSleigh(); if (sc() === 'xmas') { FX.snowPuff(2820, 690, 40); M.sfx.land(); M.save(); } return; }
  const p = sleighPos(t);
  sleighApply(p);
  const x = 2820 + p.dx, y = 660 + p.dy;
  if (sleigh.cam) {
    const want = clamp((t < 8.2 ? x - 40 : 2820) - M.VW() / 2, 0, M.SC.xmas.W - M.VW());
    const cur = M.state().scroll.xmas;
    M.setScroll(cur + (want - cur) * Math.min(1, dt * (t < 8.2 ? 4.5 : 2.6)));
  }
  for (let i = 0; i < 3; i++) FX.dust(x + rand(60, 210), y + rand(-10, 30), pick(['#ffd76a', '#fff1b8', '#9fe6ff', '#ff9adf']));
  if (Math.floor(t * 2.4) !== Math.floor((t - dt) * 2.4) && Math.random() < 0.5) M.sfx.bell2();
  if (t > sleigh.gift && t < 7.6) {
    sleigh.gift = t + 0.95;
    if (objs().filter((o) => o.t === 'i' && o.sc === 'xmas' && o.k === '🎁').length < 12 && x > 60) { M.spawn('xmas', '🎁', clamp(x + 60, 60, 4000), y, -120, 0); M.sfx.pop(); }
  }
}

// ---------------- Adventskalender ----------------
const DOORS = [':lebkuchen', ':kugelr', '🧸', ':zuckerstange', '⛄', ':kugelb', '🍪', ':bommel', '🦌', ':sternchen', '🍫', ':schal', ':kugelg', '🚂', ':punsch', ':geweih', '🎁', ':kugelp', '🐧', ':elf', '🛷', ':xpulli', '🐻‍❄️', ':santa'];
function openAdvent() {
  M.closeAll();
  const y = new Date().getFullYear();
  if (!F.adv || F.adv.y !== y) F.adv = { y, open: [] };
  renderAdvent();
  $('#advent').classList.remove('hidden');
  M.sfx.ding();
}
const adventDay = () => { const d = new Date(); return d.getMonth() === 11 ? Math.min(24, d.getDate()) : 24; };
function renderAdvent(just) {
  const order = Array.from({ length: 24 }, (_, i) => ((i * 7) % 24) + 1);
  const day = adventDay();
  $('#advent .doors').innerHTML = order.map((n) => {
    const o = F.adv.open.includes(n);
    return `<button class="door${o ? ' open' : ''}${n === just ? ' just' : ''}${n > day ? ' wait' : ''}" data-n="${n}" style="--h:${(n * 47) % 360}"><span class="din">${o ? G(DOORS[n - 1]) : ''}</span><span class="dfr">${n}</span></button>`;
  }).join('');
  const d = new Date();
  $('#advent .advt').textContent = d.getMonth() === 11 && d.getDate() < 24 ? `Noch ${24 - d.getDate()}-mal schlafen bis Heiligabend!` : d.getMonth() === 11 && d.getDate() === 24 ? 'Heute ist Heiligabend! 🎄' : 'Alle Türchen sind für dich offen!';
}
function openDoor(n) {
  if (n > adventDay()) { M.sfx.boing(); M.toast(`🔒 Türchen ${n} geht erst am ${n}. Dezember auf`); return; }
  const first = !F.adv.open.includes(n);
  if (first) { F.adv.open.push(n); renderAdvent(n); addTaler(n === 24 ? 10 : 1); event('advent'); } else M.sfx.pop();
  M.remember();
  M.spawn('xmas', DOORS[n - 1], clamp(M.state().scroll.xmas + M.VW() / 2 + rand(-160, 160), 60, 4040), 240, 0, -100);
  if (first) M.sfx.sparkle(); else M.toast('Noch eins für dich! 🎁');
  M.save();
}

// ---------------- Countdown ----------------
let cd = null;
export const counting = () => !!cd;
function endCountdown() {
  cd = null;
  quiet = false;
  $('#cd').className = 'hidden';
}
function startCountdown() {
  if (cd) return;
  closeFw();
  cd = { n: 11, t: 0 };
  quiet = true;
  $('#cd').className = '';
  M.sfx.ding();
  chars('silvester').forEach((c, i) => later(i * 90, () => { M.jump(c); }));
}
function stepCountdown(dt) {
  if (!cd) return;
  if (sc() !== 'silvester') { endCountdown(); return; }
  cd.t -= dt;
  const h = prop('sv:uhr').querySelector('.um');
  h.setAttribute('transform', `rotate(${-6 * Math.max(0, cd.n - 1 + Math.max(0, cd.t))} 180 192)`);
  if (cd.t > 0) return;
  cd.n--;
  cd.t = 1;
  const e = $('#cd');
  if (cd.n > 0) {
    e.innerHTML = `<b style="--h:${cd.n * 36}">${cd.n}</b>`;
    M.sfx.tick(cd.n);
    for (const c of chars('silvester')) if (Math.random() < 0.6) M.jump(c);
    const c = pick(chars('silvester'));
    if (c && cd.n % 2 === 0) M.bubble(c, cd.n + '!');
    return;
  }
  cd = null;
  midnight();
}
function midnight() {
  const e = $('#cd');
  e.innerHTML = `<span><i>Frohes neues Jahr!</i><b class="yr">${YEAR}</b></span>`;
  e.classList.add('ny');
  later(4200, () => { e.className = 'hidden'; });
  tuneOver = 'auld';
  quiet = false;
  M.sfx.gong();
  M.sfx.boom();
  event('countdown');
  FX.rain(200);
  const view = () => M.state().scroll.silvester, W = M.VW();
  FX.confetti(view() + 120, 640, 110, 1.2);
  FX.confetti(view() + W - 120, 640, 110, 1.2);
  const cols = ['gold', 'rot', 'pink', 'blau', 'gruen', 'lila', 'bunt'], sh = FX.SHAPES.map((s) => s[0]);
  later(3900, () => { M.sfx.whistle(); FX.rocket(view() + W / 2, 230, { shape: 'text', text: String(YEAR), color: 'gold', size: 1.5 }); });
  for (let i = 0; i < 34; i++) {
    const t = 200 + i * 400 + (i > 26 ? (i - 26) * -230 : 0);
    if (t > 3300 && t < 6300) continue;
    later(t, () => { if (sc() === 'silvester') FX.rocket(view() + rand(110, W - 110), rand(90, 330), { shape: i % 3 ? 'kugel' : pick(sh), color: pick(cols), size: rand(0.8, 1.35) }); });
  }
  [0, 1, 2, 3].forEach((i) => later(700 + i * 200, () => FX.fountain(view() + W * (0.14 + i * 0.24), 690, cols[i], 9)));
  chars('silvester').forEach((c, i) => {
    M.setMood(c, 'happy', 12000);
    for (let k = 0; k < 7; k++) later(300 + k * 1300 + i * 130, () => M.jump(c));
    later(1200 + i * 900, () => M.bubble(c, pick(['Prost Neujahr! 🥂', 'Frohes Neues! 🎉', 'Juhuuu! 🥳', 'Alles Gute! 🍀', 'Wow, schau mal! 🎆'])));
  });
  later(45000, () => { tuneOver = null; });
}

// ---------------- Feuerwerks-Studio ----------------
const COLS = [['bunt', 'conic-gradient(#ff595e,#ffca3a,#4be37a,#39a9ff,#a35bff,#ff595e)'], ['gold', '#ffc93a'], ['rot', '#ff4d5e'], ['pink', '#ff5fb8'], ['blau', '#39a9ff'], ['gruen', '#35d06a'], ['lila', '#a35bff']];
let fwOpen = false;
function openFw() { fwOpen = true; renderFw(); $('#fwp').classList.remove('hidden'); M.sfx.pop(); if (!F.hintFw) { F.hintFw = 1; M.toast('👆 Tippe in den Himmel!'); } }
function closeFw() { fwOpen = false; $('#fwp').classList.add('hidden'); }
function renderFw() {
  $('#fwp .fws').innerHTML = FX.SHAPES.map((s) => `<button data-sh="${s[0]}" class="${F.fw.shape === s[0] ? 'sel' : ''}" title="${s[2]}">${s[1]}</button>`).join('') + `<button data-sh="text" class="abc ${F.fw.shape === 'text' ? 'sel' : ''}">ABC</button>`;
  $('#fwp .fwc').innerHTML = COLS.map(([c, b]) => `<button data-c="${c}" class="${F.fw.color === c ? 'sel' : ''}" style="background:${b}"></button>`).join('');
  $('#fwText').classList.toggle('hidden', F.fw.shape !== 'text');
}
function launch(x, y, o = {}) {
  const f = { shape: F.fw.shape, color: F.fw.color, text: ($('#fwText').value.trim() || F.fw.text || String(YEAR)).slice(0, 8), ...o };
  FX.rocket(x, clamp(y, 80, 440), { size: f.shape === 'text' ? 1.25 : 1.05, ...f });
  M.sfx.whistle();
  event('rocket');
  if (f.shape === 'herz') event('heart');
  if (Math.random() < 0.3) { const c = pick(chars()); if (c) later(900, () => { M.setMood(c, 'happy', 1500); M.bubble(c, pick(['Ooooh! 😍', 'Aaaah! 🎆', 'Noch eine! 🚀', 'Wunderschön! ✨'])); }); }
}
function autoShow() {
  M.toast('🎇 Große Show!');
  const W = M.VW(), sh = FX.SHAPES.map((s) => s[0]);
  for (let i = 0; i < 26; i++) later(i * 430, () => { const v = M.state().scroll[sc()]; FX.rocket(v + W * (0.1 + 0.8 * ((i * 0.382) % 1)), rand(90, 320), { shape: sh[i % sh.length], color: COLS[i % 7][0], size: rand(0.85, 1.25) }); if (i % 2 === 0) M.sfx.whistle(); });
}
let boomT = 0;
function onBoom(o) {
  const n = performance.now();
  if (n - boomT < 90) return;
  boomT = n;
  M.sfx.boom();
  if (Math.random() < 0.6) setTimeout(M.sfx.crackle, 500);
}
/** Leere Stelle angetippt. true = erledigt */
export function tapEmpty(x, y) {
  const s = sc();
  if (s === 'silvester' && (y < 480 || fwOpen)) { launch(x, y); return true; }
  if (s === 'xmas' && y > 690 && x < 3150) {
    if (objs().filter((o) => o.k === ':schneeball' && o.sc === 'xmas').length < 10) { M.spawn('xmas', ':schneeball', x, 690, rand(-60, 60), -420); FX.snowPuff(x, y, 18); M.sfx.snow(); return true; }
  }
  return false;
}
/** Gegenstände mit Fest-Funktion antippen. true = erledigt */
export function tapItem(o) {
  if (o.k === ':rakete') {
    M.remember();
    const x = o.x, y = o.y - 50;
    M.remove(o);
    launch(x, 190, { from: y, shape: F.fw.shape });
    return true;
  }
  if (o.k === ':wunderkerze') { o._lit = 8; M.sfx.crackle(); return true; }
  if (o.k === ':parfum') { FX.sparkle(o.x + 20, o.y - 50, 26, ['#ffb3dd', '#ffe0f4', '#ffffff']); M.sfx.spray(); M.jump(o, 'wiggle'); const c = near(o.x, o.sc); if (c && Math.abs(c.x - o.x) < 200) { M.bubble(c, pick(['Mmmh, das duftet! 🌸', 'Hatschi! 🤧'])); M.setMood(c, 'happy', 1200); } return true; }
  if (o.k === '🔮') { openOrakel(); return true; }
  return false;
}
/** Schneeball trifft eine Figur */
export function snowHit(ball, c) {
  FX.snowPuff(ball.x, ball.y - 20, 40);
  M.sfx.snow();
  M.setMood(c, 'o', 900);
  M.jump(c, 'wiggle');
  M.bubble(c, pick(['Treffer! ❄️', 'Brrr, kalt! 🥶', 'Na warte! 😆', 'Schneeballschlacht! ⛄']));
  M.remove(ball);
  event('snowball');
}
/** Gegenstand am Weihnachtsbaum? */
export function canPin(o) {
  if (o.sc !== 'xmas' || o.t !== 'i') return false;
  const i = A.itemInfo(o.k);
  return i.size <= 92 && !i.pet && !i.vehicle && !i.floaty && onTree(o.x, o.y - i.size * 0.55);
}
export function pinned(o) {
  FX.sparkle(o.x, o.y - 30, 18);
  M.sfx.ding();
  event('tree');
  const n = objs().filter((x) => x.pin && x.sc === 'xmas').length;
  if (n === 12) { M.toast('🌟 Was für ein prächtiger Baum!'); FX.confetti(1390, 200, 90); }
}

// ---------------- Orakel ----------------
const LUCK = [
  ['🍀', 'ein Kleeblatt', 'Du findest dieses Jahr etwas, das du lange gesucht hast.'], ['🐷', 'ein Glücksschwein', 'Bald gibt es dein Lieblingsessen – mit Nachtisch!'], ['🚀', 'eine Rakete', 'Du lernst etwas, das du dir noch gar nicht zutraust.'],
  ['🐘', 'ein Elefant', 'Du bist stärker, als du denkst.'], ['🦋', 'ein Schmetterling', 'Ein wunderschöner Ausflug wartet auf dich.'], ['⭐', 'ein Stern', 'Jemand wird sehr stolz auf dich sein.'], ['🎈', 'ein Ballon', 'Du wirst auf eine tolle Feier eingeladen.'],
  ['🐶', 'ein Hund', 'Ein guter Freund hält immer zu dir.'], ['🌈', 'ein Regenbogen', 'Nach jedem Regentag kommt ein richtig schöner Tag.'], ['🎵', 'eine Note', 'Ein Lied wird dir gute Laune machen.'], ['🦁', 'ein Löwe', 'Du wirst etwas sehr Mutiges tun.'], ['🎁', 'ein Geschenk', 'Eine Überraschung ist schon unterwegs!'],
];
function openOrakel() {
  M.closeAll();
  const m = $('#orakel'), c = m.querySelector('.card');
  c.innerHTML = '<div class="orb"><span>🔮</span></div><h2>Das Wachs schmilzt …</h2><p>Denk an etwas Schönes!</p>';
  m.classList.remove('hidden');
  M.sfx.sparkle();
  setTimeout(() => {
    if (m.classList.contains('hidden')) return;
    const l = pick(LUCK);
    c.innerHTML = `<div class="orb show"><span>${l[0]}</span></div><h2>Es ist ${l[1]}!</h2><p class="fort">„${l[2]}“</p><p class="small">Deine Glückszahl: <b>${1 + Math.floor(Math.random() * 20)}</b></p><button class="btn" data-again="1">🔮 Nochmal</button><button class="btn primary" data-x="1">Danke!</button>`;
    M.sfx.ding();
    event('orakel');
  }, 1900);
}

// ---------------- Modenschau ----------------
const THEMES = [
  { n: 'Winterzauber', i: '❄️', tips: ['🧣 Schal', '🧶 Kuscheliges', '🎿 warme Mütze', '💙 Blau oder Weiß'], c: [(l) => ['schal', 'boa'].includes(l.extra), (l) => ['xpulli', 'hoodie', 'mantel', 'santa', 'pulli'].includes(l.style), (l) => ['bommel', 'santa', 'geweih', 'elf'].includes(l.hat), (l) => [l.shirt, l.pants].some((x) => ['#ffffff', '#1982c4', '#00bbf9'].includes(x))] },
  { n: 'Glamour-Gala', i: '💎', tips: ['👑 Krone oder Zylinder', '👗 Kleid oder Anzug', '🕶️ Star-Brille', '💜 Rosa, Lila oder Gold'], c: [(l) => ['krone', 'tiara', 'zylinder', 'schleife'].includes(l.hat), (l) => A.isDress(l.style) || l.style === 'anzug', (l) => ['sonne', 'diva', 'herz', 'stern'].includes(l.glasses), (l) => ['#ff6fb5', '#6a4c93', '#ffca3a'].includes(l.shirt)] },
  { n: 'Regenbogen', i: '🌈', tips: ['🎨 4 verschiedene Farben', '💇 bunte Haare', '👕 Streifen', '🎉 bunter Hut'], c: [(l) => new Set([l.shirt, l.pants, l.shoes, l.hc]).size === 4, (l) => ['#ff7eb6', '#4f8cff', '#9b5de5', '#2ec4b6', 'rainbow'].includes(l.hc), (l) => l.style === 'streifen', (l) => ['party', 'cap', 'elf', 'schleife', 'einhorn', 'bommel'].includes(l.hat)] },
  { n: 'Party-Nacht', i: '🥳', tips: ['🎉 Partyhut', '🤩 Neujahrs-Brille', '🌈 knallige Farbe', '🎸 wilde Frisur'], c: [(l) => ['party', 'zylinder', 'kopfhoerer'].includes(l.hat), (l) => ['neujahr', 'stern', 'herz', 'sonne', 'diva'].includes(l.glasses), (l) => ['#ff595e', '#ff924c', '#ffca3a', '#ff6fb5', '#00bbf9', '#8ac926'].includes(l.shirt), (l) => ['afro', 'irokese', 'zoepfe', 'dutt'].includes(l.hair)] },
  { n: 'Mega cool', i: '😎', tips: ['🕶️ Sonnenbrille', '🧢 Kappe', '🧥 Hoodie', '🖤 etwas Schwarzes'], c: [(l) => l.glasses === 'sonne', (l) => ['cap', 'kopfhoerer', 'ninja', 'pirat'].includes(l.hat), (l) => l.style === 'hoodie', (l) => [l.shirt, l.pants, l.shoes].includes('#333333')] },
  { n: 'Weihnachts-Star', i: '🎅', tips: ['🎄 Weihnachtspulli', '🎅 Fest-Mütze', '❤️ Rot oder Grün', '🧔 Bart oder Schal'], c: [(l) => ['xpulli', 'santa'].includes(l.style), (l) => ['santa', 'elf', 'geweih'].includes(l.hat), (l) => [l.shirt, l.pants, l.shoes].some((x) => ['#ff595e', '#8ac926'].includes(x)), (l) => !!l.beard || l.extra === 'schal'] },
];
let show = null;
export const showing = () => show;
function openShow() {
  if (show && show.t != null) return;
  M.closeAll();
  const th = pick(THEMES.filter((t) => t.n !== F.lastTheme));
  F.lastTheme = th.n;
  show = { th, c: null };
  const list = chars('boutique').concat(objs().filter((o) => o.t === 'c' && o.sc !== 'boutique')).slice(0, 10);
  $('#show .card').innerHTML = `<div class="shth"><small>Das Thema heute</small><h2>${th.i} ${th.n} ${th.i}</h2><div class="tips">${th.tips.map((t) => `<span>${t}</span>`).join('')}</div></div>
    <h3>Wer läuft über den Laufsteg?</h3><div class="shc">${list.map((c) => `<button data-c="${c.id}">${M.miniSVG(c.look, '-10 -44 140 262', 92)}<i>${M.name(c)}</i></button>`).join('')}</div><button class="btn" data-x="1">Lieber später</button>`;
  $('#show').classList.remove('hidden');
  M.sfx.trumpet();
}
/** aus dem Editor: „Ab auf den Laufsteg!“ */
export function startWalk() {
  if (!show || !show.c) return;
  M.closeAll(true);
  const c = show.c;
  if (sc() !== 'boutique') M.switchScene('boutique', true);
  M.grab(c, 'boutique');
  c.x = 2870; c.y = RUNWAY.y;
  M.place(c);
  c._show = true;
  show.t = 0;
  show.leg = 0;
  document.body.classList.add('showtime');
  M.sfx.trumpet();
  M.toast(`${show.th.i} ${M.name(c)}: ${show.th.n}!`);
}
const LEGS = [[2870, 0.9], [3130, 1.3], [2610, 1.3], [2870, 1.5]];
function stepShow(dt) {
  if (!show || show.t == null) return;
  const c = show.c;
  if (!M.state().objs[c.id] || sc() !== 'boutique') { document.body.classList.remove('showtime'); c._show = null; show = null; return; }
  const want = clamp(2960 - M.VW() / 2, 0, M.SC.boutique.W - M.VW()), cur = M.state().scroll.boutique;
  M.setScroll(cur + (want - cur) * Math.min(1, dt * 4));
  const e = M.els.get(c.id);
  const [tx, pose] = LEGS[show.leg] || [];
  if (tx == null) return;
  const d = tx - c.x;
  if (Math.abs(d) > 4) {
    c.x += Math.sign(d) * Math.min(Math.abs(d), 190 * dt);
    e.classList.add('strut');
    e.classList.toggle('fl', d < 0);
    show.p = 0;
    M.place(c);
    if (Math.random() < dt * 7) shot();
  } else {
    if (!show.p) { e.classList.remove('strut'); M.setMood(c, 'happy', 1600); M.jump(c, show.leg % 2 ? 'twirl' : 'jump'); FX.sparkle(c.x, c.y - 110, 30); shot(); setTimeout(shot, 160); }
    show.p = (show.p || 0) + dt;
    if (Math.random() < dt * 9) shot();
    if (show.p >= pose) { show.leg++; show.p = 0; if (show.leg >= LEGS.length) judge(); }
  }
}
function shot() {
  FX.flash(rand(2560, 3200), rand(560, 720), '#ffffff', rand(240, 460));
  if (Math.random() < 0.4) M.sfx.shutter();
}
function judge() {
  const { th, c } = show;
  const hits = th.c.filter((f) => f(c.look)).length;
  const stars = 1 + hits;
  const card = document.createElement('div');
  card.className = 'jcards';
  const notes = [0, 1, 2].map((i) => clamp(stars * 2 + [0, -1, 0][i] + (stars > 2 && i === 1 ? Math.round(Math.random()) : 0), 3, 10));
  card.innerHTML = notes.map((n, i) => `<b style="left:${[36, 120, 204][i]}px;animation-delay:${i * 0.55}s">${n}</b>`).join('');
  card.style.left = '3210px';
  card.style.top = '430px';
  M.sceneEls.boutique.fx.append(card);
  notes.forEach((n, i) => setTimeout(() => M.sfx.ding(), i * 550));
  setTimeout(() => {
    card.remove();
    document.body.classList.remove('showtime');
    c._show = null;
    const miss = th.tips.filter((t, i) => !th.c[i](c.look));
    show = null;
    F.best = Math.max(F.best || 0, stars);
    if (sc() !== 'boutique') return;
    $('#show .card').innerHTML = `<h2>${['', 'Mutiger Look!', 'Schöner Anfang!', 'Richtig gut!', 'Fantastisch!', 'Perfekt! Standing Ovations!'][stars]}</h2><div class="stars">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= stars ? 'on' : ''}" style="animation-delay:${i * 0.18}s">⭐</span>`).join('')}</div>
      <div class="shprev">${M.miniSVG(c.look, '-40 -44 200 264', 230)}</div><p class="qstar">+${stars * 2} 🪙</p>${miss.length ? `<p class="small">Tipp der Jury für „${th.n}“: ${miss.join(' · ')}</p>` : ''}
      <button class="btn" data-new="1">🎬 Neue Show</button><button class="btn primary" data-x="1">Fertig</button>`;
    $('#show').classList.remove('hidden');
    FX.confetti(2870, 420, 40 * stars);
    M.sfx.trumpet();
    addTaler(stars * 2);
    event('show');
  }, 2600);
}

// ---------------- Mini-Spiel: Geschenke fangen ----------------
let game = null;
const gl = {};
const emo = (e, s) => {
  const k = e + s;
  if (gl[k]) return gl[k];
  const c = document.createElement('canvas');
  c.width = c.height = Math.round(s * 1.3);
  const g = c.getContext('2d');
  g.font = `${s}px "Apple Color Emoji","Noto Color Emoji",sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(e, c.width / 2, c.height / 2 + s * 0.06);
  return (gl[k] = c);
};
const KINDS = { '🎁': 1, '🧸': 2, '⭐': 3, '💎': 5, '🧊': -3, '🧲': 0 };
function startCatch() {
  M.closeAll();
  const c = near(3120, 'xmas') || objs().find((o) => o.t === 'c');
  const el = $('#catch');
  el.classList.remove('hidden');
  document.body.classList.add('catch-open');
  const cv = el.querySelector('canvas');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = innerWidth * dpr;
  cv.height = innerHeight * dpr;
  el.querySelector('.cplay').innerHTML = `<div class="o c m-happy"><div class="ci">${A.charSVG(c ? c.look : A.randomLook(), false)}</div></div><i>🧺</i>`;
  el.querySelector('.cend').classList.add('hidden');
  game = { cv, g: cv.getContext('2d'), dpr, x: innerWidth / 2, tx: innerWidth / 2, t: 0, len: 40, items: [], fx: [], next: 0.6, score: 0, got: 0, combo: 0, mag: 0, wait: 3, snow: Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: rand(1, 4.5) })) };
  M.sfx.ding();
}
function endCatch(silent) {
  if (!game) return;
  const g = game;
  if (silent) { game = null; $('#catch').classList.add('hidden'); document.body.classList.remove('catch-open'); return; }
  g.over = true;
  const tal = clamp(Math.round(g.score / 5), 1, 15);
  const best = g.score > (F.catchBest || 0);
  if (best) F.catchBest = g.score;
  const e = $('#catch .cend');
  e.innerHTML = `<h2>${best ? '🏆 Neuer Rekord!' : 'Super gefangen!'}</h2><p class="qbig">${g.score} Punkte</p><p>${g.got} Geschenke · Rekord: ${F.catchBest}</p><p class="qstar">+${tal} 🪙</p><button class="btn" data-again="1">Nochmal</button><button class="btn primary" data-x="1">Fertig</button>`;
  e.classList.remove('hidden');
  M.sfx.trumpet();
  if (g.got) event('catch', g.got);
  addTaler(tal);
}
function stepCatch(dt) {
  const q = game;
  if (!q) return;
  const { g, dpr } = q, W = innerWidth, H = innerHeight, u = H / 834;
  const running = !q.over && q.wait <= 0;
  if (q.wait > 0) { const a = Math.ceil(q.wait); q.wait -= dt; if (Math.ceil(q.wait) !== a) M.sfx.tick(Math.ceil(q.wait)); } else if (!q.over) q.t += dt;
  q.x += (q.tx - q.x) * Math.min(1, dt * 16);
  const left = q.len - q.t;
  if (running && left <= 0) endCatch();
  if (running) {
    q.mag = Math.max(0, q.mag - dt);
    q.next -= dt;
    if (q.next <= 0) {
      const hard = q.t / q.len;
      q.next = rand(0.42, 0.75) * (1 - hard * 0.45);
      const r = Math.random();
      const e = r < 0.56 ? '🎁' : r < 0.7 ? '🧸' : r < 0.8 ? '⭐' : r < 0.83 + hard * 0.02 ? '💎' : r < 0.86 ? '🧲' : '🧊';
      q.items.push({ e, x: rand(60, W - 60), y: -60, v: rand(220, 320) * (1 + hard * 0.75) * u, a: rand(-0.4, 0.4), r: rand(-2, 2), w: rand(0, 6) });
    }
  }
  const by = H - 290 * u;
  for (const i of q.items) {
    i.y += i.v * dt;
    i.a += i.r * dt;
    i.x += Math.sin(i.y / 90 + i.w) * 26 * dt;
    if (q.mag > 0 && i.e !== '🧊' && i.y > H * 0.3) i.x += (q.x - i.x) * dt * 4.5;
    if (!i.hit && !q.over && Math.abs(i.x - q.x) < 74 * u && i.y > by - 30 * u && i.y < by + 60 * u) {
      i.hit = true;
      const p = KINDS[i.e];
      if (i.e === '🧊') { q.combo = 0; q.score = Math.max(0, q.score + p); M.sfx.boing(); q.shake = 0.35; }
      else if (i.e === '🧲') { q.mag = 6; M.sfx.laser(); }
      else { q.combo++; const mul = q.combo >= 20 ? 3 : q.combo >= 8 ? 2 : 1; q.score += p * mul; q.got++; if (i.e === '🎁' || i.e === '🧸') M.sfx.pop(); else M.sfx.coin(); i.p = p * mul; }
      q.fx.push({ x: i.x, y: by, t: 0, s: i.e === '🧊' ? '-3' : i.e === '🧲' ? 'Magnet!' : '+' + i.p, c: i.e === '🧊' ? '#7fd0ff' : '#ffd76a' });
      if (i.e !== '🧊') for (let k = 0; k < 10; k++) q.fx.push({ x: i.x, y: by, t: rand(0, 0.2), vx: rand(-190, 190), vy: rand(-330, -60), dot: 1, c: pick(['#ffd76a', '#ff9adf', '#9fe6ff', '#fff']) });
    } else if (!i.hit && i.y > H + 60) { i.hit = true; if (i.e === '🎁' || i.e === '🧸') q.combo = 0; }
  }
  q.items = q.items.filter((i) => !i.hit);
  // zeichnen
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!q.bg) { q.bg = g.createLinearGradient(0, 0, 0, H); [['#0a0f3c', 0], ['#2b2f86', 0.45], ['#8a57a8', 0.78], ['#f3a08c', 1]].forEach(([c, o]) => q.bg.addColorStop(o, c)); }
  g.globalAlpha = 1;
  g.fillStyle = q.bg;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff3c0';
  g.beginPath(); g.arc(W * 0.82, H * 0.17, 52 * u, 0, 7); g.fill();
  g.fillStyle = '#4b478f';
  g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 40) g.lineTo(x, H * 0.72 - Math.abs(Math.sin(x / 170) * 120 * u) - Math.sin(x / 61) * 14); g.lineTo(W, H); g.fill();
  g.fillStyle = '#d5e2fb';
  g.beginPath(); g.ellipse(W * 0.25, H + 20, W * 0.6, 150 * u, 0, 0, 7); g.fill();
  g.fillStyle = '#f4f9ff';
  g.beginPath(); g.ellipse(W * 0.75, H + 36, W * 0.7, 140 * u, 0, 0, 7); g.fill();
  g.fillStyle = '#fff';
  for (const s of q.snow) { s.y = (s.y + dt * 0.05 * s.r) % 1; g.globalAlpha = 0.25 + s.r * 0.13; g.beginPath(); g.arc(((s.x + Math.sin(s.y * 7 + s.r) * 0.02) * W + W) % W, s.y * H, s.r, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  const S = Math.round(66 * u);
  for (const i of q.items) {
    const im = emo(i.e, S * 2);
    g.save();
    g.translate(i.x, i.y);
    g.rotate(i.a);
    if (i.e === '💎' || i.e === '⭐' || i.e === '🧲') { g.shadowColor = '#ffd76a'; g.shadowBlur = 26; }
    g.drawImage(im, -im.width / 4, -im.height / 4, im.width / 2, im.height / 2);
    g.restore();
  }
  for (const f of q.fx) {
    f.t += dt;
    if (f.dot) { f.vy += 700 * dt; f.x += f.vx * dt; f.y += f.vy * dt; g.globalAlpha = Math.max(0, 1 - f.t * 1.6); g.fillStyle = f.c; g.beginPath(); g.arc(f.x, f.y, 5, 0, 7); g.fill(); }
    else { g.globalAlpha = Math.max(0, 1 - f.t * 1.3); g.font = `900 ${40 * u}px ui-rounded, system-ui`; g.textAlign = 'center'; g.lineWidth = 7; g.strokeStyle = '#2b1d4a'; g.strokeText(f.s, f.x, f.y - f.t * 110); g.fillStyle = f.c; g.fillText(f.s, f.x, f.y - f.t * 110); }
  }
  q.fx = q.fx.filter((f) => f.t < 0.9);
  g.globalAlpha = 1;
  q.shake = Math.max(0, (q.shake || 0) - dt);
  const pl = $('#catch .cplay');
  pl.style.transform = `translate(${q.x + (q.shake ? rand(-8, 8) : 0)}px,${H - 220 * u}px) scale(${u}) rotate(${clamp((q.tx - q.x) / 26, -11, 11)}deg)`;
  pl.classList.toggle('mag', q.mag > 0);
  $('#catch .chud').innerHTML = q.wait > 0 ? `<b class="big">${Math.ceil(q.wait)}</b><span>Fang die Geschenke! Pass auf Eis 🧊 auf!</span>` : `<span>⭐ ${q.score}</span><span>⏱️ ${Math.max(0, Math.ceil(left))}</span>${q.combo >= 8 ? `<em>${q.combo >= 20 ? 'x3' : 'x2'} Serie!</em>` : ''}`;
}

// ---------------- jeder Frame / Takt ----------------
let mirKey = '';
function stepMirror() {
  if (sc() !== 'boutique') return;
  const box = prop('bq:spiegel').querySelector('.mirror');
  const mid = MIRROR.x + MIRROR.w / 2;
  const c = chars('boutique').filter((o) => Math.abs(o.x - mid) < 190 && o.y > 560 && !o.seat).sort((a, b) => Math.abs(a.x - mid) - Math.abs(b.x - mid))[0];
  const key = c ? c.id + JSON.stringify(c.look) : '';
  if (key !== mirKey) { mirKey = key; box.innerHTML = c ? `<div class="o c"><div class="ci">${A.charSVG(c.look, false)}</div></div>` : ''; }
  if (c) {
    const e = box.firstElementChild;
    e.style.transform = `translate(${(c.x - mid) * 0.8 + 32 + (c.x > mid ? -44 : 44)}px,${c.y - FLOOR + 176}px) scale(-.86,.86)`;
    const src = M.els.get(c.id);
    for (const k of ['m-happy', 'm-o', 'm-eat']) e.classList.toggle(k, src.classList.contains(k));
  }
}
function stepSkate(dt) {
  if (sc() !== 'xmas') return;
  const { x1, x2 } = M.SC.xmas.ice;
  for (const c of chars('xmas')) {
    const e = M.els.get(c.id);
    const on = !c.seat && !c.ride && !c._dragging && !M.falling.has(c) && c.y >= FLOOR - 1 && c.x > x1 - 6 && c.x < x2 + 6;
    if (!on) {
      if (c._sk) { c._sk = null; if (!c._dragging) c._oy = 0; e.classList.remove('skate', 'fl', 'spin'); M.place(c); }
      continue;
    }
    if (!c._sk) { c._sk = { d: Math.random() < 0.5 ? -1 : 1, t: 0, p: rand(0, 6), next: rand(3, 7) }; e.classList.add('skate'); }
    const s = c._sk;
    s.t += dt;
    if (c.x > x2 - 60) s.d = -1;
    if (c.x < x1 + 60) s.d = 1;
    s.v = (s.v || 0) + (s.d * 170 - (s.v || 0)) * dt * 1.6;
    c.x = clamp(c.x + s.v * dt, x1, x2);
    const edge = Math.abs((c.x - (x1 + x2) / 2) / ((x2 - x1) / 2));
    c._oy = Math.min(1, s.t) * (24 + 18 * Math.sin(s.t * 0.7 + s.p)) * (1 - edge * edge * 0.5);
    e.classList.toggle('fl', s.v < 0);
    if (s.t > s.next) {
      s.next = s.t + rand(5, 10);
      e.classList.add('spin');
      setTimeout(() => e.classList.remove('spin'), 1300);
      M.setMood(c, 'happy', 1400);
      FX.sparkle(c.x, c.y - 40, 12, ['#ffffff', '#bfe9ff']);
      if (Math.random() < 0.4) M.bubble(c, pick(['Pirouette! ⛸️', 'Huiii! ❄️', 'Schau mal! 🤩']));
    }
    if (Math.random() < dt * 5) FX.snowPuff(c.x - s.d * 20, c.y + c._oy, 1);
    M.place(c);
  }
}
function stepDance() {
  const s = sc() === 'silvester';
  if (!s) return;
  const on = M.state().props['sv:kugel'].on;
  for (const c of chars('silvester')) {
    const e = M.els.get(c.id);
    const d = on && !c.seat && !c.ride && !c._dragging && !M.falling.has(c) && c.y >= FLOOR - 1 && c.x > DANCE.x1 && c.x < DANCE.x2;
    if (d === !!c._dn) continue;
    c._dn = d;
    c._oy = d ? 16 + (parseInt(c.id.slice(1), 10) * 17) % 34 : 0;
    e.classList.toggle('dance', d);
    e.style.setProperty('--dn', (parseInt(c.id.slice(1), 10) % 3));
    e.dataset.dn = parseInt(c.id.slice(1), 10) % 3;
    if (d) M.setMood(c, 'happy', 2500);
    if (!c._dragging) M.place(c);
  }
}
function stepSparkler(dt) {
  for (const o of objs()) {
    if (o.k !== ':wunderkerze' || o.sc !== sc() || o._stored) continue;
    if (o._lit > 0) o._lit -= dt;
    if (!o.hold && !(o._lit > 0) && !o._dragging) continue;
    if (Math.random() > dt * 45) continue;
    const r = M.els.get(o.id).getBoundingClientRect();
    const p = M.toWorld((r.left + r.right) / 2, r.top + r.height * 0.3);
    FX.sparks(p.x, p.y, 2);
  }
}
export function frame(dt) {
  if (!M) return;
  stepSleigh(dt);
  stepCountdown(dt);
  stepShow(dt);
  stepCatch(dt);
  stepMirror();
  stepSkate(dt);
  stepDance();
  stepSparkler(dt);
}
/** Loslassen einer Figur: zählt für Eisbahn und Tanzfläche */
export function dropped(c) {
  if (c.sc === 'xmas' && c.x > M.SC.xmas.ice.x1 && c.x < M.SC.xmas.ice.x2) { event('skate'); M.bubble(c, pick(['Wuhuuu, Eis! ⛸️', 'Ich kann Schlittschuh laufen! ❄️'])); }
  if (c.sc === 'silvester' && c.x > DANCE.x1 && c.x < DANCE.x2) { event('dance'); M.bubble(c, pick(['Party! 🕺', 'Ich liebe dieses Lied! 🎶', 'Tanzt mit mir! 💃'])); }
}
let n = 0;
export function tick() {
  n++;
  syncMusic();
  const now = new Date();
  // echtes Silvester: die letzten 10 Sekunden zählt das Spiel von selbst mit
  if (now.getMonth() === 11 && now.getDate() === 31 && now.getHours() === 23 && now.getMinutes() === 59) {
    if (sc() === 'silvester' && now.getSeconds() >= 49 && !cd && F.ny !== YEAR) { F.ny = YEAR; startCountdown(); } else if (now.getSeconds() < 2) M.toast('🕛 Gleich ist Mitternacht – ab zur Silvester-Party!');
  }
  const s = sc();
  if (s === 'xmas') prop('xm:baum').classList.toggle('starlit', objs().filter((o) => o.pin && o.sc === 'xmas').length >= 5);
  if (document.body.classList.contains('map-open')) return;
  if (s === 'silvester' && !cd && n % 14 === 0) FX.rocket(M.state().scroll.silvester + rand(100, M.VW() - 100), rand(110, 330), { shape: 'kugel', color: pick(COLS)[0], size: rand(0.45, 0.7), from: 480 });
  if (s === 'silvester' && n % 9 === 0) { const d = chars('silvester').filter((c) => c._dn); if (d.length) M.burst('silvester', pick(d).x, 470, pick(['🎵', '🎶', '💜']), 1, 'up'); }
  if (s === 'boutique' && n % 6 === 0) { const c = pick(objs().filter((o) => o.sc === 'boutique' && !o._stored)); if (c) FX.sparkle(c.x + rand(-20, 20), c.y - rand(20, 60), 4); }
}
export function enter(id) {
  if (sleigh) landSleigh();
  if (cd) endCountdown();
  run++;
  tuneOver = null;
  closeFw();
  const s = M.SC[id];
  $('#bTune').classList.toggle('hidden', !s.music);
  $('#bTune').classList.toggle('mute', !!F.tuneOff);
  if (id === 'silvester') {
    const d = new Date(), left = Math.ceil((new Date(YEAR, 0, 1) - d) / 864e5);
    if (left > 0 && left < 60) setTimeout(() => sc() === 'silvester' && M.toast(left === 1 ? `Heute Nacht beginnt ${YEAR}! 🎆` : `Noch ${left} Tage bis ${YEAR}! 🎆`), 2200);
  }
  syncMusic();
}

// ---------------- Was ist neu? ----------------
export function whatsNew() {
  if (F.news === 17) return;
  F.news = 17;
  M.save();
  $('#news').classList.remove('hidden');
  M.sfx.trumpet();
}

export function init(api) {
  M = api;
  const S = M.state();
  F = S.fest = Object.assign({ taler: 10, owned: [], miss: [], fw: { shape: 'herz', color: 'bunt', text: '' } }, S.fest);
  fillMissions();
  hud();
  FX.init($('#stage'), { onBoom });
  // Lichter am Baum hängen am Baum-Schalter
  const modes = [0, 1, 3, 4, 0];
  for (const b of M.SC.xmas.bulbs) if (b.tree) { b.on = () => M.state().props['xm:baum'].on; b.mode = () => modes[M.state().props['xm:baum'].mode || 0]; }
  const disco = document.createElement('div');
  disco.className = 'disco';
  disco.style.left = DANCE.x1 - 260 + 'px';
  disco.style.width = DANCE.x2 - DANCE.x1 + 520 + 'px';
  M.sceneEls.silvester.root.append(disco);

  const close = (id) => { $(id).classList.add('hidden'); M.sfx.click(); };
  $('#bFest').addEventListener('click', () => { M.unlock(); openMissions(); });
  $('#bTune').addEventListener('click', () => { M.unlock(); F.tuneOff = !F.tuneOff; $('#bTune').classList.toggle('mute', F.tuneOff); M.toast(F.tuneOff ? '🔇 Musik aus' : '🎵 Musik an'); syncMusic(); M.save(); });
  $('#missions').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.x) close('#missions');
    if (b.dataset.shop) openShop();
    if (b.dataset.go) { close('#missions'); if (sc() !== b.dataset.go) M.switchScene(b.dataset.go); }
  });
  $('#shop').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.x) return close('#shop');
    if (b.dataset.s) { shopSel = b.dataset.s; M.sfx.pop(); renderShop(); }
    const s = SHOP.find((x) => x[0] === shopSel);
    if (b.dataset.buy) {
      if (F.taler < s[2]) { M.sfx.boing(); return; }
      F.taler -= s[2];
      F.owned.push(s[0]);
      hud(true);
      M.sfx.coin();
      setTimeout(M.sfx.trumpet, 200);
      renderShop();
      M.save();
    }
    if (b.dataset.take) { close('#shop'); M.remember(); M.spawn(sc(), s[4], M.state().scroll[sc()] + M.VW() / 2, 220, 0, -100); M.toast('Zieh es auf eine Figur! 👗'); }
  });
  $('#advent').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) openDoor(+b.dataset.n); else if (b.dataset.x) close('#advent'); });
  $('#orakel').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.again) openOrakel(); else close('#orakel'); });
  $('#show').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.x) { close('#show'); show = null; return; }
    if (b.dataset.new) { openShow(); return; }
    if (b.dataset.c && show) { const c = S.objs[b.dataset.c] || M.state().objs[b.dataset.c]; if (!c) return; $('#show').classList.add('hidden'); show.c = c; M.openEditor(c, show.th); }
  });
  $('#edShow').addEventListener('click', startWalk);
  $('#fwp').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.sh) F.fw.shape = b.dataset.sh;
    if (b.dataset.c) F.fw.color = b.dataset.c;
    if (b.dataset.auto) { autoShow(); return; }
    if (b.dataset.x) { closeFw(); M.sfx.click(); return; }
    M.sfx.pop();
    renderFw();
    M.save();
  });
  $('#fwText').value = F.fw.text || '';
  $('#fwText').addEventListener('input', (e) => { F.fw.text = e.target.value.slice(0, 8); M.save(); });
  $('#fwText').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.target.blur(); });
  $('#news').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; close('#news'); if (b.dataset.go) M.goFromMap(b.dataset.go); });
  const ct = $('#catch');
  const mv = (e) => { if (game) game.tx = clamp(e.clientX, 50, innerWidth - 50); };
  ct.addEventListener('pointerdown', mv);
  ct.addEventListener('pointermove', mv);
  ct.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.again) { endCatch(true); startCatch(); } else if (b.dataset.x) { endCatch(true); M.sfx.click(); } });
}
