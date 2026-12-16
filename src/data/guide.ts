import { conId, inOrdine, senzaVuoti } from "../lib/contenuti";
// Un file JSON per guida in src/data/contenuti/guide/, modificabile dal pannello (/admin).
// Guide "domanda → risposta" pensate per la GEO (motori di risposta AI) e per la SEO: ogni pagina risponde a una
// domanda che le persone fanno davvero a Google e agli assistenti AI su architetti e servizi tecnici nella bassa modenese.
// Struttura: risposta diretta in alto ("In breve"), punti chiave, sezioni, FAQ, fonti normative citate, autore e data.
// I fatti normativi sono verificati su fonti ufficiali (elencate in ogni guida). **grassetto** e [link](/percorso/) via md().
// I dati che cambiano spesso (bonus, recepimenti) hanno "volatile": vanno ricontrollati a ogni aggiornamento.

export type Sezione = {
  h2: string;
  paras?: string[];
  list?: string[];
  steps?: { t: string; d: string }[];
  table?: { head: string[]; rows: string[][] };
};

export type Guida = {
  slug: string;
  /** H1: la domanda, formulata come la farebbe una persona */
  domanda: string;
  /** titolo breve per breadcrumb, card e menu */
  breve: string;
  seoTitle: string;
  description: string;
  categoria: string;
  /** risposta diretta (40-80 parole): è il testo che Google e gli assistenti AI riprendono */
  inBreve: string;
  punti: string[];
  sezioni: Sezione[];
  faq: { q: string; a: string }[];
  fonti: { t: string; url: string }[];
  servizi: string[];
  progetti?: string[];
  img: string;
  pubblicata: string;
  aggiornata: string;
  volatile?: string;
  ordine?: number;
};

type GuidaGrezza = Omit<Guida, "sezioni"> & { sezioni: (Omit<Sezione, "table"> & { table?: { head: string[]; rows: ({ celle: string[] } | string[])[] } })[] };
const file = import.meta.glob<{ default: GuidaGrezza }>("./contenuti/guide/*.json", { eager: true });
export const guide: Guida[] = inOrdine<GuidaGrezza>(file).map((g) =>
  conId(
    senzaVuoti({
      ...g,
      punti: g.punti ?? [],
      faq: g.faq ?? [],
      fonti: g.fonti ?? [],
      servizi: g.servizi ?? [],
      sezioni: (g.sezioni ?? []).map((x) => (x.table ? { ...x, table: { head: x.table.head ?? [], rows: (x.table.rows ?? []).map((r) => (Array.isArray(r) ? r : r.celle ?? [])) } } : x)) as Sezione[],
    }),
  ),
);

export const guida = (slug: string) => guide.find((g) => g.slug === slug);
export const guidePerServizio = (slug: string) => guide.filter((g) => g.servizi.includes(slug));
