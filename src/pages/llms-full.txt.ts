import { articoli } from "../lib/blog";
// llms-full.txt: tutto il contenuto testuale del sito in un unico file (GEO).
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site, bio, qualifiche, incarichi, metodo } from "../data/site";
import { intervista, intervistaCompleta, programma, emittente } from "../data/intervista";
import { servizi, type Block } from "../data/servizi";
import { lsf, isotex } from "../data/sistemi";
import { progetti, iniziative, nomeConLuogo } from "../data/progetti";
import { faqGenerali } from "../data/faq";
import { guide, type Sezione } from "../data/guide";
import { plain } from "../lib/md";

const blockText = (b: Block): string => {
  switch (b.type) {
    case "split": return `### ${b.title}\n${b.paras.map(plain).join("\n\n")}${b.list ? "\n" + b.list.map((x) => `- ${plain(x)}`).join("\n") : ""}`;
    case "band": case "text": return `### ${b.title}\n${b.paras.map(plain).join("\n\n")}`;
    case "cards": return `### ${b.title}\n${(b.intro ?? []).map(plain).join("\n")}\n${b.items.map((i) => `- ${i.title}: ${plain(i.text)}`).join("\n")}`;
    case "checklist": return `### ${b.title}\n${(b.intro ?? []).map(plain).join("\n")}\n${b.items.map((i) => `- ${plain(i)}`).join("\n")}\n${(b.outro ?? []).map(plain).join("\n")}`;
    case "phases": return `### ${b.title}\n${(b.intro ?? []).map(plain).join("\n")}\n${b.items.map((i, k) => `${k + 1}. ${i.title}${i.tag ? ` (${i.tag})` : ""}: ${plain(i.text)}`).join("\n")}`;
    case "table": return `### ${b.title}\n${b.intro ? plain(b.intro) + "\n" : ""}| ${b.head.join(" | ")} |\n|---|---|---|\n${b.rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}`;
    case "specs": return `### ${b.title}\n${b.intro ?? ""}\n${b.paras.map(plain).join("\n\n")}\n${b.specs.map(([k, v]) => `- ${k}: ${v}`).join("\n")}`;
    case "credential": return `### ${b.title}\n${plain(b.text)}`;
    case "videos": return b.title ? `### ${b.title}\n${b.items.map((v) => `- ${v.title}: https://www.youtube.com/watch?v=${v.id}`).join("\n")}` : "";
    case "gallery": return b.caption ? `(${b.caption})` : "";
  }
};

export const GET: APIRoute = async () => {
  const posts = (await articoli()).sort((a, b) => +b.data.date - +a.data.date);
  const u = (p: string) => new URL(p, site.url).href;
  const out = [
    `# ${site.name}\n\n${site.description}\n\nSito: ${site.url} · Telefono: ${site.phone.label} · Email: ${site.email} · Facebook: ${site.facebook}\nIndirizzo: ${site.address.street}, ${site.address.postalCode} ${site.address.city} (${site.address.province}). P. IVA ${site.piva}.`,
    `## Chi sono – Arch. Matteo Casari\n${bio.map(plain).join("\n\n")}\n\nQualifiche:\n${qualifiche.map((q) => `- ${q}`).join("\n")}\n\nIncarichi:\n${incarichi.map((q) => `- ${q}`).join("\n")}`,
    `## Intervista a ${programma}, ${emittente} (${u("/chi-sono/#intervista")})\nIntervista di circa dieci minuti all'Arch. Matteo Casari; cinque estratti video sono pubblicati nella pagina Chi sono (${intervista.map((x) => u(x.file)).join(", ")}).\n\n${intervistaCompleta.map((x) => `### ${x.q}\n${x.a.join("\n")}`).join("\n\n")}`,
    `## Metodo di lavoro\n${metodo.map((m) => `${m.n}. ${m.title}: ${m.text}`).join("\n")}`,
    ...servizi.map((s) => `## ${s.name} (${u(`/${s.slug}/`)})\n${plain(s.lead)}\n\n${s.blocks.map(blockText).filter(Boolean).join("\n\n")}\n\n### Domande frequenti\n${s.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}`),
    `## Sistemi costruttivi: Light Steel Frame (${u("/sistemi-costruttivi/#lsf")})\n${lsf.map(blockText).filter(Boolean).join("\n\n")}`,
    `## Sistemi costruttivi: Isotex (${u("/sistemi-costruttivi/#isotex")})\n${isotex.map(blockText).filter(Boolean).join("\n\n")}`,
    ...progetti.map((p) => `## Progetto: ${nomeConLuogo(p)} (${p.province}) (${u(`/progetti/${p.slug}/`)})\n${p.categoria} · ${p.tipologia}${p.year !== "—" ? ` · ${p.year}` : ""}${p.committente ? ` · Committente: ${p.committente}` : ""}\n${plain(p.intro)}\n\n${p.paras.map(plain).join("\n\n")}${p.list ? "\n" + p.list.flatMap((l) => l.items).map((x) => `- ${plain(x)}`).join("\n") : ""}${p.documento ? `\nDocumento: ${p.documento.titolo} (${u(p.documento.href)})` : ""}`),
    ...iniziative.map((x) => `## ${x.title} – ${x.place}${x.year ? ` (${x.year})` : ""}\n${x.text}`),
    `## Domande frequenti\n${faqGenerali.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`,
    ...guide.map((g) => [
      `## Guida: ${g.domanda} (${u(`/guide/${g.slug}/`)})`,
      `Autore: Arch. Matteo Casari, Mirandola (MO). Aggiornata il ${g.aggiornata}.`,
      `In breve: ${plain(g.inBreve)}`,
      `Punti chiave:\n${g.punti.map((p) => `- ${plain(p)}`).join("\n")}`,
      ...g.sezioni.map((s: Sezione) => [
        `### ${s.h2}`,
        ...(s.paras ?? []).map(plain),
        ...(s.list ?? []).map((x) => `- ${plain(x)}`),
        ...(s.steps ?? []).map((st, k) => `${k + 1}. ${st.t}: ${plain(st.d)}`),
        ...(s.table ? [`| ${s.table.head.join(" | ")} |`, ...s.table.rows.map((r) => `| ${r.map(plain).join(" | ")} |`)] : []),
      ].join("\n")),
      `### Domande frequenti\n${g.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}`,
      `Fonti: ${g.fonti.map((f) => `${f.t} (${f.url})`).join("; ")}`,
    ].join("\n\n")),
    ...posts.map((p) => `## ${p.data.title} (${u(`/blog/${p.id}/`)})\nPubblicato: ${p.data.date.toISOString().slice(0, 10)}\n\n${p.body}`),
  ];
  return new Response(out.join("\n\n---\n\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
