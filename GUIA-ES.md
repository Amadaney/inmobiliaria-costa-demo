# Guía del código (para Linda)

Esta guía explica cómo está hecho el proyecto, para que puedas modificarlo y defenderlo en una entrevista.

## 1. La idea en una frase

Es un sitio **estático** hecho con **Astro**: al correr `npm run build`, Astro convierte los componentes en HTML, CSS y un poco de JavaScript. No hay servidor ni base de datos; todo sale de un archivo JSON.

## 2. Dónde está cada cosa

```
src/
  data/properties.json   ← las 10 propiedades (precio, m², fotos, textos ES/EN)
  data/site.ts           ← WhatsApp ficticio, email, zonas y funciones para formatear precios
  i18n/ui.ts             ← TODOS los textos de la web en español e inglés
  assets/photos/         ← fotos originales + credits.json (autor y licencia)
  lib/photos.ts          ← carga las fotos por nombre ("acantilado" → acantilado.jpg)
  lib/catalog.ts         ← pasos, filtros, orden y mensaje de WhatsApp (con pruebas en catalog.test.ts)
  lib/coast.ts           ← dibuja el croquis de la costa a partir de las coordenadas
  scripts/walk.ts        ← el control de la portada: caminar tierra adentro
  layouts/Layout.astro   ← <head>: título, SEO, Open Graph y datos estructurados
  components/            ← cada sección de la página es un componente
  pages/index.astro      ← página en español (/)
  pages/en/index.astro   ← página en inglés (/en/)
  pages/creditos.astro   ← autores y licencias de las fotos
  styles/global.css      ← todo el CSS
```

Las dos páginas usan el mismo componente `Home.astro`; solo cambian `lang="es"` o `lang="en"`. Cada componente hace `const t = ui[lang]` y usa los textos de ese idioma.

## 3. Cómo funcionan las partes importantes

**Agregar o cambiar una propiedad:** editas `properties.json`. Las fotos se nombran por el archivo sin `.jpg`. El tipo es `"land"` (terreno) o `"house"` (casa).

**Imágenes:** uso `<Image>` de `astro:assets`. Astro genera varias versiones WebP en distintos tamaños (`widths`) y el navegador baja la más adecuada para la pantalla (`sizes`). Por eso la web carga rápido aunque las fotos originales sean grandes.

**Filtros (`Listing.astro` + `lib/catalog.ts`):** cada tarjeta guarda sus datos en atributos `data-`. Al cambiar un filtro o tocar un pueblo del croquis, el script llama a `search()`, que filtra y ordena; luego oculta las que no cumplen y reordena las tarjetas con `append`. La lógica vive aparte para poder probarla con `npm test`. El texto "10 propiedades" tiene `role="status"`, así los lectores de pantalla anuncian el nuevo número.

**Portada (`Hero.astro` + `scripts/walk.ts`):** es un `<input type="range">` normal con diez paradas, una por propiedad, de la más cercana al mar a la más lejana. Por eso funciona con teclado y con el dedo sin código extra. `aria-valuetext` le dice al lector de pantalla los metros, los pasos y el nombre.

**Pasos:** `steps()` divide los metros entre 0,75, el paso promedio de un adulto.

**Modal de detalle:** la ficha de cada propiedad se genera en HTML dentro de un `<template>` (el navegador no la muestra ni descarga sus fotos). Al hacer clic en una tarjeta, el script copia ese template dentro de un `<dialog>` y llama `showModal()`. El `<dialog>` nativo ya hace lo difícil: atrapa el foco adentro y se cierra con Esc. Al cerrar, devolvemos el foco a la tarjeta que lo abrió.

**Video "facade":** en vez de cargar el iframe de YouTube (pesado, con cookies), mostramos una foto con botón de play. El iframe se crea solo al hacer clic. En la demo `video` es `null`, así que aparece el aviso "llega pronto". Para un cliente real pones el ID del video de YouTube (la parte después de `v=`).

**Croquis:** el SVG sale de las coordenadas reales de los cinco pueblos. Los pueblos son radios nativos dentro del mismo formulario de filtros. En la ficha se marca solo el pueblo, con un enlace a OpenStreetMap. Antes era un iframe; se quitó porque cargaba lento y obligaba a abrir la CSP.

**CSP (`netlify.toml`):** solo se permiten archivos propios. La única excepción es `youtube-nocookie.com`, para los recorridos en video. Si agregas analítica o un mapa, hay que sumarlos ahí o el navegador los bloquea.

**WhatsApp:** `waLink()` arma `https://wa.me/NUMERO?text=...` con el mensaje codificado con `encodeURIComponent`. El formulario de contacto no guarda nada: solo abre WhatsApp con el mensaje listo.

**SEO:** en `Layout.astro` están el título, la descripción, la URL canónica, los enlaces `hreflang` entre idiomas, la imagen de Open Graph y el JSON-LD (`RealEstateAgent` + lista de `RealEstateListing` con su `Offer` en USD). En `Faq.astro` va el JSON-LD de `FAQPage`.

**Accesibilidad:** enlace "Saltar al contenido", anillo de foco visible, un solo enlace por tarjeta (el `::after` estira el clic a toda la tarjeta), etiquetas visibles en el formulario, FAQ con `<details>` (funciona sin JavaScript) y todas las animaciones dentro de `@media (prefers-reduced-motion: no-preference)`.

## 4. Preguntas típicas de entrevista

- **¿Por qué Astro y no React?** Es una web de contenido: Astro manda HTML listo y casi nada de JavaScript, así que carga más rápido y es mejor para SEO. El poco JS que hay es JavaScript normal.
- **¿Por qué `<dialog>` y no un modal hecho a mano?** Porque el navegador ya resuelve el foco, Esc y el fondo; menos código y menos errores de accesibilidad.
- **¿Cómo harías que el cliente edite las propiedades?** Pasaría el JSON a un CMS o a una Google Sheet que se lea al hacer build.
- **¿Qué mejorarías?** Una página por propiedad para SEO, filtros guardados en la URL y las fotos y videos reales del cliente.

## 5. Antes de mostrarlo a un cliente real

- Cambiar el WhatsApp (`593000000000`) y el email `.example` en `src/data/site.ts`.
- Cambiar el dominio en `astro.config.mjs`.
- Reemplazar las fotos de ejemplo por las del cliente y quitar el aviso de demo de arriba y del pie (`notice` y `footer.demo` en `ui.ts`).
