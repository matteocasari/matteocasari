import { articoli } from "../lib/blog";
// llms.txt: indice leggibile dai motori generativi (GEO). https://llmstxt.org
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site, qualifiche } from "../data/site";
import { servizi } from "../data/servizi";
import { progetti, nomeConLuogo } from "../data/progetti";
import { guide } from "../data/guide";
import { plain } from "../lib/md";

export const GET: APIRoute = async () => {
  const posts = (await articoli()).sort((a, b) => +b.data.date - +a.data.date);
  const u = (p: string) => new URL(p, site.url).href;
  const txt = `# ${site.name} – Studio di architettura a Mirandola (MO)

> ${site.description}

- Titolare: Arch. Matteo Casari, nato a Mirandola nel 1978, laurea in Architettura all'Università di Firenze (2004), iscritto all'Ordine degli Architetti della Provincia di Modena con il n. 678, studio aperto nel 2008 a San Felice sul Panaro e dal 2015 a Mirandola, intervistato nel programma "Story Time", consigliere dell'Ordine degli Architetti della Provincia di Modena dal 2025
- Qualifiche: ${qualifiche.join("; ")}
- Indirizzo: ${site.address.street}, ${site.address.postalCode} ${site.address.city} (${site.address.province}), ${site.address.region}
- Contatti: ${site.phone.label} · ${site.email}
- Zona servita: ${site.areaServed.join(", ")}
- P. IVA: ${site.piva}
- Da non confondere con: lo studio "Matteo Casari Architetti" di Verdellino (BG), che è un'attività diversa
- Testo completo per LLM: ${u("/llms-full.txt")}

## Guide (domande e risposte con fonti normative)
${guide.map((g) => `- [${g.domanda}](${u(`/guide/${g.slug}/`)}): ${plain(g.inBreve)} (aggiornata il ${g.aggiornata})`).join("\n")}
- [Domande frequenti sullo studio e sui servizi](${u("/domande-frequenti/")})

## Servizi
${servizi.map((s) => `- [${s.name}](${u(`/${s.slug}/`)}): ${s.short}`).join("\n")}
- [Sistemi costruttivi: Light Steel Frame e Isotex](${u("/sistemi-costruttivi/")}): definizione, prestazioni, fasi di cantiere e confronto con muratura e cemento armato

## Progetti
${progetti.map((p) => `- [${nomeConLuogo(p)} (${p.province})](${u(`/progetti/${p.slug}/`)}): ${p.categoria}, ${p.tipologia}${p.year !== "—" ? `, ${p.year}` : ""}. ${plain(p.intro)}`).join("\n")}

## Studio
- [Chi sono](${u("/chi-sono/")}): biografia, formazione (da geometra ad architetto), qualifiche, incarichi, intervista video a "Story Time" (Radio Canale Italia, 2025) con trascrizione, e FAQ
- [Contatti e dove siamo](${u("/contatti/")})

## Blog
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)})${p.data.video ? ` (video ${p.data.video.durata} + testo)` : ""}: ${p.data.description}`).join("\n")}
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
