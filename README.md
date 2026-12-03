# Portfolio — Natalia Merkys

Sitio de **Natalia Merkys**, modelo plus size y creadora de contenido UGC en Buenos Aires.
Tres páginas con la arquitectura de venta:

> posicionamiento → credibilidad → galerías → medidas → servicios → contacto

## Publicado

- **Sitio:** https://ger1211.github.io/natalia-merkys/
- Páginas: `/` (home) · `/modelaje.html` · `/ugc.html`

GitHub Pages deploya desde `main` (raíz), sin build. Para actualizar: commit y `git push origin main`;
el sitio se reconstruye solo en ~1 minuto.

## Estructura

```
index.html          home: hero, sobre mí, medidas, trabajo, UGC, servicios, contacto
modelaje.html       galería de modelaje con filtros por categoría
ugc.html            galería de contenido UGC (reels 9:16) con filtros
css/main.css        sistema visual completo (tokens, grilla, componentes)
shared/js/          nav, reveal, lightbox y filtros (sin dependencias)
assets/             placeholders SVG y fuentes woff2
tools/              servidor local, QA, screenshots y generadores
comparativa/        screenshots de referencia (390 y 1440 px)
```

## Color

Esquema único, colorido y de marca:

- Marfil `#FDF8F2` de fondo, con superficies `#F6EFE4`.
- Tinta `#121212` para texto y bloques (marquee, footer).
- Coral `#F4532F` para CTA, sección UGC y acciones.
- Mantequilla `#FFD84D` para badges, chips y detalles.

Contraste verificado AA en todos los pares de texto.

## Cómo verlo

```sh
node tools/serve.mjs        # http://localhost:8080
```

## Cómo reemplazar el contenido

Todo el contenido real (textos, medidas, links, fotos) está inventariado en [CONTENIDO.md](CONTENIDO.md).
En el HTML, lo que hay que editar está marcado con `data-edit`.

Las fotos son placeholders SVG en `assets/img/placeholder/`. Reemplazo = dejar un archivo
con el mismo nombre y ratio (o cambiar el `src`). Para video real, cambiar
`data-lightbox-img` por `data-lightbox-video` en cada reel.

## Stack

HTML + CSS + JS estático, sin build. Fuentes self-hosted (Bricolage Grotesque + Inter).

La versión anterior (diseño "Estudio" en negro/beige/cherry) quedó guardada en la rama
`respaldo-estudio` por si hace falta volver.

## Verificación

```sh
node tools/serve.mjs            # servidor
node tools/qa.mjs               # QA: overflow, fuentes, menú, filtros, lightbox, touch, sin JS, contraste
node tools/screenshots.mjs      # regenera comparativa/ (requiere npm i playwright-core)
npx lighthouse http://localhost:8080/ --view=false
```
