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
  integrations: [sitemap()],
  redirects: {
    '/chi-sono': '/',
    '/aree-di-attivita': '/',
    '/aree-di-attivita/diritto-civile': '/aree-di-attivita/diritto-civile-e-famiglia',
    '/aree-di-attivita/diritto-di-famiglia': '/aree-di-attivita/diritto-civile-e-famiglia',
    '/aree-di-attivita/recupero-crediti': '/aree-di-attivita/diritto-civile-e-famiglia',
    '/aree-di-attivita/infortunistica-stradale': '/aree-di-attivita/risarcimento-danni',
    '/aree-di-attivita/immigrazione-e-cittadinanza': '/aree-di-attivita/immigrazione',
    '/servizi': '/',
    '/attestati': '/',
    '/contatti': '/'
  }
});