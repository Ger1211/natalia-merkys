# Inventario de contenido — Natalia Merkys

Todo lo marcado en el HTML con `data-edit` hay que confirmarlo o reemplazarlo.
Los valores de abajo son **de ejemplo** y están repetidos en las tres propuestas.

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

| Prefijo | Ratio | Slots |
|---|---|---|
| `a-*` (propuesta A) | 3:4, 21:9 | `a-hero`, `a-about`, `a-select-*` |
| `b-*` (propuesta B) | 9:16, 3:4, 1:1 | `b-hero-reel`, `b-polaroid-*`, `b-card-*` |
| `c-*` (propuesta C) | 21:9, 3:4, 2:3 | `c-hero-poster`, `c-mosaic-*` |
| `m-*` (modelaje, compartidas) | 3:4, 2:3, 4:5, 1:1, 16:9 | `m-01` … `m-12` |
| `u-*` (UGC, compartidas) | 9:16, 4:5, 1:1 | `u-01` … `u-12` |

Regenerar placeholders (si se agregan slots):

```sh
node tools/generate-placeholders.mjs
```

## Textos pendientes

- Experiencia previa de Nati (hoy el about dice "empecé creando mi propia marca": ajustar a su historia real).
- Marcas con las que trabajó (hoy `MARCA 01…04`).
- Packs de servicios: **sin precio** por decisión explícita. El CTA es "Presupuesto a medida".
- Números/estadísticas si los quiere sumar (años de experiencia, cantidad de campañas).

## Fuentes

En `assets/fonts/`, woff2 self-hosted (subset latin):

- A · Editorial: Instrument Serif + Inter Tight
- B · Creator: Bricolage Grotesque + Inter
- C · Luxe: Bodoni Moda + Manrope

Para actualizar: `node tools/fetch-fonts.mjs`.
