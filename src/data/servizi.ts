import { blocco, conId, inOrdine, senzaVuoti } from "../lib/contenuti";
// Servizi dello studio: un file JSON per servizio in src/data/contenuti/servizi/, modificabile dal pannello (/admin).
// Testi dalle pagine originali di matteocasariarchitetto.weebly.com (refusi corretti, elenchi ricomposti),
// URL invariati senza ".html". **grassetto** viene reso come <strong>.
// Le FAQ sono riformulate SOLO con informazioni presenti sul sito originale (da far approvare al cliente).

export type Block =
  | { type: "split"; eyebrow?: string; title: string; paras: string[]; img: string; reverse?: boolean; contain?: boolean; list?: string[] }
  | { type: "cards"; eyebrow?: string; title: string; intro?: string[]; items: { title: string; text: string; tag?: string }[]; cols?: 2 | 3 | 4 }
  | { type: "checklist"; title: string; intro?: string[]; items: string[]; outro?: string[]; img?: string; contain?: boolean }
  | { type: "phases"; title: string; intro?: string[]; items: { title: string; text: string; img?: string; tag?: string }[] }
  | { type: "gallery"; title?: string; caption?: string; images: string[]; layout?: "triptych" | "pair" | "grid"; contain?: boolean }
  | { type: "band"; eyebrow?: string; title: string; paras: string[] }
  | { type: "text"; title: string; paras: string[]; list?: string[] }
  | { type: "table"; eyebrow?: string; title: string; intro?: string; head: [string, string, string]; rows: [string, string, string][] }
  | { type: "specs"; eyebrow?: string; title: string; intro?: string; paras: string[]; specs: [string, string][]; img?: string }
  | { type: "videos"; title?: string; intro?: string; items: { id: string; thumb: string; title: string }[] }
  | { type: "credential"; title: string; text: string; img: string };

export type Servizio = {
  slug: string;
  nav: string;
  name: string;
  serviceType: string;
  h1: string;
  seoTitle: string;
  description: string;
  hero: string;
  heroSplit?: boolean;
  heroPosition?: string;
  card: string;
  cardContain?: boolean;
  short: string;
  lead: string;
  tags: string[];
  blocks: Block[];
  cta: string;
  faq: { q: string; a: string }[];
  progetti?: string[];
  ordine?: number;
};

const file = import.meta.glob<{ default: Servizio }>("./contenuti/servizi/*.json", { eager: true });
export const servizi: Servizio[] = inOrdine<Servizio>(file).map((s) => conId(senzaVuoti({ ...s, tags: s.tags ?? [], faq: s.faq ?? [], blocks: (s.blocks ?? []).map(blocco) as Block[] })));

export const servizio = (slug: string) => servizi.find((s) => s.slug === slug)!;
