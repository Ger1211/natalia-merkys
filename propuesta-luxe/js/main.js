/* Header con fondo al hacer scroll (Propuesta C). */
(() => {
  const head = document.getElementById("site-head");
  if (!head) return;
  const onScroll = () => head.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
