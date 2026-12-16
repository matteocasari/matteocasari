# Matteo Casari Architetto – sito web

Sito statico dello studio di architettura **Matteo Casari Architetto** (Mirandola, Modena).
Astro 5 + Tailwind CSS 4, pubblicazione su Netlify (`netlify.toml`, modulo contatti su Google Fogli tramite Apps Script: URL in `src/data/site.ts`, `formEndpoint`).

## Comandi

```bash
npm install
npm run dev          # sviluppo
npm run build        # genera dist/
npm run media-map    # rigenera scripts/media-sources.json dal crawl del vecchio sito
npm run fetch-media  # rigenera le immagini WebP e le anteprime social
```

## Struttura

- `src/data/` – contenuti: studio, qualifiche e metodo (`site.ts`), servizi, progetti, sistemi costruttivi, FAQ
- `src/content/blog/` – articoli del blog (Markdown)
- `src/pages/` – pagine; i servizi mantengono gli URL del vecchio sito (senza `.html`), ogni progetto ha la sua pagina in `/progetti/`
- `public/media/` – 503 immagini WebP generate dagli originali di matteocasariarchitetto.weebly.com
- `public/_redirects` – redirect dai vecchi URL `.html` di Weebly
- `llms.txt`, `llms-full.txt`, `sitemap-images.xml`, `robots.txt` – SEO e GEO

## Palette

Colori del vecchio sito (nero dell'header, giallo `#FFC800`, rosso `#8D2424`, verde `#508D24`) più i quattro colori del logo
(rosso, giallo, verde, blu: token `logo-*` in `src/styles/global.css`), usati per la barra a quattro colori, i marcatori e le numerazioni.

Testi e immagini provengono esclusivamente dal sito originale matteocasariarchitetto.weebly.com.
