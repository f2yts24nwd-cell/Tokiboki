// Effekt-Engine: zeichnet Feuerwerk, Schnee, Funken, Lichter und Polarlicht auf Canvas.
// „hinten“ liegt über den Möbeln, aber hinter den Figuren; „vorne“ über allem.
const H = 834;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];

let back, front, bx, fx;
let VW = 1200;
let k = 1; // Canvas-Pixel pro Weltpixel
let scroll = 0;
let scene = null;
let quality = 1;
let lite = false;
let time = 0;
let dirtyB = false, dirtyF = false;
const parts = [];
const rockets = [];
const floats = [];
let snow = [];
let onBoom = () => {};

export const COLORS = {
  gold: ['#ffd76a', '#fff1b8', '#ffb42e'],
  rot: ['#ff4d5e', '#ff9a8a', '#ffd0a8'],
  pink: ['#ff5fb8', '#ffa6dc', '#ffe0f4'],
  blau: ['#39a9ff', '#8fd8ff', '#dff5ff'],
  gruen: ['#4be37a', '#b5ff9c', '#eaffd0'],
  lila: ['#a35bff', '#d3a6ff', '#f2e2ff'],
  bunt: ['#ff595e', '#ffca3a', '#8ac926', '#39a9ff', '#a35bff', '#ff6fb5'],
};

// ---------- Sprites (vorgezeichnet, damit es flüssig bleibt) ----------
const sprites = {};
function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function glow(color) {
  if (sprites[color]) return sprites[color];
  const c = canvas(64, 64);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.16, 'rgba(255,255,255,.95)');
  gr.addColorStop(0.3, color + 'cc');
  gr.addColorStop(0.55, color + '44');
  gr.addColorStop(1, color + '00');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return (sprites[color] = c);
}
function soft(color) {
  const key = 's' + color;
  if (sprites[key]) return sprites[key];
  const c = canvas(128, 128);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, color + 'ff');
  gr.addColorStop(0.35, color + '77');
  gr.addColorStop(1, color + '00');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return (sprites[key] = c);
}
function starSprite(color) {
  const key = '*' + color;
  if (sprites[key]) return sprites[key];
  const c = canvas(64, 64);
  const g = c.getContext('2d');
  g.drawImage(soft(color), 6, 6, 52, 52);
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(32, 0);
  g.quadraticCurveTo(34, 30, 64, 32);
  g.quadraticCurveTo(34, 34, 32, 64);
  g.quadraticCurveTo(30, 34, 0, 32);
  g.quadraticCurveTo(30, 30, 32, 0);
  g.fill();
  g.fillStyle = '#fff';
  g.beginPath();
  g.arc(32, 32, 5, 0, 7);
  g.fill();
  return (sprites[key] = c);
}
function flakeSprite() {
  if (sprites.flake) return sprites.flake;
  const c = canvas(64, 64);
  const g = c.getContext('2d');
  g.translate(32, 32);
  g.strokeStyle = '#fff';
  g.lineWidth = 3.4;
  g.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    g.rotate(Math.PI / 3);
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(0, -27);
    g.moveTo(0, -17); g.lineTo(8, -24);
    g.moveTo(0, -17); g.lineTo(-8, -24);
    g.stroke();
  }
  return (sprites.flake = c);
}

// ---------- Aufbau ----------
export function init(stage, opts = {}) {
  onBoom = opts.onBoom || onBoom;
  back = canvas(10, 10);
  back.className = 'fxback';
  front = canvas(10, 10);
  front.className = 'fxfront';
  bx = back.getContext('2d');
  fx = front.getContext('2d');
  stage.append(front);
}
let lastScale = 1;
export function resize(vw, scale) {
  VW = vw;
  lastScale = scale;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  k = Math.min(1.7, scale * dpr) * (lite ? 0.6 : quality < 0.7 ? 0.7 : 1);
  for (const c of [back, front]) {
    c.width = Math.round(VW * k);
    c.height = Math.round(H * k);
    c.style.width = VW + 'px';
    c.style.height = H + 'px';
  }
}
export function setLite(v) { lite = !!v; }
export function setScroll(v) {
  scroll = v;
  back.style.transform = `translateX(${v}px)`;
}
export function setScene(sc, root) {
  scene = sc;
  parts.length = 0;
  rockets.length = 0;
  root.querySelector('.layer.props').after(back);
  floats.length = 0;
  const n = { staub: 22, gluehwuermchen: 26, gold: 34, blaetter: 12, glanz: 20 }[sc.amb] || 0;
  for (let i = 0; i < n; i++) floats.push({ x: Math.random(), y: Math.random(), p: rand(0, 7), s: rand(0.5, 1.4), d: rand(0.3, 1.1) });
  snow = [];
  if (sc.snow) {
    for (let i = 0; i < 150; i++) {
      const d = Math.pow(Math.random(), 1.8);
      snow.push({ x: Math.random() * 2000, y: Math.random() * H, d, r: 2 + d * 9, v: 34 + d * 95, p: rand(0, 7), f: d > 0.45 && i % 3 === 0 });
    }
  }
}

const cap = () => (lite ? 260 : Math.round(1500 * quality));
function add(p) {
  if (parts.length >= cap()) return;
  p.t = 0;
  parts.push(p);
}

// ---------- Feuerwerk ----------
export const SHAPES = [
  ['kugel', '🎆', 'Kugel'], ['herz', '❤️', 'Herz'], ['stern', '⭐', 'Stern'], ['smiley', '😀', 'Smiley'],
  ['palme', '🌴', 'Goldregen'], ['ring', '🪐', 'Planet'], ['spirale', '🌀', 'Spirale'], ['schmetterling', '🦋', 'Schmetterling'], ['tanne', '🎄', 'Tanne'],
];
function shapePoints(shape, text) {
  const pts = [];
  const n = Math.round(110 * Math.max(0.5, quality) * (lite ? 0.5 : 1));
  const poly = (ps, m = n) => {
    // Punkte gleichmäßig auf einem Linienzug verteilen
    let len = 0;
    const seg = ps.map((p, i) => { const q = ps[(i + 1) % ps.length]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]); len += l; return l; });
    ps.forEach((p, i) => {
      const q = ps[(i + 1) % ps.length];
      const c = Math.max(1, Math.round((seg[i] / len) * m));
      for (let j = 0; j < c; j++) pts.push([p[0] + ((q[0] - p[0]) * j) / c, p[1] + ((q[1] - p[1]) * j) / c]);
    });
  };
  if (shape === 'herz') {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pts.push([(16 * Math.sin(a) ** 3) / 15, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15]);
    }
    for (let i = 0; i < n / 3; i++) { const q = pick(pts), f = rand(0.3, 0.8); pts.push([q[0] * f, q[1] * f]); }
  } else if (shape === 'stern') {
    poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.45 : 1.1; return [Math.cos(a) * r, Math.sin(a) * r]; }));
  } else if (shape === 'smiley') {
    for (let i = 0; i < n * 0.6; i++) { const a = (i / (n * 0.6)) * Math.PI * 2; pts.push([Math.cos(a), Math.sin(a)]); }
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; pts.push([s * 0.36 + Math.cos(a) * 0.1, -0.28 + Math.sin(a) * 0.15]); }
    for (let i = 0; i <= n * 0.22; i++) { const a = 0.15 * Math.PI + (i / (n * 0.22)) * 0.7 * Math.PI; pts.push([Math.cos(a) * 0.62, Math.sin(a) * 0.62]); }
  } else if (shape === 'ring') {
    for (let i = 0; i < n * 0.6; i++) { const a = (i / (n * 0.6)) * Math.PI * 2; const x = Math.cos(a) * 1.35, y = Math.sin(a) * 0.36; pts.push([x * 0.94 - y * 0.34, x * 0.34 + y * 0.94]); }
    for (let i = 0; i < n * 0.6; i++) { const a = Math.random() * 6.3, r = Math.sqrt(Math.random()) * 0.6; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  } else if (shape === 'spirale') {
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 7; pts.push([Math.cos(a) * (a / 22), Math.sin(a) * (a / 22)]); }
  } else if (shape === 'schmetterling') {
    for (let i = 0; i < n * 1.3; i++) {
      const a = (i / (n * 1.3)) * Math.PI * 2;
      const r = (Math.exp(Math.cos(a)) - 2 * Math.cos(4 * a) + Math.sin(a / 12) ** 5) / 3.1;
      pts.push([Math.sin(a) * r * 1.1, -Math.cos(a) * r]);
    }
  } else if (shape === 'tanne') {
    poly([[0, -1.15], [0.45, -0.5], [0.22, -0.5], [0.68, 0.1], [0.35, 0.1], [0.9, 0.8], [0.16, 0.8], [0.16, 1.1], [-0.16, 1.1], [-0.16, 0.8], [-0.9, 0.8], [-0.35, 0.1], [-0.68, 0.1], [-0.22, -0.5], [-0.45, -0.5]]);
  } else if (shape === 'text') {
    const c = canvas(420, 90);
    const g = c.getContext('2d', { willReadFrequently: true });
    g.font = '900 72px ui-rounded, "Arial Rounded MT Bold", system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, 210, 47, 410);
    const d = g.getImageData(0, 0, 420, 90).data;
    const all = [];
    for (let y = 0; y < 90; y += 5) for (let x = 0; x < 420; x += 5) if (d[(y * 420 + x) * 4 + 3] > 120) all.push([(x - 210) / 62, (y - 45) / 62]);
    const max = lite ? 160 : Math.round(420 * Math.max(0.5, quality));
    const step = Math.max(1, all.length / max);
    for (let i = 0; i < all.length; i += step) pts.push(all[Math.floor(i)]);
  }
  return pts;
}

function explode(x, y, o) {
  const cols = COLORS[o.color] || COLORS.bunt;
  const main = o.color === 'bunt' ? pick(cols) : cols[0];
  const size = o.size || 1;
  const kd = 2.3; // Luftwiderstand: Endposition = Startgeschwindigkeit / kd
  flash(x, y, main, 700 * size);
  const spark = (vx, vy, c, extra = {}) => add({ x, y, vx, vy, g: 34, drag: kd, life: rand(1.5, 2.3), size: rand(9, 14), c, trail: 1, ...extra });
  if (o.shape === 'palme') {
    for (let i = 0; i < 90 * quality; i++) {
      const a = Math.random() * Math.PI * 2, v = rand(150, 480) * size;
      spark(Math.cos(a) * v, Math.sin(a) * v - 80, i % 3 ? cols[0] : cols[1], { g: 130, drag: 1.5, life: rand(2.2, 3.6), size: rand(7, 11), trail: 2.4, tw: 1 });
    }
  } else if (o.shape === 'kugel') {
    const n = Math.round(130 * quality);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u);
      const v = (i % 4 ? 440 : 220) * size * rand(0.94, 1.06);
      spark(Math.cos(a) * s * v, u * v, i % 4 ? (o.color === 'bunt' ? pick(cols) : cols[i % 2]) : cols[cols.length - 1], { tw: i % 5 === 0 });
    }
  } else {
    const pts = shapePoints(o.shape, o.text || '');
    const R = (o.shape === 'text' ? 118 : 165) * size;
    for (const [px, py] of pts) {
      spark(px * R * kd, py * R * kd, o.color === 'bunt' ? pick(cols) : pick(cols.slice(0, 2)), { g: 9, life: o.shape === 'text' ? rand(2.7, 3.3) : rand(2, 2.7), size: o.shape === 'text' ? 6.5 : o.shape === 'schmetterling' ? 9 : 12, trail: o.shape === 'text' ? 0.3 : 0.7 });
    }
  }
  // Knister-Funken als Nachspiel
  for (let i = 0; i < 26 * quality; i++) {
    const a = Math.random() * 6.3, r = rand(60, 230) * size;
    add({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, vx: 0, vy: 20, g: 30, drag: 0, life: rand(0.25, 0.5), wait: rand(0.8, 1.9), size: rand(14, 26), c: '#fff1b8', spr: 1 });
  }
  onBoom(o);
}

/** Rakete steigen lassen; am Ziel (x|y) platzt sie in der gewählten Form. */
export function rocket(x, y, o = {}) {
  rockets.push({ x: x + rand(-70, 70), y: o.from || 690, tx: x, ty: y, x0: 0, t: 0, d: o.fast ? 0.35 : rand(0.75, 1.05), o: { shape: 'kugel', color: 'bunt', size: 1, ...o } });
  const r = rockets[rockets.length - 1];
  r.x0 = r.x;
  r.y0 = r.y;
}
export function flash(x, y, c, r = 600) { add({ x, y, vx: 0, vy: 0, g: 0, drag: 0, life: 0.5, size: r, c, soft: 1, front: 1 }); }

// ---------- kleine Effekte ----------
export function sparkle(x, y, n = 14, cols = ['#ffd76a', '#fff1b8', '#ff9adf', '#9fe6ff']) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.3, v = rand(40, 260);
    add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 170, drag: 2.4, life: rand(0.5, 1.1), size: rand(10, 26), c: pick(cols), spr: 1, front: 1 });
  }
}
export function trail(x, y) {
  if (lite || Math.random() < 0.35) return;
  add({ x: x + rand(-26, 26), y: y + rand(-22, 22), vx: rand(-14, 14), vy: rand(10, 60), g: 60, drag: 1, life: rand(0.4, 0.9), size: rand(8, 20), c: pick(['#ffd76a', '#ff9adf', '#9fe6ff', '#c8ff9a']), spr: 1, front: 1 });
}
export function sparks(x, y, n = 3) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.3, v = rand(60, 230);
    add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 260, drag: 1.8, life: rand(0.2, 0.5), size: rand(5, 10), c: pick(['#ffd76a', '#fff1b8', '#ffb42e']), trail: 1.2, front: 1 });
  }
}
export function fountain(x, y, color = 'gold', dur = 5) {
  rockets.push({ fount: 1, x, y, t: 0, d: dur, cols: COLORS[color] || COLORS.gold });
}
export function snowPuff(x, y, n = 26) {
  for (let i = 0; i < n; i++) {
    const a = rand(Math.PI, Math.PI * 2), v = rand(60, 330);
    add({ x: x + rand(-20, 20), y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 520, drag: 1.4, life: rand(0.5, 1.1), size: rand(10, 26), c: '#e8f4ff', soft: 1, a: 0.95, front: 1 });
  }
}
export function dust(x, y, c = '#ffd76a') {
  add({ x: x + rand(-10, 10), y: y + rand(-10, 10), vx: rand(-20, 20), vy: rand(10, 70), g: 40, drag: 0.6, life: rand(0.8, 1.9), size: rand(8, 24), c, spr: 1 });
}
export function confetti(x, y, n = 60, spread = 1) {
  for (let i = 0; i < n * quality; i++) {
    const a = rand(-Math.PI * 0.95, -Math.PI * 0.05), v = rand(260, 980) * spread;
    add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 520, drag: 1.7, life: rand(2, 3.6), size: rand(9, 17), c: pick(COLORS.bunt.concat('#ffffff', '#ffd76a')), conf: 1, r: rand(0, 6), vr: rand(-9, 9), front: 1 });
  }
}
export function rain(n = 120) {
  for (let i = 0; i < n * quality; i++) add({ x: scroll + rand(0, VW), y: rand(-500, -20), vx: rand(-30, 30), vy: rand(130, 260), g: 0, drag: 0, life: rand(3.6, 5.6), size: rand(9, 17), c: pick(['#ffd76a', '#fff1b8', '#ffb42e', '#ff9adf', '#9fe6ff', '#ffffff']), conf: 1, r: rand(0, 6), vr: rand(-6, 6), front: 1 });
}
export const busy = () => parts.length + rockets.length > 0;

// ---------- Polarlicht (kleines Canvas, wird weich hochskaliert) ----------
let auroraTick = 0;
let gradA = null;
function aurora(c) {
  const g = c.getContext('2d');
  const w = c.width, h = c.height;
  if (!gradA) {
    gradA = [['#35ffb0', '#3ac8ff', '#8a5bff'], ['#7dffb8', '#46e0c8', '#c05bff'], ['#4ad7ff', '#7a6bff', '#ff6bd5']].map((cs) => {
      const s = canvas(1, 100);
      const q = s.getContext('2d');
      const gr = q.createLinearGradient(0, 0, 0, 100);
      gr.addColorStop(0, cs[2] + '00');
      gr.addColorStop(0.35, cs[2] + '55');
      gr.addColorStop(0.7, cs[1] + '99');
      gr.addColorStop(0.93, cs[0] + 'ff');
      gr.addColorStop(1, cs[0] + '00');
      q.fillStyle = gr;
      q.fillRect(0, 0, 1, 100);
      return s;
    });
  }
  g.clearRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  const t = time * 0.22;
  for (let b = 0; b < 3; b++) {
    for (let x = 0; x < w; x += 2) {
      const u = x / w;
      const y = h * (0.52 + b * 0.12) + Math.sin(u * 5 + t * (1 + b * 0.3) + b * 2) * h * 0.13 + Math.sin(u * 13 - t * 1.7 + b) * h * 0.05;
      const len = h * (0.36 + 0.14 * Math.sin(u * 9 + t * 2 + b * 4) + 0.08 * Math.sin(u * 41 + t * 3));
      const a = Math.max(0, 0.32 + 0.3 * Math.sin(u * 7 - t * 1.3 + b * 1.7) + 0.14 * Math.sin(u * 57 + t * 5));
      if (a <= 0.02) continue;
      g.globalAlpha = Math.min(1, a);
      g.drawImage(gradA[b], x, y - len, 2, len);
    }
  }
  g.globalAlpha = 1;
}

// ---------- Schritt & Zeichnen ----------
let slow = 0;
export function step(dt, realDt, hold) {
  if (!scene || hold) return;
  time += dt;
  // Bei langsamen Geräten automatisch weniger Teilchen
  slow = slow * 0.97 + (realDt > 0.026 && realDt < 0.4 ? 0.03 : 0);
  if (slow > 0.7 && quality > 0.5) {
    quality -= 0.2;
    slow = 0;
    if (quality < 0.7 && !document.body.classList.contains('fxlow')) {
      document.body.classList.add('fxlow');
      resize(VW, lastScale);
    }
  }
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.t += dt;
    if (r.fount) {
      for (let n = 0; n < (lite ? 2 : 5); n++) add({ x: r.x + rand(-4, 4), y: r.y, vx: rand(-95, 95), vy: rand(-760, -420), g: 900, drag: 0.5, life: rand(0.8, 1.5), size: rand(7, 14), c: pick(r.cols), trail: 1.3, tw: 1 });
      if (r.t > r.d) rockets.splice(i, 1);
      continue;
    }
    const u = Math.min(1, r.t / r.d);
    const e = 1 - (1 - u) * (1 - u);
    r.x = r.x0 + (r.tx - r.x0) * e + Math.sin(r.t * 16) * 4;
    r.y = r.y0 + (r.ty - r.y0) * e;
    for (let n = 0; n < 2; n++) add({ x: r.x + rand(-3, 3), y: r.y + rand(0, 14), vx: rand(-26, 26), vy: rand(40, 150), g: 60, drag: 1, life: rand(0.25, 0.7), size: rand(6, 13), c: pick(COLORS.gold) });
    if (u >= 1) { rockets.splice(i, 1); explode(r.tx, r.ty, r.o); }
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    if (p.wait > 0) { p.wait -= dt; continue; }
    p.t += dt;
    if (p.t >= p.life) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
    const f = Math.exp(-p.drag * dt);
    p.vx *= f;
    p.vy = p.vy * f + p.g * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.conf) { p.r += p.vr * dt; p.x += Math.sin(time * 5 + p.r) * 40 * dt; }
  }
  draw();
}

function drawPart(g, p) {
  const u = p.t / p.life;
  const x = p.x - scroll;
  if (x < -400 || x > VW + 400) return;
  if (p.conf) {
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = u > 0.8 ? (1 - u) * 5 : 1;
    g.save();
    g.translate(x, p.y);
    g.rotate(p.r);
    g.scale(1, Math.cos(time * 7 + p.vr * 3));
    g.fillStyle = p.c;
    g.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
    g.restore();
    return;
  }
  g.globalCompositeOperation = 'lighter';
  if (p.soft) {
    const s = p.size * (p.a ? 1 : 1);
    g.globalCompositeOperation = p.a ? 'source-over' : 'lighter';
    g.globalAlpha = (p.a || 0.34) * (1 - u) * (1 - u);
    g.drawImage(soft(p.c), x - s / 2, p.y - s / 2, s, s);
    return;
  }
  let a = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4;
  if (p.tw && u > 0.35) a *= 0.35 + 0.65 * Math.abs(Math.sin(p.t * 22 + p.size * 9));
  const s = p.size * (p.spr ? 1 - u * 0.6 : 1.25 - u * 0.5);
  g.globalAlpha = a;
  if (p.trail) {
    const l = 0.055 * p.trail;
    g.strokeStyle = p.c;
    g.lineWidth = s * 0.26;
    g.lineCap = 'round';
    g.globalAlpha = a * 0.55;
    g.beginPath();
    g.moveTo(x, p.y);
    g.lineTo(x - p.vx * l, p.y - p.vy * l);
    g.stroke();
    g.globalAlpha = a;
  }
  g.drawImage(p.spr ? starSprite(p.c) : glow(p.c), x - s, p.y - s, s * 2, s * 2);
}

function draw() {
  // --- hinten ---
  const bulbs = scene.bulbs;
  if (dirtyB) { bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, back.width, back.height); }
  dirtyB = false;
  bx.setTransform(k, 0, 0, k, 0, 0);
  bx.globalCompositeOperation = 'lighter';
  if (bulbs) {
    for (const b of bulbs) {
      const x = b.x - scroll;
      if (x < -40 || x > VW + 40 || (b.on && !b.on())) continue;
      const mode = b.mode ? b.mode() : 0;
      let a = 0.55 + 0.45 * Math.sin(time * (b.sp || 2.4) + b.p);
      let c = b.c;
      if (mode === 1) { a = 0.9; c = '#ffd76a'; }
      else if (mode === 3) a = Math.floor(time * 4 + b.i) % 3 === 0 ? 1 : 0.12;
      else if (mode === 4) c = COLORS.bunt[Math.floor(time * 3 + b.y / 60) % 6];
      bx.globalAlpha = Math.max(0.08, a);
      const s = (b.s || 15) * (0.8 + a * 0.35);
      bx.drawImage(glow(c), x - s, b.y - s, s * 2, s * 2);
      dirtyB = true;
    }
  }
  for (const p of parts) if (!p.front && !(p.wait > 0)) { drawPart(bx, p); dirtyB = true; }
  for (const r of rockets) if (!r.fount) { bx.globalCompositeOperation = 'lighter'; bx.globalAlpha = 1; bx.drawImage(glow('#ffd76a'), r.x - scroll - 16, r.y - 16, 32, 32); dirtyB = true; }
  // Spiegelung im Fluss
  if (scene.water && dirtyB && parts.length && !lite) {
    const { y, h } = scene.water;
    bx.save();
    bx.globalCompositeOperation = 'lighter';
    bx.globalAlpha = 0.4;
    bx.translate(Math.sin(time * 3) * 2, y + h);
    bx.scale(1, -1);
    bx.drawImage(back, 0, 40 * k, back.width, (y - 40) * k, 0, 0, VW, h);
    bx.restore();
  }
  // --- vorne ---
  if (dirtyF) { fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, front.width, front.height); }
  dirtyF = false;
  fx.setTransform(k, 0, 0, k, 0, 0);
  if (snow.length) {
    fx.globalCompositeOperation = 'source-over';
    const step2 = lite ? 4 : quality < 0.7 ? 2 : 1;
    const dtS = 1 / 60;
    for (let i = 0; i < snow.length; i += step2) {
      const f = snow[i];
      f.y += f.v * dtS;
      if (f.y > H + 20) { f.y = -20; f.x = Math.random() * 2000; }
      let x = (f.x + Math.sin(time * 0.8 + f.p) * 26 - scroll * (0.25 + f.d * 0.95)) % (VW + 60);
      if (x < 0) x += VW + 60;
      x -= 30;
      const rf = scene.roof;
      if (rf && f.y > rf.y && x + scroll > rf.x1 && x + scroll < rf.x2) continue; // in der Stube schneit es nicht
      if (f.f) {
        fx.globalAlpha = 0.8;
        fx.save();
        fx.translate(x, f.y);
        fx.rotate(time * 0.6 + f.p);
        fx.drawImage(flakeSprite(), -f.r, -f.r, f.r * 2, f.r * 2);
        fx.restore();
      } else {
        fx.globalAlpha = 0.45 + f.d * 0.45;
        fx.drawImage(soft('#ffffff'), x - f.r, f.y - f.r, f.r * 2, f.r * 2);
      }
    }
    dirtyF = true;
  }
  if (floats.length && !lite) {
    fx.globalCompositeOperation = 'lighter';
    for (const f of floats) {
      const kind = scene.amb;
      let x = (f.x * (VW + 80) + Math.sin(time * 0.3 * f.d + f.p) * 70 - scroll * (0.7 + f.d * 0.3)) % (VW + 80);
      if (x < 0) x += VW + 80;
      const y = kind === 'blaetter' ? ((f.y * H + time * 26 * f.d) % 700) : kind === 'glanz' ? 640 + f.y * 150 : 90 + f.y * 590 + Math.sin(time * 0.5 * f.d + f.p) * 40;
      const tw = 0.5 + 0.5 * Math.sin(time * (kind === 'gluehwuermchen' ? 1.6 : 0.9) + f.p * 3);
      if (kind === 'staub') { fx.globalAlpha = 0.12 + tw * 0.2; fx.drawImage(soft('#fff6d8'), x, y, 7 * f.s, 7 * f.s); }
      else if (kind === 'gluehwuermchen') { fx.globalAlpha = tw * 0.9; fx.drawImage(glow('#d7ff6a'), x, y, 18 * f.s, 18 * f.s); }
      else if (kind === 'blaetter') { fx.globalAlpha = 0.5; fx.drawImage(soft('#ffffff'), x, y, 9 * f.s, 9 * f.s); }
      else { fx.globalAlpha = tw * tw * 0.8; const s = 20 * f.s * (0.5 + tw * 0.5); fx.drawImage(starSprite('#ffd76a'), x - s / 2, y - s / 2, s, s); }
    }
    dirtyF = true;
  }
  for (const p of parts) if (p.front && !(p.wait > 0)) { drawPart(fx, p); dirtyF = true; }
  fx.globalAlpha = 1;
  bx.globalAlpha = 1;
  if (scene.aurora && !lite && auroraTick++ % (quality < 0.7 ? 8 : 3) === 0) {
    const c = document.querySelector('.scene.active canvas.aurora');
    if (c) aurora(c);
  }
}
