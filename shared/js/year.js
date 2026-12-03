/* Años dinámicos.
   - [data-year]: año en curso (footer).
   - [data-availability]: "año/año+1" sólo desde diciembre; el resto del año, el año en curso. */
(() => {
  const now = new Date();
  const year = now.getFullYear();
  const isDecember = now.getMonth() === 11;
  const availability = isDecember ? `${year}/${year + 1}` : String(year);

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(year);
  });
  document.querySelectorAll("[data-availability]").forEach((el) => {
    el.textContent = availability;
  });
})();
