// Contenuti modificabili dal pannello (/admin): file JSON in src/data/contenuti/ e Markdown in src/content/.
// Il pannello salva le immagini come percorsi (/media/...webp) e alcune strutture in forma "a campi"
// (righe di tabella, voci tecniche): qui si riportano nella forma usata dai componenti del sito.
import { idImmagine } from "./media";

const IMG = /^\/media\/.+\.(webp|avif|jpe?g|png|gif|tiff?)$/i;

/** Sostituisce in profondità ogni percorso di immagine /media/... con l'id del manifest. */
export function conId<T>(v: T): T {
  if (Array.isArray(v)) return v.map(conId) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, conId(x)])) as T;
  if (typeof v === "string" && IMG.test(v)) return idImmagine(v) as T;
  return v;
}

/** Il pannello salva i campi facoltativi vuoti come "" o null, o li omette: li togliamo del tutto. */
export function senzaVuoti<T>(v: T): T {
  if (Array.isArray(v)) return v.map(senzaVuoti) as T;
  if (v && typeof v === "object")
    return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== "" && x !== null && x !== undefined).map(([k, x]) => [k, senzaVuoti(x)])) as T;
  return v;
}

type Grezzo = Record<string, any>;
/** Blocchi delle pagine (servizi, sistemi costruttivi): righe di tabella e voci tecniche tornano coppie/terne. */
export const blocco = (b: Grezzo) => {
  if (b.type === "table") return { ...b, head: [...(b.head ?? [])], rows: (b.rows ?? []).map((r: Grezzo) => (Array.isArray(r) ? r : r.celle ?? [])) };
  if (b.type === "specs") return { ...b, specs: (b.specs ?? []).map((s: Grezzo) => (Array.isArray(s) ? s : [s.voce ?? "", s.valore ?? ""])) };
  return b;
};

/** File di una cartella (import.meta.glob eager) in ordine di "ordine", poi di nome file.
 *  Se nel file manca "slug" (voce nuova creata dal pannello) vale il nome del file. */
export function inOrdine<T extends { ordine?: number }>(moduli: Record<string, { default: T } | T>) {
  return Object.entries(moduli)
    .map(([path, m]) => ({ path, d: ((m as { default: T }).default ?? m) as T }))
    .sort((a, b) => (a.d.ordine ?? 0) - (b.d.ordine ?? 0) || a.path.localeCompare(b.path))
    .map((x) => ({ ...x.d, slug: (x.d as { slug?: string }).slug || x.path.split("/").pop()!.replace(/\.json$/, "") }) as T);
}

/** Codice di un video YouTube da link (watch?v=, youtu.be/, shorts/, embed/) o dal codice stesso. */
export const idYoutube = (v: string) =>
  v.trim().match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{6,})/)?.[1] ?? v.trim();
