/* Año dinámico: [data-year] → año actual · [data-year-range] → año/año+1.
   Cambia solo el 1 de enero según el reloj del dispositivo. */
(() => {
  const year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(year);
  });
  document.querySelectorAll("[data-year-range]").forEach((el) => {
    el.textContent = `${year}/${year + 1}`;
  });
})();
