// Figuren-Zeichnung (SVG) und Katalog aller Gegenstände.

export const SKINS = ['#ffe3cf', '#f8c9a0', '#e0a46e', '#b97a4a', '#8a5530', '#5e3a22', '#ffc4d6', '#bdf0a4', '#b8d8ff'];
export const HAIR_STYLES = [
  ['kurz', 'Kurz'], ['lang', 'Lang'], ['zoepfe', 'Zöpfe'], ['afro', 'Locken'],
  ['dutt', 'Dutt'], ['irokese', 'Irokese'], ['pony', 'Pony'], ['glatze', 'Glatze'],
];
export const HAIR_COLORS = ['#3b2416', '#111111', '#f2c94c', '#c8501e', '#ff7eb6', '#4f8cff', '#9b5de5', '#2ec4b6', '#eeeeee'];
export const CLOTH_COLORS = ['#ff595e', '#ff924c', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff6fb5', '#00bbf9', '#ffffff', '#333333'];
export const SHIRT_STYLES = [['tshirt', 'T-Shirt'], ['streifen', 'Streifen'], ['pulli', 'Pulli'], ['kleid', 'Kleid']];
export const HATS = [['', 'Kein Hut'], ['cap', 'Kappe'], ['krone', 'Krone'], ['schleife', 'Schleife'], ['zylinder', 'Zylinder'], ['sonnenhut', 'Sonnenhut']];
export const GLASSES = [['', 'Keine'], ['rund', 'Brille'], ['sonne', 'Sonnenbrille']];
// Freischaltbar über den Vokabel-Trainer
export const HATS_EXTRA = [['kopfhoerer', 'Kopfhörer'], ['ninja', 'Ninja-Band'], ['pirat', 'Piratenhut'], ['einhorn', 'Einhorn-Horn'], ['helm', 'Astronautenhelm']];
export const GLASSES_EXTRA = [['herz', 'Herzbrille'], ['stern', 'Sternbrille']];
export const HAIR_COLORS_EXTRA = ['#ffd700', 'rainbow'];
export const EXTRAS = [['', 'Kein Extra'], ['umhang', 'Umhang'], ['fluegel', 'Flügel'], ['jetpack', 'Jetpack'], ['glitzer', 'Glitzer']];

// Fest- und Boutique-Mode (das meiste frei, Luxus-Teile gibt es für Toki-Taler)
export const festYear = (d = new Date()) => d.getFullYear() + (d.getMonth() > 5 ? 1 : 0);
export const STYLES_FEST = [['hoodie', 'Hoodie'], ['xpulli', 'Weihnachtspulli'], ['santa', 'Weihnachtsmantel'], ['anzug', 'Anzug mit Fliege'], ['glitzer', 'Glitzerkleid'], ['ballkleid', 'Ballkleid'], ['mantel', 'Plüschmantel']];
export const HATS_FEST = [['santa', 'Weihnachtsmütze'], ['geweih', 'Rentier-Geweih'], ['elf', 'Elfenmütze'], ['bommel', 'Bommelmütze'], ['party', 'Partyhut'], ['barett', 'Barett'], ['tiara', 'Diamant-Diadem']];
export const GLASSES_FEST = [['neujahr', 'Neujahrs-Brille'], ['diva', 'Diva-Brille']];
export const EXTRAS_FEST = [['schal', 'Schal'], ['kette', 'Perlenkette'], ['tasche', 'Handtasche'], ['boa', 'Federboa'], ['schmetterling', 'Feenflügel']];
export const BEARDS = [['', 'Kein Bart'], ['schnurr', 'Schnurrbart'], ['voll', 'Rauschebart']];
const DRESSES = ['kleid', 'ballkleid', 'glitzer'];
export const isDress = (st) => DRESSES.includes(st);

const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function randomLook() {
  return {
    skin: pick(SKINS),
    hair: pick(HAIR_STYLES)[0],
    hc: pick(HAIR_COLORS),
    style: pick(SHIRT_STYLES)[0],
    shirt: pick(CLOTH_COLORS),
    pants: pick(CLOTH_COLORS),
    shoes: pick(CLOTH_COLORS),
    hat: Math.random() < 0.3 ? pick(HATS.slice(1))[0] : '',
    glasses: Math.random() < 0.2 ? pick(GLASSES.slice(1))[0] : '',
    eyes: pick(['#5a3a22', '#2f6db5', '#3c7a3a', '#7a8a99', '#8a5a2b', '#6a4c93']),
  };
}

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  r = Math.round((t - r) * p + r);
  g = Math.round((t - g) * p + g);
  b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

let uid = 0;

function hairBack(L, g) {
  const c = `url(#${g}h)`;
  const d = shade(L.hc, -0.3);
  switch (L.hair) {
    case 'lang':
      return `<path d="M10 56 Q2 132 22 150 L98 150 Q118 132 110 56 Z" fill="${c}"/>
        <path d="M18 70 Q14 112 26 142 M102 70 Q106 112 94 142 M30 84 Q28 116 36 146 M90 84 Q92 116 84 146" stroke="${d}" stroke-width="2.5" fill="none" opacity=".55"/>`;
    case 'pony':
      return `<path d="M12 56 Q8 106 24 116 L96 116 Q112 106 108 56 Z" fill="${c}"/>
        <path d="M20 74 Q18 100 28 112 M100 74 Q102 100 92 112" stroke="${d}" stroke-width="2.5" fill="none" opacity=".55"/>`;
    case 'afro':
      return `<circle cx="60" cy="52" r="62" fill="${c}"/>` +
        [[14, 30], [30, 8], [60, -2], [90, 8], [106, 30], [118, 62], [2, 62], [10, 92], [110, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${L.hc}"/>`).join('') +
        [[24, 40], [50, 14], [84, 20], [100, 56], [16, 76]].map(([x, y]) => `<path d="M${x} ${y} q6 -6 12 0" stroke="${d}" stroke-width="2.4" fill="none" opacity=".6"/>`).join('');
    default: return '';
  }
}

function hairFront(L, g) {
  const c = `url(#${g}h)`;
  const d = shade(L.hc, -0.3);
  const hi = shade(L.hc, 0.4);
  const hiStroke = (dd) => `<path d="${dd}" stroke="${hi}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
  switch (L.hair) {
    case 'kurz':
      return `<path d="M13 60 Q10 12 60 11 Q110 12 107 60 Q102 40 86 33 Q72 44 52 36 Q34 34 22 46 Q16 52 13 60Z" fill="${c}"/>
        <path d="M86 33 Q74 40 60 37 M52 36 Q40 36 28 44" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/>` + hiStroke('M30 26 Q50 14 74 18 M80 20 Q96 26 100 40');
    case 'pony':
      return `<path d="M13 62 Q10 11 60 11 Q110 11 107 62 L101 46 Q60 54 19 46Z" fill="${c}"/>
        <path d="M30 48 L32 38 M44 50 L45 38 M58 51 L58 38 M72 50 L71 38 M86 48 L84 38" stroke="${d}" stroke-width="2" opacity=".55"/>` + hiStroke('M28 26 Q52 14 80 18');
    case 'lang':
      return `<path d="M13 64 Q8 11 62 11 Q112 13 107 64 Q99 36 72 29 Q50 46 21 53 Z" fill="${c}"/>
        <path d="M72 29 Q64 42 44 48" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/>` + hiStroke('M26 30 Q46 16 70 18 M22 42 Q40 28 60 27 M78 22 Q96 28 102 46');
    case 'zoepfe': {
      const braid = (x) => [70, 86, 102, 116].map((y, i) => `<ellipse cx="${x}" cy="${y}" rx="${13 - i * 1.5}" ry="10" fill="${c}"/><path d="M${x - 8} ${y - 2} q8 6 16 0" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/>`).join('');
      return `${braid(7)}${braid(113)}
        <circle cx="7" cy="126" r="5" fill="${L.hc}"/><circle cx="113" cy="126" r="5" fill="${L.hc}"/>
        <rect x="1" y="118" width="12" height="6" rx="3" fill="#ff595e"/><rect x="107" y="118" width="12" height="6" rx="3" fill="#ff595e"/>
        <path d="M14 60 Q12 11 60 11 Q108 11 106 60 Q96 30 60 28 Q24 30 14 60Z" fill="${c}"/>
        <path d="M60 12 L60 29" stroke="${d}" stroke-width="3"/>` + hiStroke('M30 26 Q42 16 56 15 M66 15 Q80 16 92 26');
    }
    case 'afro':
      return [[22, 40, 17], [40, 24, 19], [60, 19, 19], [80, 24, 19], [98, 40, 17]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('') +
        [[34, 20], [58, 12], [80, 18]].map(([x, y]) => `<path d="M${x} ${y} q6 -5 12 0" stroke="${hi}" stroke-width="2.5" fill="none" opacity=".6"/>`).join('');
    case 'dutt':
      return `<circle cx="60" cy="4" r="18" fill="${c}"/><path d="M48 0 q12 -10 24 0 M50 10 q10 6 20 0" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/>
        <rect x="44" y="14" width="32" height="6" rx="3" fill="#ff6fb5"/>
        <path d="M14 60 Q12 12 60 12 Q108 12 106 60 Q96 34 60 30 Q24 34 14 60Z" fill="${c}"/>` + hiStroke('M28 30 Q44 20 58 20 M66 20 Q84 22 94 32');
    case 'irokese':
      return `<path d="M42 24 L46 -14 L54 16 L60 -20 L66 16 L74 -14 L78 24 Q60 16 42 24Z" fill="${c}"/>
        <path d="M48 16 L47 0 M60 14 L60 -6 M72 16 L73 0" stroke="${hi}" stroke-width="2" opacity=".6"/>
        <path d="M18 50 Q24 30 42 22 M102 50 Q96 30 78 22" stroke="${d}" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/>`;
    case 'glatze':
      return `<ellipse cx="42" cy="26" rx="13" ry="7" fill="#fff" opacity=".35"/><ellipse cx="50" cy="20" rx="5" ry="3" fill="#fff" opacity=".4"/>`;
    default: return '';
  }
}

function hat(L) {
  switch (L.hat) {
    case 'cap':
      return `<path d="M15 46 Q15 4 60 4 Q105 4 105 46 Z" fill="#ff595e"/><path d="M15 46 Q15 4 60 4 Q30 10 26 46Z" fill="#fff" opacity=".18"/>
        <path d="M60 5 L60 45 M38 10 Q34 26 34 46 M82 10 Q86 26 86 46" stroke="#c1121f" stroke-width="1.6" fill="none" opacity=".7"/>
        <path d="M58 40 Q100 32 126 46 Q100 52 58 47Z" fill="#c1121f"/><path d="M62 44 Q100 38 122 46" stroke="#ff8a8f" stroke-width="2" fill="none"/>
        <circle cx="60" cy="6" r="5" fill="#c1121f"/><circle cx="45" cy="26" r="2" fill="#c1121f"/><circle cx="75" cy="26" r="2" fill="#c1121f"/>`;
    case 'krone':
      return `<path d="M24 34 L22 2 L38 18 L50 -6 L60 14 L70 -6 L82 18 L98 2 L96 34 Z" fill="#ffcc33" stroke="#d99a00" stroke-width="3" stroke-linejoin="round"/>
        <path d="M27 30 L26 10 L36 22 L50 4 L52 12 Z" fill="#fff6c2" opacity=".6"/><rect x="24" y="28" width="72" height="7" fill="#e0a800"/>
        <circle cx="42" cy="24" r="4.5" fill="#e63946"/><circle cx="60" cy="22" r="5.5" fill="#1982c4"/><circle cx="78" cy="24" r="4.5" fill="#2a9d8f"/>
        <circle cx="41" cy="23" r="1.5" fill="#fff"/><circle cx="59" cy="20" r="2" fill="#fff"/><circle cx="77" cy="23" r="1.5" fill="#fff"/>
        <circle cx="22" cy="2" r="3.5" fill="#fff6c2"/><circle cx="50" cy="-6" r="3.5" fill="#fff6c2"/><circle cx="70" cy="-6" r="3.5" fill="#fff6c2"/><circle cx="98" cy="2" r="3.5" fill="#fff6c2"/>`;
    case 'schleife':
      return `<path d="M84 18 L62 0 Q58 18 62 36Z M84 18 L106 0 Q110 18 106 36Z" fill="#ff6fb5" stroke="#d6457f" stroke-width="2" stroke-linejoin="round"/>
        <path d="M66 8 Q70 18 66 28 M102 8 Q98 18 102 28" stroke="#d6457f" stroke-width="2" fill="none" opacity=".7"/>
        <path d="M66 4 L74 12" stroke="#fff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/><circle cx="84" cy="18" r="7.5" fill="#e0458f"/><circle cx="82" cy="16" r="2.5" fill="#fff" opacity=".5"/>`;
    case 'zylinder':
      return `<rect x="32" y="-34" width="56" height="54" rx="5" fill="#2b2b2b"/><rect x="36" y="-30" width="10" height="44" rx="4" fill="#fff" opacity=".12"/>
        <rect x="32" y="4" width="56" height="10" fill="#c1121f"/><rect x="32" y="4" width="56" height="3" fill="#ff6b6b" opacity=".6"/>
        <ellipse cx="60" cy="20" rx="46" ry="8" fill="#1e1e1e"/><ellipse cx="60" cy="18" rx="40" ry="4" fill="#3a3a3a"/>`;
    case 'kopfhoerer':
      return `<path d="M10 66 Q8 -6 60 -6 Q112 -6 110 66" stroke="#2b2b33" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M14 50 Q16 2 60 0" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>
        <rect x="-2" y="48" width="24" height="38" rx="10" fill="#ff6fb5"/><rect x="98" y="48" width="24" height="38" rx="10" fill="#ff6fb5"/>
        <rect x="-2" y="48" width="24" height="12" rx="6" fill="#fff" opacity=".3"/><rect x="98" y="48" width="24" height="12" rx="6" fill="#fff" opacity=".3"/>
        <circle cx="10" cy="67" r="5" fill="#2b2b33"/><circle cx="110" cy="67" r="5" fill="#2b2b33"/>`;
    case 'ninja':
      return `<rect x="12" y="30" width="96" height="14" rx="5" fill="#e63946"/><rect x="12" y="30" width="96" height="4" rx="2" fill="#ff8a8f"/>
        <path d="M104 36 q20 -2 26 14 q-12 -6 -24 -6z M104 38 q22 8 22 26 q-8 -12 -22 -18z" fill="#c1121f"/><circle cx="60" cy="37" r="5" fill="#fff"/>`;
    case 'pirat':
      return `<path d="M4 34 Q60 -40 116 34 Q60 18 4 34Z" fill="#1d1d1d"/><path d="M4 34 Q60 18 116 34" stroke="#d4a017" stroke-width="3" fill="none"/>
        <circle cx="60" cy="10" r="8" fill="#fff"/><circle cx="57" cy="9" r="2" fill="#1d1d1d"/><circle cx="63" cy="9" r="2" fill="#1d1d1d"/>
        <path d="M50 22 L70 14 M50 14 L70 22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    case 'einhorn': {
      const horn = '<linearGradient id="unihorn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd1f0"/><stop offset=".5" stop-color="#fff6c2"/><stop offset="1" stop-color="#c9b6ff"/></linearGradient>';
      return `<defs>${horn}</defs><path d="M50 16 L60 -42 L70 16Z" fill="url(#unihorn)" stroke="#e0a8d8" stroke-width="2" stroke-linejoin="round"/>
        <path d="M52 6 L68 0 M54 -6 L66 -11 M56 -18 L64 -22" stroke="#e0a8d8" stroke-width="2"/>
        ${[[30, 20, '#ff6fb5'], [44, 12, '#ffca3a'], [76, 12, '#8ac926'], [90, 20, '#00bbf9']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}`;
    }
    case 'helm':
      return `<circle cx="60" cy="58" r="64" fill="#bfe9ff" opacity=".22"/><circle cx="60" cy="58" r="64" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/>
        <path d="M22 26 Q40 2 70 0" stroke="#fff" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/><circle cx="96" cy="26" r="5" fill="#fff" opacity=".7"/>
        <rect x="18" y="112" width="84" height="14" rx="7" fill="#d9e2ea"/><rect x="18" y="112" width="84" height="4" rx="2" fill="#fff"/><circle cx="60" cy="119" r="4" fill="#e63946"/>`;
    case 'sonnenhut':
      return `<ellipse cx="60" cy="26" rx="66" ry="13" fill="#e9b94f"/><ellipse cx="60" cy="24" rx="60" ry="9" fill="#f6d186"/>
        <path d="M6 26 Q60 34 114 26" stroke="#c99a3a" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>
        <ellipse cx="60" cy="16" rx="36" ry="22" fill="#f6d186"/><path d="M30 14 Q40 -2 60 -4" stroke="#fff3c4" stroke-width="3" fill="none" opacity=".7"/>
        <rect x="25" y="16" width="70" height="9" fill="#ff6fb5"/><path d="M25 22 h70" stroke="#d6457f" stroke-width="1.5"/>
        <circle cx="90" cy="14" r="9" fill="#ff595e"/><circle cx="84" cy="10" r="5" fill="#ff8a8f"/><circle cx="90" cy="14" r="3.5" fill="#ffca3a"/>`;
    case 'santa':
      return `<path d="M16 34 Q22 -26 70 -26 Q112 -22 122 26 Q112 12 98 10 Q106 22 104 34Z" fill="#e02435"/><path d="M16 34 Q22 -26 70 -26 Q40 -14 34 34Z" fill="#fff" opacity=".18"/>
        <path d="M98 10 Q84 -6 64 -8 M104 34 Q104 18 92 6" stroke="#a30f20" stroke-width="2.5" fill="none" opacity=".7"/>
        <rect x="8" y="24" width="104" height="19" rx="9.5" fill="#fff"/><path d="M14 38 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q4 4 8 0" stroke="#d5e2f0" stroke-width="3" fill="none"/>
        <circle cx="122" cy="32" r="12" fill="#fff"/><circle cx="119" cy="28" r="5" fill="#eef5fc"/><path d="M114 38 q8 8 16 -2" stroke="#d5e2f0" stroke-width="2.5" fill="none"/>`;
    case 'geweih': {
      const horn = (sx) => `<g transform="translate(60 0) scale(${sx} 1)"><path d="M18 14 Q24 -14 40 -34 M26 -10 Q40 -10 48 -20 M33 -24 Q28 -36 30 -42" stroke="#8a5a30" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 10 Q25 -14 39 -32" stroke="#c08a55" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
      return `${horn(1)}${horn(-1)}<path d="M18 34 Q60 -6 102 34" stroke="#e02435" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M22 28 Q60 -6 98 28" stroke="#ff8a8f" stroke-width="2" fill="none"/>
        <circle cx="60" cy="12" r="6" fill="#ffd166"/><path d="M57 13 h6" stroke="#a8741a" stroke-width="2"/><circle cx="60" cy="71" r="7" fill="#ff2d3f"/><circle cx="57.500" cy="68.500" r="2.300" fill="#fff" opacity=".85"/>`;
    }
    case 'elf':
      return `<path d="M14 36 Q26 -20 74 -40 Q92 -44 98 -30 Q86 -30 88 -14 Q104 8 106 36Z" fill="#2fa84f"/><path d="M14 36 Q26 -20 74 -40 Q44 -10 40 36Z" fill="#fff" opacity=".16"/>
        <path d="M10 36 l8 -13 l12 11 l12 -13 l12 13 l6 -9 l12 9 l12 -13 l12 13 l8 -10 l6 12 q-50 12 -100 0z" fill="#e02435"/><circle cx="98" cy="-28" r="7" fill="#ffd166"/><circle cx="96" cy="-30" r="2.500" fill="#fff"/>
        <path d="M6 54 L-14 38 L6 72Z M114 54 L134 38 L114 72Z" fill="${L.skin}" stroke="${shade(L.skin, -0.16)}" stroke-width="2" stroke-linejoin="round"/>`;
    case 'bommel':
      return `<path d="M14 44 Q14 -8 60 -8 Q106 -8 106 44Z" fill="#39a9ff"/><path d="M22 26 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l8 6" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M34 8 l8 -6 l9 6 l9 -6 l9 6 l9 -6 l8 6" stroke="#ff6fb5" stroke-width="4" fill="none"/>
        <rect x="8" y="33" width="104" height="17" rx="8" fill="#1f7fd0"/>${[18, 30, 42, 54, 66, 78, 90, 102].map((x) => `<path d="M${x} 35 v13" stroke="#fff" stroke-width="2" opacity=".35"/>`).join('')}
        <circle cx="60" cy="-16" r="16" fill="#fff"/><circle cx="54" cy="-21" r="6" fill="#f2f8ff"/><path d="M48 -10 q12 12 24 -2 M50 -24 l-5 -4 M66 -29 l3 -6 M74 -14 l7 0" stroke="#cfe0f2" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    case 'party':
      return `<path d="M32 26 L60 -48 L88 26 Q60 36 32 26Z" fill="#8a4dff"/><path d="M32 26 L60 -48 L56 31Z" fill="#fff" opacity=".22"/>
        <path d="M37 13 Q60 24 83 13 M45 -8 Q60 0 75 -8 M52 -28 Q60 -24 68 -28" stroke="#ffd166" stroke-width="5" fill="none"/>${[[48, 4, '#ff6fb5'], [68, 6, '#39e0c8'], [60, -16, '#fff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join('')}
        <circle cx="60" cy="-48" r="9" fill="#ff6fb5"/><path d="M60 -48 l-13 -8 M60 -48 l13 -8 M60 -48 l0 -16 M60 -48 l-9 9 M60 -48 l10 8" stroke="#ff6fb5" stroke-width="4" stroke-linecap="round"/>`;
    case 'barett':
      return `<ellipse cx="66" cy="16" rx="56" ry="21" fill="#c81d4e" transform="rotate(-8 66 16)"/><ellipse cx="52" cy="8" rx="28" ry="8" fill="#fff" opacity=".2" transform="rotate(-12 52 8)"/><path d="M18 34 Q60 16 102 30" stroke="#8d0f34" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M66 -4 q-2 -10 6 -12" stroke="#8d0f34" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    case 'tiara':
      return `<path d="M20 36 Q24 16 34 20 Q40 2 48 12 Q54 -16 60 -18 Q66 -16 72 12 Q80 2 86 20 Q96 16 100 36 Q60 18 20 36Z" fill="#f4f8ff" stroke="#a9b9d4" stroke-width="2.500" stroke-linejoin="round"/>
        <path d="M22 35 Q60 17 98 35" stroke="#fff" stroke-width="4" fill="none"/><path d="M60 -12 l8 11 l-8 13 l-8 -13z" fill="#ff7cc8"/><path d="M60 -12 l8 11 h-16z" fill="#ffc4e6"/>
        ${[[40, 17, '#8fd8ff'], [80, 17, '#8fd8ff'], [28, 27, '#d3a6ff'], [92, 27, '#d3a6ff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="${c}"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.500" fill="#fff"/>`).join('')}
        ${[[60, -18], [40, 4], [84, 6]].map(([x, y], i) => `<path class="tw" style="animation-delay:${i * 0.4}s" d="M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5}Z" fill="#fff"/>`).join('')}`;
    default: return '';
  }
}

function beard(L) {
  if (L.beard === 'schnurr') return `<path d="M60 78 Q48 70 36 80 Q28 86 24 78 Q30 98 48 90 Q56 87 60 80 Q64 87 72 90 Q90 98 96 78 Q92 86 84 80 Q72 70 60 78Z" fill="#5a3a22"/><path d="M40 80 q8 -5 16 0 M64 80 q8 -5 16 0" stroke="#9a6a42" stroke-width="2" fill="none"/>`;
  if (L.beard === 'voll') {
    return `<path d="M13 66 Q14 86 30 82 Q44 70 60 77 Q76 70 90 82 Q106 86 107 66 Q114 112 92 128 Q80 146 60 148 Q40 146 28 128 Q6 112 13 66Z" fill="#fff"/><path d="M24 92 q4 20 16 30 M42 100 q2 22 12 34 M78 100 q-2 22 -12 34 M96 92 q-4 20 -16 30 M60 104 v34" stroke="#d3e0ee" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M60 80 Q46 70 33 82 Q44 96 60 86 Q76 96 87 82 Q74 70 60 80Z" fill="#f6faff" stroke="#d3e0ee" stroke-width="1.500"/><path d="M52 92 q8 8 16 0z" fill="#8c2f39"/>`;
  }
  return '';
}

function glasses(L) {
  if (L.glasses === 'neujahr') {
    const [a, b, c, d] = String(festYear());
    const t = (x, n, col) => `<text x="${x}" y="77" font-size="34" font-weight="900" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif">${n}</text>`;
    return `<g fill="rgba(255,255,255,.25)" stroke="#ffc42e" stroke-width="5"><circle cx="43" cy="62" r="14"/><circle cx="77" cy="62" r="14"/></g><path d="M29 58 L16 54 M91 58 L104 54" stroke="#ffc42e" stroke-width="4"/>
      <g transform="translate(0 -25)">${t(26, a, '#ff4d9e')}${t(48, b, '#ff9a1f')}${t(71, c, '#23c26b')}${t(94, d, '#3a8dff')}</g>`;
  }
  if (L.glasses === 'diva') {
    const lens = (sx) => `<g transform="translate(60 0) scale(${sx} 1)"><path d="M5 56 Q20 48 44 42 Q42 74 22 76 Q6 76 5 56Z" fill="#3a1030" stroke="#ff4fa3" stroke-width="4" stroke-linejoin="round"/><path d="M12 58 Q22 52 34 50" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/><circle cx="40" cy="47" r="2.600" fill="#fff"/><circle cx="34" cy="49.500" r="2" fill="#ffe08a"/></g>`;
    return `${lens(1)}${lens(-1)}<path d="M55 58 h10" stroke="#ff4fa3" stroke-width="4"/>`;
  }
  if (L.glasses === 'rund') {
    return `<g fill="rgba(220,240,255,.28)" stroke="#2f3b52" stroke-width="3.5"><circle cx="43" cy="62" r="13"/><circle cx="77" cy="62" r="13"/></g>
      <path d="M35 55 l5 -3 M69 55 l5 -3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <path d="M56 61 Q60 56 64 61 M30 60 L16 56 M90 60 L104 56" stroke="#2f3b52" stroke-width="3" fill="none"/>`;
  }
  if (L.glasses === 'herz' || L.glasses === 'stern') {
    const shape = (x) => L.glasses === 'herz'
      ? `<path d="M${x} 72 C${x - 22} 58 ${x - 14} 44 ${x} 54 C${x + 14} 44 ${x + 22} 58 ${x} 72Z" fill="#ff6fb5" stroke="#d6336c" stroke-width="2.5"/>`
      : `<path d="M${x} 46 l4.5 9.5 10.5 1.2 -7.8 7.2 2.2 10.4 -9.4 -5.4 -9.4 5.4 2.2 -10.4 -7.8 -7.2 10.5 -1.2z" fill="#ffca3a" stroke="#e09f00" stroke-width="2.5" stroke-linejoin="round"/>`;
    return `${shape(43)}${shape(77)}<path d="M53 59 L67 59 M28 58 L16 55 M92 58 L104 55" stroke="${L.glasses === 'herz' ? '#d6336c' : '#e09f00'}" stroke-width="3"/>
      <path d="M36 56 l4 -2 M70 56 l4 -2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`;
  }
  if (L.glasses === 'sonne') {
    return `<rect x="27" y="52" width="31" height="21" rx="9" fill="#1d1d2b"/><rect x="62" y="52" width="31" height="21" rx="9" fill="#1d1d2b"/>
      <rect x="29" y="54" width="27" height="8" rx="4" fill="#5b5f8a" opacity=".55"/><rect x="64" y="54" width="27" height="8" rx="4" fill="#5b5f8a" opacity=".55"/>
      <path d="M58 59 L62 59 M27 58 L16 55 M93 58 L104 55" stroke="#1d1d2b" stroke-width="3.5"/>
      <path d="M33 58 L41 57 M68 58 L76 57" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>`;
  }
  return '';
}

function extraBack(L) {
  switch (L.extra) {
    case 'umhang':
      return `<path d="M38 102 Q20 150 10 204 Q60 214 110 204 Q100 150 82 102Z" fill="#c1121f"/><path d="M38 102 Q24 150 18 200 Q40 206 60 207 Q44 150 46 104Z" fill="#000" opacity=".15"/>
        <path d="M30 150 Q36 180 34 200 M90 150 Q86 180 88 200" stroke="#8f0d17" stroke-width="2" fill="none"/>`;
    case 'fluegel': {
      const wing = (sx) => `<g transform="translate(60 112) scale(${sx} 1)"><g class="wing"><path d="M6 0 Q60 -70 96 -46 Q84 -24 70 -18 Q82 -6 66 4 Q74 16 56 18 Q36 24 6 10Z" fill="#fff" stroke="#d8e6f5" stroke-width="2"/>
        <path d="M14 4 Q50 -30 84 -40 M14 8 Q46 -6 66 -12 M14 10 Q40 6 56 10" stroke="#c9dbee" stroke-width="2" fill="none"/></g></g>`;
      return wing(1) + wing(-1);
    }
    case 'schmetterling': {
      const w = (sx) => `<g transform="translate(60 112) scale(${sx} 1)"><g class="wing"><path d="M6 0 Q30 -76 88 -70 Q104 -30 62 -4 Q98 6 82 44 Q50 62 8 14Z" fill="#b8f1ff" opacity=".86" stroke="#ff8ad8" stroke-width="3"/><path d="M12 -4 Q40 -52 78 -58 Q84 -30 52 -10Z" fill="#ff9ee2" opacity=".65"/><path d="M16 10 Q50 6 72 26 Q56 46 16 14Z" fill="#c9a6ff" opacity=".75"/><circle cx="74" cy="-48" r="5" fill="#fff"/><circle cx="66" cy="28" r="4" fill="#fff"/></g></g>`;
      return w(1) + w(-1);
    }
    case 'jetpack':
      return `${[-2, 96].map((x) => `<rect x="${x}" y="90" width="26" height="64" rx="12" fill="#9aa5b1"/><rect x="${x + 3}" y="92" width="8" height="58" rx="4" fill="#fff" opacity=".45"/><path d="M${x} 104 a13 13 0 0 1 26 0" fill="#e63946"/><rect x="${x + 4}" y="150" width="18" height="8" rx="3" fill="#555"/>
        <g class="jetflame"><path d="M${x + 4} 158 Q${x + 13} 204 ${x + 22} 158Z" fill="#ff9f1c"/><path d="M${x + 8} 158 Q${x + 13} 184 ${x + 18} 158Z" fill="#ffd60a"/></g>`).join('')}`;
    default: return '';
  }
}

function extraFront(L) {
  if (L.extra === 'schal') return `<path d="M34 98 Q60 116 86 98 L86 108 Q60 126 34 108Z" fill="#ff4d5e"/><path d="M70 108 L82 108 L88 154 L70 156Z" fill="#e02435"/>${[[42, 104], [54, 109], [66, 109], [78, 104]].map(([x, y]) => `<path d="M${x} ${y} l3 9" stroke="#fff" stroke-width="4"/>`).join('')}<path d="M72 122 l13 -1 M73 136 l14 -1" stroke="#fff" stroke-width="4"/><path d="M71 156 v6 M76 156 v6 M81 155 v6 M86 154 v6" stroke="#ff4d5e" stroke-width="2.500"/>`;
  if (L.extra === 'kette') return `${[...Array(11)].map((_, i) => { const a = (i / 10) * Math.PI; const x = 60 - Math.cos(a) * 18, y = 101 + Math.sin(a) * 19; return `<circle cx="${x}" cy="${y}" r="3.600" fill="#fffaf2" stroke="#d8c6b0" stroke-width=".8"/><circle cx="${x - 1}" cy="${y - 1.2}" r="1.200" fill="#fff"/>`; }).join('')}<path d="M60 121 l6 7 l-6 9 l-6 -9z" fill="#ff7cc8" stroke="#fff" stroke-width="1.500"/>`;
  if (L.extra === 'boa') return `${[...Array(15)].map((_, i) => { const a = (i / 14) * Math.PI; return `<circle cx="${60 - Math.cos(a) * 31}" cy="${100 + Math.sin(a) * 18}" r="9" fill="${i % 2 ? '#ff7cc8' : '#ff9fd8'}"/>`; }).join('')}${[112, 124, 136, 148, 160].map((y, i) => `<circle cx="${28 - (i % 2) * 3}" cy="${y}" r="8.500" fill="${i % 2 ? '#ff7cc8' : '#ff9fd8'}"/><circle cx="${92 + (i % 2) * 3}" cy="${y}" r="8.500" fill="${i % 2 ? '#ff9fd8' : '#ff7cc8'}"/>`).join('')}`;
  if (L.extra === 'tasche') return `<path d="M20 148 Q22 126 31 148" stroke="#d9a520" stroke-width="3.500" fill="none"/><path d="M8 148 h32 l4 26 q-20 6 -40 0z" fill="#ff4fa3"/><path d="M8 148 h32 l1.500 9 q-17 9 -35 0z" fill="#d92f83"/><circle cx="24" cy="160" r="4" fill="#ffd76a" stroke="#c08a10" stroke-width="1"/><path d="M11 152 l-2 18" stroke="#fff" stroke-width="2.500" opacity=".45" stroke-linecap="round"/>`;
  if (L.extra === 'umhang') return `<circle cx="44" cy="104" r="5" fill="#ffd166"/><circle cx="76" cy="104" r="5" fill="#ffd166"/><path d="M44 104 Q60 112 76 104" stroke="#ffd166" stroke-width="2.5" fill="none"/>`;
  if (L.extra === 'jetpack') return `<path d="M42 100 L42 138 M78 100 L78 138" stroke="#444" stroke-width="5" stroke-linecap="round"/><rect x="38" y="118" width="44" height="7" rx="3" fill="#444"/><circle cx="60" cy="121" r="5" fill="#ffca3a"/>`;
  return '';
}

function glitter() {
  return `<g class="glitter">${[[2, 10], [116, 30], [-6, 120], [122, 140], [20, 190], [104, 92], [56, -30]].map(([x, y], i) =>
    `<path class="tw" style="animation-delay:${i * 0.25}s" d="M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5}Z" fill="${['#ffd166', '#ff6fb5', '#8ef', '#fff'][i % 4]}"/>`).join('')}</g>`;
}

export const EYE_COLORS = ['#5a3a22', '#2f6db5', '#3c7a3a', '#7a8a99', '#8a5a2b', '#6a4c93'];

// Figur im 120×210-Koordinatensystem, Füße unten Mitte. Detaillierter Stil mit Schattierung.
export function charSVG(L0, sit = false, itemOnly = false) {
  const rainbow = L0.hc === 'rainbow';
  const L = { ...L0 };
  if (rainbow) L.hc = '#ff6fb5';
  if (L.style === 'santa') L.shirt = '#e02435';
  const g = 'cg' + ++uid + '-';
  const sk = L.skin;
  const skL = shade(sk, 0.35);
  const skD = shade(sk, -0.16);
  const dress = isDress(L.style);
  const jacket = L.style === 'anzug' || L.style === 'santa' || L.style === 'mantel';
  const shirtL = shade(L.shirt, 0.3);
  const shirtD = shade(L.shirt, -0.2);
  const pantsD = shade(L.pants, -0.25);
  const eyeC = L.eyes || '#5a3a22';
  const brow = L.hair === 'glatze' ? skD : shade(L.hc, -0.25);
  const defs = `<defs>
    <radialGradient id="${g}s" cx="40%" cy="35%" r="72%"><stop offset="0" stop-color="${skL}"/><stop offset=".72" stop-color="${sk}"/><stop offset="1" stop-color="${skD}"/></radialGradient>
    <linearGradient id="${g}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shirtL}"/><stop offset="1" stop-color="${shirtD}"/></linearGradient>
    <linearGradient id="${g}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${pantsD}"/><stop offset=".5" stop-color="${L.pants}"/><stop offset="1" stop-color="${pantsD}"/></linearGradient>
    ${rainbow ? `<linearGradient id="${g}h" x1="0" y1="0" x2="1" y2="1">${['#ff595e', '#ff924c', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'].map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join('')}</linearGradient>`
      : `<linearGradient id="${g}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(L.hc, 0.2)}"/><stop offset="1" stop-color="${shade(L.hc, -0.12)}"/></linearGradient>`}
    <radialGradient id="${g}i" cx="50%" cy="35%" r="65%"><stop offset="0" stop-color="${shade(eyeC, 0.45)}"/><stop offset="1" stop-color="${eyeC}"/></radialGradient>
    <clipPath id="${g}b"><path d="M35 112 q0 -14 15 -14 h20 q15 0 15 14 v32 h-50z"/></clipPath>
  </defs>`;
  const legFill = dress ? `url(#${g}s)` : `url(#${g}p)`;
  const shoe = (x, y) => `<path d="M${x - 13} ${y + 1} q0 -9 9 -9 h8 q10 0 10 9 v3 h-27z" fill="${L.shoes}"/>
    <path d="M${x - 11} ${y - 2} q2 -5 7 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
    <rect x="${x - 14}" y="${y + 3}" width="29" height="5.5" rx="2.7" fill="#f4f4f4"/><rect x="${x - 14}" y="${y + 6.5}" width="29" height="2" rx="1" fill="#cfcfcf"/>
    <path d="M${x - 5} ${y - 6} l6 3 M${x - 3} ${y - 9} l6 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  const legs = sit
    ? `<rect x="39" y="146" width="20" height="30" rx="9" fill="${legFill}"/><rect x="61" y="146" width="20" height="30" rx="9" fill="${legFill}"/>
       <rect x="42" y="168" width="15" height="26" rx="7" fill="${legFill}"/><rect x="63" y="168" width="15" height="26" rx="7" fill="${legFill}"/>
       <ellipse cx="49" cy="171" rx="11" ry="8" fill="${dress ? sk : L.pants}"/><ellipse cx="71" cy="171" rx="11" ry="8" fill="${dress ? sk : L.pants}"/>
       <ellipse cx="46" cy="168" rx="5" ry="3" fill="#fff" opacity=".28"/><ellipse cx="68" cy="168" rx="5" ry="3" fill="#fff" opacity=".28"/>
       ${shoe(49, 197)}${shoe(71, 197)}`
    : `<rect x="41" y="146" width="16" height="52" rx="7" fill="${legFill}"/><rect x="63" y="146" width="16" height="52" rx="7" fill="${legFill}"/>
       ${dress ? '' : `<path d="M49 150 v46 M71 150 v46" stroke="${pantsD}" stroke-width="1.2" opacity=".6"/><path d="M41 190 h16 M63 190 h16" stroke="${pantsD}" stroke-width="2" opacity=".5"/>`}
       ${shoe(49, 199)}${shoe(71, 199)}`;
  let body;
  const glint = (pts) => pts.map(([x, y], i) => `<path class="tw" style="animation-delay:${(i * 0.37) % 1.6}s" d="M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4}Z" fill="#fff"/>`).join('');
  if (L.style === 'ballkleid') {
    const by = sit ? 192 : 206;
    body = `<path d="M42 100 Q60 94 78 100 L78 124 Q112 150 118 ${by} Q60 ${by + 9} 2 ${by} Q8 150 42 124Z" fill="url(#${g}t)"/>
      <path d="M42 124 Q24 160 22 ${by} M52 126 Q44 164 44 ${by + 2} M68 126 Q76 164 76 ${by + 2} M78 124 Q96 160 98 ${by}" stroke="${shirtD}" stroke-width="2.500" opacity=".5" fill="none"/>
      <path d="M8 172 Q34 188 60 172 Q86 188 112 172" stroke="${shade(L.shirt, 0.6)}" stroke-width="5" fill="none" opacity=".85"/><path d="M3 ${by - 1} q7 7 14 1 q7 7 14 2 q7 7 14 1 q7 7 15 0 q7 7 14 -1 q7 6 14 -1 q7 5 14 -2 q7 4 14 -1" stroke="${shade(L.shirt, 0.5)}" stroke-width="4.500" fill="none" stroke-linecap="round"/>
      <path d="M41 122 Q60 130 79 122" stroke="#ffd76a" stroke-width="5" fill="none"/><path d="M60 120 l5 6 l-5 6 l-5 -6z" fill="#fff" stroke="#ffd76a" stroke-width="1.500"/>
      <path d="M44 100 Q60 114 76 100" fill="url(#${g}s)"/><path d="M43 101 Q60 115 77 101" fill="none" stroke="${shirtL}" stroke-width="3"/>${glint([[30, 160], [60, 150], [90, 162], [48, 186], [78, 184], [16, 188], [104, 186]])}`;
  } else if (L.style === 'glitzer') {
    body = `<path d="M40 100 Q60 94 80 100 L82 126 L90 164 Q60 174 30 164 L38 126Z" fill="url(#${g}t)"/>
      ${[...Array(34)].map((_, i) => { const y = 108 + ((i * 17) % 54), hw = y < 126 ? 18 : 18 + (y - 126) * 0.22; const x = 60 - hw + ((i * 29) % 100) / 100 * hw * 2; return `<circle cx="${x.toFixed(1)}" cy="${y}" r="2" fill="${[shade(L.shirt, 0.7), '#fff', shirtD][i % 3]}" opacity=".9"/>`; }).join('')}
      <path d="M30 164 l3 9 l4 -7 l4 9 l4 -7 l4 9 l5 -7 l5 9 l5 -9 l4 8 l5 -8 l4 7 l5 -8 l4 6 l4 -8" fill="none" stroke="${shade(L.shirt, 0.6)}" stroke-width="2.500" stroke-linejoin="round"/>
      <path d="M46 99 Q60 112 74 99" fill="url(#${g}s)"/><path d="M45 100 Q60 113 75 100" stroke="#fff" stroke-width="2" fill="none"/>${glint([[46, 122], [70, 118], [58, 142], [78, 150], [40, 154]])}`;
  } else if (dress) {
    body = `<path d="M40 100 Q60 94 80 100 L94 168 Q60 178 26 168 Z" fill="url(#${g}t)"/>
      <path d="M48 120 L40 166 M60 122 L60 172 M72 120 L80 166" stroke="${shirtD}" stroke-width="1.6" opacity=".55" fill="none"/>
      <path d="M37 118 Q60 124 83 118" stroke="${shirtD}" stroke-width="4" fill="none"/><circle cx="60" cy="121" r="4" fill="${shirtL}"/>
      <path d="M26 168 q5 6 10 1 q5 6 10 1 q5 6 10 1 q5 6 10 1 q5 6 10 1 q5 6 10 1 q5 6 8 -1" stroke="${shade(L.shirt, 0.45)}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M50 100 q10 9 20 0" fill="${shirtD}"/><path d="M50 100 q10 7 20 0" fill="none" stroke="${shirtL}" stroke-width="2"/>`;
  } else {
    body = `<rect x="38" y="130" width="44" height="28" rx="8" fill="url(#${g}p)"/>
      <rect x="38" y="132" width="44" height="5" fill="#5a3a22"/><rect x="56" y="131" width="8" height="7" rx="1.5" fill="#d4b26a"/><rect x="58" y="133" width="4" height="3" fill="#5a3a22"/>
      <path d="M35 112 q0 -14 15 -14 h20 q15 0 15 14 v26 q-25 6 -50 0z" fill="url(#${g}t)"/>`;
    if (L.style === 'streifen') {
      const st = shade(L.shirt, 0.65);
      body += `<g clip-path="url(#${g}b)" opacity=".9">${[106, 116, 126, 136].map((y) => `<rect x="30" y="${y}" width="60" height="5" fill="${st}"/>`).join('')}</g>`;
    }
    if (L.style === 'hoodie') {
      body += `<path d="M42 126 h36 l5 12 q-23 5 -46 0z" fill="${shirtD}" opacity=".75"/><path d="M34 98 Q60 122 86 98 Q84 114 60 117 Q36 114 34 98Z" fill="${shirtD}"/><path d="M52 112 v16 M68 112 v14" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><circle cx="52" cy="129" r="2" fill="#ffd76a"/><circle cx="68" cy="127" r="2" fill="#ffd76a"/>`;
    }
    if (L.style === 'xpulli') {
      body += `<g clip-path="url(#${g}b)"><path d="M32 106 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4" stroke="#fff" stroke-width="2.500" fill="none"/><path d="M32 137 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4" stroke="#fff" stroke-width="2.500" fill="none"/></g>
        <path d="M60 109 l6 7 h-3 l6 7 h-4 l6 7 h-22 l6 -7 h-4 l6 -7 h-3z" fill="#1fa04b"/><circle cx="60" cy="109" r="2.400" fill="#ffd76a"/>${[[57, 121, '#ff4d5e'], [64, 126, '#ffd76a'], [55, 128, '#39a9ff']].map(([x, y, c]) => `<circle class="tw" cx="${x}" cy="${y}" r="2" fill="${c}"/>`).join('')}
        ${[[42, 121], [78, 121]].map(([x, y]) => `<path d="M${x - 4} ${y} h8 M${x} ${y - 4} v8 M${x - 3} ${y - 3} l6 6 M${x + 3} ${y - 3} l-6 6" stroke="#fff" stroke-width="1.300"/>`).join('')}`;
    }
    if (L.style === 'anzug') {
      body = `<rect x="38" y="130" width="44" height="28" rx="8" fill="url(#${g}p)"/><path d="M34 112 q0 -14 15 -14 h22 q15 0 15 14 v36 q-26 6 -52 0z" fill="url(#${g}t)"/><path d="M48 98 L60 134 L72 98Z" fill="#fff"/><path d="M48 98 L42 112 L50 116 L60 136 L52 100Z M72 98 L78 112 L70 116 L60 136 L68 100Z" fill="${shirtD}"/>
        <path d="M60 136 v14" stroke="${shirtD}" stroke-width="2"/><circle cx="60" cy="141" r="2" fill="#ffd76a"/><path d="M60 104 L49 98 L49 111Z M60 104 L71 98 L71 111Z" fill="#e0245e"/><circle cx="60" cy="104" r="3" fill="#a30f3f"/><path d="M70 124 h9 l-2 -5 l-3 3 l-2 -4z" fill="#fff"/>`;
    } else if (L.style === 'santa') {
      body = `<path d="M35 112 q0 -14 15 -14 h20 q15 0 15 14 l7 50 q-32 8 -64 0z" fill="#e02435"/><path d="M40 104 q-6 30 -8 54" stroke="#fff" stroke-width="3" opacity=".2" fill="none"/><path d="M28 160 q32 10 64 0" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M60 100 V162" stroke="#fff" stroke-width="9"/>
        <path d="M32 134 q28 7 56 0" stroke="#2b2020" stroke-width="9" fill="none"/><rect x="51" y="129" width="18" height="15" rx="3" fill="#ffd166"/><rect x="55" y="133" width="10" height="7" rx="1" fill="#2b2020"/><path d="M46 99 q14 13 28 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    } else if (L.style === 'mantel') {
      body = `<path d="M34 112 q0 -14 15 -14 h22 q15 0 15 14 l8 58 q-34 8 -68 0z" fill="url(#${g}t)"/>${[...Array(26)].map((_, i) => `<path d="M${34 + ((i * 23) % 50)} ${112 + ((i * 13) % 52)} q3 4 6 0" stroke="${i % 2 ? shirtL : shirtD}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`).join('')}
        <path d="M60 110 V174" stroke="${shirtD}" stroke-width="2.500"/>${[122, 140, 158].map((y) => `<circle cx="66" cy="${y}" r="3.400" fill="#ffd76a" stroke="#c08a10"/>`).join('')}
        ${[36, 44, 52, 60, 68, 76, 84].map((x, i) => `<circle cx="${x}" cy="${100 + Math.sin((i / 6) * Math.PI) * 9}" r="8.500" fill="#fff"/>`).join('')}${[28, 38, 49, 60, 71, 82, 92].map((x) => `<circle cx="${x}" cy="${172 + (x % 3)}" r="7" fill="#fff"/>`).join('')}`;
    }
    if (jacket) { /* fertig gezeichnet */ } else if (L.style === 'pulli' || L.style === 'xpulli' || L.style === 'hoodie') {
      body += `<path d="M36 136 q24 6 48 0" stroke="${shirtD}" stroke-width="5" fill="none"/>` +
        [40, 46, 52, 58, 64, 70, 76].map((x) => `<path d="M${x} 134 v6" stroke="${shirtL}" stroke-width="1.2" opacity=".6"/>`).join('') +
        `<path d="M48 99 q12 12 24 0" stroke="${shirtD}" stroke-width="5" fill="none"/>`;
    } else {
      body += `<path d="M50 99 q10 10 20 0" fill="${shirtD}"/><path d="M50 99 q10 8 20 0" fill="none" stroke="${shirtL}" stroke-width="2"/>`;
    }
    if (!jacket) body += `<path d="M44 118 q4 10 0 18 M76 116 q-3 8 0 15" stroke="${shirtD}" stroke-width="1.5" fill="none" opacity=".7"/>`;
  }
  const longSleeve = jacket || ['pulli', 'hoodie', 'xpulli'].includes(L.style);
  const cuff = L.style === 'santa' || L.style === 'mantel' ? '#fff' : shirtD;
  const arm = (x, flip) => {
    const lx = flip > 0 ? x - 3 : x - 11;
    return `<path d="M${x} 101 q${flip * 13} 2 ${flip * 13} 16 v9 h${-flip * 19} v-11 q0 -12 ${flip * 6} -14z" fill="url(#${g}t)"/>
      <rect x="${lx}" y="118" width="14" height="30" rx="7" fill="${longSleeve ? `url(#${g}t)` : `url(#${g}s)`}"/>
      ${longSleeve ? `<rect x="${lx - 1}" y="141" width="16" height="6" rx="3" fill="${cuff}"/>` : `<path d="M${lx - 2} 125 h18" stroke="${shirtD}" stroke-width="3" stroke-linecap="round"/>`}
      <circle cx="${lx + 7}" cy="151" r="8.5" fill="url(#${g}s)"/><path d="M${flip > 0 ? lx + 2 : lx + 9} 148 q${flip > 0 ? -3 : 3} 4 0 7" stroke="${skD}" stroke-width="1.4" fill="none"/>`;
  };
  const arms = arm(85, 1) + arm(35, -1);
  const eye = (x) => `<ellipse cx="${x}" cy="62" rx="8.5" ry="9.5" fill="#fff"/><circle cx="${x + 1}" cy="63" r="6.2" fill="url(#${g}i)"/><circle cx="${x + 1}" cy="63" r="3" fill="#161616"/>
      <circle cx="${x + 3.4}" cy="60" r="2.1" fill="#fff"/><circle cx="${x - 1}" cy="66" r="1" fill="#fff" opacity=".8"/>
      <path d="M${x - 9.5} 59.5 q9.5 -10 19 0" stroke="#2b2b2b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M${x + 7.5} 55.5 l3 -3 M${x + 4.5} 53.5 l2 -3.5" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round"/>`;
  const face = `
    <ellipse class="cheek" cx="31" cy="78" rx="9" ry="5.5" fill="#ff7f9f" opacity=".35"/><ellipse class="cheek" cx="89" cy="78" rx="9" ry="5.5" fill="#ff7f9f" opacity=".35"/>
    <path d="M34 47 q9 -6 17 -1 M69 46 q8 -5 17 1" stroke="${brow}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <g class="eyes">${eye(43)}${eye(77)}</g>
    <g class="eyesc" stroke="#2b2b2b" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M35 63 Q43 70 51 63"/><path d="M69 63 Q77 70 85 63"/><path d="M36 64 l-3 3 M84 64 l3 3" stroke-width="1.8"/></g>
    <path d="M57 70 q3 6 6 0" stroke="${skD}" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="61" cy="69" rx="2" ry="1.2" fill="#fff" opacity=".5"/>
    <g class="m-smile"><path d="M49 82 q11 11 22 0 q-11 4 -22 0z" fill="#8c2f39"/><path d="M53 86 q7 4 14 0" fill="#ff8fa0"/><path d="M48 82 q12 4 24 0" stroke="#6b1f2a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
    <g class="m-o"><ellipse cx="60" cy="87" rx="6.5" ry="7.5" fill="#6b1f2a"/><ellipse cx="60" cy="91" rx="4" ry="2.5" fill="#ff7b8a"/></g>
    <g class="m-happy"><path d="M45 80 Q60 104 75 80 Z" fill="#6b1f2a"/><path d="M47 81 h26 v3 q-13 3 -26 0z" fill="#fff"/><path d="M52 92 Q60 98 68 92 Q60 87 52 92Z" fill="#ff7b8a"/></g>`;
  if (itemOnly) {
    const cloth = L.style !== 'tshirt' ? (L.style === 'ballkleid' ? body : body + (dress ? '' : arms.replace(/<circle[^>]*r="8.5"[^>]*>/g, ''))) : '';
    return `<svg class="gl" viewBox="0 0 120 210" width="120" height="210">${defs}${extraBack(L)}${cloth}${extraFront(L)}${hat(L)}${glasses(L)}</svg>`;
  }
  return `<svg class="cs" viewBox="0 0 120 210" width="120" height="210" overflow="visible">${defs}
    ${extraBack(L)}${hairBack(L, g)}${legs}${L.style === 'ballkleid' ? arms + body : body + arms}${extraFront(L)}
    <rect x="52" y="92" width="16" height="12" fill="${skD}"/>
    <circle cx="14" cy="64" r="10" fill="url(#${g}s)"/><path d="M11 60 q5 4 1 9" stroke="${skD}" stroke-width="2" fill="none"/>
    <circle cx="106" cy="64" r="10" fill="url(#${g}s)"/><path d="M109 60 q-5 4 -1 9" stroke="${skD}" stroke-width="2" fill="none"/>
    <circle cx="60" cy="59" r="47" fill="url(#${g}s)"/>
    ${face}${hairFront(L, g)}${beard(L)}${hat(L)}${glasses(L)}${L.extra === 'glitzer' ? glitter() : ''}
  </svg>`;
}

// ---------- Gegenstände ----------
const FOOD = '🥥🥜🥬🍎🍌🍐🍇🍓🍉🍒🥕🌽🥔🥦🍅🍳🍞🧀🥐🍕🍔🌭🍟🍪🍩🧁🍰🍫🍦🍭🍿🍖🥪🍯🥨🍧🍨🧇🥞🍋🥝🍑🥒';
const DRINK = '🥛☕🧃🥤💧🍵';
const PETS = {
  '🐶': 'woof', '🐱': 'meow', '🐰': 'squeak', '🐹': 'squeak', '🐭': 'squeak', '🐦': 'tweet', '🐥': 'tweet', '🦆': 'quack', '🐸': 'croak', '🐢': 'squeak', '🐠': 'pop', '🦋': 'pop',
  '🐘': 'elephant', '🦁': 'roar', '🦒': 'squeak', '🐒': 'monkey', '🦓': 'neigh', '🦩': 'tweet', '🐊': 'croak', '🐧': 'squeak', '🐼': 'squeak', '🦊': 'squeak',
  '🦄': 'neigh', '🐉': 'roar', '🐬': 'squeak', '🦌': 'bell2', '🐻‍❄️': 'roar', '🐷': 'squeak', '🐩': 'woof', '🦭': 'squeak', '🦦': 'squeak', '🐳': 'pop',
};
// Fahrzeuge: Figuren können einsteigen, Antippen = losfahren
export const VEHICLES = { '🚗': 140, '🚙': 140, '🚕': 140, '🚌': 190, '🚜': 150, '🚒': 175, '🚑': 165, '🚓': 150, '🏎️': 150, '🚲': 120, '🛴': 110, '🛵': 130, '🚀': 150, '🛸': 150 };
export const HAT_ITEMS = { '🧢': 'cap', '👑': 'krone', '🎀': 'schleife', '🎩': 'zylinder', '👒': 'sonnenhut', ':santa': 'santa', ':geweih': 'geweih', ':elf': 'elf', ':bommel': 'bommel', ':party': 'party', ':barett': 'barett', ':tiara': 'tiara' };
export const GLASS_ITEMS = { '👓': 'rund', '🕶️': 'sonne', ':neujahr': 'neujahr', ':diva': 'diva' };
export const STYLE_ITEMS = { ':xpulli': 'xpulli', ':ballkleid': 'ballkleid', ':glitzer': 'glitzer', ':anzug': 'anzug', ':mantel': 'mantel' };
export const EXTRA_ITEMS = { ':schal': 'schal', ':kette': 'kette', ':tasche': 'tasche', ':boa': 'boa', ':schmetterling': 'schmetterling' };
export const ORNAMENTS = [':kugelr', ':kugelg', ':kugelb', ':kugelp', ':sternchen', ':zuckerstange', ':lebkuchen', ':schleifchen'];

// Selbst gezeichnete Gegenstände (100×100). Der Schlüssel beginnt mit „:“.
const ball = (c, d, deco) => `<rect x="43" y="8" width="14" height="11" rx="3" fill="#e9b949"/><path d="M50 9 q-7 -9 0 -9 q7 0 0 9" fill="none" stroke="#e9b949" stroke-width="3"/><circle cx="50" cy="56" r="39" fill="${d}"/><circle cx="47" cy="52" r="35" fill="${c}"/>${deco}<ellipse cx="34" cy="37" rx="11" ry="8" fill="#fff" opacity=".75" transform="rotate(-35 34 37)"/><path d="M76 74 q-10 14 -26 15" stroke="#fff" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/>`;
const wearArt = (look, vb) => () => charSVG({ skin: '#f8c9a0', hair: 'glatze', hc: '#3b2416', shirt: '#ff595e', pants: '#333333', shoes: '#333333', hat: '', glasses: '', style: 'tshirt', ...look }, false, true).replace('viewBox="0 0 120 210" width="120" height="210"', `viewBox="${vb}" width="100%" height="100%"`);
const ART = {
  ':kugelr': () => ball('#ff3b4e', '#a30f20', '<path d="M14 50 l11 8 l11 -8 l11 8 l11 -8 l11 8 l12 -8" stroke="#ffd76a" stroke-width="5" fill="none"/>'),
  ':kugelg': () => ball('#ffcf4a', '#b57a10', '<path d="M16 48 Q48 62 80 48 M17 62 Q48 76 78 62" stroke="#fff" stroke-width="4" fill="none"/>'),
  ':kugelb': () => ball('#3aa0ff', '#1450a0', '<path d="M50 36 v36 M34 45 l32 18 M66 45 l-32 18" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
  ':kugelp': () => ball('#ff6fc4', '#a32a80', '<circle cx="36" cy="60" r="6" fill="#fff"/><circle cx="56" cy="48" r="6" fill="#fff"/><circle cx="60" cy="72" r="6" fill="#fff"/>'),
  ':sternchen': () => '<path d="M50 4 L64 34 L97 38 L72 60 L79 93 L50 76 L21 93 L28 60 L3 38 L36 34Z" fill="#ffc42e" stroke="#e09a00" stroke-width="4" stroke-linejoin="round"/><path d="M50 4 L64 34 L50 50Z M97 38 L72 60 L50 50Z M79 93 L50 76 L50 50Z M21 93 L28 60 L50 50Z M3 38 L36 34 L50 50Z" fill="#fff3b0" opacity=".75"/>',
  ':zuckerstange': () => '<path d="M34 92 L34 36 Q34 12 54 12 Q74 12 74 34" stroke="#fff" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M34 92 L34 36 Q34 12 54 12 Q74 12 74 34" stroke="#e02435" stroke-width="19" fill="none" stroke-dasharray="10 11"/><path d="M29 90 L29 38 Q30 14 48 8" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>',
  ':lebkuchen': () => '<path d="M50 92 C2 58 4 14 30 14 Q46 14 50 32 Q54 14 70 14 C96 14 98 58 50 92Z" fill="#a8642c" stroke="#7a4418" stroke-width="3"/><path d="M50 82 C14 54 14 24 31 23 Q44 23 50 42 Q56 23 69 23 C86 24 86 54 50 82Z" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round"/><path d="M38 48 q6 -8 12 0 q6 -8 12 0 q0 10 -12 18 q-12 -8 -12 -18z" fill="#ff4d5e"/>',
  ':schleifchen': () => '<path d="M50 40 Q18 8 10 26 Q4 52 50 44 Q96 52 90 26 Q82 8 50 40Z" fill="#e02435"/><path d="M46 46 L26 92 L38 84 L46 94 L52 50Z M54 46 L74 92 L62 84 L54 94 L48 50Z" fill="#b81426"/><path d="M20 26 q12 2 24 14 M80 26 q-12 2 -24 14" stroke="#ff9aa2" stroke-width="4" fill="none"/><circle cx="50" cy="43" r="10" fill="#ffcf4a"/>',
  ':schneeball': () => '<circle cx="50" cy="56" r="38" fill="#d3e6fa"/><circle cx="46" cy="51" r="35" fill="#fff"/><path d="M30 60 q8 10 20 8 M58 38 q8 4 8 12" stroke="#cfe2f6" stroke-width="4" fill="none" stroke-linecap="round"/>',
  ':punsch': () => '<path d="M20 34 h52 l-5 56 h-42z" fill="#c81d3e"/><path d="M20 34 h52 l-1 9 h-50z" fill="#ff7b8a"/><path d="M72 46 q20 0 17 18 q-3 15 -20 14" stroke="#c81d3e" stroke-width="7" fill="none"/><path d="M46 52 l5 10 l11 1 l-8 8 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -8 l11 -1z" fill="#fff"/><circle cx="60" cy="33" r="11" fill="#ff9a1f"/><circle cx="60" cy="33" r="7" fill="#ffc46b"/><path d="M34 26 q-7 -9 0 -17 M46 23 q-7 -9 0 -17" stroke="#c9d6e4" stroke-width="4" fill="none" stroke-linecap="round"/>',
  ':sekt': () => '<path d="M34 10 h32 q4 40 -12 46 v28 h16 v8 h-40 v-8 h16 v-28 q-16 -6 -12 -46z" fill="#eaf6ff" stroke="#b6cce0" stroke-width="3"/><path d="M36 22 h28 q1 24 -14 29 q-15 -5 -14 -29z" fill="#ff8fb8"/><circle cx="46" cy="38" r="2.500" fill="#fff"/><circle cx="54" cy="30" r="2.500" fill="#fff"/><circle cx="50" cy="45" r="2" fill="#fff"/><circle cx="68" cy="12" r="9" fill="#ff3b4e"/><path d="M68 4 q6 -8 12 -4" stroke="#2d8a3f" stroke-width="3" fill="none"/>',
  ':berliner': () => '<ellipse cx="50" cy="62" rx="42" ry="30" fill="#c98235"/><path d="M8 60 Q50 74 92 60" stroke="#f5cf95" stroke-width="9" fill="none"/><path d="M12 48 Q14 22 50 22 Q86 22 88 48 Q80 60 70 50 Q60 62 50 50 Q40 62 30 50 Q20 60 12 48Z" fill="#fff"/><path d="M30 34 l6 5 M48 30 l0 8 M66 34 l-6 5 M40 42 l6 2 M58 44 l8 -2" stroke="#ff6fb5" stroke-width="4" stroke-linecap="round"/>',
  ':rakete': () => '<rect x="47" y="44" width="6" height="54" rx="2" fill="#b07a42"/><path d="M34 26 h32 v44 h-32z" fill="#ff3b4e"/><path d="M34 34 h32 v8 h-32z M34 52 h32 v8 h-32z" fill="#ffd76a"/><path d="M28 28 L50 0 L72 28Z" fill="#3a5bff"/><path d="M50 0 L40 28 h-12z" fill="#fff" opacity=".35"/><path d="M38 28 v40" stroke="#fff" stroke-width="4" opacity=".4"/><path d="M50 70 q8 8 2 16" stroke="#444" stroke-width="3" fill="none"/>',
  ':wunderkerze': () => '<path d="M50 98 L50 40" stroke="#8d939a" stroke-width="4" stroke-linecap="round"/><path d="M50 62 L50 26" stroke="#5a5f66" stroke-width="8" stroke-linecap="round"/><g class="spk"><path d="M50 2 L55 19 L72 10 L63 26 L82 30 L63 35 L72 51 L55 42 L50 59 L45 42 L28 51 L37 35 L18 30 L37 26 L28 10 L45 19Z" fill="#ffd76a"/><circle cx="50" cy="30" r="9" fill="#fff"/></g>',
  ':parfum': () => '<rect x="38" y="16" width="20" height="16" rx="3" fill="#e9b949"/><path d="M58 22 h16" stroke="#e9b949" stroke-width="5"/><circle cx="82" cy="24" r="12" fill="#ff6fb5"/><path d="M50 32 Q14 36 18 70 Q20 94 48 94 Q78 94 78 68 Q78 36 50 32Z" fill="#ffd0ea" stroke="#ff8ccb" stroke-width="3"/><path d="M23 64 q26 -9 51 0 q0 26 -26 26 q-24 0 -25 -26z" fill="#ff8ccb"/><path d="M28 56 Q30 44 42 42" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 62 h18 M49 62 v18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  ':santa': wearArt({ hat: 'santa' }, '2 -36 134 84'),
  ':geweih': wearArt({ hat: 'geweih' }, '4 -48 112 90'),
  ':elf': wearArt({ hat: 'elf' }, '-16 -48 152 124'),
  ':bommel': wearArt({ hat: 'bommel' }, '2 -40 116 96'),
  ':party': wearArt({ hat: 'party' }, '10 -68 100 104'),
  ':barett': wearArt({ hat: 'barett' }, '0 -30 132 76'),
  ':tiara': wearArt({ hat: 'tiara' }, '10 -34 100 78'),
  ':neujahr': wearArt({ glasses: 'neujahr' }, '8 14 104 72'),
  ':diva': wearArt({ glasses: 'diva' }, '8 32 104 56'),
  ':schal': wearArt({ extra: 'schal' }, '22 88 76 80'),
  ':kette': wearArt({ extra: 'kette' }, '32 92 56 50'),
  ':tasche': wearArt({ extra: 'tasche' }, '-4 124 54 58'),
  ':boa': wearArt({ extra: 'boa' }, '14 88 92 84'),
  ':schmetterling': wearArt({ extra: 'schmetterling' }, '-52 32 224 150'),
  ':xpulli': wearArt({ style: 'xpulli', shirt: '#d92c3c' }, '16 92 88 66'),
  ':ballkleid': wearArt({ style: 'ballkleid', shirt: '#b06bff' }, '-2 92 124 126'),
  ':glitzer': wearArt({ style: 'glitzer', shirt: '#ff5fb0' }, '14 92 92 86'),
  ':anzug': wearArt({ style: 'anzug', shirt: '#333b5c' }, '14 92 92 70'),
  ':mantel': wearArt({ style: 'mantel', shirt: '#ff9fc8' }, '14 88 92 96'),
};
/** Darstellung eines Gegenstands: Emoji oder eigenes Bild. */
export function glyph(k) {
  if (k[0] !== ':') return k;
  if (!ART[k]) return '❔';
  const t = ART[k](); // immer frisch, damit Farbverläufe eigene IDs haben
  return t.startsWith('<svg') ? t : `<svg class="gl" viewBox="0 0 100 100" width="100%" height="100%">${t}</svg>`;
}
const GLYPH_FOOD = [':zuckerstange', ':lebkuchen', ':berliner'];
const GLYPH_DRINK = [':punsch', ':sekt'];
export const TOOLS = { '✂️': 'haircut', '🧴': 'haircolor', '👕': 'shirt', '👗': 'dress', '👖': 'pants', '👟': 'shoes', '🧼': 'soap' };
export const COOK = { '🥚': '🍳', '🌽': '🍿', '🥔': '🍟', '🥩': '🍖', '🍞': '🥪', '🧀': '🍕', '🥞': '🧇' };
export const COLD = { '💧': '🧊', '🥛': '🍦', '🍓': '🍧', '🍫': '🍨' };
export const FLOATY = new Set(['🎈', '🦋', '🪁']);
const SOUNDS = { '🥁': 'drum', '🎸': 'guitar', '🎺': 'trumpet', '⏰': 'ring', '🪙': 'coin', '🔔': 'ding', '📺': 'tv', ':parfum': 'spray' };
const SIZES = {
  ':kugelr': 52, ':kugelg': 52, ':kugelb': 52, ':kugelp': 52, ':sternchen': 54, ':zuckerstange': 58, ':lebkuchen': 58, ':schleifchen': 54, ':schneeball': 46, ':sekt': 56, ':berliner': 56, ':rakete': 84, ':wunderkerze': 72,
  ':santa': 84, ':geweih': 84, ':elf': 88, ':ballkleid': 108, ':glitzer': 90, ':mantel': 94, ':anzug': 88, ':xpulli': 82, ':schmetterling': 104, '🦌': 112, '🐻‍❄️': 100, '🐷': 78, '🐩': 86, '🎄': 104, '🛷': 100, '🕯️': 58, '👜': 66, '👠': 58, '💄': 46, '💍': 46,
  '🛒': 112, '🪴': 92, '🌻': 84, '🧺': 80, '📦': 80, '🎸': 92, '🛹': 84, '🦖': 88, '🐶': 82, '🐱': 78,
  '🎁': 74, '🪣': 74, '🌷': 70, '🖼️': 76, '🤖': 78, '🚗': 80, '🚂': 84, '⚽': 62, '🏀': 64, '🧸': 78,
  '🪙': 40, '💎': 46, '✏️': 50, '🖍️': 50, '🍒': 52, '🥚': 50, '🍇': 60, '🍓': 52, '💧': 48, '🧊': 50,
  '🪥': 54, '🧼': 54, '🐭': 54, '🐹': 58, '🐥': 52, '🐦': 56, '🦋': 58, '🍋': 54, '🍑': 56, '🍪': 56, '🐠': 60,
  '🐘': 120, '🦁': 100, '🦒': 130, '🐒': 80, '🦓': 105, '🦩': 90, '🐊': 110, '🐧': 72, '🐼': 86, '🦊': 78, '🦄': 100, '🐉': 110, '🐬': 90, '🦭': 90, '🦦': 74, '🐳': 110,
  '⛄': 96, '☂️': 70, '🛟': 76, '🏐': 64, '🪁': 80, '🧣': 60, '🧤': 56, '🔦': 56, '🩱': 66, '🩳': 64, '🥽': 58, '🍉': 70,
  '🎈': 76, '💩': 58, '🎒': 70, '📏': 56, '📐': 56, '📓': 58, '📖': 60, '🧮': 70, '🌍': 66, '🏆': 66, '💻': 78, '📄': 54, '📎': 44, '🖊️': 50, '📁': 60, '📱': 52, '🎧': 60, '📊': 58, '🗂️': 62, '👓': 60, '🕶️': 60, '🪀': 54, '🎲': 54, '🦆': 64, '🔔': 56, '🍭': 62,
};

export function itemInfo(k) {
  return {
    size: VEHICLES[k] || SIZES[k] || 66,
    vehicle: !!VEHICLES[k],
    food: k[0] === ':' ? GLYPH_FOOD.includes(k) : FOOD.includes(k),
    drink: k[0] === ':' ? GLYPH_DRINK.includes(k) : DRINK.includes(k),
    wear: STYLE_ITEMS[k] ? ['style', STYLE_ITEMS[k]] : EXTRA_ITEMS[k] ? ['extra', EXTRA_ITEMS[k]] : null,
    bounce: { '⚽': 0.66, '🏀': 0.74, '🏐': 0.7, ':schneeball': 0 }[k] ?? 0.3,
    pet: PETS[k] || null,
    hat: HAT_ITEMS[k] || null,
    glasses: GLASS_ITEMS[k] || null,
    tool: TOOLS[k] || null,
    floaty: FLOATY.has(k),
    sound: SOUNDS[k] || null,
  };
}

export const DRAWER = [
  ['🍎', 'Essen', [...'🍎🍌🍐🍇🍓🍉🍒🍋🥕🌽🥔🥦🍅🥚🥩🍞🧀🥐🥞🍕🍔🌭🍪🍩🧁🍰🍫🍦🍭🥛☕🧃'].filter((c) => c.trim())],
  ['🧸', 'Spielzeug', ['🧸', '⚽', '🏀', '🎈', '🪀', '🎲', '🧩', '🎮', '🛹', '🚗', '🚂', '🤖', '🦖', '🎸', '🥁', '🎺', '📚', '✏️', '🖍️', '🎁', '⏰', '🔔', '💎', '🪙']],
  ['👑', 'Anziehen', ['🧢', '👑', '🎀', '🎩', '👒', '👓', '🕶️', '👕', '👗', '👖', '👟', '✂️', '🧴', '🧼']],
  ['🐶', 'Tiere', ['🐶', '🐱', '🐰', '🐹', '🐭', '🐦', '🐥', '🦆', '🐢', '🐸', '🐠', '🦋', '🐘', '🦁', '🦒', '🐒', '🦓', '🦩', '🐊', '🐧', '🐼', '🦊', '🐬', '🦭', '🦦']],
  ['🎄', 'Feste', ['🎄', ...ORNAMENTS, ':santa', ':geweih', ':elf', ':bommel', ':schal', ':xpulli', ':punsch', ':schneeball', '⛄', '🛷', '🦌', '🐻‍❄️', '🎁', ':rakete', ':wunderkerze', ':party', ':neujahr', ':berliner', ':sekt', '🍀', '🐷', '🪩']],
  ['👜', 'Mode', [':barett', ':parfum', '👜', '👠', '💄', '💍', '👛', '🌹', '🐩', '👑', '🎀', '🎩', '🕶️']],
  ['🎒', 'Schule', ['🎒', '✏️', '🖍️', '📏', '📐', '📚', '📖', '📓', '🧮', '🌍', '🎨', '🖌️', '🔔', '🍎', '⭐', '🏆']],
  ['💼', 'Büro', ['💻', '📱', '🎧', '⌨️', '🖱️', '📁', '🗂️', '📄', '📊', '📎', '🖊️', '✏️', '☕', '🔔', '📅', '💼']],
  ['🪴', 'Deko', ['💩', '🪴', '🌻', '🌷', '🕯️', '🖼️', '💡', '🛒', '🧺', '🪣', '📦', '🧻', '🪥', '💧', '🧊', '⭐', '🍄']],
  ['🚗', 'Fahrzeuge', ['🚗', '🚙', '🚕', '🚌', '🚜', '🚒', '🚑', '🚓', '🏎️', '🚲', '🛴', '🛵']],
  ['☂️', 'Draußen', ['☂️', '⛄', '🧣', '🧤', '🪁', '🔦', '🛟', '🏐', '🩱', '🩳', '🥽', '🍉', '🍦']],
];

// Was passiert beim Antippen eines Gegenstands?
export const GIFT_TOYS = ['🧸', '🤖', '🦖', '🚗', '🪀', '🎲', '🧩', '💎', '🎈', '🚂', '🏀', '👑', ':santa', ':bommel', ':kugelb', '🦌'];
export { PETS };
