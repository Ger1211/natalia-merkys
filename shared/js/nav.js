/* Menú mobile genérico.
   Botón: <button data-menu-toggle="#menu" aria-expanded="false" aria-controls="menu">…
   Panel:  <div id="menu">… */
(() => {
  document.querySelectorAll("[data-menu-toggle]").forEach((btn) => {
    const target = document.querySelector(btn.dataset.menuToggle);
    if (!target) return;
    const close = () => {
      btn.setAttribute("aria-expanded", "false");
      target.classList.remove("is-open");
      document.documentElement.classList.remove("no-scroll");
    };
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      target.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("no-scroll", open);
    });
    target.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") close();
    });
  });
})();
