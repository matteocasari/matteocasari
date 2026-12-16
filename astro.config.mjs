// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // dominio definitivo da confermare: cambiarlo anche in src/data/site.ts
  site: "https://matteocasariarchitetto.it",
  trailingSlash: "always",
  integrations: [
    react(),
    sitemap({
      filter: (page) => !/\/(404|grazie)\/?$/.test(page),
      serialize(item) {
        const path = new URL(item.url).pathname;
        // data dell'ultima pubblicazione: segnale di freschezza per motori di ricerca e assistenti AI
        item.lastmod = new Date().toISOString();
        item.priority = path === "/" ? 1 : /^\/(servizi|progetti|contatti|chi-sono)\/$/.test(path) ? 0.9 : /^\/progetti\//.test(path) ? 0.7 : /^\/blog\//.test(path) ? 0.5 : 0.8;
        return item;
      },
    }),
  ],
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
