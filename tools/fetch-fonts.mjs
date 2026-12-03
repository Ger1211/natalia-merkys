// Descarga las fuentes woff2 (subset latin) de Google Fonts a assets/fonts/.
// Uso: node tools/fetch-fonts.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "fonts");

const families = {
  InstrumentSerif: "Instrument+Serif:ital@0;1",
  InterTight: "Inter+Tight:ital,wght@0,100..900;1,100..900",
  Archivo: "Archivo:ital,wght@0,100..900;1,100..900",
  BricolageGrotesque: "Bricolage+Grotesque:opsz,wght@12..96,200..800",
  Fraunces: "Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900",
  Parisienne: "Parisienne",
  Inter: "Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900",
  BodoniModa: "Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900",
  Manrope: "Manrope:wght@200..800",
};

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
const cssUrl = `https://fonts.googleapis.com/css2?${Object.values(families).map((f) => `family=${f}`).join("&")}&display=swap`;

const css = await (await fetch(cssUrl, { headers: { "user-agent": UA } })).text();
if (!css.includes("@font-face")) {
  console.error("Respuesta inesperada de Google Fonts. Revisá la URL del CSS:", cssUrl);
  process.exit(1);
}

const blocks = css.split("@font-face").slice(1);
mkdirSync(outDir, { recursive: true });
const saved = [];

for (const block of blocks) {
  const family = block.match(/font-family:\s*'([^']+)'/)?.[1] ?? "Unknown";
  const style = /font-style:\s*(\w+)/.exec(block)?.[1] ?? "normal";
  const weight = block.match(/font-weight:\s*([\d\s]+);/)?.[1].trim().replace(/\s+/g, " ") ?? "400";
  const range = block.match(/unicode-range:\s*([^;]+);/)?.[1] ?? "";
  const url = block.match(/url\((https:[^)]+\.woff2)\)/)?.[1];
  if (!url) continue;
  // Sólo subset latin (contiene U+0000-00FF) y archivos woff2
  if (!range.includes("U+0000-00FF")) continue;
  if (!url.endsWith(".woff2")) continue;

  const name = family.replace(/\s+/g, "");
  const file = style === "italic" ? `${name}-Italic-latin.woff2` : `${name}-latin.woff2`;
  const buf = await (await fetch(url, { headers: { "user-agent": UA } })).arrayBuffer();
  writeFileSync(join(outDir, file), Buffer.from(buf));
  saved.push({ family, style, weight, file, kb: Math.round(buf.byteLength / 1024) });
}

console.log(`✓ ${saved.length} fuentes en ${outDir}:`);
for (const s of saved) console.log(`  ${s.file.padEnd(42)} ${s.style} ${s.weight}  ${s.kb} KB`);
