// Articoli del blog pubblicati (senza le bozze del pannello), dal più recente, con i campi derivati già pronti:
// data di aggiornamento (se manca vale la data di pubblicazione) e durata del video in formato ISO 8601 per lo schema.
import { getCollection } from "astro:content";
import { idImmagine } from "./media";

/** "3:02" -> "PT3M2S", "1:02:03" -> "PT1H2M3S" */
export const durataIso = (d: string) => {
  const n = d.trim().split(":").map((x) => parseInt(x, 10) || 0);
  const [h, m, s] = n.length === 3 ? n : [0, n[0] ?? 0, n[1] ?? 0];
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s || (!h && !m) ? `${s}S` : ""}`;
};

export async function articoli() {
  return (await getCollection("blog", (e) => !e.data.bozza))
    .map((e) => ({
      ...e,
      data: {
        ...e.data,
        // il pannello salva la copertina come percorso (/media/...webp): le pagine usano l'id del manifest
        cover: idImmagine(e.data.cover),
        updated: e.data.updated ?? e.data.date,
        video: e.data.video ? { ...e.data.video, iso: e.data.video.iso || durataIso(e.data.video.durata) } : undefined,
      },
    }))
    .sort((a, b) => +b.data.date - +a.data.date);
}
