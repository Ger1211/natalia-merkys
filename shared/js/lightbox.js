/* Lightbox en <dialog> nativo.
   Imagen:  <figure data-lightbox-img="assets/…/grande.jpg" data-lightbox-caption="Foto 01 — Estudio">…
   Video:   <button data-lightbox-video="assets/…/video.mp4" data-lightbox-caption="Reel — Moda">…
   El elemento clickeable puede ser un <figure> o <button>; si es figure, se le suma
   role="button" y tabindex="0" para que sea operable por teclado. */
(() => {
  const triggers = document.querySelectorAll("[data-lightbox-img], [data-lightbox-video]");
  if (!triggers.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "lb";
  dialog.innerHTML = `
    <button class="lb-close" type="button" aria-label="Cerrar">&times;</button>
    <div class="lb-media"></div>
    <p class="lb-caption"></p>`;
  document.body.append(dialog);

  const media = dialog.querySelector(".lb-media");
  const caption = dialog.querySelector(".lb-caption");

  const open = (kind, src, text) => {
    media.innerHTML = "";
    caption.textContent = text || "";
    if (kind === "video") {
      const v = document.createElement("video");
      v.src = src;
      v.controls = true;
      v.playsInline = true;
      v.autoplay = true;
      media.append(v);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = text || "";
      media.append(img);
    }
    dialog.showModal();
  };

  for (const el of triggers) {
    const isVideo = el.hasAttribute("data-lightbox-video");
    const src = el.getAttribute(isVideo ? "data-lightbox-video" : "data-lightbox-img");
    const text = el.getAttribute("data-lightbox-caption") || "";
    if (el.tagName === "FIGURE") {
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
    }
    const activate = () => open(isVideo ? "video" : "image", src, text);
    el.addEventListener("click", activate);
    if (el.tagName === "FIGURE") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    }
  }

  dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
})();
