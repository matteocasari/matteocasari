// Accesso alle immagini responsive: quelle generate da scripts/fetch-media.mjs (public/media + src/data/media.json)
// e quelle caricate dal pannello (public/media/originali/), lavorate a ogni build da scripts/media-caricate.mjs
// (varianti in public/media/caricate/ + src/data/media-caricate.json, entrambi non salvati su git).
import manifest from "../data/media.json";

export type Media = { w: number; h: number; widths: number[]; alt: string; src: string; lqip: string; color: string; og?: boolean; avif?: boolean };
const caricate = Object.values(import.meta.glob<{ default: Record<string, Media> }>("../data/media-caricate.json", { eager: true }))[0]?.default ?? {};
const M: Record<string, Media> = { ...(manifest as Record<string, Media>), ...caricate };

/**
 * Da riferimento a id del manifest. Accetta:
 *  - l'id ("progetti/villa-molza/foto-01")
 *  - il percorso di una variante, come lo salva il pannello ("/media/progetti/villa-molza/foto-01-1066.webp")
 *  - il percorso di una foto caricata dal pannello ("/media/originali/cantiere-mirandola.webp" -> "caricate/cantiere-mirandola")
 */
export function idImmagine(ref: string) {
  if (!ref.startsWith("/")) return ref;
  const caricata = ref.match(/^\/media\/originali\/(.+)\.[a-z0-9]+$/i);
  if (caricata) return `caricate/${caricata[1]}`;
  const p = ref.match(/^\/media\/(.+?)\.[a-z0-9]+$/i)?.[1];
  if (!p) return ref;
  if (M[p]) return p;
  return p.replace(/-\d+$/, "");
}

export function media(ref: string) {
  const id = idImmagine(ref);
  const m = M[id];
  if (!m) throw new Error(`Immagine non trovata: ${ref}${ref.includes("/originali/") ? " (le foto caricate dal pannello si preparano con: node scripts/media-caricate.mjs)" : ""}`);
  const url = (w: number) => `/media/${id}-${w}.webp`;
  const largest = m.widths[m.widths.length - 1];
  const mid = m.widths.find((w) => w >= 1200) ?? largest;
  return {
    ...m,
    id,
    url,
    src: url(mid),
    large: url(largest),
    srcset: m.widths.map((w) => `${url(w)} ${w}w`).join(", "),
    // versioni AVIF (scripts/avif-media.mjs): stesse larghezze, fedeltà all'originale almeno pari al WebP
    avifSrcset: m.avif ? m.widths.map((w) => `/media/${id}-${w}.avif ${w}w`).join(", ") : undefined,
    ratio: m.w / m.h,
    portrait: m.h > m.w * 1.05,
  };
}

export const allMedia = () => Object.keys(M).map(media);
