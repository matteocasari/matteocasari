// Dati dello studio modificabili dal pannello (/admin): src/data/contenuti/studio.json (contatti, biografia, qualifiche,
// incarichi, metodo, collaborazioni). Qui restano solo i dati tecnici (indirizzo del sito, coordinate, modulo contatti).
import studio from "./contenuti/studio.json";
import { conId } from "../lib/contenuti";

const c = studio.contatti;
const cifre = c.telefono.replace(/[^\d+]/g, "");
const tel = cifre.startsWith("+") ? cifre : `+39${cifre}`;

export const site = {
  name: "Matteo Casari Architetto",
  fullName: "Studio di Architettura Matteo Casari – Mirandola",
  url: "https://matteocasariarchitetto.it", // dominio (Aruba -> Netlify): se cambia, aggiornarlo anche in astro.config.mjs e public/admin/config.yml
  tagline: "Studio di architettura a Mirandola, nella bassa modenese",
  description:
    "Lo studio di architettura dell'Arch. Matteo Casari a Mirandola (MO) opera in progettazione urbanistica e architettonica, architettura del paesaggio, interni e design, acustica ambientale ed edilizia, direzione lavori e sicurezza in cantiere, certificazione energetica e valutazioni immobiliari.",
  email: c.email,
  phone: { label: c.telefono, tel },
  whatsapp: `https://wa.me/${tel.replace("+", "")}`, // stesso cellulare dello studio
  // modulo contatti: URL /exec dell'app web Google Apps Script (account matteocasari.oamo@gmail.com) che salva su Google Fogli e manda la mail
  formEndpoint: "https://script.google.com/macros/s/AKfycbwGXpAK9VK5LuLKTZ8ru5DgZdKGnS3U9fQuNNmXKrEGn19LmVW2z4QYtBew7Q4z0P6Diw/exec",
  piva: c.piva,
  address: { street: c.indirizzo, postalCode: c.cap, city: c.comune, province: c.provincia, region: "Emilia-Romagna" },
  geo: { lat: 44.896249, lng: 11.0546847 },
  since: 2005,
  studioSince: 2008,
  facebook: c.facebook,
  facebookPersonal: c.facebookPersonale,
  cv: c.cv,
  areaServed: c.comuniServiti,
};

// link WhatsApp con un messaggio di partenza già scritto (barra contatti su mobile e intestazione su desktop)
export const whatsappUrl = `${site.whatsapp}?text=${encodeURIComponent("Buongiorno Arch. Casari, vi scrivo dal sito: vorrei un'informazione.")}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.postalCode} ${site.address.city} ${site.address.province}`)}`;

// Qualifiche elencate nella pagina "Chi sono" del sito originale
export const qualifiche = studio.qualifiche;

export const incarichi = studio.incarichi;

// Biografia: testo della pagina "Chi sono" (refusi corretti), divisa in paragrafi
export const bio = studio.bio;

// Metodo: le quattro fasi dell'infografica "Processo di gestione del progetto dello studio di architettura" (home originale)
export const metodo = conId(studio.metodo);

// Link e collaborazioni (pagina originale "Link e collaborazioni")
export const collaborazioni = Object.fromEntries(Object.entries(studio.collaborazioni).map(([k, l]) => [k, l.map((x) => [x.nome, x.url ?? ""] as [string, string])])) as Record<"enti" | "risorse" | "professionisti", [string, string][]>;
