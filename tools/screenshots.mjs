// Genera screenshots comparativos de las tres propuestas en comparativa/.
// Uso: node tools/screenshots.mjs [baseURL]
// Requiere: npm i -D playwright-core (usa Chrome instalado)
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv[2] || "http://localhost:8080";
const outDir = join(root, "comparativa");
mkdirSync(outDir, { recursive: true });

let chromium;
try {
  chromium = (await import("playwright-core")).chromium;
} catch {
  console.error("Falta playwright-core. Corré: npm i -D playwright-core");
  process.exit(1);
}

const channels = ["msedge", "chrome"];
let browser = null;
for (const ch of channels) {
  try {
    browser = await chromium.launch({ channel: ch, headless: true });
    break;
  } catch {
    /* probar el siguiente */
  }
}
if (!browser) {
  console.error("No se pudo lanzar Chrome/Edge. Instalá uno de los dos.");
  process.exit(1);
}

const shots = [
  { page: "propuesta-editorial/", name: "a-editorial", w: 1440, h: 900 },
  { page: "propuesta-editorial/", name: "a-editorial-mobile", w: 390, h: 844 },
  { page: "propuesta-editorial/modelaje.html", name: "a-editorial-modelaje", w: 1440, h: 900 },
  { page: "propuesta-creator/", name: "b-creator", w: 1440, h: 900 },
  { page: "propuesta-creator/", name: "b-creator-mobile", w: 390, h: 844 },
  { page: "propuesta-creator/ugc.html", name: "b-creator-ugc", w: 1440, h: 900 },
  { page: "propuesta-luxe/", name: "c-luxe", w: 1440, h: 900 },
  { page: "propuesta-luxe/", name: "c-luxe-mobile", w: 390, h: 844 },
  { page: "propuesta-luxe/modelaje.html", name: "c-luxe-modelaje", w: 1440, h: 900 },
  // Paletas
  { page: "propuesta-editorial/", q: "?p=1", name: "paleta-1-a-editorial", w: 1440, h: 900 },
  { page: "propuesta-editorial/", q: "?p=2", name: "paleta-2-a-editorial", w: 1440, h: 900 },
  { page: "propuesta-editorial/", q: "?p=3", name: "paleta-3-a-editorial", w: 1440, h: 900 },
  { page: "propuesta-creator/", q: "?p=1", name: "paleta-1-b-creator", w: 1440, h: 900 },
  { page: "propuesta-creator/", q: "?p=2", name: "paleta-2-b-creator", w: 1440, h: 900 },
  { page: "propuesta-creator/", q: "?p=3", name: "paleta-3-b-creator", w: 1440, h: 900 },
  { page: "propuesta-luxe/", q: "?p=1", name: "paleta-1-c-luxe", w: 1440, h: 900 },
  { page: "propuesta-luxe/", q: "?p=2", name: "paleta-2-c-luxe", w: 1440, h: 900 },
  { page: "propuesta-luxe/", q: "?p=3", name: "paleta-3-c-luxe", w: 1440, h: 900 },
];

for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
  await page.goto(`${base}/${s.page}${s.q ?? ""}`, { waitUntil: "networkidle" });
  // Revela todo el contenido animado antes de capturar
  await page.evaluate(() => {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
  });
  await page.screenshot({ path: join(outDir, `${s.name}.png`) });
  if (errors.length) console.log(`⚠ ${s.name}: ${errors[0]}`);
  else console.log(`✓ ${s.name}.png (${s.w}x${s.h})`);
  await ctx.close();
}

await browser.close();
console.log(`Screenshots en ${outDir}`);
