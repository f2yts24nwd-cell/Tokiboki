// Fest-Welten: Weihnachtsdorf, Silvester-Party und Luxus-Boutique.
import * as W0 from './world.js';
import { R, C, E, P, G, T, VOL, VOLH, SH, GRAIN, GLASS, svgWrap, svgWrap0, shadeHex, plant, FLOOR, H } from './world.js';
import { charSVG, glyph, festYear } from './art.js';

export { H, GLOBAL_DEFS } from './world.js';
const YEAR = festYear();
const RB = ['#ff595e', '#ffca3a', '#4be37a', '#39a9ff', '#ff6fb5'];
const grad = (id, stops, dir = '0 0 0 1') => { const [x1, y1, x2, y2] = dir.split(' '); return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`; };
const rgrad = (id, stops, extra = '') => `<radialGradient id="${id}" ${extra}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
const TIP = (x, y, t, c = '#fff', s = 17) => T(x, y, s, c, '👆 ' + t, 'class="djtip"');
const put = (k, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" overflow="visible">${glyph(k).replace(/width="100%" height="100%"/, `width="${s}" height="${s}"`)}</svg>`;

/** Lichterkette: zeichnet Kabel + Birnen und meldet die Birnen an die Effekt-Engine (echtes Leuchten). */
function chain(bulbs, pts, n, opt = {}) {
  let s = P(`M${pts[0].join(' ')} Q${pts[1].join(' ')} ${pts[2].join(' ')}`, 'none', 'stroke="#2b3a34" stroke-width="2.500"');
  const [a, b, c] = pts;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    const x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1];
    const col = opt.c || RB[i % RB.length];
    s += R(x - 2, y, 4, 6, '#2b3a34') + E(x, y + 10, 4.5, 6.5, col);
    bulbs.push({ x: x + (opt.dx || 0), y: y + 10 + (opt.dy || 0), c: col, p: i * 1.3, i, s: opt.s || 17, mode: opt.mode, on: opt.on });
  }
  return s;
}

// ======================= WEIHNACHTSDORF =======================
const XW = 4120;
const XB = []; // Lichter
const ICE = { x1: 1790, x2: 2450 };

function pine(x, y, s, c1 = '#1f6b52', c2 = '#2f8f6a', snow = '#f4faff') {
  let t = '';
  for (let i = 0; i < 4; i++) {
    const w = 34 + i * 24, yy = -190 + i * 44;
    t += P(`M0 ${yy - 34} L${w} ${yy + 34} Q${w * 0.5} ${yy + 24} 0 ${yy + 34} Q${-w * 0.5} ${yy + 24} ${-w} ${yy + 34}Z`, i % 2 ? c1 : c2) +
      P(`M0 ${yy - 34} L${w * 0.66} ${yy + 11} Q${w * 0.44} ${yy + 22} ${w * 0.3} ${yy + 6} Q${w * 0.1} ${yy + 22} ${-w * 0.08} ${yy + 6} Q${-w * 0.3} ${yy + 20} ${-w * 0.66} ${yy + 11}Z`, snow);
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">${E(0, 2, 66, 9, '#2a4a86', 'opacity=".28"')}${R(-9, -30, 18, 32, '#5b3a22', 3)}${t}</g>`;
}
const drift = (x, y, w, h, c = '#fff') => E(x, y, w, h, c) + E(x, y + h * 0.4, w * 1.04, h * 0.7, '#cfe0f7', 'opacity=".6"');
/** Schneehaube auf einer Kante */
function cap(x, y, w, h = 18) {
  let d = `M${x} ${y} Q${x} ${y - h} ${x + 16} ${y - h} L${x + w - 16} ${y - h} Q${x + w} ${y - h} ${x + w} ${y}`;
  const n = Math.max(3, Math.round(w / 34));
  for (let i = n; i > 0; i--) { const seg = w / n; d += ` q${-seg / 2} ${8 + ((i * 7) % 3) * 7} ${-seg} 0`; }
  return P(d + 'Z', '#fff') + P(`M${x + 14} ${y - h + 4} h${w - 28}`, 'none', 'stroke="#fff" stroke-width="3"') + P(`M${x + 4} ${y - 2} h${w - 8}`, 'none', 'stroke="#bcd3f0" stroke-width="3" opacity=".6"');
}

const xmasFar = [
  { k: 0.94, svg: svgWrap(XW, `<defs>${grad('xm-sky', [[0, '#070b2c'], [0.4, '#1b2466'], [0.7, '#47408f'], [0.88, '#a35f9d'], [1, '#f0a08c']])}${rgrad('xm-moon', [[0, '#fffbe6'], [0.55, '#fff3c0'], [1, '#ffe9a0']])}${rgrad('xm-halo', [[0, '#fff3c0', 0.6], [1, '#fff3c0', 0]])}${grad('xm-aur', [[0, '#8a5bff', 0], [0.5, '#3ac8ff', 0.28], [0.85, '#35ffb0', 0.4], [1, '#35ffb0', 0]])}</defs>` +
    R(0, 0, XW, H, 'url(#xm-sky)') + P('M0 300 Q300 120 620 250 T1300 210 L1300 130 Q900 40 620 130 T0 130Z', 'url(#xm-aur)') +
    Array.from({ length: 130 }, (_, i) => C((i * 137.5) % 1700, (i * 61.8) % 420, 0.8 + (i % 4) * 0.5, i % 5 ? '#fff' : '#ffe9a0', `opacity="${0.4 + (i % 5) * 0.13}"`)).join('') +
    C(930, 140, 130, 'url(#xm-halo)') + C(930, 140, 54, 'url(#xm-moon)') + C(912, 126, 9, '#efdc9a') + C(948, 156, 13, '#efdc9a') + C(944, 118, 5, '#efdc9a')), aurora: true },
  { k: 0.72, svg: svgWrap(XW, `<defs>${grad('xm-m1', [[0, '#7f86d8'], [1, '#5a5aa8']])}${grad('xm-m2', [[0, '#a9b9ee'], [1, '#7280c4']])}</defs>` +
    P('M0 560 L160 360 L300 480 L470 270 L640 470 L820 330 L980 480 L1180 260 L1400 490 L1560 370 L1720 480 L1900 300 L2160 560 V834 H0Z', 'url(#xm-m1)') +
    [[470, 270, 62], [160, 360, 46], [820, 330, 48], [1180, 260, 68], [1560, 370, 40], [1900, 300, 60]].map(([x, y, w]) => P(`M${x} ${y} L${x + w} ${y + w * 1.16} l${-w * 0.35} -10 l${-w * 0.3} 20 l${-w * 0.35} -22 l${-w * 0.35} 22 l${-w * 0.3} -20 l${-w * 0.3} 10Z`, '#e9f0ff')).join('') +
    E(400, 640, 620, 130, 'url(#xm-m2)') + E(1500, 650, 760, 140, 'url(#xm-m2)') + E(2500, 640, 700, 130, 'url(#xm-m2)')) },
  { k: 0.45, svg: svgWrap(XW, E(300, 700, 700, 150, '#c4d5f7') + E(1500, 710, 900, 170, '#b6caf2') + E(2700, 700, 800, 160, '#c4d5f7') +
    Array.from({ length: 34 }, (_, i) => pine((i * 97 + 30) % 3000, 598 + ((i * 37) % 34), 0.42 + ((i * 13) % 10) / 30, '#2a5f7a', '#36738f', '#dbe8ff')).join('') +
    // kleines Dorf mit erleuchteten Fenstern
    [[210, 560, 1], [760, 566, 1.2], [1250, 556, 1], [1820, 566, 1.15], [2300, 560, 1]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-34, 0, 68, 50, ['#8a5a6a', '#6a5a8a', '#7a6248'][i % 3])}${P('M-46 4 L0 -40 L46 4Z', '#f4f9ff')}${P('M-46 4 L0 -40 L46 4', 'none', 'stroke="#c6d9f6" stroke-width="4"')}${R(-24, 12, 15, 16, '#ffd76a', 2)}${R(9, 12, 15, 16, '#ffd76a', 2)}${R(-6, 26, 13, 24, '#4a2f3a')}${R(14, -44, 10, 22, '#7a4a4a')}${C(-16, 20, 26, 'url(#g-bulb)', 'opacity=".5"')}</g>`).join('')) },
];

function gingerHouse() {
  const x = 60;
  const icing = (d, w = 7) => P(d, 'none', `stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  const candy = (cx, cy, r, c) => C(cx, cy, r, c) + P(`M${cx - r * 0.6} ${cy + r * 0.2} q${r * 0.6} ${-r * 1.1} ${r * 1.2} 0`, 'none', 'stroke="#fff" stroke-width="3" opacity=".7"') + C(cx - r * 0.35, cy - r * 0.35, r * 0.24, '#fff', 'opacity=".9"');
  let s = SH(x + 220, 702, 250, 14) + R(x + 40, 370, 360, 330, 'url(#xm-gin)', 12) + GRAIN(x + 40, 370, 360, 330, 12) + VOLH(x + 40, 370, 360, 330, 12);
  s += R(x + 300, 180, 54, 120, '#8f4f22', 6) + [0, 1, 2, 3].map((i) => R(x + 304, 196 + i * 24, 46, 14, ['#ff6fb5', '#ffca3a', '#4be37a', '#39a9ff'][i], 5)).join('') + cap(x + 294, 184, 66, 16);
  s += P(`M${x - 10} 392 L${x + 220} 176 L${x + 450} 392 L${x + 424} 416 L${x + 220} 226 L${x + 16} 416Z`, '#7a3f18') + P(`M${x + 16} 404 L${x + 220} 212 L${x + 424} 404Z`, '#b0672f') + P(`M${x + 16} 404 L${x + 220} 212 L${x + 424} 404Z`, 'url(#g-vol)');
  s += P(`M${x - 22} 396 L${x + 220} 164 L${x + 462} 396 q-10 26 -24 4 q-8 22 -24 -6 q-10 14 -22 -14 L${x + 220} 208 L${x + 48} 380 q-10 28 -22 14 q-14 26 -24 6 q-14 22 -24 -4Z`, '#fff') + P(`M${x - 8} 392 L${x + 220} 176 L${x + 448} 392`, 'none', 'stroke="#cfe0f7" stroke-width="4"');
  [[110, 326], [160, 278], [280, 278], [330, 326]].forEach(([a, b], i) => (s += candy(x + a, b + 34, 15, RB[i])));
  s += candy(x + 220, 306, 34, '#ff5fa8') + `<path d="M${x + 220} 306 m-24 0 a24 24 0 1 1 24 24 a16 16 0 1 1 -14 -20 a10 10 0 1 1 10 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  // Tür & Fenster
  s += P(`M${x + 170} 700 V560 Q${x + 170} 504 ${x + 220} 504 Q${x + 270} 504 ${x + 270} 560 V700Z`, '#6b3411') + P(`M${x + 180} 700 V562 Q${x + 180} 514 ${x + 220} 514 Q${x + 260} 514 ${x + 260} 562 V700Z`, '#d9485f') + VOLH(x + 180, 560, 80, 140) + candy(x + 220, 556, 17, '#ffca3a') + C(x + 248, 622, 6, '#ffe08a') + icing(`M${x + 170} 700 V560 Q${x + 170} 504 ${x + 220} 504 Q${x + 270} 504 ${x + 270} 560 V700`, 8);
  for (const wx of [72, 300]) s += R(x + wx, 520, 76, 82, '#ffe08a', 10) + R(x + wx, 520, 76, 82, 'url(#g-bulb)', 10) + icing(`M${x + wx} 520 h76 v82 h-76z M${x + wx + 38} 520 v82 M${x + wx} 561 h76`, 7) + R(x + wx - 8, 606, 92, 14, '#ff6fb5', 7) + cap(x + wx - 6, 520, 88, 13);
  s += icing(`M${x + 48} 440 q12 -14 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0`, 6);
  [62, 110, 330, 378].forEach((a, i) => (s += candy(x + a, 476, 12, RB[(i + 2) % 5])));
  // Zuckerstangen-Säulen
  for (const px of [36, 404]) s += R(x + px - 11, 400, 24, 300, '#fff', 12) + `<g clip-path="url(#xm-cc${px})">${Array.from({ length: 12 }, (_, i) => P(`M${x + px - 14} ${404 + i * 28} l30 -16 v13 l-30 16z`, '#e02435')).join('')}</g><clipPath id="xm-cc${px}">${R(x + px - 11, 400, 24, 300, '#fff', 12)}</clipPath>` + VOLH(x + px - 11, 400, 24, 300, 12);
  return s;
}

function xmasBG() {
  let s = `<defs>${grad('xm-snow', [[0, '#f2f8ff'], [0.35, '#cfe0fa'], [1, '#8fa9de']])}${grad('xm-gin', [[0, '#c98142'], [1, '#a35f28']])}${grad('xm-ice', [[0, '#dff6ff'], [0.4, '#9adcf5'], [1, '#5fa8dc']])}${grad('xm-log', [[0, '#b87a45'], [0.5, '#96592c'], [1, '#6d3c19']])}
    ${rgrad('xm-warm', [[0, '#ffcf7a', 0.75], [1, '#ffcf7a', 0]])}
    <pattern id="xm-logs" width="300" height="46" patternUnits="userSpaceOnUse"><rect width="300" height="46" fill="url(#xm-log)"/><path d="M10 14 q60 -6 130 0 t150 2 M30 30 q80 6 160 0 t100 -2" stroke="#4a2810" stroke-width="2" fill="none" opacity=".35"/><rect y="43" width="300" height="3" fill="#3a1e0a" opacity=".6"/></pattern></defs>`;
  // Schneelandschaft
  s += drift(300, 706, 520, 66, '#e6effe') + drift(1250, 700, 700, 74, '#e6effe') + drift(2500, 706, 760, 70, '#e6effe');
  s += pine(560, 690, 1.35) + pine(1010, 676, 0.95) + pine(1735, 684, 1.2) + pine(2560, 676, 1.1) + pine(2470, 690, 0.8) + pine(3050, 684, 1.3);
  s += R(0, 690, XW, H - 690, 'url(#xm-snow)') + P(`M0 696 ${Array.from({ length: 21 }, (_, i) => `q50 ${-8 - (i % 3) * 5} 100 0 t100 0`).join(' ')} V720 H0Z`, '#fff');
  for (let i = 0; i < 90; i++) s += E((i * 173) % XW, 726 + ((i * 41) % 90), 16 + (i % 4) * 8, 3, i % 2 ? '#fff' : '#8fb0e4', 'opacity=".45"');
  for (let i = 0; i < 26; i++) { const fx = 480 + i * 46; s += E(fx, 742 + (i % 2) * 12, 9, 4, '#7f9fd8', 'opacity=".5"'); }
  s += gingerHouse();
  s += chain(XB, [[40, 330], [160, 300], [280, 175]], 9) + chain(XB, [[280, 175], [400, 300], [524, 330]], 9);
  // Bogen „Weihnachtsdorf“
  s += chain(XB, [[524, 330], [660, 420], [800, 300]], 10) + chain(XB, [[800, 300], [940, 400], [1090, 250]], 10);
  s += R(794, 296, 12, 90, '#4a3528', 4) + cap(784, 298, 32, 14);
  // Eisbahn
  s += R(2114, 356, 12, 340, '#4a3528', 4);
  const w = ICE.x2 - ICE.x1;
  s += E(ICE.x1 + w / 2, 742, w / 2 + 42, 62, '#fff') + E(ICE.x1 + w / 2, 746, w / 2 + 42, 60, '#9fb8e4', 'opacity=".5"') + E(ICE.x1 + w / 2, 742, w / 2 + 16, 48, 'url(#xm-ice)') + `<g opacity=".75">${P(`M${ICE.x1 + 60} 730 q120 -20 240 6 M${ICE.x1 + 200} 762 q140 14 300 -10 M${ICE.x1 + 380} 722 q90 14 190 4 M${ICE.x1 + 90} 752 q60 12 130 4`, 'none', 'stroke="#fff" stroke-width="3" stroke-linecap="round"')}</g>`;
  s += P(`M${ICE.x1 + 80} 712 L${ICE.x1 + 190} 712 L${ICE.x1 + 110} 780 L${ICE.x1 + 20} 762Z`, '#fff', 'opacity=".3"') + P(`M${ICE.x1 + 420} 708 L${ICE.x1 + 470} 708 L${ICE.x1 + 410} 786 L${ICE.x1 + 350} 788Z`, '#fff', 'opacity=".3"');
  for (let i = 0; i <= 11; i++) s += R(ICE.x1 - 14 + i * (w + 14) / 11, 612, 12, 82, '#e02435', 5) + VOLH(ICE.x1 - 14 + i * (w + 14) / 11, 612, 12, 82, 5) + C(ICE.x1 - 8 + i * (w + 14) / 11, 610, 9, '#fff');
  s += R(ICE.x1 - 20, 632, w + 40, 9, '#fff', 4) + R(ICE.x1 - 20, 662, w + 40, 9, '#fff', 4);
  s += G(ICE.x1 + w / 2, 520, R(-140, 0, 280, 58, '#1d3f8f', 16) + R(-140, 0, 280, 58, 'none', 16, 'stroke="#ffd76a" stroke-width="5"') + T(0, 40, 32, '#fff', '⛸️ EISBAHN') + R(-110, 58, 10, 50, '#4a3528') + R(100, 58, 10, 50, '#4a3528')) + cap(ICE.x1 + w / 2 - 144, 522, 288, 15);
  s += chain(XB, [[1690, 330], [1900, 470], [2120, 360]], 13) + chain(XB, [[2120, 360], [2330, 470], [2520, 330]], 13) + cap(2104, 358, 32, 14);
  // ---------- Weihnachtsstube (Blockhaus, aufgeschnitten) ----------
  const x = 3210, ww = 860;
  s += SH(x + ww / 2, 702, ww * 0.56, 14) + R(x, 230, ww, 470, 'url(#xm-logs)') + R(x, 230, ww, 470, 'url(#g-wall)') + C(x + 230, 560, 330, 'url(#xm-warm)');
  s += R(x, 690, ww, 144, '#8f5a30') + R(x, 690, ww, 144, 'url(#p-planks)') + R(x, 690, ww, 144, 'url(#g-floor)');
  for (const px of [x - 22, x + ww - 14]) s += R(px, 220, 38, 482, '#6d3c19', 8) + VOLH(px, 220, 38, 482, 8) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => C(px + 19, 246 + i * 46, 18, '#d9a066') + C(px + 19, 246 + i * 46, 11, 'none', 'stroke="#96592c" stroke-width="2.500"')).join('');
  s += P(`M${x - 80} 252 L${x + ww / 2} 60 L${x + ww + 80} 252 Z`, '#5a3216') + P(`M${x - 40} 240 L${x + ww / 2} 84 L${x + ww + 40} 240 Z`, '#8a5128') + P(`M${x - 100} 262 Q${x - 96} 226 ${x - 60} 214 L${x + ww / 2 - 40} 48 Q${x + ww / 2} 22 ${x + ww / 2 + 40} 48 L${x + ww + 60} 214 Q${x + ww + 96} 226 ${x + ww + 100} 262 q-20 24 -44 2 q-20 26 -46 -8 L${x + ww / 2} 96 L${x + 90 - 80} 256 q-26 34 -46 8 q-24 22 -44 -2Z`, '#fff') + P(`M${x - 84} 250 L${x + ww / 2} 62 L${x + ww + 84} 250`, 'none', 'stroke="#cfe0f7" stroke-width="5" opacity=".8"');
  s += C(x + ww / 2, 172, 34, '#ffe08a') + C(x + ww / 2, 172, 34, 'none', 'stroke="#fff" stroke-width="8"') + R(x + ww / 2 - 3, 140, 6, 64, '#fff') + R(x + ww / 2 - 32, 169, 64, 6, '#fff');
  s += chain(XB, [[x + 10, 268], [x + 220, 330], [x + 430, 268]], 14, { c: '#ffd76a' }) + chain(XB, [[x + 430, 268], [x + 640, 330], [x + ww - 16, 268]], 14, { c: '#ffd76a' });
  // Fenster mit Schneeblick
  s += G(x + 640, 350, R(-10, -10, 170, 150, '#fff', 12) + R(0, 0, 150, 130, '#26347c', 6) + P('M0 130 V108 Q46 84 96 104 T150 112 V130Z', '#dbe8ff') + pine(108, 122, 0.4) + C(110, 30, 13, '#fff3c0') + [[20, 24], [50, 50], [78, 20], [30, 78], [66, 84]].map(([a, b]) => C(a, b, 3, '#fff')).join('') + GLASS(0, 0, 150, 130, 6) + R(72, 0, 6, 130, '#fff') + R(0, 62, 150, 6, '#fff') + P('M-20 -20 h52 q-6 96 -44 160 h-8z M170 -20 h-52 q6 96 44 160 h8z', '#e02435') + P('M-20 -20 h52 q-6 96 -44 160 h-8z M170 -20 h-52 q6 96 44 160 h8z', 'url(#g-folds)') + R(-28, -28, 206, 12, '#ffd76a', 6));
  // Sessel & Teppich
  s += E(x + 520, 770, 250, 30, '#b81d3a') + E(x + 520, 770, 226, 23, '#e8485f') + E(x + 520, 770, 170, 15, 'none', 'stroke="#fff" stroke-width="4" stroke-dasharray="12 9"');
  s += SH(x + 640, 702, 110, 9) + G(x + 550, 480, R(0, 0, 180, 190, '#1f7a55', 44) + VOL(0, 0, 180, 190, 44) + [50, 90, 130].map((a) => C(a, 50, 4, '#115038') + C(a, 90, 4, '#115038')).join('') + R(20, 120, 140, 50, '#2f9f73', 18) + VOL(20, 120, 140, 50, 18) + R(-14, 82, 46, 124, '#1b6a4a', 22) + R(148, 82, 46, 124, '#1b6a4a', 22) + VOLH(-14, 82, 46, 124, 22) + VOLH(148, 82, 46, 124, 22) + R(6, 200, 14, 20, '#5a3216', 4) + R(160, 200, 14, 20, '#5a3216', 4) + P('M150 8 q30 6 40 20 l4 70 q-16 8 -34 2 z', '#e02435') + P('M152 34 l40 6 M156 62 l38 2', 'none', 'stroke="#fff" stroke-width="5"'));
  return svgWrap(XW, s);
}

// Der große Baum
const TREE = { cx: 1390, top: 78, bot: 636, hw: 268 };
export const onTree = (x, y) => y > TREE.top + 50 && y < TREE.bot + 6 && Math.abs(x - TREE.cx) < 20 + (TREE.hw - 26) * ((y - TREE.top) / (TREE.bot - TREE.top));
function treeSVG() {
  const w = 600, h = 640, cx = 300;
  let s = E(cx, 636, 210, 14, 'url(#g-sh)') + R(cx - 28, 560, 56, 70, '#5b3a22', 8) + VOLH(cx - 28, 560, 56, 70, 8) + P(`M${cx - 74} 590 h148 l-16 50 h-116z`, '#c81d3e') + P(`M${cx - 74} 590 h148 l-16 50 h-116z`, 'url(#g-volh)') + R(cx - 82, 582, 164, 16, '#ffd76a', 8);
  const lay = 7;
  for (let i = lay - 1; i >= 0; i--) {
    const y = 40 + i * 74, ww = 84 + i * 31;
    let d = `M${cx} ${y - 34} L${cx + ww} ${y + 104}`;
    const n = 7 + i;
    for (let j = n; j > 0; j--) d += ` q${-ww / n} ${20 + (j % 2) * 9} ${(-2 * ww) / n} 0`;
    s += P(d + 'Z', i % 2 ? '#17734a' : '#1d8656') + P(d + 'Z', 'url(#xt-sh)');
    for (let j = 0; j < 9 + i * 3; j++) { const t = ((j * 0.618) % 1), yy = y + 14 + t * 84, hw = ww * (t * 0.86 + 0.1); const xx = cx + Math.sin(j * 2.4 + i) * hw * 0.9; s += P(`M${xx.toFixed(0)} ${yy.toFixed(0)} l-11 17 M${xx.toFixed(0)} ${yy.toFixed(0)} l1 19 M${xx.toFixed(0)} ${yy.toFixed(0)} l12 16`, 'none', `stroke="${j % 2 ? '#35b27a' : '#0f5836'}" stroke-width="3" stroke-linecap="round" opacity=".65"`); }
    // Girlande
    s += P(`M${cx - ww * 0.72} ${y + 66} Q${cx} ${y + 128} ${cx + ww * 0.72} ${y + 62}`, 'none', 'stroke="#ffd76a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 8"') + P(`M${cx - ww * 0.92} ${y + 95} q14 -20 34 -24 M${cx + ww * 0.92} ${y + 95} q-14 -20 -34 -24`, 'none', 'stroke="#fff" stroke-width="11" stroke-linecap="round"');
  }
  return svgWrap0(w, h, `<defs>${grad('xt-sh', [[0, '#fff', 0.16], [0.45, '#fff', 0], [1, '#001a10', 0.42]])}</defs>` + s + `<g class="tstar"><g class="tstarg">${C(cx, 0, 74, 'url(#g-bulb)')}</g>${P(`M${cx} -46 l13 31 l34 3 l-26 22 l8 33 l-29 -18 l-29 18 l8 -33 l-26 -22 l34 -3z`, '#ffc42e', 'stroke="#fff3b0" stroke-width="4" stroke-linejoin="round"')}${P(`M${cx} -46 l13 31 l-13 21z M${cx + 47} -12 l-26 22 l-21 -4z M${cx + 29} 43 l-29 -18 v-19z M${cx - 29} 43 l8 -33 l21 -4z M${cx - 47} -12 l34 -3 l13 21z`, '#fff3b0', 'opacity=".8"')}</g>`);
}
for (let i = 0; i < 78; i++) {
  const t = 0.07 + 0.93 * Math.sqrt((i * 0.754878 + 0.3) % 1), y = TREE.top + 40 + t * 510, hw = 14 + t * 206;
  XB.push({ x: TREE.cx + (((i * 0.56984) % 1) * 2 - 1) * hw, y, c: RB[i % 5], p: i * 1.7, i, s: 21, tree: true });
}

const flakes = (list, c = '#fff') => list.map(([x, y, r]) => [0, 60, 120].map((a) => `<path d="M${x - r} ${y} h${2 * r}" stroke="${c}" stroke-width="3" stroke-linecap="round" transform="rotate(${a} ${x} ${y})"/>`).join('')).join('');
function reindeer(x, y, red) {
  return `<g transform="translate(${x} ${y})"><g class="deer">${R(10, 46, 8, 48, '#7a4a26', 4)}${R(26, 46, 8, 48, '#8a5630', 4)}${R(58, 46, 8, 48, '#7a4a26', 4)}${R(74, 46, 8, 48, '#8a5630', 4)}${[10, 26, 58, 74].map((a) => R(a - 1, 86, 10, 9, '#3a2414', 3)).join('')}
    ${E(46, 38, 46, 24, '#a86f42')}${E(46, 46, 36, 13, '#d9ab7c')}${P('M88 28 q10 -6 12 4 q-4 8 -12 4z', '#fff')}${P('M16 36 Q-4 20 -8 -8 L14 -12 Q22 10 34 24Z', '#a86f42')}${E(-12, -18, 23, 16, '#a86f42')}${E(-27, -12, 12, 10, '#c99464')}${C(-37, -14, red ? 9 : 6, red ? '#ff2d3f' : '#3a2414')}${red ? C(-40, -17, 3, '#fff') : ''}${C(-14, -23, 4, '#22150c')}${C(-15, -24.5, 1.4, '#fff')}
    ${P('M4 -28 q14 -8 16 2 q-8 8 -18 6z', '#8a5630')}${P('M-6 -32 q-4 -22 -20 -30 M-12 -46 q-10 2 -16 -2 M0 -32 q8 -22 24 -28 M8 -46 q8 4 16 0', 'none', 'stroke="#6b4322" stroke-width="5" stroke-linecap="round"')}
    ${P('M0 14 Q14 26 30 14', 'none', 'stroke="#e02435" stroke-width="8"')}${[6, 15, 24].map((a) => C(a, 20, 4, '#ffd76a')).join('')}${P('M34 16 v44', 'none', 'stroke="#e02435" stroke-width="7"')}</g></g>`;
}
function stocking(x, y, c, t) { return G(x, y, P('M0 0 h34 v42 q0 10 12 16 q16 8 8 20 q-8 12 -30 4 q-24 -8 -24 -30z', c) + VOLH(0, 0, 34, 60) + R(-5, -4, 44, 18, '#fff', 8) + T(17, 42, 20, '#fff', t)); }

const xmasProps = [
  { id: 'xm:haus', kind: 'fest', act: 'knabber', x: 90, y: 440, w: 400, h: 260, svg: svgWrap0(400, 260, R(0, 0, 400, 260, 'transparent') + G(190, 28, R(-116, -23, 232, 36, '#fff', 18) + T(0, 2, 17, '#a8642c', '👆 KNUSPER, KNUSPER!'))) },
  { id: 'xm:kakao', kind: 'spawn', x: 590, y: 380, w: 300, h: 320, spawn: [':punsch', '☕', '🧇', ':lebkuchen', '🍪', ':zuckerstange'], sound: 'ding', from: [740, 560],
    svg: svgWrap0(300, 320, E(150, 318, 156, 10, 'url(#g-sh)') + R(22, 60, 14, 250, '#7a4a26', 4) + R(264, 60, 14, 250, '#7a4a26', 4) + R(30, 90, 240, 110, '#5a2f16') + C(150, 140, 120, 'url(#xm-warm)') +
      R(60, 108, 180, 8, '#8d5524', 3) + put(':lebkuchen', 70, 70, 40) + put(':zuckerstange', 118, 70, 40) + put(':lebkuchen', 160, 70, 40) + put('☕', 0, 0, 1) + `<text x="205" y="106" font-size="34">🧇</text>` +
      R(14, 200, 272, 112, '#b8332f', 8) + GRAIN(14, 200, 272, 112, 8) + VOL(14, 200, 272, 112, 8) + [40, 88, 136, 184, 232].map((a) => R(a, 206, 3, 104, '#7c1b1b', 0, 'opacity=".5"')).join('') + R(4, 192, 292, 16, '#e9b27a', 6) + R(4, 192, 292, 5, '#ffdcb0', 3) +
      P('M-8 66 L30 6 H270 L308 66Z', '#e02435') + [0, 1, 2, 3, 4].map((i) => P(`M${22 + i * 58} 66 L${52 + i * 44} 6 h22 L${50 + i * 58} 66Z`, '#fff')).join('') + P('M-8 66 L30 6 H270 L308 66Z', 'url(#g-vol)') + cap(20, 14, 260, 22) +
      R(62, 226, 176, 46, '#fff7e6', 12) + T(150, 258, 28, '#a8241f', 'KAKAO ☕') + TIP(150, 298, 'TIPP MICH', '#ffe9c4', 15)) },
  { id: 'xm:schneemann', kind: 'fest', act: 'schneemann', x: 930, y: 430, w: 180, h: 270,
    svg: svgWrap0(180, 270, E(90, 268, 90, 10, 'url(#g-sh)') +
      `<g class="pg pg0">${E(90, 252, 84, 26, '#fff')}${E(70, 240, 44, 24, '#fff')}${E(110, 262, 66, 12, '#c6d9f4')}${G(90, 182, R(-84, -24, 168, 36, '#fff', 18) + T(0, 2, 18, '#1d5fb8', '👆 BAU MICH!'))}</g>
      <g class="smdance"><g class="sm sm1">${C(90, 208, 62, '#dbe9fb')}${C(86, 203, 58, '#fff')}</g><g class="sm sm2">${C(90, 126, 47, '#dbe9fb')}${C(87, 122, 44, '#fff')}</g><g class="sm sm3">${C(90, 60, 37, '#dbe9fb')}${C(88, 57, 34, '#fff')}</g>
      <g class="sm sm4">${C(77, 52, 5, '#22252e')}${C(103, 52, 5, '#22252e')}${C(75.500, 50, 1.6, '#fff')}${C(101.500, 50, 1.6, '#fff')}${P('M88 60 L44 68 L88 71Z', '#ff8a1f')}${P('M74 76 q16 13 32 0', 'none', 'stroke="#22252e" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"')}${C(64, 64, 6, '#ffb4c4', 'opacity=".8"')}${C(114, 64, 6, '#ffb4c4', 'opacity=".8"')}${[114, 134, 182, 206].map((y) => C(90, y, 6, '#22252e') + C(88, y - 2, 2, '#fff')).join('')}</g>
      <g class="sm sm5">${P('M46 112 L4 82 M18 92 l-14 6 M14 90 l-2 -16 M134 112 L176 78 M162 90 l14 6 M166 86 l0 -16', 'none', 'stroke="#6b4322" stroke-width="7" stroke-linecap="round"')}${P('M54 86 Q90 112 126 86 L128 100 Q90 126 54 100Z', '#e02435')}${P('M112 100 l18 -4 l10 48 l-20 4z', '#c21a2c')}${P('M116 116 l18 -4 M120 132 l18 -4', 'none', 'stroke="#fff" stroke-width="5"')}${R(50, 20, 80, 11, '#22252e', 5)}${R(62, -28, 56, 52, '#2f3340', 5)}${R(62, 6, 56, 11, '#e02435')}${VOLH(62, -28, 56, 52, 5)}</g></g>`) },
  { id: 'xm:baum', kind: 'fest', act: 'baum', init: true, x: TREE.cx - 300, y: 62, w: 600, h: 640, svg: treeSVG() },
  { id: 'xm:kiste', kind: 'fest', act: 'schmuck', x: 1610, y: 584, w: 140, h: 116,
    svg: svgWrap0(140, 116, E(70, 114, 76, 8, 'url(#g-sh)') + put(':kugelr', 14, 2, 44) + put(':kugelg', 50, -8, 44) + put(':kugelb', 84, 4, 42) + R(6, 36, 128, 78, '#2f8f5b', 8) + VOL(6, 36, 128, 78, 8) + R(0, 30, 140, 16, '#3fae72', 6) + R(60, 30, 20, 84, '#ffd76a') + T(70, 82, 15, '#fff', 'SCHMUCK', 'stroke="#1b5c39" stroke-width="4" paint-order="stroke"') + TIP(70, 102, 'TIPP', '#fff', 13)) },
  { id: 'xm:schlitten', kind: 'fest', act: 'schlitten', x: 2580, y: 430, w: 470, h: 270,
    svg: svgWrap0(470, 270, `<g class="slin">${E(300, 266, 190, 9, 'url(#g-sh)')}${P('M96 170 Q190 150 266 188', 'none', 'stroke="#ffd76a" stroke-width="5"')}${P('M206 180 Q250 156 280 190', 'none', 'stroke="#ffd76a" stroke-width="5"')}${reindeer(130, 168, false)}${reindeer(42, 166, true)}
      ${P('M246 222 Q250 252 290 252 H440 Q466 252 462 226', 'none', 'stroke="#ffd76a" stroke-width="10" stroke-linecap="round"')}${R(300, 226, 9, 26, '#ffd76a')}${R(420, 226, 9, 26, '#ffd76a')}
      ${E(424, 104, 42, 52, '#8a5630')}${E(424, 104, 42, 52, 'url(#g-volh)')}${P('M398 66 q26 -20 52 0 l-8 14 h-36z', '#a86f42')}${put('🎁', 0, 0, 1)}<text x="392" y="72" font-size="40">🎁</text><text x="426" y="62" font-size="36">🧸</text>
      ${P('M252 120 Q262 226 300 228 H440 Q470 226 470 130 Q466 96 442 104 Q430 170 390 172 H318 Q286 168 278 116 Q262 96 252 120Z', '#d81e33')}${P('M252 120 Q262 226 300 228 H440 Q470 226 470 130 Q466 96 442 104 Q430 170 390 172 H318 Q286 168 278 116 Q262 96 252 120Z', 'url(#g-vol)')}${P('M252 120 Q262 226 300 228 H440 Q470 226 470 130', 'none', 'stroke="#ffd76a" stroke-width="6"')}${P('M300 204 q20 -20 40 0 t40 0 t40 0', 'none', 'stroke="#ffe08a" stroke-width="5"')}</g>`) },
  { id: 'xm:schild', kind: 'fest', act: 'fangen', x: 3056, y: 470, w: 130, h: 230,
    svg: svgWrap0(130, 230, R(58, 70, 14, 160, '#5b3a22', 4) + E(65, 228, 44, 7, 'url(#g-sh)') + R(0, 10, 130, 104, '#2a58c4', 16) + VOL(0, 10, 130, 104, 16) + R(5, 15, 120, 94, 'none', 12, 'stroke="#ffd76a" stroke-width="4"') + `<text x="65" y="60" font-size="40" text-anchor="middle">🎁</text>` + T(65, 82, 16, '#fff', 'GESCHENKE') + T(65, 100, 16, '#ffd76a', 'FANGEN!') + cap(-4, 14, 138, 16) + TIP(65, 138, 'SPIELEN', '#2a4a86', 15)) },
  { id: 'xm:kamin', kind: 'fest', act: 'kamin', init: true, x: 3280, y: 420, w: 330, h: 280,
    svg: svgWrap0(330, 280, R(20, 30, 290, 250, '#9c4a3a', 6) + Array.from({ length: 9 }, (_, r) => Array.from({ length: 7 }, (_, c) => R(24 + c * 42 - (r % 2) * 18, 44 + r * 26, 38, 22, ['#b55a46', '#a84f3e', '#c06a54'][(r + c) % 3], 3)).join('')).join('') + R(70, 110, 190, 170, '#1c0f0c', 12) +
      `<g class="ovenglow">${C(165, 220, 170, 'url(#xm-warm)')}</g><g transform="translate(165 252)">${`<g class="flame">${P('M0 0 Q-62 -30 -34 -86 Q-26 -56 -10 -66 Q-18 -106 12 -130 Q8 -92 32 -74 Q64 -40 0 0Z', '#ff7a1f')}</g><g class="flame" style="animation-delay:-.07s">${P('M0 0 Q-38 -22 -18 -56 Q-8 -36 2 -46 Q0 -72 14 -84 Q12 -56 26 -42 Q38 -18 0 0Z', '#ffc42e')}</g><g class="flame">${P('M2 0 Q-14 -14 0 -40 Q22 -16 2 0Z', '#fff6c8')}</g>`}${`<g transform="rotate(8)">${R(-62, -8, 124, 20, '#6b3f1d', 10)}${C(62, 2, 10, '#d9a066')}</g><g transform="rotate(-9)">${R(-62, -6, 124, 20, '#80502a', 10)}${C(-62, 4, 10, '#d9a066')}</g>`}</g>` +
      R(66, 262, 198, 18, '#5a5f66', 4) + R(0, 8, 330, 26, '#7a4a26', 8) + GRAIN(0, 8, 330, 26, 8) + R(0, 8, 330, 7, '#b87a45', 4) + P('M4 8 q20 22 40 4 q20 20 40 2 q20 20 40 0 q20 22 41 2 q20 20 41 0 q20 20 40 0 q20 20 41 2 q18 14 39 -8 v-8 h-322z', '#1f7a4a')) },
  { id: 'xm:socken', kind: 'fest', act: 'socken', x: 3300, y: 446, w: 290, h: 90, svg: svgWrap0(290, 90, stocking(14, 8, '#e02435', '★') + stocking(116, 8, '#1f8f5a', '♥') + stocking(216, 8, '#2a6fd0', '❄')) },
  { id: 'xm:advent', kind: 'fest', act: 'advent', x: 3650, y: 330, w: 170, h: 150,
    svg: svgWrap0(170, 150, R(4, 6, 170, 150, '#000', 10, 'opacity=".2"') + P('M-8 34 L85 -14 L178 34Z', '#fff') + R(0, 28, 170, 122, '#c21a38', 8) + VOL(0, 28, 170, 122, 8) + Array.from({ length: 24 }, (_, i) => R(8 + (i % 6) * 26, 36 + Math.floor(i / 6) * 28, 23, 24, ['#ffd76a', '#2f9f6a', '#fff', '#ff8fb0'][(i * 7) % 4], 4) + T(19.5 + (i % 6) * 26, 53 + Math.floor(i / 6) * 28, 13, '#5a1020', String(((i * 7) % 24) + 1))).join('') + T(85, 24, 15, '#c21a38', '👆 ADVENT', 'class="djtip"')) },
];
const xmasFG = [
  { x: 2832, y: 552, w: 218, h: 108, prop: 'xm:schlitten', cls: 'slfg', svg: svgWrap0(218, 108, P('M0 -2 Q10 104 48 106 H188 Q218 104 218 8 Q210 2 190 4 Q178 50 138 50 H66 Q34 46 26 -6 Q10 -26 0 -2Z', '#e8293f') + P('M0 -2 Q10 104 48 106 H188 Q218 104 218 8', 'none', 'stroke="#ffd76a" stroke-width="6"') + P('M50 82 q18 -18 36 0 t36 0 t36 0 t34 -2', 'none', 'stroke="#ffe08a" stroke-width="5" fill="none"') + flakes([[70, 66, 0]])) },
];

// ======================= SILVESTER =======================
const SW = 3300;
const SB = [];
const RIVER = { y: 474, h: 96 };
export const DANCE = { x1: 1010, x2: 1690 };
function tower(x, base, w, h, c, seed, top = 0) {
  let s = R(x, base - h, w, h + 20, c) + R(x, base - h, w * 0.28, h + 20, '#fff', 0, 'opacity=".05"') + R(x + w * 0.72, base - h, w * 0.28, h + 20, '#000', 0, 'opacity=".18"');
  const cols = Math.max(2, Math.floor(w / 17)), rows = Math.floor(h / 19);
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if ((r * 7 + k * 13 + seed * 5) % 5 < 3) s += R(x + 7 + k * ((w - 12) / cols), base - h + 10 + r * 19, 8, 10, ['#ffe08a', '#ffc46b', '#b9ecff', '#ffd76a'][(r + k * 3 + seed) % 4], 1, `opacity="${0.5 + ((r * 3 + k + seed) % 5) * 0.11}"`);
  if (top === 1) s += R(x + w / 2 - 2, base - h - 54, 4, 56, '#8a90c8') + C(x + w / 2, base - h - 54, 4, '#ff4d5e');
  if (top === 2) s += P(`M${x} ${base - h} L${x + w / 2} ${base - h - 50} L${x + w} ${base - h}Z`, c);
  if (top === 3) s += P(`M${x + 4} ${base - h} a${w / 2 - 4} ${w / 2 - 4} 0 0 1 ${w - 8} 0z`, c);
  return s;
}
const silFar = [
  { k: 0.93, svg: svgWrap(SW, `<defs>${grad('sv-sky', [[0, '#04041a'], [0.35, '#141047'], [0.62, '#43217a'], [0.82, '#a43d86'], [1, '#ff8d6e']])}${rgrad('sv-halo', [[0, '#cfd8ff', 0.5], [1, '#cfd8ff', 0]])}</defs>` + R(0, 0, SW, H, 'url(#sv-sky)') +
    Array.from({ length: 150 }, (_, i) => C((i * 137.5) % 1700, (i * 61.8) % 400, 0.7 + (i % 4) * 0.5, i % 6 ? '#fff' : '#ffd0f0', `opacity="${0.35 + (i % 5) * 0.14}"`)).join('') + C(1010, 110, 110, 'url(#sv-halo)') + C(1010, 110, 36, '#f4f4ff') + C(1024, 100, 33, '#120e42') + E(300, 420, 700, 60, '#d1559c', 'opacity=".18"') + E(1200, 440, 600, 50, '#ff9a7a', 'opacity=".18"')) },
  { k: 0.68, svg: svgWrap(SW, Array.from({ length: 26 }, (_, i) => tower(i * 74 - 20, 474, 62 + (i * 17) % 26, 110 + ((i * 67) % 130), '#2f2470', i, i % 4)).join('') +
    // Riesenrad & Fernsehturm
    G(560, 330, C(0, 0, 92, 'none', 'stroke="#ff8ad8" stroke-width="5"') + Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return P(`M0 0 L${Math.cos(a) * 92} ${Math.sin(a) * 92}`, 'none', 'stroke="#c06ad0" stroke-width="2"') + C(Math.cos(a) * 92, Math.sin(a) * 92, 7, RB[i % 5]); }).join('') + P('M-44 146 L0 0 L44 146', 'none', 'stroke="#8a5bd0" stroke-width="7"')) +
    G(1220, 474, P('M-14 0 L-5 -270 H5 L14 0Z', '#6a5ac0') + C(0, -262, 27, '#8f80e8') + R(-27, -268, 54, 9, '#ffe08a', 4) + R(-2.5, -380, 5, 100, '#cfc8ff') + C(0, -382, 5, '#ff4d5e'))) },
  { k: 0.42, svg: svgWrap(SW, `<defs>${grad('sv-riv', [[0, '#6a3a92'], [0.3, '#2d2072'], [1, '#0d0c34']])}</defs>` + Array.from({ length: 24 }, (_, i) => (i % 5 === 3 ? '' : tower(i * 116 + ((i * 31) % 30), 476, 74 + ((i * 23) % 34), 60 + ((i * 53) % 110), '#1b1552', i + 9, (i + 2) % 4))).join('') +
    R(0, 474, SW, 360, 'url(#sv-riv)') + Array.from({ length: 90 }, (_, i) => R((i * 83) % SW, 482 + ((i * 29) % 86), 26 + (i % 5) * 14, 3, ['#ffd76a', '#ff8ad8', '#9fe6ff', '#ffb27a'][i % 4], 2, `opacity="${0.16 + (i % 4) * 0.09}"`)).join('') +
    // Brücke mit Lichtern
    P('M1150 520 Q1330 440 1510 520 Q1690 440 1870 520', 'none', 'stroke="#4a3a9a" stroke-width="9"') + R(1120, 518, 780, 12, '#4a3a9a', 3) + [1150, 1510, 1870].map((x) => R(x - 7, 440, 14, 110, '#4a3a9a', 3) + C(x, 438, 6, '#ffd76a')).join('') + Array.from({ length: 26 }, (_, i) => C(1130 + i * 30, 514, 3, '#ffe9a0')).join('')) },
];
function silBG() {
  let s = `<defs>${grad('sv-floor', [[0, '#5a4a9c'], [0.2, '#3a2f78'], [1, '#1a1446']])}${grad('sv-gold', [[0, '#fff3b0'], [0.45, '#f0b93a'], [1, '#a8741a']])}${rgrad('sv-warm', [[0, '#ffb86a', 0.7], [1, '#ffb86a', 0]])}
    <pattern id="sv-deck" width="150" height="44" patternUnits="userSpaceOnUse"><path d="M0 43 h150 M36 0 v44 M110 22 v22" stroke="#0d0930" stroke-width="2.500" opacity=".5"/><path d="M0 2 h150" stroke="#fff" stroke-width="2" opacity=".1"/></pattern></defs>`;
  // Dachterrasse
  s += R(0, 676, SW, H - 676, 'url(#sv-floor)') + R(0, 676, SW, H - 676, 'url(#sv-deck)') + R(0, 676, SW, 8, '#8f7fe0', 0, 'opacity=".5"');
  // Glasgeländer
  s += R(0, 560, SW, 120, '#b9d4ff', 0, 'opacity=".13"') + R(0, 550, SW, 13, 'url(#sv-gold)', 6);
  for (let x = 0; x <= SW; x += 165) s += R(x - 5, 550, 10, 130, 'url(#sv-gold)', 3) + P(`M${x + 24} 672 L${x + 92} 572 h26 L${x + 50} 672Z`, '#fff', 'opacity=".08"');
  // Lichterketten über der Terrasse
  const posts = [30, 470, 930, 1770, 2230, 2690, 3270];
  posts.forEach((x) => (s += R(x - 5, 210, 10, 474, '#2a2160', 4) + R(x - 5, 210, 3, 474, '#8f7fe0', 0, 'opacity=".5"') + C(x, 208, 9, '#ffd76a')));
  posts.slice(1).forEach((x, i) => (s += chain(SB, [[posts[i], 214], [(posts[i] + x) / 2, 214 + Math.min(150, (x - posts[i]) * 0.26)], [x, 214]], Math.round((x - posts[i]) / 40), { c: '#ffd76a', s: 19 })));
  // Buffet
  s += SH(690, 704, 230, 11) + G(490, 560, R(-6, -4, 412, 18, '#fff', 6) + P('M0 12 H400 L392 140 H8Z', '#6a2fb8') + P('M0 12 H400 L392 140 H8Z', 'url(#g-folds)') + Array.from({ length: 10 }, (_, i) => P(`M${i * 40} 12 h40 q-4 34 -20 34 q-16 0 -20 -34z`, i % 2 ? '#ffd76a' : '#fff')).join('') + T(200, 112, 34, '#ffd76a', '★ BUFFET ★'));
  // Tanzfläche-Rahmen, Traverse
  const d = DANCE, dw = d.x2 - d.x1;
  s += R(d.x1 - 20, 694, dw + 40, 140, '#120c3a', 10) + R(d.x1 - 20, 694, dw + 40, 7, 'url(#sv-gold)', 3);
  s += R(d.x1 + 10, 96, 14, 590, '#5a5f8a', 3) + R(d.x2 - 24, 96, 14, 590, '#5a5f8a', 3) + R(d.x1 - 6, 88, dw + 12, 22, '#454a78', 4) + Array.from({ length: Math.floor(dw / 26) }, (_, i) => P(`M${d.x1 + i * 26} 110 l13 -22 l13 22`, 'none', 'stroke="#8a90c8" stroke-width="3"')).join('');
  for (const x of [d.x1 - 6, d.x2 - 60]) s += G(x, 452, SH(33, 250, 50, 8) + R(0, 0, 66, 248, '#15122e', 8) + VOLH(0, 0, 66, 248, 8) + [44, 116, 196].map((y, i) => C(33, y, i === 2 ? 27 : 23, '#2a2650') + C(33, y, i === 2 ? 20 : 16, '#0c0a20') + C(33, y, 6, '#ff6fb5') + C(27, y - 7, 4, '#fff', 'opacity=".4"')).join(''));
  // Lounge
  s += SH(2000, 704, 190, 12) + G(1822, 520, R(16, 0, 328, 120, '#ff5fa2', 36) + VOL(16, 0, 328, 120, 36) + [60, 100, 140, 180, 220, 260, 300].map((x) => P(`M${x} 6 v88`, 'none', 'stroke="#c22d74" stroke-width="3" opacity=".6"')).join('') + R(4, 76, 352, 66, '#ff7db8', 24) + R(12, 80, 336, 12, '#fff', 6, 'opacity=".25"') + R(-8, 36, 50, 124, '#e8468c', 24) + R(318, 36, 50, 124, '#e8468c', 24) + VOLH(-8, 36, 50, 124, 24) + VOLH(318, 36, 50, 124, 24) + R(20, 156, 12, 26, '#ffd76a', 3) + R(328, 156, 12, 26, '#ffd76a', 3) + P('M176 40 l8 17 l18 2 l-13 13 l3 18 l-16 -9 l-16 9 l3 -18 l-13 -13 l18 -2z', '#ffd76a'));
  // Tischchen fürs Orakel
  s += SH(2320, 704, 70, 8) + G(2250, 588, R(62, 10, 16, 104, 'url(#sv-gold)', 4) + E(70, 112, 42, 8, '#a8741a') + E(70, 8, 78, 12, '#c98a1a') + E(70, 4, 78, 12, '#5a2f9c'));
  return svgWrap(SW, s);
}
const num = (n, x) => `<g transform="translate(${x} 0)">${T(0, 200, 250, '#8a5a10', n, 'stroke="#8a5a10" stroke-width="34" stroke-linejoin="round" paint-order="stroke"')}${T(0, 194, 250, 'url(#sv-gold)', n, 'stroke="#fff3b0" stroke-width="22" stroke-linejoin="round" paint-order="stroke"')}${T(0, 194, 250, '#ff4d9e', n)}${T(0, 194, 250, '#fff6d0', n, 'fill-opacity="0" stroke="#fff6d0" stroke-width="7" stroke-dasharray="1 24" stroke-linecap="round" class="marq"')}</g>`;
const silProps = [
  { id: 'sv:uhr', kind: 'fest', act: 'countdown', x: 70, y: 74, w: 360, h: 626,
    svg: svgWrap0(360, 626, E(180, 622, 180, 13, 'url(#g-sh)') + P('M60 626 L78 270 H282 L300 626Z', '#3c2a86') + P('M60 626 L78 270 H282 L300 626Z', 'url(#g-volh)') + [0, 1, 2].map((i) => R(104 + i * 56, 330, 40, 110, '#1b1150', 20) + R(109 + i * 56, 336, 30, 100, '#ffd76a', 15, `opacity="${0.75 - i * 0.12}"`)).join('') +
      P('M50 270 Q180 -90 310 270Z', '#4b36a4') + P('M50 270 Q180 -90 310 270Z', 'url(#g-volh)') + P('M180 82 V26', 'none', 'stroke="#ffd76a" stroke-width="7"') + `<g class="uball">${C(180, 14, 24, 'url(#sv-gold)')}${C(172, 6, 7, '#fff')}</g>` + R(40, 262, 280, 18, 'url(#sv-gold)', 8) +
      C(180, 192, 96, 'url(#sv-gold)') + C(180, 192, 82, '#fffaf0') + Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return `<rect x="177" y="116" width="${i % 3 ? 5 : 8}" height="${i % 3 ? 11 : 17}" rx="2" fill="#3c2a86" transform="rotate(${i * 30} 180 192)"/>`; }).join('') + `<g class="uh" transform="rotate(-6 180 192)">${R(175, 142, 10, 54, '#3c2a86', 5)}</g><g class="um">${R(177, 124, 6, 70, '#e0245e', 3)}</g>${C(180, 192, 10, '#ffca3a')}` +
      R(76, 476, 208, 96, '#0d0830', 12) + R(76, 476, 208, 96, 'none', 12, 'stroke="#ffd76a" stroke-width="5"') + T(180, 516, 26, '#ff7cc8', 'COUNTDOWN') + T(180, 550, 20, '#ffe08a', '👆 STARTEN!', 'class="djtip"')) },
  { id: 'sv:brunnen', kind: 'spawn', x: 800, y: 400, w: 110, h: 160, spawn: [':sekt', ':punsch', ':berliner', '🍿', '🥨', ':sekt'], sound: 'ding', from: [840, 520],
    svg: svgWrap0(110, 160, E(55, 152, 52, 9, '#d9b2ff') + E(55, 148, 52, 9, '#fff') + R(49, 34, 12, 114, 'url(#g-metal)', 4) + [[142, 46], [100, 34], [62, 22]].map(([y, r], i) => P(`M${55 - r} ${y - 12} H${55 + r} Q${55 + r - 6} ${y} 55 ${y + 2} Q${55 - r + 6} ${y} ${55 - r} ${y - 12}Z`, '#e8f2ff') + E(55, y - 12, r, 5, '#ff8fb8') + (i ? P(`M${55 - r} ${y - 11} q-7 14 -5 30 M${55 + r} ${y - 11} q7 14 5 30`, 'none', 'stroke="#ff8fb8" stroke-width="5" stroke-linecap="round" stroke-dasharray="9 5" class="pour"') : '')).join('') + `<text x="55" y="42" font-size="30" text-anchor="middle">🍓</text>`) },
  { id: 'sv:kugel', kind: 'fest', act: 'disco', init: true, x: 1270, y: 100, w: 160, h: 220,
    svg: svgWrap0(160, 220, R(77, 0, 6, 78, '#aab') + C(80, 138, 62, '#8fa6d8') + `<clipPath id="sv-bc">${C(80, 138, 62, '#fff')}</clipPath><g clip-path="url(#sv-bc)"><g class="dball">${Array.from({ length: 9 }, (_, r) => Array.from({ length: 16 }, (_, c) => R(-40 + c * 16 + (r % 2) * 8, 76 + r * 14, 14.5, 12.5, ['#f4f9ff', '#a9c4f2', '#d3e3ff', '#ff9adf', '#8fd8ff', '#fff3b0', '#7f97cf'][(r * 5 + c * 3) % 7], 2)).join('')).join('')}</g></g>` + C(80, 138, 62, 'url(#sv-ball)') + `<defs>${rgrad('sv-ball', [[0, '#fff', 0.55], [0.5, '#fff', 0], [1, '#0a0838', 0.6]], 'cx="35%" cy="30%" r="80%"')}</defs>`) },
  { id: 'sv:orakel', kind: 'fest', act: 'orakel', x: 2262, y: 478, w: 116, h: 118,
    svg: svgWrap0(116, 118, E(58, 112, 44, 8, '#a8741a') + P('M24 112 Q30 92 58 92 Q86 92 92 112Z', 'url(#sv-gold)') + C(58, 52, 48, '#7a3fe0') + C(58, 52, 48, 'url(#sv-orb)') + `<defs>${rgrad('sv-orb', [[0, '#fff', 0.95], [0.35, '#d9a6ff', 0.7], [1, '#3a1a90', 0.75]], 'cx="38%" cy="32%" r="75%"')}</defs><g class="orbsw">${P('M30 62 q14 -26 28 -8 q14 18 30 -10', 'none', 'stroke="#ffd0ff" stroke-width="5" opacity=".7" stroke-linecap="round"')}</g><text x="58" y="66" font-size="32" text-anchor="middle">🍀</text>` + TIP(58, -8, 'ORAKEL', '#ffd0ff', 16)) },
  { id: 'sv:pult', kind: 'fest', act: 'feuerwerk', x: 2440, y: 440, w: 270, h: 260,
    svg: svgWrap0(270, 260, E(135, 256, 140, 10, 'url(#g-sh)') + [[30, '#ff4d5e', -10], [78, '#ffd76a', -4], [126, '#4be37a', 0], [174, '#39a9ff', 4], [222, '#a35bff', 10]].map(([x, c, r]) => `<g transform="rotate(${r} ${x} 140)">${R(x - 18, 44, 36, 110, c, 6)}${VOLH(x - 18, 44, 36, 110, 6)}${R(x - 21, 40, 42, 13, '#fff', 5)}${E(x, 44, 17, 5, '#1b1150')}</g>`).join('') +
      R(0, 130, 270, 126, '#241a66', 16) + VOL(0, 130, 270, 126, 16) + R(5, 135, 260, 116, 'none', 13, 'stroke="#ffd76a" stroke-width="4"') + T(135, 172, 26, '#ffd76a', 'FEUERWERK') + ['❤️', '⭐', '😀', '🦋'].map((e, i) => C(44 + i * 60, 202, 21, ['#ff4d9e', '#ff9a1f', '#23c26b', '#3a8dff'][i]) + `<text x="${44 + i * 60}" y="211" font-size="25" text-anchor="middle">${e}</text>`).join('') + TIP(135, 244, 'SELBST ZÜNDEN', '#fff', 14)) },
  { id: 'sv:zahl', kind: 'fest', act: 'zahl', init: true, x: 2730, y: 430, w: 540, h: 270, svg: svgWrap0(540, 270, E(270, 266, 270, 12, 'url(#g-sh)') + [...String(YEAR)].map((n, i) => num(n, 72 + i * 134)).join('') + R(0, 214, 540, 50, '#2a1f70', 10) + VOL(0, 214, 540, 50, 10) + T(270, 248, 25, '#ffd76a', '👆 FUNKEN AN!', 'class="djtip"')) },
];
const silFG = [];
silFG.push({ x: DANCE.x1, y: 702, w: DANCE.x2 - DANCE.x1, h: 132, under: true, svg: svgWrap0(DANCE.x2 - DANCE.x1, 132, Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect class="tile" x="${c * 68 + 2}" y="${r * 44 + 2}" width="64" height="40" rx="6" style="--t:${(r * 3 + c * 7) % 5}"/>`).join('')).join('')) });

// ======================= LUXUS-BOUTIQUE =======================
const BW = 3500;
const BB = [];
export const RUNWAY = { x1: 2560, x2: 3180, y: 640 };
export const MIRROR = { x: 1500, w: 230, y: 236, h: 440 };
function chandelier(x, y, k = 1) {
  let s = R(x - 2, 0, 4, y, '#c9962a') + C(x, y + 6, 13 * k, 'url(#bq-gold)');
  [[104, 62, 10], [66, 30, 7]].forEach(([w, dy, n]) => {
    s += P(`M${x - w * k} ${y + dy * k} Q${x} ${y + (dy + 48) * k} ${x + w * k} ${y + dy * k}`, 'none', 'stroke="url(#bq-gold)" stroke-width="7" stroke-linecap="round"') + P(`M${x} ${y} Q${x - w * 0.8 * k} ${y} ${x - w * k} ${y + dy * k} M${x} ${y} Q${x + w * 0.8 * k} ${y} ${x + w * k} ${y + dy * k}`, 'none', 'stroke="#ffe9a8" stroke-width="2" stroke-dasharray="2 5"');
    for (let i = 0; i < n; i++) {
      const t = (i / (n - 1)) * 2 - 1, bx = x + t * w * k, by = y + dy * k + (1 - t * t) * 24 * k;
      s += R(bx - 3, by - 22 * k, 6, 20 * k, '#fff8e6', 2) + P(`M${bx} ${by - 36 * k} q7 9 0 15 q-7 -6 0 -15z`, '#ffd76a') + P(`M${bx} ${by + 4} l5 10 l-5 13 l-5 -13z`, '#dff2ff', 'stroke="#a9d0ee"') + P(`M${bx - 5} ${by + 14} h10 l-5 13z`, '#b9dcf6');
      BB.push({ x: bx, y: by - 28 * k, c: '#ffd76a', p: i * 2 + x, i, s: 20, sp: 1.6 });
    }
  });
  return s + P(`M${x} ${y + 100 * k} l10 16 l-10 22 l-10 -22z`, '#eaf7ff', 'stroke="#9cc8ea" stroke-width="2"');
}
const panel = (x, y, w, h) => R(x, y, w, h, 'none', 4, 'stroke="#fff" stroke-width="5" opacity=".85"') + R(x + 5, y + 5, w, h, 'none', 4, 'stroke="#c98fa6" stroke-width="2" opacity=".4"') + R(x + 13, y + 13, w - 26, h - 26, 'none', 3, 'stroke="#e6c06a" stroke-width="2.500" opacity=".8"');
function boutiqueBG() {
  let s = `<defs>${grad('bq-gold', [[0, '#fff0b8'], [0.45, '#e6b23c'], [1, '#a06c14']])}${grad('bq-goldh', [[0, '#a06c14'], [0.3, '#fff0b8'], [0.6, '#e6b23c'], [1, '#8a5a0c']], '0 0 1 0')}${grad('bq-wall', [[0, '#ffe3ec'], [1, '#f9bfd2']])}${grad('bq-floor', [[0, '#fffafc'], [1, '#e7cdd8']])}${grad('bq-velv', [[0, '#b01657'], [1, '#6d0a34']])}${grad('bq-night', [[0, '#2a1048'], [1, '#6a1f78']])}
    <pattern id="bq-marble" width="180" height="134" patternUnits="userSpaceOnUse"><rect width="90" height="45" fill="#3a2433" opacity=".86"/><rect x="90" y="45" width="90" height="45" fill="#3a2433" opacity=".86"/><rect y="90" width="90" height="44" fill="#3a2433" opacity=".86"/><path d="M96 8 q20 14 44 6 t36 20 M10 56 q22 6 34 22 t40 6 M100 104 q26 -10 44 12" stroke="#c9a5b4" stroke-width="1.600" fill="none" opacity=".7"/><path d="M10 12 q20 12 40 4 t36 16 M100 62 q30 -8 70 16" stroke="#fff" stroke-width="1.200" fill="none" opacity=".25"/></pattern></defs>`;
  s += R(0, 0, BW, FLOOR, 'url(#bq-wall)') + R(0, 0, BW, FLOOR, 'url(#p-damask)') + R(0, FLOOR, BW, H - FLOOR, 'url(#bq-floor)') + R(0, FLOOR, BW, H - FLOOR, 'url(#bq-marble)') + R(0, FLOOR, BW, 60, '#fff', 0, 'opacity=".16"') + R(0, FLOOR, BW, H - FLOOR, 'url(#g-floor)', 0, 'opacity=".5"');
  s += R(0, 0, BW, 46, '#fff') + R(0, 40, BW, 12, 'url(#bq-gold)') + R(0, 52, BW, 14, '#fff') + R(0, 66, BW, 5, '#000', 0, 'opacity=".07"') + R(0, FLOOR - 34, BW, 36, '#fff') + R(0, FLOOR - 36, BW, 6, 'url(#bq-gold)');
  for (const x of [470, 960, 1420, 1860, 2430]) s += R(x - 26, 66, 52, 600, '#fff') + VOLH(x - 26, 66, 52, 600) + [-14, -4, 6, 16].map((d) => R(x + d, 110, 3, 520, '#e2b9c8', 1, 'opacity=".8"')).join('') + R(x - 34, 66, 68, 34, 'url(#bq-gold)', 5) + R(x - 34, 640, 68, 28, 'url(#bq-gold)', 5);
  for (const [x, w] of [[520, 400], [1010, 366], [1910, 470]]) s += panel(x, 110, w, 530);
  // Schaufenster & Eingang
  s += G(40, 130, R(-12, -12, 270, 480, 'url(#bq-gold)', 16) + R(0, 0, 246, 456, 'url(#g-sky)', 8, 'class="sky"') + W0.stars(10, 10, 220, 160, 10) + `<g transform="translate(0 200)">${R(10, 60, 52, 200, '#d8b6c6')}${R(70, 20, 62, 240, '#c9a0b6')}${R(142, 80, 48, 180, '#dfc2d0')}${R(196, 40, 50, 220, '#c9a0b6')}${Array.from({ length: 30 }, (_, i) => R(16 + (i % 6) * 40, 90 + Math.floor(i / 6) * 32, 12, 15, '#fff6c8', 1)).join('')}</g>` + GLASS(0, 0, 246, 456, 8) + R(118, 0, 10, 456, 'url(#bq-goldh)') + R(96, 220, 12, 70, 'url(#bq-goldh)', 6) + R(138, 220, 12, 70, 'url(#bq-goldh)', 6) + P('M-20 -14 Q123 -70 266 -14 L254 34 q-22 20 -44 0 q-22 20 -44 0 q-22 20 -44 0 q-22 20 -44 0 q-22 20 -44 0 q-14 14 -28 0Z', '#c21a63') + P('M-20 -14 Q123 -70 266 -14 L254 34 q-22 20 -44 0 q-22 20 -44 0 q-22 20 -44 0 q-22 20 -44 0 q-22 20 -44 0 q-14 14 -28 0Z', 'url(#g-vol)') + T(123, 6, 24, '#ffe9a8', 'OFFEN ♥'));
  s += R(30, 690, 270, 15, '#c21a63', 4) + P('M30 705 H300 L330 834 H-10Z', '#c21a63') + P('M44 705 H286 L312 834 H12Z', 'none', 'stroke="#ffd76a" stroke-width="4"');
  s += plant(420, 700, 1.15) + plant(330, 700, 0.8);
  // Namenszug
  s += G(720, 172, T(0, 40, 58, '#a06c14', 'Maison Toki', 'style="font-family:Snell Roundhand,Georgia,serif;font-style:italic"') + T(-2, 37, 58, 'url(#bq-gold)', 'Maison Toki', 'style="font-family:Snell Roundhand,Georgia,serif;font-style:italic"') + T(0, 70, 15, '#a34a6d', '★  LUXUS · GLAMOUR · GLITZER  ★'));
  // Sofa
  s += SH(1190, 704, 160, 10) + G(1050, 520, P('M10 70 Q0 -10 60 4 Q140 -34 220 4 Q280 -10 270 70 V130 H10Z', 'url(#bq-velv)') + P('M10 70 Q0 -10 60 4 Q140 -34 220 4 Q280 -10 270 70', 'none', 'stroke="url(#bq-gold)" stroke-width="9" stroke-linecap="round"') + [[60, 40], [100, 26], [140, 20], [180, 26], [220, 40], [80, 66], [120, 58], [160, 58], [200, 66]].map(([a, b]) => C(a, b, 5, '#ffd76a')).join('') + R(0, 78, 280, 54, '#d02a70', 22) + VOL(0, 78, 280, 54, 22) + R(-8, 60, 34, 84, 'url(#bq-gold)', 16) + R(254, 60, 34, 84, 'url(#bq-gold)', 16) + P('M14 140 q-6 24 -14 40 h16 q2 -20 12 -38z M266 140 q6 24 14 40 h-16 q-2 -20 -12 -38z', 'url(#bq-gold)'));
  // Schmuck-Theke hinten (Regal)
  s += R(1940, 140, 410, 12, 'url(#bq-gold)', 5) + R(1940, 250, 410, 12, 'url(#bq-gold)', 5) + [1960, 2320].map((x) => R(x, 152, 8, 98, 'url(#bq-goldh)')).join('') + R(1940, 152, 410, 98, '#fff', 0, 'opacity=".35"') + R(1940, 262, 410, 102, '#fff', 0, 'opacity=".28"') + R(1940, 364, 410, 12, 'url(#bq-gold)', 5);
  // Bühne mit Vorhang
  s += R(2456, 66, BW - 2456, 600, 'url(#bq-night)') + R(2456, 66, BW - 2456, 600, '#000', 0, 'opacity=".12"') + Array.from({ length: 34 }, (_, i) => C(2480 + ((i * 97) % 990), 90 + ((i * 53) % 500), 1.5 + (i % 3), '#ffd0f0', 'opacity=".7"')).join('');
  s += P('M2456 66 h170 q-16 260 -96 380 q-30 90 -20 220 h-54z', 'url(#bq-velv)') + P('M2456 66 h170 q-16 260 -96 380 q-30 90 -20 220 h-54z', 'url(#g-folds)') + P(`M${BW} 66 h-150 q16 260 90 380 q30 90 20 220 h40z`, 'url(#bq-velv)') + P(`M${BW} 66 h-150 q16 260 90 380 q30 90 20 220 h40z`, 'url(#g-folds)') + Array.from({ length: 9 }, (_, i) => P(`M${2456 + i * 117} 66 h117 q-8 62 -58 62 q-50 0 -59 -62z`, i % 2 ? '#b01657' : '#d02a70') + P(`M${2456 + i * 117} 66 q8 62 59 62 q50 0 58 -62`, 'none', 'stroke="#ffd76a" stroke-width="5"')).join('');
  s += G(2870, 196, R(-236, -20, 472, 82, '#1a0830', 18) + R(-236, -20, 472, 82, 'none', 18, 'stroke="#ff6fc4" stroke-width="5"') + T(0, 36, 42, '#ff8ad8', 'TOKI FASHION SHOW', 'class="neon"'));
  // Laufsteg
  const r = RUNWAY;
  s += SH(2870, 704, 350, 12) + R(r.x1 - 20, r.y, r.x2 - r.x1 + 40, 62, '#fff', 8) + R(r.x1 - 20, r.y + 14, r.x2 - r.x1 + 40, 48, '#ff5fae', 6) + VOL(r.x1 - 20, r.y + 14, r.x2 - r.x1 + 40, 48, 6) + R(r.x1 - 20, r.y, r.x2 - r.x1 + 40, 8, '#ffe9f4', 4);
  for (let i = 0; i < 16; i++) { const x = r.x1 + 2 + i * 41; s += C(x, r.y + 38, 9, '#fff6d0'); BB.push({ x, y: r.y + 38, c: '#ffd76a', p: i * 0.5, i, s: 22, sp: 4 }); }
  s += chandelier(1200, 96, 1.1) + chandelier(2140, 60, 0.5);
  return svgWrap(BW, s);
}
const jury = (x, look) => `<g transform="translate(${x} 0) scale(.72)">${charSVG({ glasses: '', hat: '', extra: '', eyes: '#5a3a22', shoes: '#333333', pants: '#333333', ...look }, false)}</g>`;
const boutiqueProps = [
  { id: 'bq:stange', kind: 'fest', act: 'stange', x: 540, y: 330, w: 360, h: 370,
    svg: svgWrap0(360, 370, E(180, 366, 180, 10, 'url(#g-sh)') + R(14, 10, 10, 350, 'url(#bq-goldh)', 4) + R(336, 10, 10, 350, 'url(#bq-goldh)', 4) + R(4, 6, 352, 12, 'url(#bq-gold)', 6) + C(6, 12, 11, 'url(#bq-gold)') + C(354, 12, 11, 'url(#bq-gold)') + R(-4, 350, 46, 10, 'url(#bq-gold)', 5) + R(318, 350, 46, 10, 'url(#bq-gold)', 5) +
      [[30, 'ballkleid', '#b06bff'], [92, 'glitzer', '#ff5fb0'], [150, 'mantel', '#ff9fc8'], [214, 'anzug', '#333b5c'], [268, 'ballkleid', '#39c6c0']].map(([x, st, c], i) => `<g class="dress" style="animation-delay:${-i * 0.6}s">${P(`M${x + 34} 14 q10 -14 14 0 q0 8 -14 14 l-28 20 h56 l-28 -20`, 'none', 'stroke="#c9962a" stroke-width="4"')}<svg x="${x - 26}" y="38" width="124" height="${st === 'ballkleid' ? 260 : 210}" viewBox="${st === 'ballkleid' ? '-6 96 132 118' : '10 92 100 88'}" preserveAspectRatio="xMidYMin meet">${charSVG({ skin: '#f3d9c6', hair: 'glatze', hc: '#333', shirt: c, pants: '#333333', shoes: '#333', hat: '', glasses: '', style: st }, false, true)}</svg></g>`).join('') + TIP(180, 340, 'STÖBERN', '#a34a6d', 18)) },
  { id: 'bq:spiegel', kind: 'fest', act: 'spiegel', x: MIRROR.x, y: MIRROR.y - 30, w: MIRROR.w, h: 494,
    svg: svgWrap0(230, 494, E(115, 490, 120, 9, 'url(#g-sh)') + P('M115 -26 q24 0 34 22 q66 4 74 78 V470 H7 V74 Q15 0 81 -4 Q91 -26 115 -26Z', 'url(#bq-gold)') + C(115, 0, 13, '#ff5fae') + C(111, -4, 4, '#fff') + P('M24 76 Q30 24 84 22 H146 Q200 24 206 76 V456 H24Z', '#dff0fb') + P('M24 76 Q30 24 84 22 H146 Q200 24 206 76 V456 H24Z', 'url(#g-glass)') + R(0, 466, 230, 24, 'url(#bq-gold)', 8)) + '<div class="mirror"></div>' },
  { id: 'bq:kabine', kind: 'fest', act: 'kabine', x: 1744, y: 226, w: 104, h: 474, svg: '' },
  { id: 'bq:vitrine', kind: 'container', x: 1930, y: 470, w: 260, h: 230, region: { x1: 1944, x2: 2176, y1: 486, y2: 684 },
    svg: svgWrap0(260, 230, E(130, 226, 136, 9, 'url(#g-sh)') + R(0, 0, 260, 230, 'url(#bq-gold)', 14) + R(12, 14, 236, 196, '#fff3f8', 6) + R(12, 14, 236, 196, 'url(#g-vol)', 6) + C(130, 60, 100, 'url(#g-bulb)', 'opacity=".7"') + R(12, 106, 236, 8, 'url(#bq-gold)') + `<g class="dclosed">${R(12, 14, 236, 196, '#bfe6ff', 6, 'opacity=".34"')}${GLASS(12, 14, 236, 196, 6)}${['👑', '💍', '🕶️'].map((k, i) => (k[0] === ':' ? put(k, 26 + i * 76, 44, 56) : `<text x="${26 + i * 76}" y="92" font-size="46">${k}</text>`)).join('')}<text x="34" y="190" font-size="46">👛</text><text x="104" y="190" font-size="46">💎</text><text x="172" y="190" font-size="46">🌹</text>${R(122, 106, 16, 30, 'url(#bq-goldh)', 5)}</g><g class="dopen">${P('M0 0 L-44 20 V214 L0 230Z M260 0 L304 20 V214 L260 230Z', '#d9f1ff', 'opacity=".6" stroke="#e6b23c" stroke-width="6"')}</g>`) },
  { id: 'bq:kasse', kind: 'fest', act: 'kasse', x: 2220, y: 440, w: 190, h: 260,
    svg: svgWrap0(190, 260, E(95, 256, 100, 9, 'url(#g-sh)') + R(0, 112, 190, 148, '#fff', 10) + VOL(0, 112, 190, 148, 10) + R(14, 130, 162, 112, 'none', 8, 'stroke="url(#bq-gold)" stroke-width="5"') + R(-8, 102, 206, 18, 'url(#bq-gold)', 7) + R(44, 56, 96, 48, '#d02a70', 8) + VOL(44, 56, 96, 48, 8) + R(56, 20, 74, 42, '#2a1048', 6) + T(93, 48, 20, '#7dffb8', 'SHOP') + [0, 1, 2, 3, 4, 5].map((i) => R(56 + (i % 3) * 26, 70 + Math.floor(i / 3) * 14, 19, 9, '#ffe9a8', 3)).join('') + `<text x="95" y="196" font-size="50" text-anchor="middle">🛍️</text>` + TIP(95, 228, 'EINKAUFEN', '#a34a6d', 16)) },
  { id: 'bq:show', kind: 'fest', act: 'show', x: 2660, y: 300, w: 420, h: 340,
    svg: svgWrap0(420, 340, P('M60 340 V130 Q60 20 210 20 Q360 20 360 130 V340Z', '#ff8ad8') + P('M78 340 V134 Q78 38 210 38 Q342 38 342 134 V340Z', '#2a0f52') + P('M78 340 V134 Q78 38 210 38 Q342 38 342 134 V340Z', 'url(#bq-door)') + `<defs>${rgrad('bq-door', [[0, '#ff9fe0', 0.85], [1, '#2a0f52', 0]], 'cx="50%" cy="80%" r="70%"')}</defs>` + '<g class="shpill">' + G(210, 150, R(-104, -34, 208, 66, '#fff', 33) + R(-104, -34, 208, 66, 'none', 33, 'stroke="#ff4fa3" stroke-width="6"') + T(0, 10, 25, '#d92f83', '👆 SHOW AB!')) + '</g>') },
  { id: 'bq:jury', kind: 'fest', act: 'jury', x: 3210, y: 516, w: 270, h: 190,
    svg: svgWrap0(270, 190, `<g>${jury(8, { skin: '#8a5530', hair: 'dutt', hc: '#111111', style: 'anzug', shirt: '#6a4c93', glasses: 'rund' })}${jury(92, { skin: '#ffe3cf', hair: 'glatze', hc: '#888888', style: 'pulli', shirt: '#333333', hat: 'barett', beard: 'schnurr' })}${jury(176, { skin: '#e0a46e', hair: 'afro', hc: '#ff7eb6', style: 'glitzer', shirt: '#ffca3a', glasses: 'diva' })}</g>` + R(-6, 104, 282, 86, '#2a1048', 10) + VOL(-6, 104, 282, 86, 10) + R(-10, 98, 290, 13, 'url(#bq-gold)', 6) + T(135, 158, 32, '#ffd76a', '★ JURY ★')) },
];
boutiqueProps.find((p) => p.id === 'bq:kabine').svg = svgWrap0(104, 474, E(52, 470, 66, 8, 'url(#g-sh)') + R(-8, 0, 120, 474, 'url(#bq-gold)', 12) + R(2, 12, 100, 456, '#4a1030', 6) + `<g class="curt">${R(2, 12, 100, 456, '#c21a63', 4)}${R(2, 12, 100, 456, 'url(#g-folds)', 4)}${P('M2 452 q12 16 25 0 q12 16 25 0 q12 16 25 0 q12 16 25 0', 'none', 'stroke="#ffd76a" stroke-width="6"')}</g>` + R(-14, 0, 132, 22, 'url(#bq-gold)', 8) + G(52, 150, R(-46, -26, 92, 78, '#fff', 14) + `<text y="6" font-size="27" text-anchor="middle">✨👗</text>` + T(0, 26, 13, '#a34a6d', 'NEUER') + T(0, 42, 13, '#a34a6d', 'LOOK 👆')));

// ======================= Szenen =======================
const NEW = [
  {
    id: 'xmas', name: 'Weihnachtsdorf', short: 'Weihnacht', icon: '🎄', W: XW, ceil: 90, dusk: true, isNew: true, snow: true, aurora: true, music: 'xmas', far: xmasFar, bg: xmasBG(), props: xmasProps, fg: xmasFG, bulbs: XB, ice: ICE, roof: { x1: 3196, x2: 4082, y: 150 },
    glows: [{ x: 280, y: 560, r: 240 }, { x: 740, y: 510, r: 230 }, { x: 1390, y: 100, r: 230, prop: 'xm:baum' }, { x: 3445, y: 610, r: 300, prop: 'xm:kamin' }, { x: 3930, y: 420, r: 170 }],
    surfaces: [
      { x1: 596, x2: 886, y: 572 }, { x1: 3280, x2: 3610, y: 428 }, { x1: 1616, x2: 1744, y: 614 }, { x1: 3770, x2: 3930, y: 602 },
    ],
    seats: [
      { id: 'xmas:schlitten1', x: 2922, y: 598, pose: 'sit', sled: true }, { id: 'xmas:schlitten2', x: 2990, y: 598, pose: 'sit', sled: true },
      { id: 'xmas:sessel', x: 3850, y: 604, pose: 'sit' },
    ],
    zones: [],
  },
  {
    id: 'silvester', name: 'Silvester-Party', short: 'Silvester', icon: '🎆', W: SW, ceil: 90, dusk: true, isNew: true, music: 'silvester', far: silFar, bg: silBG(), props: silProps, fg: silFG, bulbs: SB, water: RIVER, dance: DANCE,
    glows: [{ x: 250, y: 266, r: 230 }, { x: 690, y: 500, r: 260 }, { x: 1350, y: 600, r: 420, prop: 'sv:kugel' }, { x: 2000, y: 540, r: 240 }, { x: 2575, y: 560, r: 220 }, { x: 3000, y: 540, r: 330 }],
    surfaces: [{ x1: 486, x2: 896, y: 558 }, { x1: 1830, x2: 2184, y: 604 }, { x1: 2256, x2: 2390, y: 592 }, { x1: 2446, x2: 2706, y: 572 }, { x1: 2730, x2: 3270, y: 644 }],
    seats: [0, 1, 2].map((i) => ({ id: 'silvester:sofa' + i, x: 1908 + i * 96, y: 606, pose: 'sit' })),
    zones: [],
  },
  {
    id: 'boutique', name: 'Luxus-Boutique', short: 'Boutique', icon: '👜', W: BW, ceil: 90, isNew: true, amb: 'gold', glossy: true, music: 'boutique', bg: boutiqueBG(), props: boutiqueProps, fg: [], bulbs: BB,
    glows: [{ x: 1200, y: 160, r: 380 }, { x: 2140, y: 150, r: 320 }, { x: 2870, y: 420, r: 420 }, { x: 2060, y: 560, r: 170 }],
    surfaces: [
      { x1: RUNWAY.x1 - 16, x2: RUNWAY.x2 + 16, y: RUNWAY.y }, { x1: 1050, x2: 1330, y: 600 }, { x1: 1930, x2: 2190, y: 470 }, { x1: 1944, x2: 2176, y: 578, c: 'bq:vitrine' }, { x1: 1944, x2: 2176, y: 680, c: 'bq:vitrine' },
      { x1: 1940, x2: 2350, y: 250 }, { x1: 1940, x2: 2350, y: 364 }, { x1: 2214, x2: 2256, y: 542 }, { x1: 2364, x2: 2414, y: 542 },
    ],
    seats: [{ id: 'boutique:sofa1', x: 1135, y: 604, pose: 'sit' }, { id: 'boutique:sofa2', x: 1245, y: 604, pose: 'sit' }],
    zones: [],
  },
];
const AMB = { haus: 'staub', cafe: 'staub', schule: 'staub', park: 'blaetter', festival: 'gluehwuermchen', zoo: 'blaetter', freibad: 'glanz' };
for (const s of W0.SCENES) if (AMB[s.id]) s.amb = AMB[s.id];
const base = W0.SCENES.slice();
export const SCENES = [base[0], ...NEW, ...base.slice(1)];

const it = (sc, k, x, y) => ({ t: 'i', sc, k, x, y });
const ch = (sc, x, y, name, look, seat) => ({ t: 'c', sc, x, y, name, look: { eyes: '#5a3a22', hat: '', glasses: '', extra: '', beard: '', ...look }, seat: seat || null });
export function initialObjects() {
  const o = W0.initialObjects();
  // Weihnachtsdorf
  o.push(it('xmas', ':punsch', 640, 572), it('xmas', ':lebkuchen', 830, 572), it('xmas', '⛄', 3240, 700), it('xmas', '🦌', 2520, 700), it('xmas', '🐻‍❄️', 2060, 700), it('xmas', '🎁', 1250, 700), it('xmas', '🎁', 1330, 700), it('xmas', '🎁', 1480, 700), it('xmas', '🎁', 1560, 700),
    it('xmas', ':schneeball', 880, 700), it('xmas', ':schneeball', 906, 700), it('xmas', ':schneeball', 1120, 700), it('xmas', '🕯️', 3330, 428), it('xmas', '🧸', 3420, 428), it('xmas', '🕯️', 3560, 428), it('xmas', ':santa', 3690, 700), it('xmas', ':geweih', 4010, 700), it('xmas', '🛷', 1170, 700));
  for (const [k, x, y] of [[':kugelr', 1330, 300], [':kugelg', 1452, 360], [':kugelb', 1290, 460], [':lebkuchen', 1400, 480], [':kugelp', 1510, 540], [':zuckerstange', 1262, 590]]) o.push({ ...it('xmas', k, x, y), pin: true });
  o.push(ch('xmas', 3850, 604, 'Weihnachtsmann', { skin: '#ffe3cf', hair: 'glatze', hc: '#eeeeee', style: 'santa', shirt: '#ff595e', pants: '#ff595e', shoes: '#333333', hat: 'santa', beard: 'voll', eyes: '#2f6db5' }, 'xmas:sessel'));
  o.push(ch('xmas', 540, 700, 'Pip', { skin: '#f8c9a0', hair: 'kurz', hc: '#c8501e', style: 'xpulli', shirt: '#8ac926', pants: '#ff595e', shoes: '#8ac926', hat: 'elf', eyes: '#3c7a3a' }));
  o.push(ch('xmas', 2000, 700, 'Flöckchen', { skin: '#8a5530', hair: 'zoepfe', hc: '#111111', style: 'hoodie', shirt: '#00bbf9', pants: '#ffffff', shoes: '#ff6fb5', hat: 'bommel', extra: 'schal' }));
  o.push(ch('xmas', 2290, 700, 'Matti', { skin: '#ffe3cf', hair: 'kurz', hc: '#f2c94c', style: 'xpulli', shirt: '#ff595e', pants: '#1982c4', shoes: '#333333', hat: 'geweih', eyes: '#2f6db5' }));
  // Silvester
  o.push(it('silvester', ':berliner', 520, 558), it('silvester', ':berliner', 575, 558), it('silvester', '🍕', 640, 558), it('silvester', '🍿', 705, 558), it('silvester', ':sekt', 760, 558), it('silvester', ':party', 460, 700), it('silvester', ':neujahr', 940, 700), it('silvester', ':wunderkerze', 1750, 700), it('silvester', ':wunderkerze', 2210, 700),
    it('silvester', ':rakete', 2420, 700), it('silvester', ':rakete', 2720, 700), it('silvester', '🐷', 2350, 700), it('silvester', '🍀', 2380, 592), it('silvester', '🎈', 520, 170), it('silvester', '🎈', 2100, 170));
  o.push(ch('silvester', 1200, 700, 'Roxy', { skin: '#e0a46e', hair: 'afro', hc: '#9b5de5', style: 'hoodie', shirt: '#ff6fb5', pants: '#333333', shoes: '#ffca3a', hat: '', glasses: 'neujahr' }));
  o.push(ch('silvester', 1440, 700, 'Bo', { skin: '#f8c9a0', hair: 'kurz', hc: '#3b2416', style: 'streifen', shirt: '#00bbf9', pants: '#6a4c93', shoes: '#ffffff', hat: 'party' }));
  o.push(ch('silvester', 2004, 606, 'Opa Karl', { skin: '#ffe3cf', hair: 'glatze', hc: '#eeeeee', style: 'pulli', shirt: '#1982c4', pants: '#333333', shoes: '#333333', hat: 'party', glasses: 'rund', beard: 'schnurr' }, 'silvester:sofa1'));
  // Boutique
  o.push(it('boutique', ':parfum', 1970, 470), it('boutique', '👠', 2050, 470), it('boutique', '💄', 2110, 470), it('boutique', '👜', 1980, 250), it('boutique', '👠', 2060, 250), it('boutique', '👜', 2230, 250), it('boutique', '👒', 2310, 250), it('boutique', '🎩', 1980, 364), it('boutique', ':barett', 2070, 364), it('boutique', '👑', 2190, 364), it('boutique', ':bommel', 2290, 364),
    it('boutique', '🕶️', 1980, 578), it('boutique', '💎', 2060, 578), it('boutique', '💍', 2130, 578), it('boutique', '👛', 1990, 680), it('boutique', '🌹', 2100, 680), it('boutique', '🐩', 1380, 700));
  o.push(ch('boutique', 1000, 700, 'Coco', { skin: '#b97a4a', hair: 'dutt', hc: '#3b2416', style: 'kleid', shirt: '#ff6fb5', pants: '#333333', shoes: '#ffca3a', glasses: 'diva' }));
  o.push(ch('boutique', 1245, 604, 'Louis', { skin: '#f8c9a0', hair: 'pony', hc: '#f2c94c', style: 'hoodie', shirt: '#ffffff', pants: '#1982c4', shoes: '#ff595e', hat: 'barett' }, 'boutique:sofa2'));
  return o;
}
