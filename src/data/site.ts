// Dati anagrafici e di contatto: tutti presi da matteocasariarchitetto.weebly.com (home, chi sono, contatti, dove siamo).
export const site = {
  name: "Matteo Casari Architetto",
  fullName: "Studio di Architettura Matteo Casari – Mirandola",
  url: "https://matteocasari.netlify.app", // dominio definitivo da confermare: cambiarlo qui e in astro.config.mjs
  tagline: "Studio di architettura a Mirandola, nella bassa modenese",
  description:
    "Lo studio di architettura dell'Arch. Matteo Casari a Mirandola (MO) opera in progettazione urbanistica e architettonica, architettura del paesaggio, interni e design, acustica ambientale ed edilizia, direzione lavori e sicurezza in cantiere, certificazione energetica e valutazioni immobiliari.",
  email: "matteocasariarchitetto@gmail.com",
  phone: { label: "+39 328 022 5705", tel: "+393280225705" },
  whatsapp: "https://wa.me/393280225705", // stesso cellulare dello studio
  // modulo contatti: URL /exec dell'app web Google Apps Script (account matteocasari.oamo@gmail.com) che salva su Google Fogli e manda la mail
  formEndpoint: "https://script.google.com/macros/s/AKfycbwGXpAK9VK5LuLKTZ8ru5DgZdKGnS3U9fQuNNmXKrEGn19LmVW2z4QYtBew7Q4z0P6Diw/exec",
  piva: "02966800365",
  address: { street: "Via La Marchesa, 25", postalCode: "41037", city: "Mirandola", province: "MO", region: "Emilia-Romagna" },
  geo: { lat: 44.896249, lng: 11.0546847 },
  since: 2005,
  studioSince: 2008,
  facebook: "https://www.facebook.com/matteocasariarchitetto/",
  facebookPersonal: "https://www.facebook.com/matteo.casari",
  cv: "https://matteocasariarchitetto.weebly.com/uploads/1/0/1/5/10152267/cv_matteo_casari_2026.pdf",
  areaServed: ["Mirandola", "San Felice sul Panaro", "Medolla", "Cavezzo", "San Possidonio", "Concordia sulla Secchia", "Finale Emilia", "Camposanto", "San Prospero", "Modena", "Provincia di Modena", "Emilia-Romagna"],
};

// link WhatsApp con un messaggio di partenza già scritto (barra contatti su mobile e intestazione su desktop)
export const whatsappUrl = `${site.whatsapp}?text=${encodeURIComponent("Buongiorno Arch. Casari, vi scrivo dal sito: vorrei un'informazione.")}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.street}, ${site.address.postalCode} ${site.address.city} ${site.address.province}`)}`;

// Qualifiche elencate nella pagina "Chi sono" del sito originale
export const qualifiche = [
  "Architetto iscritto all’Ordine degli Architetti PPC della Provincia di Modena (n. 678)",
  "Tecnico abilitato in acustica ambientale",
  "Coordinatore della sicurezza nei cantieri edili in fase di progettazione ed esecuzione",
  "Garden designer",
  "Certificatore energetico",
  "Iscritto come CTU presso il Tribunale di Modena",
];

export const incarichi = [
  "Consigliere dell’Ordine degli Architetti della Provincia di Modena (dal 2025)",
  "Componente della Commissione per la Qualità Architettonica e il Paesaggio (CQAP) del Comune di San Prospero",
  "Membro della Commissione tecnica “Coordinamento Sicurezza in fase di Progettazione e in fase di Esecuzione” del CNAPPC",
  "Membro del Gruppo di lavoro “Certificazione Energetica” della Federazione Ordini degli Architetti PPC dell’Emilia-Romagna",
  "Membro della Commissione Compensi dell’Ordine degli Architetti di Modena",
  "Membro della Commissione di contrasto alle mafie e alla corruzione di Modena",
];

// Biografia: testo della pagina "Chi sono" (refusi corretti), divisa in paragrafi
export const bio = [
  "Mi chiamo **Matteo Casari** e sono un architetto. La mia storia professionale affonda le radici nel cuore della **bassa modenese**: sono nato a **Mirandola** nel 1978. Alle superiori ho studiato da **geometra**, all’I.T.G. G. Guarini di Modena, e l’architettura è stata la continuazione naturale di quell’interesse per l’edilizia e il disegno tecnico. Mi sono laureato in **Architettura all’Università degli Studi di Firenze** nel 2004, con una tesi discussa con il Professor Vannucchi e la votazione di 104/110. Nello stesso anno ho superato l’esame di stato e mi sono iscritto all’**Ordine degli Architetti della Provincia di Modena**.",
  "I primi anni di carriera, tra il 2004 e il 2006, sono stati caratterizzati da preziose collaborazioni con diversi professionisti e studi di progettazione del territorio, tra Mirandola e San Felice sul Panaro; parallelamente ho seguito da vicino i lavori di diverse lottizzazioni, acquisendo esperienza diretta nella gestione di progetti urbanistici. Tra il 2005 e il 2011 ho partecipato a vari **concorsi di architettura**, un’occasione per confrontarmi con idee progettuali diverse e ampliare i miei orizzonti.",
  "Nel **2008** ho aperto il mio studio di architettura. La prima sede era a **San Felice sul Panaro**, un comune poi duramente colpito dal sisma del 2012; dal **2015** lo studio si trova a **Mirandola**, la mia città natale, a testimonianza del legame con il territorio.",
  "Mi piace seguire un progetto **a 360 gradi**: dall’impostazione urbanistica al dettaglio costruttivo, fino al **giardino** intorno all’edificio. Il lavoro parte dallo sviluppo progettuale e continua in cantiere con la **direzione dei lavori**; come **coordinatore della sicurezza** seguo tutte le fasi del cantiere anche sul fronte della sicurezza, perché tutto avvenga nella massima sicurezza.",
  "Ho studiato anche l’**acustica ambientale** e sono tecnico competente in acustica: il comfort acustico, spesso trascurato, è ciò che fa sentire davvero a proprio agio in casa. La **certificazione energetica**, invece, è il “curriculum energetico” di un edificio: si parte da infissi, isolamento, impianti e fotovoltaico per progettare come ridurne i consumi. E vivendo nella bassa modenese, che ricorda ancora i terremoti del 20 e 29 maggio 2012, la **sicurezza sismica** viene prima di tutto: applicazione rigorosa delle norme tecniche, valutazione della vulnerabilità e, sugli edifici esistenti, interventi di miglioramento come la ricostruzione di parti, le reti e il betoncino armato.",
  "Nel **2025** sono stato eletto **consigliere dell’Ordine degli Architetti della Provincia di Modena** e sono componente della **Commissione per la Qualità Architettonica e il Paesaggio (CQAP)** del Comune di San Prospero: incarichi che mi permettono di contribuire alla vita della categoria e alle scelte che plasmano lo sviluppo del territorio.",
  "Collaboro costantemente con studi di progettazione e imprese edili: credo fermamente nel valore del lavoro di squadra e nello scambio di competenze per raggiungere risultati di eccellenza.",
];

// Metodo: le quattro fasi dell'infografica "Processo di gestione del progetto dello studio di architettura" (home originale)
export const metodo = [
  { n: "01", title: "Studi preliminari", img: "progettazione/schizzo", text: "Conduciamo gli studi iniziali per valutare la fattibilità del progetto: sopralluogo, analisi dell’immobile e del contesto, verifiche urbanistiche, vincoli e possibilità di accesso a bonus e detrazioni." },
  { n: "02", title: "Progettazione integrale", img: "progettazione/collaudo", text: "Sviluppiamo un piano di progettazione completo che copra tutti gli aspetti: architettura, interni, paesaggio, acustica ed energia, fino alle pratiche edilizie (PDC, SCIA, CIL, autorizzazioni paesaggistiche)." },
  { n: "03", title: "Direzione dei lavori", img: "progettazione/sopralluogo", text: "Supervisioniamo la costruzione per garantire che il progetto sia realizzato secondo le specifiche: sopralluoghi, riunioni di coordinamento, controllo di tempi, costi, materiali e sicurezza del cantiere." },
  { n: "04", title: "Completamento del progetto", img: "progettazione/cantiere-tramonto", text: "Finalizziamo tutti i compiti e consegniamo il progetto completato: collaudi, documentazione “as built”, certificazioni e pratiche per l’abitabilità e l’agibilità." },
];

// Link e collaborazioni (pagina originale "Link e collaborazioni")
export const collaborazioni = {
  enti: [
    ["Ordine degli Architetti di Modena", "http://www.arnetplus.it/OMO/"],
    ["Inarcassa", "http://www.inarcassa.it/"],
    ["Comune di San Felice sul Panaro", "http://www.comunesanfelice.net/"],
    ["Unione dei Comuni Modenesi Area Nord", "http://www.comunimodenesiareanord.it/"],
    ["Provincia di Modena", "http://www.provincia.modena.it/"],
    ["Regione Emilia-Romagna", "http://www.regione.emilia-romagna.it/"],
    ["CNA Modena", "http://www.mo.cna.it/"],
    ["Agenzia CasaClima", "http://www.agenziacasaclima.it/"],
    ["Università degli Studi di Firenze", "http://www.unifi.it"],
    ["Scuola Edile Modena", "http://www.scuolaedilemodena.it/"],
    ["Agenzia del Territorio", "http://www.agenziaterritorio.it/"],
    ["Villa Molza", "http://www.villamolza.it/"],
  ],
  risorse: [
    ["Rete Imprese", "http://www.reteimprese.it/"],
    ["EuropaConcorsi", "http://europaconcorsi.com/"],
    ["Edilportale", "http://www.edilportale.com/"],
    ["Architetti.info", "http://www.architetto.info/"],
    ["Misterimprese.it", "http://www.misterimprese.it"],
    ["Prontoimprese", "http://www.prontoimprese.it"],
    ["Edilone", "http://www.edilone.it/"],
    ["Greenbiz.it", "http://www.greenbiz.it/"],
    ["Alma Faber", "http://www.almafaber.com/"],
    ["Corriere della Sera", "http://www.corriere.it/"],
    ["ElleBi Computer", "http://www.ellebicomputer.it/"],
    ["Aruba.it", "http://www.aruba.it/"],
  ],
  professionisti: [
    ["Ing. Mauro Benassi", "http://www.studiomaurobenassi.com/"],
    ["Geom. Davide Cappellari", "http://www.studiocappellari.it/"],
    ["Prisma s.r.l.", "http://www.prismaprogetti.com/"],
    ["Bozzoli Alessandro Fotomosaici", "http://www.alessandrobozzoli.it/"],
    ["Felicetto Francesco (BIM Consultant)", "https://www.architettura-laformadellacqua.com/"],
    ["Ing. Nicola Volponi di Mirandola", ""],
    ["Ing. Stefano Gori", ""],
    ["Arch. Valter Turci (mv studio) di Mirandola", ""],
    ["Geom. Luca Covezzi di San Felice sul Panaro", ""],
  ],
};
