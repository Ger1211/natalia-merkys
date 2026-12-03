# Inventario de contenido — Natalia Merkys

Todo lo marcado en el HTML con `data-edit` hay que confirmarlo o reemplazarlo.
Los valores de abajo son **de ejemplo**.

## Datos de la modelo

| Dato | Valor actual (ejemplo) | Estado |
|---|---|---|
| Nombre | Natalia Merkys | ✅ confirmado |
| Posicionamiento | Modelo de prendas para fotos y videos | ✅ confirmado |
| Ciudad | Buenos Aires, Argentina | pendiente (¿CABA/GBA?) |
| Altura | 165 cm | ✅ confirmado |
| Contorno de busto | 114 cm | ✅ confirmado |
| Cintura | 102 cm | ✅ confirmado |
| Cadera | 138 cm | ✅ confirmado |
| Cadera alta | 127 cm | ✅ confirmado |
| Calzado | 38 | ✅ confirmado |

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
| Hero / polaroids | 9:16 y 4:5 | `b-hero-reel`, `b-polaroid-01…03` |
| Fotos (home y `/fotos.html`) | 3:4, 2:3, 4:5, 1:1 | `m-01` … `m-12` |
| Videos (home y `/videos.html`) | 9:16 | `u-01` … `u-12` |

Regenerar placeholders (si se agregan slots):

```sh
node tools/generate-placeholders.mjs
```

## Videos

Los reels hoy son placeholders de imagen. Para video real, en cada reel reemplazar
`data-lightbox-img="…svg"` por `data-lightbox-video="…mp4"` y dejar la imagen como `poster`.
El reproductor (`<dialog>`) ya funciona sin cambios.

## Textos pendientes

- Marcas con las que trabajó (hoy `Marca 01…04`).
- Servicios: **sin precio** por decisión explícita. El CTA es "Presupuesto a medida".
- Números/estadísticas si los quiere sumar (campañas, años de experiencia).

## Alcance del trabajo

- Modela prendas para fotos y videos.
- Puede colaborar con ideas y guion; **no edita ni produce**.
- Grabación de su parte: sí. Edición, post y resto de la producción: a cargo del cliente.

## Fuentes

En `assets/fonts/`, woff2 self-hosted (subset latin):
**Fraunces** (títulos), **Parisienne** (manuscrita) e **Inter** (texto).
Para actualizar: `node tools/fetch-fonts.mjs`.
