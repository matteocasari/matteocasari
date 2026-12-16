// Domande frequenti per area (pagina /domande-frequenti/): le domande che le persone cercano più spesso su architetti,
// pratiche e servizi tecnici nella bassa modenese, con le risposte dell'Arch. Matteo Casari (fornite dallo studio).
// Dati che cambiano spesso (bonus, APE, eventi): ricontrollare a ogni aggiornamento.
// Testo in src/data/contenuti/faq.json (voce "aree"), modificabile dal pannello (/admin).
import dati from "./contenuti/faq.json";
export const faqAree: { area: string; pagina: string; items: { q: string; a: string }[] }[] = dati.aree ?? [];
