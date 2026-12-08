// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.avvocatoannafusco.it',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/aree-di-attivita/immigrazione'),
    }),
  ],
  redirects: {
    '/chi-sono': '/',
    '/aree-di-attivita': '/',
    '/aree-di-attivita/diritto-civile-e-famiglia': '/aree-di-attivita/diritto-civile/',
    '/aree-di-attivita/infortunistica-stradale': '/infortunistica-stradale-terracina/',
    '/aree-di-attivita/diritto-del-lavoro': '/',
    '/aree-di-attivita/immigrazione-e-cittadinanza': '/aree-di-attivita/immigrazione',
    '/servizi': '/',
    '/attestati': '/',
    '/contatti': '/'
  }
});