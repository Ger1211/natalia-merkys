/* Cinta de texto: expande cada mitad para que siempre cubra el ancho del
   viewport y el desfile no deje tramos vacíos. Ajusta la duración a una
   velocidad constante. */
(() => {
  const track = document.querySelector(".marquee-track");
  if (!track) return;
  const halves = [...track.children];
  if (halves.length !== 2) return;

  const originals = halves.map((half) => half.innerHTML);

  const build = () => {
    const minWidth = Math.max(window.innerWidth * 1.2, 900);

    halves.forEach((half, index) => {
      half.innerHTML = originals[index];
      let guard = 0;
      while (half.scrollWidth < minWidth && guard < 20) {
        half.innerHTML += originals[index];
        guard++;
      }
    });

    const halfWidth = halves[0].getBoundingClientRect().width;
    if (halfWidth > 0) {
      track.style.animationDuration = `${Math.max(24, Math.round(halfWidth / 55))}s`;
    }
  };

  build();
  window.addEventListener("load", build);
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 150);
  });
})();
