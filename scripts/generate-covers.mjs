// Generative cover art for projects that have no screenshot.
// Each cover is a seeded, procedurally drawn SVG (so it is reproducible),
// rendered to JPEG with sharp:  node scripts/generate-covers.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import path from "node:path";

const W = 1600;
const H = 1000;
const OUT = path.resolve("public/assets/covers");
mkdirSync(OUT, { recursive: true });

/** Small deterministic PRNG (mulberry32). */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n) => n.toFixed(1);

function frame({ bg1, bg2, glow, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.72" cy="0.35" r="0.6">
      <stop offset="0" stop-color="${glow}" stop-opacity="0.55"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
      <path d="M50 0H0V50" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  ${body}
</svg>`;
}

/* -------- Driver drowsiness: eye with face-landmark mesh + EAR signal -------- */
function drowsiness() {
  const r = rng(11);
  const cx = 800, cy = 440;
  let mesh = "";
  const pts = [];
  for (let i = 0; i < 68; i++) {
    const t = (i / 68) * Math.PI * 2;
    const rx = 520 + r() * 40, ry = 300 + r() * 30;
    pts.push([cx + Math.cos(t) * rx * (0.55 + r() * 0.45), cy + Math.sin(t) * ry * (0.55 + r() * 0.45)]);
  }
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < 150) mesh += `<line x1="${f(pts[i][0])}" y1="${f(pts[i][1])}" x2="${f(pts[j][0])}" y2="${f(pts[j][1])}" stroke="#5eead4" stroke-opacity="${f(0.35 * (1 - d / 150))}" stroke-width="1.5"/>`;
    }
  }
  const dots = pts.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="4" fill="#99f6e4" fill-opacity="0.8"/>`).join("");
  // eye
  const eye = `
    <path d="M${cx - 300} ${cy} Q ${cx} ${cy - 210} ${cx + 300} ${cy} Q ${cx} ${cy + 210} ${cx - 300} ${cy} Z" fill="#042f2e" fill-opacity="0.55" stroke="#2dd4bf" stroke-width="5"/>
    <circle cx="${cx}" cy="${cy}" r="105" fill="#0f766e"/><circle cx="${cx}" cy="${cy}" r="52" fill="#022c22"/>
    <circle cx="${cx + 30}" cy="${cy - 32}" r="17" fill="#ccfbf1"/>
    ${[-300, -150, 0, 150, 300].map((dx, i) => `<circle cx="${cx + dx}" cy="${cy + (i % 4 === 0 ? 0 : i % 2 ? -150 : -195)}" r="9" fill="#fbbf24"/>`).join("")}
    ${[-150, 0, 150].map((dx, i) => `<circle cx="${cx + dx}" cy="${cy + (i === 1 ? 195 : 150)}" r="9" fill="#fbbf24"/>`).join("")}`;
  // EAR waveform with a "blink" dip and drowsy plateau
  let d = "M 0 880";
  for (let x = 0; x <= W; x += 8) {
    let y = 880 + Math.sin(x / 35) * 6 + (r() - 0.5) * 6;
    if (x > 520 && x < 600) y += 70 * Math.sin(((x - 520) / 80) * Math.PI);
    if (x > 1050 && x < 1350) y = 950 + (r() - 0.5) * 4;
    d += ` L ${x} ${f(y)}`;
  }
  const ear = `<path d="${d}" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
    <line x1="0" y1="925" x2="${W}" y2="925" stroke="#f87171" stroke-width="2" stroke-dasharray="14 10" stroke-opacity="0.8"/>
    <rect x="1050" y="790" width="300" height="200" fill="#f87171" fill-opacity="0.12"/>`;
  return frame({ bg1: "#031716", bg2: "#0b3b3a", glow: "#14b8a6", body: mesh + dots + eye + ear });
}

/* -------- Crop disease: leaf with veins, lesions and detection boxes -------- */
function cropDisease() {
  const r = rng(23);
  const cx = 760, cy = 500;
  const leaf = `<path d="M ${cx - 470} ${cy + 60} C ${cx - 250} ${cy - 360}, ${cx + 260} ${cy - 380}, ${cx + 500} ${cy - 40} C ${cx + 260} ${cy + 330}, ${cx - 240} ${cy + 360}, ${cx - 470} ${cy + 60} Z" fill="#4d7c0f"/>
    <path d="M ${cx - 470} ${cy + 60} C ${cx - 250} ${cy - 360}, ${cx + 260} ${cy - 380}, ${cx + 500} ${cy - 40}" fill="#65a30d" fill-opacity="0.55"/>`;
  let veins = `<path d="M ${cx - 470} ${cy + 60} Q ${cx} ${cy - 20} ${cx + 500} ${cy - 40}" stroke="#d9f99d" stroke-width="7" fill="none" stroke-opacity="0.8"/>`;
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const x = cx - 470 + t * 970, y = cy + 60 - t * 100 + 20 * Math.sin(t * 3);
    veins += `<path d="M ${f(x)} ${f(y)} q ${f(60 + r() * 40)} ${f(-150 - r() * 60)} ${f(150 + r() * 40)} ${f(-210 - r() * 40)}" stroke="#d9f99d" stroke-width="3" fill="none" stroke-opacity="0.55"/>`;
    veins += `<path d="M ${f(x)} ${f(y)} q ${f(60 + r() * 40)} ${f(150 + r() * 60)} ${f(150 + r() * 40)} ${f(200 + r() * 40)}" stroke="#d9f99d" stroke-width="3" fill="none" stroke-opacity="0.55"/>`;
  }
  let spots = "";
  const boxes = [];
  for (let k = 0; k < 3; k++) {
    const sx = cx - 250 + k * 260 + r() * 60, sy = cy - 80 + r() * 160;
    for (let s = 0; s < 7; s++) {
      const rr = 10 + r() * 26;
      spots += `<circle cx="${f(sx + (r() - 0.5) * 90)}" cy="${f(sy + (r() - 0.5) * 70)}" r="${f(rr)}" fill="#78350f" fill-opacity="${f(0.55 + r() * 0.35)}"/>`;
    }
    boxes.push([sx - 85, sy - 70, 170, 140, [0.97, 0.94, 0.91][k]]);
  }
  const det = boxes.map(([x, y, w, h, p]) => `
    <rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" rx="10" fill="none" stroke="#facc15" stroke-width="5"/>
    <rect x="${f(x)}" y="${f(y - 38)}" width="128" height="34" rx="8" fill="#facc15"/>
    <text x="${f(x + 12)}" y="${f(y - 14)}" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#1a2e05">${Math.round(p * 100)}%</text>`).join("");
  // phone outline at right
  const phone = `<rect x="1260" y="170" width="250" height="500" rx="38" fill="#0f1a05" fill-opacity="0.65" stroke="#bef264" stroke-width="5"/>
    <rect x="1285" y="230" width="200" height="140" rx="14" fill="#65a30d"/>
    ${[0, 1, 2].map((i) => `<rect x="1285" y="${400 + i * 70}" width="${200 - i * 40}" height="22" rx="11" fill="#bef264" fill-opacity="${0.8 - i * 0.2}"/>`).join("")}`;
  return frame({ bg1: "#0c1a03", bg2: "#2f4a0b", glow: "#a3e635", body: leaf + veins + spots + det + phone });
}

/* -------- Misinformation NLP: attention heatmap + token flow -------- */
function misinformation() {
  const r = rng(37);
  const n = 14, cell = 46, x0 = 170, y0 = 180;
  let heat = "";
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const v = Math.max(0, Math.min(1, Math.exp(-Math.abs(i - j) / 2.5) * 0.8 + r() * 0.35 - 0.1));
      heat += `<rect x="${x0 + j * cell}" y="${y0 + i * cell}" width="${cell - 4}" height="${cell - 4}" rx="6" fill="#f472b6" fill-opacity="${f(0.08 + v * 0.85)}"/>`;
    }
  }
  // token pills flowing to a classifier
  const words = 9;
  let tokens = "", links = "";
  for (let k = 0; k < words; k++) {
    const y = 170 + k * 72, w = 110 + r() * 120;
    const flagged = k === 2 || k === 6;
    tokens += `<rect x="900" y="${y}" width="${f(w)}" height="44" rx="22" fill="${flagged ? "#fb7185" : "#a78bfa"}" fill-opacity="${flagged ? 0.95 : 0.55}"/>`;
    links += `<path d="M ${f(900 + w)} ${y + 22} C 1250 ${y + 22}, 1220 500, 1330 500" stroke="${flagged ? "#fb7185" : "#c4b5fd"}" stroke-opacity="${flagged ? 0.9 : 0.35}" stroke-width="${flagged ? 4 : 2}" fill="none"/>`;
  }
  const out = `<circle cx="1400" cy="500" r="70" fill="#1e1036" stroke="#fb7185" stroke-width="6"/>
    <path d="M1400 460 L1440 535 L1360 535 Z" fill="none" stroke="#fb7185" stroke-width="7" stroke-linejoin="round"/>
    <line x1="1400" y1="485" x2="1400" y2="510" stroke="#fb7185" stroke-width="7" stroke-linecap="round"/>
    <circle cx="1400" cy="523" r="4" fill="#fb7185"/>`;
  return frame({ bg1: "#12061f", bg2: "#2e1065", glow: "#c026d3", body: heat + links + tokens + out });
}

/* -------- Predictive maintenance: gear + sensor trace + risk gauge -------- */
function predictiveMaintenance() {
  const r = rng(53);
  const gear = (cx, cy, R, teeth, color, op) => {
    let d = "";
    for (let i = 0; i < teeth * 2; i++) {
      const a0 = (i / (teeth * 2)) * Math.PI * 2, a1 = ((i + 1) / (teeth * 2)) * Math.PI * 2;
      const rr = i % 2 ? R : R + R * 0.18;
      d += `${i ? "L" : "M"} ${f(cx + Math.cos(a0) * rr)} ${f(cy + Math.sin(a0) * rr)} L ${f(cx + Math.cos(a1) * rr)} ${f(cy + Math.sin(a1) * rr)} `;
    }
    return `<path d="${d}Z" fill="${color}" fill-opacity="${op}"/><circle cx="${cx}" cy="${cy}" r="${R * 0.38}" fill="#0b1220"/>`;
  };
  const gears = gear(380, 380, 190, 12, "#38bdf8", 0.85) + gear(640, 600, 120, 9, "#0ea5e9", 0.6);
  let d = "M 820 700";
  for (let x = 820; x <= 1520; x += 10) {
    const t = (x - 820) / 700;
    const y = 700 - t * t * 330 + Math.sin(x / 18) * 14 + (r() - 0.5) * 16;
    d += ` L ${x} ${f(y)}`;
  }
  const chart = `<rect x="800" y="250" width="740" height="500" rx="24" fill="#0b1220" fill-opacity="0.55" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2"/>
    <line x1="820" y1="420" x2="1520" y2="420" stroke="#f97316" stroke-width="3" stroke-dasharray="16 10"/>
    <path d="${d}" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="1480" cy="395" r="16" fill="#f97316"/><circle cx="1480" cy="395" r="32" fill="#f97316" fill-opacity="0.25"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${840 + i * 130}" y="${880 - (40 + i * 22)}" width="70" height="${40 + i * 22}" rx="8" fill="${i > 2 ? "#f97316" : "#38bdf8"}" fill-opacity="${0.35 + i * 0.12}"/>`).join("")}`;
  return frame({ bg1: "#04121f", bg2: "#0c2a44", glow: "#0284c7", body: gears + chart });
}

/* -------- E-commerce: product grid + cart -------- */
function ecommerce() {
  const r = rng(71);
  const palette = ["#fda4af", "#fdba74", "#fde047", "#86efac", "#7dd3fc", "#c4b5fd"];
  let cards = "";
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const x = 140 + col * 270, y = 170 + row * 360;
      const c = palette[(row * 4 + col) % palette.length];
      cards += `<g>
        <rect x="${x}" y="${y}" width="230" height="320" rx="22" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.15"/>
        <rect x="${x + 18}" y="${y + 18}" width="194" height="170" rx="16" fill="${c}" fill-opacity="0.85"/>
        <circle cx="${x + 115}" cy="${y + 103}" r="${f(36 + r() * 18)}" fill="#ffffff" fill-opacity="0.45"/>
        <rect x="${x + 18}" y="${y + 208}" width="${f(120 + r() * 60)}" height="16" rx="8" fill="#ffffff" fill-opacity="0.7"/>
        <rect x="${x + 18}" y="${y + 236}" width="80" height="14" rx="7" fill="#ffffff" fill-opacity="0.35"/>
        <rect x="${x + 18}" y="${y + 268}" width="84" height="32" rx="16" fill="#facc15"/>
      </g>`;
    }
  }
  const cart = `<g transform="translate(1250 330)">
      <circle cx="120" cy="140" r="190" fill="#facc15" fill-opacity="0.12"/>
      <path d="M0 40 H55 L95 230 H260 L295 95 H75" fill="none" stroke="#facc15" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="115" cy="285" r="22" fill="#facc15"/><circle cx="240" cy="285" r="22" fill="#facc15"/>
      <circle cx="275" cy="30" r="40" fill="#f43f5e"/>
      <text x="275" y="45" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="#fff">3</text>
    </g>`;
  return frame({ bg1: "#1c0b1a", bg2: "#3b1033", glow: "#f59e0b", body: cards + cart });
}

const covers = {
  drowsiness,
  "crop-disease": cropDisease,
  misinformation,
  "predictive-maintenance": predictiveMaintenance,
  ecommerce,
};

for (const [name, draw] of Object.entries(covers)) {
  const file = path.join(OUT, `${name}.jpg`);
  await sharp(Buffer.from(draw())).resize({ width: 1200 }).jpeg({ quality: 84, mozjpeg: true }).toFile(file);
  console.log("wrote", path.relative(process.cwd(), file));
}
