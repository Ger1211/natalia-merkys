// QA programático: overflow, fuentes, interacciones (menú, filtros, lightbox), errores de consola.
// Uso: node tools/qa.mjs [baseURL]
import { chromium } from "playwright-core";

const base = process.argv[2] || "http://localhost:8765";
const pages = [
  "",
  "fotos.html",
  "videos.html",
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

  // Cinta: cada mitad debe cubrir el viewport o quedan huecos al desfilar
  if (path === "") {
    const mq = await page.evaluate(() => {
      const t = document.querySelector(".marquee-track");
      if (!t) return null;
      return { half: Math.round(t.children[0].getBoundingClientRect().width), vw: window.innerWidth };
    });
    if (mq) report(mq.half >= mq.vw, `cinta sin huecos (mitad ${mq.half}px ≥ ${mq.vw}px)`);
  }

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
  if (path === "") {
    const mqM = await mp.evaluate(() => {
      const t = document.querySelector(".marquee-track");
      return t ? { half: Math.round(t.children[0].getBoundingClientRect().width), vw: window.innerWidth } : null;
    });
    if (mqM) report(mqM.half >= mqM.vw, `cinta mobile sin huecos (mitad ${mqM.half}px ≥ ${mqM.vw}px)`);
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

  // Contraste WCAG de las 3 paletas
  const contrast = await page.evaluate(() => {
    const parse = (c) => {
      const m = c.match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\)/);
      return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null;
    };
    const lum = ({ r, g, b }) => {
      const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const bgOf = (el) => {
      let node = el;
      while (node && node !== document.documentElement) {
        const c = parse(getComputedStyle(node).backgroundColor);
        if (c && c.a > 0.85) return c;
        node = node.parentElement;
      }
      return parse(getComputedStyle(document.body).backgroundColor);
    };
    const check = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      const fg = parse(cs.color);
      const bg = bgOf(el);
      if (!fg || !bg) return null;
      const size = parseFloat(cs.fontSize);
      const large = size >= 24 || (parseInt(cs.fontWeight, 10) >= 700 && size >= 18.66);
      const r = ratio({ ...fg, a: 1 }, bg);
      return { sel, r: +r.toFixed(2), need: large ? 3 : 4.5 };
    };
    const targets = [".label", ".label.accent", ".section-index", ".section-note", ".btn-c.coral", ".sec-num", ".sec-note", ".svc-desc", ".chip.coral", ".marca-chip", ".band .sec-title", ".band .label", ".work .t", ".spec-desc", ".page-desc", ".sec-title", ".page-title", ".band .label", ".medidas .sec-title", ".medida .label", ".medida .num", ".section--dark .sec-title", ".section--dark .label", ".step h3", ".marquee-track span", ".head-nav a", ".svc-card p", ".svc-card h3", ".svc-card .num", ".section--dark .btn-c", ".card .tag", ".card figcaption", ".step .n"];
    return targets.map(check).filter(Boolean);
  });
  const contrastFails = contrast
    .filter((i) => i.r < i.need)
    .map((i) => `${i.sel} ${i.r}:1 (mín ${i.need})`);
  report(contrastFails.length === 0, `contraste AA del esquema único${contrastFails.length ? " → " + contrastFails.join(" · ") : ""}`);

  // Filtros
  const filters = page.locator("[data-filters]");
  if (await filters.count()) {
    const btn = page.locator("[data-filter='beauty']").first();
    await btn.click();
    const counts = await page.evaluate(() => {
      const items = document.querySelectorAll("#grid-fotos [data-category], #grid-videos [data-category]");
      const visible = [...items].filter((i) => !i.hidden).length;
      return { total: items.length, visible };
    });
    report(counts.visible > 0 && counts.visible < counts.total, `filtro funciona (${counts.visible}/${counts.total} visibles)`);
  }

  await ctx.close();
}

// Año dinámico: la disponibilidad muestra el rango sólo en diciembre.
current = "años";
const yearCases = [
  { iso: "2026-06-15T10:00:00", expected: "2026", label: "junio 2026" },
  { iso: "2026-12-01T00:00:00", expected: "2026/2027", label: "diciembre 2026" },
  { iso: "2027-01-01T00:00:00", expected: "2027", label: "enero 2027" },
];
for (const testCase of yearCases) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const testPage = await ctx.newPage();
  await testPage.addInitScript((iso) => {
    const RealDate = Date;
    class FakeDate extends RealDate {
      constructor(...args) {
        if (args.length === 0) super(iso);
        else super(...args);
      }
      static now() { return new RealDate(iso).getTime(); }
    }
    window.Date = FakeDate;
  }, testCase.iso);
  await testPage.goto(`${base}/`, { waitUntil: "networkidle" });
  const state = await testPage.evaluate(() => ({
    pill: (document.querySelector(".pill")?.textContent || "").replace(/\s+/g, " ").trim(),
    footer: (document.querySelector(".site-foot")?.textContent || "").replace(/\s+/g, " ").trim(),
  }));
  const pillOk = testCase.expected.includes("/")
    ? state.pill.includes(testCase.expected)
    : state.pill.includes(testCase.expected) && !state.pill.includes("/");
  report(pillOk, `${testCase.label}: “${state.pill}”`);
  report(state.footer.includes(testCase.iso.slice(0, 4)), `${testCase.label}: footer © ${testCase.iso.slice(0, 4)}`);
  await ctx.close();
}

await browser.close();
if (failed.length) {
  console.log("\nFallas:");
  for (const f of failed) console.log(" - " + f);
}
console.log(failures === 0 ? "\nQA OK — sin fallas" : `\nQA con ${failures} falla(s)`);
process.exit(failures ? 1 : 0);
