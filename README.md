# Portfolio — Natalia Merkys

Sitio de **Natalia Merkys**: modelo de prendas para fotos y videos, para marcas y lifestyle.
Buenos Aires. Ella modela y graba su parte; el guion se acuerda con el cliente y el resto de la producción queda del lado del cliente.

> posicionamiento → credibilidad → fotos y videos → medidas → servicios → contacto

## Publicado

- **Sitio:** https://ger1211.github.io/natalia-merkys/
- Páginas: `/` (home) · `/fotos.html` · `/videos.html`
- Redirecciones: `/modelaje.html` → fotos · `/ugc.html` → videos

GitHub Pages deploya desde `main` (raíz), sin build. Para actualizar: commit y `git push origin main`;
el sitio se reconstruye solo en ~1 minuto.

## Estructura

```
index.html          home: hero, sobre mí, medidas, fotos, videos, servicios, contacto
fotos.html          galería de fotos con filtros por categoría
videos.html         galería de videos de modelaje para marcas, con filtros
css/main.css        sistema visual completo (tokens, grilla, componentes)
shared/js/          nav, reveal, lightbox y filtros (sin dependencias)
assets/             placeholders SVG y fuentes woff2
tools/              servidor local, QA, screenshots y generadores
comparativa/        screenshots de referencia (390 y 1440 px)
```

## Color

- Negro `#121010` para texto y bloques (marquee, botones, secciones).
- Bordó `#6E1A2B` para acentos, CTA, medidas y la sección de videos.
- Beige `#EFE3D3` de fondo.
- Blanco `#FFFFFF` para cards, badges y superficies.

Contraste AA verificado en todos los pares de texto.

## Años

`shared/js/year.js` actualiza solo:
- la píldora del hero: muestra **sólo el año en curso** (`2026`) y recién **en diciembre** pasa a `2026/2027`;
- el footer: "© {año} Natalia Merkys — Buenos Aires".

El cambio es automático según el reloj del dispositivo.

## Tipografía

- **Fraunces** (serif variable, con itálica) para títulos y cuerpo de titulares.
- **Parisienne** (manuscrita) para los acentos: apellido, palabras destacadas de secciones y contacto.
- **Inter** para textos, labels y botones.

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

HTML + CSS + JS estático, sin build. Fuentes self-hosted (Fraunces + Parisienne + Inter).

La versión anterior (diseño "Estudio" en negro/beige/cherry) quedó guardada en la rama
`respaldo-estudio` por si hace falta volver.

## Verificación

```sh
node tools/serve.mjs            # servidor
node tools/qa.mjs               # QA: overflow, fuentes, menú, filtros, lightbox, touch, sin JS, contraste
node tools/screenshots.mjs      # regenera comparativa/ (requiere npm i playwright-core)
npx lighthouse http://localhost:8080/ --view=false
```
