// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL ficticia de la demo (dominio .example). Se cambia al publicar.
  site: 'https://costa-viva-demo.netlify.app',

  // Bilingüe: español en la raíz (/) porque la marca es ecuatoriana,
  // e inglés en /en/ para compradores extranjeros.
  // Nada de CSS ni scripts dentro del HTML: así la CSP puede prohibir código en línea.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },

  // Sin la barra de herramientas de Astro en desarrollo (estorba en capturas).
  devToolbar: { enabled: false },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
