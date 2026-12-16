import { articoli } from "../lib/blog";
// Sitemap immagini: le foto originali di ogni pagina, con didascalia (Google Images)
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { servizi, type Block } from "../data/servizi";
import { lsf, isotex } from "../data/sistemi";
import { progetti } from "../data/progetti";
import { metodo, site } from "../data/site";
import { media } from "../lib/media";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const blockImgs = (b: Block): string[] => {
  switch (b.type) {
    case "split": case "credential": return [b.img];
    case "checklist": return b.img ? [b.img] : [];
    case "gallery": return b.images;
    case "phases": return b.items.flatMap((i) => (i.img ? [i.img] : []));
    case "videos": return b.items.map((i) => i.thumb);
    default: return [];
  }
};
export const GET: APIRoute = async () => {
  const S = site.url;
  const posts = await articoli();
  const pages: [string, string[]][] = [
    ["/", ["home/architettura", "chi-sono/ritratto", "sistemi/lsf-01", "sistemi/isotex-01", ...servizi.slice(0, 3).map((s) => s.card), ...progetti.filter((p) => p.home).map((p) => p.cover), ...metodo.map((m) => m.img)]],
    ["/servizi/", ["home/mappa-servizi", ...servizi.map((s) => s.card)]],
    ["/chi-sono/", ["chi-sono/ritratto", "progetti/concorso-villa-della-regina/render-01", "progetti/direzione-cantiere/foto-01", "chi-sono/ordine-architetti", "chi-sono/tavola-1", "chi-sono/tavola-2", "chi-sono/tavola-3", "chi-sono/tavola-4", "chi-sono/storytime-1", "chi-sono/storytime-2", "chi-sono/storytime-3", "chi-sono/storytime-4", "chi-sono/storytime-5"]],
    ["/sistemi-costruttivi/", ["sistemi/lsf-01", "sistemi/isotex-01", ...lsf.flatMap(blockImgs), ...isotex.flatMap(blockImgs)]],
    ["/progetti/", ["progetti/rotonda-mirandola/render-01", ...progetti.map((p) => p.cover)]],
    ["/contatti/", ["progetti/uffici-medolla/render-01"]],
    ["/blog/", ["blog/skypass"]],
    ...servizi.map((s): [string, string[]] => [`/${s.slug}/`, [s.hero, ...s.blocks.flatMap(blockImgs)]]),
    ...progetti.map((p): [string, string[]] => [`/progetti/${p.slug}/`, [p.cover, ...p.gallery]]),
    ...posts.map((p): [string, string[]] => [`/blog/${p.id}/`, [p.data.cover]]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map(([path, ids]) => `  <url>
    <loc>${S}${path}</loc>
${[...new Set(ids)].map((id) => { const m = media(id); return `    <image:image><image:loc>${S}${m.large}</image:loc><image:title>${esc(m.alt)}</image:title></image:image>`; }).join("\n")}
  </url>`).join("\n")}
</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
