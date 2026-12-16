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

- `src/content/progetti/` – un file Markdown per progetto (dati in testa, testo nel corpo)
- `src/content/blog/` – articoli del blog (Markdown)
- `src/data/contenuti/` – tutti gli altri contenuti in JSON: servizi, guide, FAQ, sistemi costruttivi, intervista,
  studio (contatti, bio, qualifiche, metodo, collaborazioni), iniziative, testi e SEO delle pagine (`pagine.json`)
- `src/data/*.ts` – leggono i file sopra e li passano alle pagine con la stessa forma di prima (lo stile resta nel codice)
- `src/pages/` – pagine; i servizi mantengono gli URL del vecchio sito (senza `.html`), ogni progetto ha la sua pagina in `/progetti/`
- `public/media/` – immagini WebP/AVIF in più larghezze, elencate in `src/data/media.json`
- `public/_redirects` – redirect dai vecchi URL `.html` di Weebly
- `llms.txt`, `llms-full.txt`, `sitemap-images.xml`, `robots.txt` – SEO e GEO

## Pannello di controllo

Sveltia CMS su `/admin/` (`public/admin/config.yml`, guida per il cliente in `public/admin/guida.html`).
Accesso con GitHub tramite il provider OAuth di Netlify (OAuth App GitHub con callback `https://api.netlify.com/auth/done`).
Se il repository cambia proprietario, aggiornare `backend.repo` in `config.yml`.

Le foto caricate dal pannello finiscono in `public/media/originali/`; prima di ogni build `scripts/media-caricate.mjs`
ne genera le larghezze in `public/media/caricate/` e `src/data/media-caricate.json` (entrambi ignorati da git).
Nei file di contenuto le immagini sono percorsi `/media/...`: `idImmagine()` in `src/lib/media.ts` li risolve.

## Palette

Colori del vecchio sito (nero dell'header, giallo `#FFC800`, rosso `#8D2424`, verde `#508D24`) più i quattro colori del logo
(rosso, giallo, verde, blu: token `logo-*` in `src/styles/global.css`), usati per la barra a quattro colori, i marcatori e le numerazioni.

Testi e immagini provengono esclusivamente dal sito originale matteocasariarchitetto.weebly.com.
