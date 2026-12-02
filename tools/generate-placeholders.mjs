// Genera placeholders SVG en assets/img/placeholder/ según el manifest.
// Uso: node tools/generate-placeholders.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "img", "placeholder");

// id, w, h, label
const slots = [
  // A · Editorial
  { id: "a-hero", w: 1200, h: 1600, label: "Retrato principal 3:4" },
  { id: "a-about", w: 1200, h: 1600, label: "Retrato sobre mí 3:4" },
  { id: "a-select-01", w: 1200, h: 1500, label: "Seleccionado 01 4:5" },
  { id: "a-select-02", w: 1080, h: 1440, label: "Seleccionado 02 3:4" },
  { id: "a-select-03", w: 1200, h: 900, label: "Seleccionado 03 4:3" },
  { id: "a-select-04", w: 1200, h: 1600, label: "Seleccionado 04 3:4" },
  { id: "a-select-05", w: 1080, h: 1440, label: "Seleccionado 05 3:4" },
  // B · Creator
  { id: "b-hero-reel", w: 1080, h: 1920, label: "Reel hero 9:16" },
  { id: "b-polaroid-01", w: 1000, h: 1250, label: "Polaroid 01 4:5" },
  { id: "b-polaroid-02", w: 1000, h: 1250, label: "Polaroid 02 4:5" },
  { id: "b-polaroid-03", w: 1000, h: 1250, label: "Polaroid 03 4:5" },
  // C · Luxe
  { id: "c-hero-poster", w: 2520, h: 1080, label: "Poster hero 21:9" },
  { id: "c-mosaic-01", w: 1200, h: 1600, label: "Mosaico 01 3:4" },
  { id: "c-mosaic-02", w: 1080, h: 1440, label: "Mosaico 02 3:4" },
  { id: "c-mosaic-03", w: 1200, h: 1200, label: "Mosaico 03 1:1" },
  { id: "c-mosaic-04", w: 1200, h: 1600, label: "Mosaico 04 3:4" },
  { id: "c-mosaic-05", w: 1080, h: 1440, label: "Mosaico 05 3:4" },
  { id: "c-mosaic-06", w: 1200, h: 1200, label: "Mosaico 06 1:1" },
  // Modelaje (compartidas)
  { id: "m-01", w: 1200, h: 1600, label: "Modelaje 01 3:4" },
  { id: "m-02", w: 1080, h: 1440, label: "Modelaje 02 3:4" },
  { id: "m-03", w: 1200, h: 1200, label: "Modelaje 03 1:1" },
  { id: "m-04", w: 1200, h: 1500, label: "Modelaje 04 4:5" },
  { id: "m-05", w: 1200, h: 1600, label: "Modelaje 05 3:4" },
  { id: "m-06", w: 1600, h: 1000, label: "Modelaje 06 16:10" },
  { id: "m-07", w: 1200, h: 1600, label: "Modelaje 07 3:4" },
  { id: "m-08", w: 1080, h: 1440, label: "Modelaje 08 3:4" },
  { id: "m-09", w: 1200, h: 1200, label: "Modelaje 09 1:1" },
  { id: "m-10", w: 1200, h: 1500, label: "Modelaje 10 4:5" },
  { id: "m-11", w: 1200, h: 1600, label: "Modelaje 11 3:4" },
  { id: "m-12", w: 1080, h: 1440, label: "Modelaje 12 3:4" },
  // UGC (compartidas)
  { id: "u-01", w: 1080, h: 1920, label: "UGC 01 9:16" },
  { id: "u-02", w: 1080, h: 1920, label: "UGC 02 9:16" },
  { id: "u-03", w: 1080, h: 1920, label: "UGC 03 9:16" },
  { id: "u-04", w: 1080, h: 1920, label: "UGC 04 9:16" },
  { id: "u-05", w: 1080, h: 1920, label: "UGC 05 9:16" },
  { id: "u-06", w: 1080, h: 1920, label: "UGC 06 9:16" },
  { id: "u-07", w: 1080, h: 1920, label: "UGC 07 9:16" },
  { id: "u-08", w: 1080, h: 1920, label: "UGC 08 9:16" },
  { id: "u-09", w: 1200, h: 1500, label: "UGC 09 4:5" },
  { id: "u-10", w: 1200, h: 1200, label: "UGC 10 1:1" },
  { id: "u-11", w: 1080, h: 1920, label: "UGC 11 9:16" },
  { id: "u-12", w: 1080, h: 1920, label: "UGC 12 9:16" },
];

const tones = [
  ["#ece5d8", "#d8cdbb"], // arena
  ["#e6e0d4", "#cfc6b4"], // piedra
  ["#e4ded3", "#c9bfae"], // crudo
];

const svg = ({ w, h, label }, i) => {
  const [c1, c2] = tones[i % tones.length];
  const fs = Math.max(18, Math.round(Math.min(w, h) * 0.045));
  const small = Math.max(13, Math.round(fs * 0.42));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Placeholder: ${label}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect x="${w * 0.04}" y="${h * 0.04}" width="${w * 0.92}" height="${h * 0.92}" fill="none" stroke="#00000022" stroke-width="1"/>
  <text x="50%" y="${h / 2 - fs * 0.25}" text-anchor="middle" fill="#3a342c" font-family="Georgia, 'Times New Roman', serif" font-size="${fs}" letter-spacing="${fs * 0.18}">NATALIA MERKYS</text>
  <text x="50%" y="${h / 2 + small * 1.6}" text-anchor="middle" fill="#3a342c88" font-family="Arial, sans-serif" font-size="${small}" letter-spacing="${small * 0.12}">${w} × ${h} · ${label}</text>
</svg>`;
};

mkdirSync(outDir, { recursive: true });
for (const [i, s] of slots.entries()) {
  writeFileSync(join(outDir, `${s.id}.svg`), svg(s, i));
}
console.log(`✓ ${slots.length} placeholders en ${outDir}`);
