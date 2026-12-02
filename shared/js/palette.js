/* Selector de paleta de color.
   URL: ?p=1|2|3 · persiste en localStorage · chip accesible abajo a la izquierda.
   Este archivo se carga sin defer para evitar el flash de la paleta 1 al navegar. */
(() => {
  const KEY = "nm-palette";
  const VALID = ["1", "2", "3"];
  const read = (fn, fallback) => {
    try { return fn(); } catch { return fallback; }
  };

  const param = new URLSearchParams(location.search).get("p");
  const stored = read(() => localStorage.getItem(KEY), null);
  let current = VALID.includes(param) ? param : VALID.includes(stored) ? stored : "1";

  const apply = (n, persist) => {
    current = n;
    document.documentElement.dataset.palette = n;
    if (persist) {
      read(() => localStorage.setItem(KEY, n));
      const url = new URL(location.href);
      url.searchParams.set("p", n);
      history.replaceState(null, "", url);
    }
    document.querySelectorAll("[data-palette-set]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.paletteSet === n));
    });
  };

  apply(current, false);

  document.addEventListener("DOMContentLoaded", () => {
    const chip = document.createElement("div");
    chip.className = "palette-chip";
    chip.setAttribute("role", "group");
    chip.setAttribute("aria-label", "Paleta de color");
    chip.innerHTML = VALID.map(
      (n) => `<button type="button" data-palette-set="${n}" aria-pressed="${n === current}" aria-label="Paleta ${n}">0${n}</button>`
    ).join("");
    chip.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-palette-set]");
      if (btn) apply(btn.dataset.paletteSet, true);
    });
    document.body.append(chip);
  });
})();
