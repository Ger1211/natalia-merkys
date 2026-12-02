// QA programático: overflow, fuentes, interacciones (menú, filtros, lightbox), errores de consola.
// Uso: node tools/qa.mjs [baseURL]
import { chromium } from "playwright-core";

const base = process.argv[2] || "http://localhost:8765";
const pages = [
  "propuesta-editorial/",
  "propuesta-editorial/modelaje.html",
  "propuesta-editorial/ugc.html",
  "propuesta-creator/",
  "propuesta-creator/modelaje.html",
  "propuesta-creator/ugc.html",
  "propuesta-luxe/",
  "propuesta-luxe/modelaje.html",
  "propuesta-luxe/ugc.html",
];

const browser = await chromium.launch({ channel: "msedge", headless: true });
let failures = 0;
const failed = [];
let current = "";
const report = (ok, msg) => {
  console.log(`${ok ? "✓" : "✗"} ${msg}`);
  if (!ok) { failures++; failed.push(`${current} → ${msg}`); }
};

for (const path of pages) {
  current = path;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`${base}/${path}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in")));
  // Carga las imágenes lazy recorriendo la página (vertical y horizontal) antes de contar rotas
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = window.innerHeight;
    for (let y = 0; y <= document.scrollingElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    for (const el of document.querySelectorAll("*")) {
      if (el.scrollWidth > el.clientWidth + 1) el.scrollLeft = el.scrollWidth;
    }
    window.scrollTo(0, document.scrollingElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 300));
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(
    () => [...document.images].every((i) => i.complete && i.naturalWidth > 0),
    { timeout: 8000 }
  ).catch(() => {});

  const state = await page.evaluate(() => ({
    h1: !!document.querySelector("h1"),
    overflowX: document.scrollingElement.scrollWidth - window.innerWidth,
    broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
    fonts: document.fonts.status === "loaded",
    displayFont: (() => {
      const el = document.querySelector("h1");
      return el ? getComputedStyle(el).fontFamily : "";
    })(),
  }));

  console.log(`\n── ${path}`);
  report(state.h1, "tiene h1");
  report(state.overflowX <= 1, `sin scroll horizontal (overflow: ${state.overflowX}px)`);
  report(state.broken === 0, `imágenes cargan (rotas: ${state.broken})`);
  report(state.fonts, `fuentes cargadas (${state.displayFont.split(",")[0]})`);
  report(errors.length === 0, `sin errores de consola${errors.length ? ` → ${errors[0]}` : ""}`);

  // Menú mobile + checks táctiles (390px, touch)
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mp = await mctx.newPage();
  await mp.goto(`${base}/${path}`, { waitUntil: "networkidle" });
  const burger = mp.locator("[data-menu-toggle]");
  if (await burger.count()) {
    await burger.first().click();
    const open = await mp.evaluate(() => document.querySelectorAll("[data-menu-toggle]")[0].getAttribute("aria-expanded") === "true" && !!document.querySelector(".menu.is-open"));
    report(open, "menú mobile abre");
    await burger.first().click();
    const closed = await mp.evaluate(() => !document.querySelector(".menu.is-open"));
    report(closed, "menú mobile cierra");
  }

  const mob = await mp.evaluate(() => ({
    overflow: document.scrollingElement.scrollWidth - window.innerWidth,
    hoverNone: matchMedia("(hover: none)").matches,
    smallTargets: [...document.querySelectorAll("[data-filter], [data-menu-toggle]")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && Math.round(r.height) < 44;
    }).length,
    capOpacity: (() => {
      const cap = document.querySelector(".cap, .work-item figcaption, .select-item figcaption");
      return cap ? getComputedStyle(cap).opacity : null;
    })(),
  }));
  report(mob.overflow <= 1, `mobile 390 sin scroll horizontal (${mob.overflow}px)`);
  report(mob.smallTargets === 0, `targets táctiles ≥44px (chicos: ${mob.smallTargets})`);
  if (mob.hoverNone && mob.capOpacity !== null) {
    report(Number(mob.capOpacity) === 1, `epígrafe visible en touch (opacity ${mob.capOpacity})`);
  }
  await mctx.close();

  // Progressive enhancement: sin JS el contenido no queda oculto
  const njctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const nj = await njctx.newPage();
  await nj.goto(`${base}/${path}`, { waitUntil: "load" });
  const noJsOpacity = await nj.evaluate(() => {
    const el = document.querySelector("h1[data-reveal], section [data-reveal]") || document.querySelector("h1");
    return el ? getComputedStyle(el).opacity : "0";
  });
  report(noJsOpacity === "1", `visible sin JS (opacity ${noJsOpacity})`);
  await njctx.close();

  // Lightbox (antes de los filtros, que ocultan items)
  const lbTrigger = page.locator("[data-lightbox-img]").first();
  if (await lbTrigger.count()) {
    await lbTrigger.click();
    const lbOpen = await page.evaluate(() => document.querySelector("dialog.lb")?.open === true);
    report(lbOpen, "lightbox abre");
    await page.locator(".lb-close").click();
    const lbClosed = await page.evaluate(() => document.querySelector("dialog.lb")?.open === false);
    report(lbClosed, "lightbox cierra");
  }

  // Filtros
  const filters = page.locator("[data-filters]");
  if (await filters.count()) {
    const btn = page.locator("[data-filter='beauty']").first();
    await btn.click();
    const counts = await page.evaluate(() => {
      const items = document.querySelectorAll("#grid-modelaje [data-category], #grid-ugc [data-category]");
      const visible = [...items].filter((i) => !i.hidden).length;
      return { total: items.length, visible };
    });
    report(counts.visible > 0 && counts.visible < counts.total, `filtro funciona (${counts.visible}/${counts.total} visibles)`);
  }

  await ctx.close();
}

await browser.close();
if (failed.length) {
  console.log("\nFallas:");
  for (const f of failed) console.log(" - " + f);
}
console.log(failures === 0 ? "\nQA OK — sin fallas" : `\nQA con ${failures} falla(s)`);
process.exit(failures ? 1 : 0);
