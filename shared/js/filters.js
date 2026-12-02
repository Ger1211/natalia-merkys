/* Filtros de galería.
   Grupo:  <div data-filters="selector de items">
             <button data-filter="all|categoria" aria-pressed="true">…
   Items:  <article data-category="campaña moda">…
   El atributo hidden controla la visibilidad (sin transiciones que rompan el foco). */
(() => {
  document.querySelectorAll("[data-filters]").forEach((group) => {
    const container = document.querySelector(group.dataset.filters);
    const items = container ? container.querySelectorAll("[data-category]") : [];
    const buttons = group.querySelectorAll("[data-filter]");
    if (!items.length || !buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        items.forEach((it) => {
          const cats = (it.dataset.category || "").split(/\s+/);
          it.hidden = filter !== "all" && !cats.includes(filter);
        });
      });
    });
  });
})();
