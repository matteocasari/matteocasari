// Domande frequenti generali (pagina Domande frequenti e home): src/data/contenuti/faq.json, modificabile dal pannello (/admin).
import dati from "./contenuti/faq.json";
export const faqGenerali: { q: string; a: string }[] = dati.generali ?? [];
