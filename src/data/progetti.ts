// Progetti dello studio: un file Markdown per progetto in src/content/progetti/, modificabile dal pannello (/admin).
// Qui si leggono e si trasformano nella forma usata dalle pagine (stessa API di prima: progetti, progetto(), tipi).
import { getCollection } from "astro:content";
import { categorieProgetti } from "../content.config";
import { idImmagine } from "../lib/media";
import { idYoutube } from "../lib/contenuti";
import iniziativeJson from "./contenuti/iniziative.json";

export type Categoria = (typeof categorieProgetti)[number];
export const categorie: Categoria[] = ["Restauro e opere pubbliche", "Architettura e urbanistica", "Studi e render", "Pubblico spettacolo", "Acustica", "Cantieri", "Concorsi"];
// pallino neutro delle etichette/filtri (stile editoriale sobrio): un unico accento rosso del marchio
export const coloreCategoria = (_c: Categoria) => "bg-accento";

// Luogo nei titoli: "a Medolla", "ad Ancona", "nella bassa modenese". Il comune si aggiunge
// solo se non compare già nel nome del progetto (es. "Studio per uffici a Medolla" resta così).
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const nomeHaLuogo = (p: { name: string; city: string }) => norm(p.name).includes(norm(p.city));
export const nelLuogo = (city: string) =>
  /^bassa\b/i.test(city) ? `nella ${city.toLowerCase()}` : `${/^a/i.test(city) ? "ad" : "a"} ${city}`;
// "Canaletto di Finale Emilia" per un progetto che si chiama già "Canaletto": basta il comune.
const luogo = (p: { name: string; city: string }) => {
  const [loc, ...resto] = p.city.split(" di ");
  return resto.length && norm(p.name).includes(norm(loc)) ? resto.join(" di ") : p.city;
};
/** "Nome del progetto a Comune", senza ripetere il comune se è già nel nome. */
export const titoloConLuogo = (p: { name: string; city: string }) => (nomeHaLuogo(p) ? p.name : `${p.name} ${nelLuogo(luogo(p))}`);
/** "Nome del progetto – Comune" per elenchi e schema, senza ripetere il comune. */
export const nomeConLuogo = (p: { name: string; city: string }, sep = " – ") => (nomeHaLuogo(p) ? p.name : `${p.name}${sep}${luogo(p)}`);

export type Progetto = {
  slug: string;
  name: string;
  city: string;
  province: string;
  year: string;
  categoria: Categoria;
  tipologia: string;
  committente?: string;
  cover: string;
  intro: string;
  paras: string[];
  list?: { title?: string; items: string[] }[];
  /** testo del progetto nell'ordine in cui è scritto: paragrafi, titoletti ed elenchi */
  blocchi: Blocco[];
  gallery: string[];
  // gallerie divise per sezioni (se presenti sostituiscono la galleria unica nella pagina)
  gruppi?: { titolo: string; testo: string; ids: string[] }[];
  documento?: { href: string; titolo: string; info: string };
  video?: { id: string; thumb: string; title: string };
  servizi: string[];
  home?: boolean;
};

export type Blocco = { tipo: "p"; testo: string } | { tipo: "titolo"; testo: string } | { tipo: "lista"; titolo?: string; voci: string[] };

// Testo del progetto (Markdown semplice del pannello) -> blocchi: paragrafi, titoletti (### ...) ed elenchi puntati.
export function blocchi(md: string): Blocco[] {
  const out: Blocco[] = [];
  let para: string[] = [];
  let lista: { tipo: "lista"; titolo?: string; voci: string[] } | null = null;
  let titolo: string | undefined;
  const chiudiPara = () => {
    if (para.length) out.push({ tipo: "p", testo: para.join(" ") });
    para = [];
  };
  const chiudiTitolo = () => {
    if (titolo) out.push({ tipo: "titolo", testo: titolo });
    titolo = undefined;
  };
  for (const riga of md.replace(/\r\n?/g, "\n").split("\n")) {
    const r = riga.trim();
    const voce = r.match(/^(?:[-*+]|\d+[.)])\s+(.*)$/);
    const tit = r.match(/^#{1,6}\s+(.*)$/);
    if (!r) { chiudiPara(); continue; }
    if (tit) { chiudiPara(); lista = null; chiudiTitolo(); titolo = tit[1].trim(); continue; }
    if (voce) {
      chiudiPara();
      if (!lista) { lista = { tipo: "lista", ...(titolo ? { titolo } : {}), voci: [] }; titolo = undefined; out.push(lista); }
      lista.voci.push(voce[1].trim());
      continue;
    }
    if (lista && /^\s{2,}/.test(riga) && lista.voci.length) { lista.voci[lista.voci.length - 1] += " " + r; continue; }
    lista = null;
    chiudiTitolo();
    para.push(r);
  }
  chiudiPara();
  chiudiTitolo();
  return out;
}

const voci = (await getCollection("progetti", (e) => !e.data.bozza)).sort((a, b) => a.data.ordine - b.data.ordine || a.data.titolo.localeCompare(b.data.titolo, "it"));

export const progetti: Progetto[] = voci.map((e) => {
  const d = e.data;
  const testo = blocchi(e.body ?? "");
  const gruppi = d.sezioni.length ? d.sezioni.map((s) => ({ titolo: s.titolo, testo: s.testo, ids: s.foto.map(idImmagine) })) : undefined;
  return {
    slug: e.id,
    name: d.titolo,
    city: d.luogo,
    province: d.provincia,
    year: d.anno || "—",
    categoria: d.categoria,
    tipologia: d.tipologia,
    ...(d.committente ? { committente: d.committente } : {}),
    cover: idImmagine(d.copertina),
    intro: d.intro,
    blocchi: testo,
    paras: testo.flatMap((b) => (b.tipo === "p" ? [b.testo] : [])),
    ...(testo.some((b) => b.tipo === "lista") ? { list: testo.flatMap((b) => (b.tipo === "lista" ? [{ ...(b.titolo ? { title: b.titolo } : {}), items: b.voci }] : [])) } : {}),
    // con le gallerie divise per sezioni, la galleria completa (conteggi, schema, sitemap immagini) è la loro somma
    gallery: gruppi ? gruppi.flatMap((g) => g.ids) : d.galleria.map(idImmagine),
    ...(gruppi ? { gruppi } : {}),
    ...(d.documento ? { documento: { href: d.documento.file, titolo: d.documento.titolo, info: d.documento.info } } : {}),
    ...(d.video ? { video: { id: idYoutube(d.video.youtube), thumb: idImmagine(d.video.anteprima), title: d.video.titolo } } : {}),
    servizi: d.servizi,
    home: d.inEvidenza,
  };
});

// Iniziative senza immagini: restano come testo nella pagina Progetti (src/data/contenuti/iniziative.json, dal pannello)
export const iniziative: { title: string; place: string; year: string; text: string }[] = iniziativeJson.iniziative ?? [];

export const progetto = (slug: string) => progetti.find((p) => p.slug === slug);
