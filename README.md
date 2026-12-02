# Portfolio — Natalia Merkys

Tres propuestas de sitio para **Natalia Merkys**, modelo plus size y creadora de contenido UGC.
Cada propuesta es un diseño completo e independiente (3 páginas: home, modelaje, ugc), con el mismo contenido y la misma arquitectura de venta:

> posicionamiento → credibilidad → galerías → medidas → servicios → contacto

| Propuesta | Posicionamiento | Carpeta |
|---|---|---|
| A · Editorial | Prestigio, "modelo de agencia" | `propuesta-editorial/` |
| B · Creator | Encaje con marcas, conversión UGC | `propuesta-creator/` |
| C · Luxe | Exclusividad, trabajo de autor | `propuesta-luxe/` |

## Publicado

- **Sitio:** https://ger1211.github.io/natalia-merkys/
- Comparador: `/` · A: `/propuesta-editorial/` · B: `/propuesta-creator/` · C: `/propuesta-luxe/`

GitHub Pages deploya desde `main` (raíz), sin build. Para actualizar: commit y `git push origin main`;
el sitio se reconstruye solo en ~1 minuto.

## Paletas

Las tres propuestas comparten la base **negro · cherry · beige**, en tres recetas:

| # | Nombre | Característica |
|---|---|---|
| 1 | Cherry Clásico | beige papel, cherry profundo, sólo acentos |
| 2 | Hueso & Cherry | beige hueso casi blanco, negro puro, cherry profundo: la más limpia |
| 3 | Negro & Cherry | beige más profundo y cherry oscuro; C ya es nocturna |

Se cambian con el chip `01 · 02 · 03` (abajo a la izquierda) o por URL: `?p=1`, `?p=2`, `?p=3`.
La elección persiste en `localStorage`. Default: paleta 1.

Para eliminar el selector antes de publicar la versión final: borrar `shared/js/palette.js`, su `<script>`
en las 9 páginas y el bloque `.palette-chip` de los tres CSS.

## Cómo verlo

Servidor local (recomendado, las rutas son relativas así que abrir el HTML directo también funciona):

```sh
node tools/serve.mjs        # http://localhost:8080
```

- Comparador de propuestas: `http://localhost:8080/`
- Screenshots 390 / 768 / 1440: carpeta `comparativa/`

## Cómo reemplazar el contenido

Todo el contenido real (textos, medidas, links, fotos) está inventariado en [CONTENIDO.md](CONTENIDO.md).
En el HTML, lo que hay que editar está marcado con `data-edit`.

Las fotos son placeholders SVG en `assets/img/placeholder/`. Reemplazo = dejar un archivo
con el mismo nombre en la misma carpeta (o cambiar el `src`). Cada slot indica su ratio ideal.

## Cómo elegir la propuesta ganadora

1. Nati mira las tres (o los screenshots de `comparativa/`).
2. La elegida se promueve a la raíz del repo y se borran las otras dos carpetas
   (los assets compartidos se conservan).
3. Se cargan fotos reales, datos de contacto y precios si corresponde.

## Stack

HTML + CSS + JS estático, sin build. JS compartido en `shared/js/` (reveal, lightbox, filtros).
Fuentes woff2 self-hosted en `assets/fonts/`.

## Verificación

```sh
node tools/serve.mjs            # servidor
node tools/qa.mjs               # QA: overflow, fuentes, menú, filtros, lightbox, touch, sin JS
node tools/screenshots.mjs      # regenera comparativa/ (requiere npm i playwright-core)
npx lighthouse http://localhost:8080/propuesta-editorial/ --view=false
```
