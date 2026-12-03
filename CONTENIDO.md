# Inventario de contenido — Natalia Merkys

Todo lo marcado en el HTML con `data-edit` hay que confirmarlo o reemplazarlo.
Los valores de abajo son **de ejemplo**.

## Datos de la modelo

| Dato | Valor actual (ejemplo) | Estado |
|---|---|---|
| Nombre | Natalia Merkys | ✅ confirmado |
| Posicionamiento | Modelo plus size & creadora de contenido UGC | ✅ confirmado |
| Ciudad | Buenos Aires, Argentina | pendiente (¿CABA/GBA?) |
| Altura | 160 cm | `data-edit` |
| Busto | 110 cm | `data-edit` |
| Cintura | 92 cm | `data-edit` |
| Cadera | 121 cm | `data-edit` |
| Talles | camperas 8 · pantalones 48/50 · calzado 39 | `data-edit` |

## Contacto

| Campo | Valor actual | Estado |
|---|---|---|
| Instagram | `@natalia.merkys` | `data-edit` |
| TikTok | `@natalia.merkys` | `data-edit` |
| Mail | `nataliamerkys@gmail.com` | `data-edit` |
| WhatsApp | `https://wa.me/5491100000000` | `data-edit` |

## Fotos — slots por ratio

Placeholders SVG en `assets/img/placeholder/`. Para reemplazar: archivo con el mismo
nombre (jpg/webp) o cambiar el `src` en el HTML. Los ratios son los del diseño:
si las fotos reales tienen otro encuadre, se recortan con `object-fit: cover` sin romper nada.

| Uso | Ratio | Slots |
|---|---|---|
| Hero | 4:5 | `a-hero` |
| Modelaje | 3:4 | `m-01` … `m-12` (home usa `m-01`, `m-05`, `m-09`) |
| UGC | 9:16 | `u-01` … `u-12` |

Los slots `b-*`, `c-*` y `m-0x` que no se usan quedaron en la carpeta de placeholders sin uso:
se pueden borrar o reciclar cuando se carguen las fotos reales.

Regenerar placeholders (si se agregan slots):

```sh
node tools/generate-placeholders.mjs
```

## Textos pendientes

- Experiencia previa de Nati (hoy el about dice "empecé creando mi propia marca": ajustar a su historia real).
- Marcas con las que trabajó (si las quiere listar, se agrega una franja).
- Servicios: **sin precio** por decisión explícita. El CTA es "Presupuesto a medida".
- Números/estadísticas si las quiere sumar (años de experiencia, cantidad de campañas).

## Video

Los reels hoy son placeholders de imagen. Para video real, en cada reel reemplazar
`data-lightbox-img="…svg"` por `data-lightbox-video="…mp4"` y dejar la imagen como `poster`.
El reproductor (`<dialog>`) ya funciona sin cambios.

## Fuentes

En `assets/fonts/`, woff2 self-hosted (subset latin): **Bricolage Grotesque** (display) + **Inter** (texto).
Para actualizar: `node tools/fetch-fonts.mjs`.
