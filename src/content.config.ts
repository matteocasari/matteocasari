import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Il pannello (/admin, Sveltia CMS) può salvare i campi lasciati vuoti come "" o null: li trattiamo come assenti.
const vuoto = (v: unknown) => (v === "" || v === null ? undefined : v);
const testo = () => z.preprocess(vuoto, z.string().optional());
const lista = <T extends z.ZodTypeAny>(t: T) => z.preprocess((v) => (v === "" || v === null ? [] : v), z.array(t).default([]));
const sino = () => z.preprocess(vuoto, z.boolean().default(false));
// "1 2 3" o '1' dal pannello: sempre numero
const numero = (d: number) => z.preprocess((v) => (v === "" || v === null || v === undefined ? d : Number(v)), z.number().default(d));

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: testo(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.preprocess(vuoto, z.coerce.date().optional()),
    cover: z.string(),
    category: z.preprocess(vuoto, z.string().default("Blog")),
    // video-articolo: file in public/video/ (o caricato dal pannello) e durata leggibile, es. "3:02"
    video: z.preprocess(vuoto, z.object({ file: z.string(), durata: z.string(), iso: testo() }).optional()),
    // collegamenti a servizi, guide e progetti dello studio, mostrati a fianco dell'articolo
    correlati: lista(z.object({ t: z.string(), href: z.string() })),
    bozza: sino(),
  }),
});

export const categorieProgetti = ["Restauro e opere pubbliche", "Architettura e urbanistica", "Studi e render", "Concorsi", "Pubblico spettacolo", "Acustica", "Cantieri"] as const;

// Progetti: un file Markdown per progetto. Le immagini sono percorsi /media/... (foto già sul sito
// o caricate dal pannello in /media/originali/); il testo del progetto è il corpo del file.
const progetti = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/progetti" }),
  schema: z.object({
    titolo: z.string(),
    luogo: z.string(),
    provincia: z.preprocess(vuoto, z.string().default("MO")),
    anno: z.preprocess((v) => (v === "" || v === null || v === undefined ? "" : String(v)), z.string()),
    categoria: z.enum(categorieProgetti),
    tipologia: z.preprocess(vuoto, z.string().default("")),
    committente: testo(),
    intro: z.string(),
    copertina: z.string(),
    servizi: lista(z.string()),
    inEvidenza: sino(),
    ordine: numero(0),
    galleria: lista(z.string()),
    sezioni: lista(z.object({ titolo: z.string(), testo: z.preprocess(vuoto, z.string().default("")), foto: lista(z.string()) })),
    documento: z.preprocess(vuoto, z.object({ file: z.string(), titolo: z.string(), info: z.preprocess(vuoto, z.string().default("")) }).optional()),
    video: z.preprocess(vuoto, z.object({ youtube: z.string(), anteprima: z.string(), titolo: z.string() }).optional()),
    bozza: sino(),
  }),
});

export const collections = { blog, progetti };
