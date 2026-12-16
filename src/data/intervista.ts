// Intervista all'Arch. Matteo Casari nel programma "Story Time" (Radio Canale Italia): cinque estratti video forniti dallo studio
// (ordine cronologico del racconto). Trascrizione delle risposte di Matteo, ripulita solo da intercalari e
// dagli interventi dell'intervistatore. I video sono in public/video/ (ritagliati e compressi), le anteprime
// nel manifest delle immagini (chi-sono/storytime-N).
export type EstrattoIntervista = {
  n: string;
  tema: string;
  titolo: string;
  file: string;
  poster: string;
  durata: string; // etichetta leggibile
  iso: string; // durata ISO 8601 per lo schema VideoObject
  citazione: string;
  trascrizione: string[];
};

// Testi in src/data/contenuti/intervista.json, modificabili dal pannello (/admin).
import dati from "./contenuti/intervista.json";
import { conId } from "../lib/contenuti";
import { durataIso } from "../lib/blog";

export const programma: string = dati.programma;
export const emittente: string = dati.emittente;
export const intervista: EstrattoIntervista[] = conId(dati.estratti as EstrattoIntervista[]).map((x) => ({ ...x, iso: x.iso || durataIso(x.durata) }));
export const intervistaCompleta: { q: string; a: string[] }[] = dati.completa;
