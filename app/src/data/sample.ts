// Dati di esempio della beta: tutti inventati, nessun dato reale.
// Per cambiare contenuti (professionisti, eventi, richieste, insight) si lavora solo qui.

export type Specie = "cane" | "gatto" | "coniglio" | "altro";
export type Livello = "verde" | "giallo" | "rosso";

export const giorno = (n: number) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
};

export const SPECIE: { id: Specie; nome: string }[] = [
  { id: "cane", nome: "Cane" },
  { id: "gatto", nome: "Gatto" },
  { id: "coniglio", nome: "Coniglio" },
  { id: "altro", nome: "Altro" },
];

export const RAZZE: Record<Specie, string[]> = {
  cane: ["Shiba Inu", "Bassotto", "Barboncino", "Husky", "Meticcio", "Altra razza"],
  gatto: ["Europeo", "Persiano", "Maine Coon", "Siamese", "Altra razza"],
  coniglio: ["Ariete nano", "Testa di leone", "Altra razza"],
  altro: ["Criceto", "Uccello", "Rettile", "Furetto", "Cavia", "Altro"],
};

export type Pet = { nome: string; specie: Specie; razza: string; eta: string; peso: string; sesso?: string; microchip?: string };

export const PET_ESEMPIO: Pet = {
  nome: "Tobia", specie: "cane", razza: "Shiba Inu", eta: "6 mesi", peso: "6,8", sesso: "Maschio", microchip: "380 260 0000 12345",
};

export type Esigenza = { id: string; icon: string; nome: string; det: string };
export const ESIGENZE: Esigenza[] = [
  { id: "alim", icon: "soup", nome: "Alimentazione", det: "Crocchette · 2 volte al giorno" },
  { id: "pass", icon: "footprints", nome: "Passeggiate", det: "3 volte al giorno · 30 min" },
  { id: "salute", icon: "shield-plus", nome: "Salute", det: "Nessuna patologia nota" },
  { id: "igiene", icon: "bath", nome: "Igiene", det: "Bagno ogni 4 settimane" },
  { id: "comp", icon: "paw-print", nome: "Comportamento", det: "Giocoso, socievole" },
];

export type Promemoria = { id: string; icon: string; nome: string; quando: Date; off?: boolean };
export const PROMEMORIA: Promemoria[] = [
  { id: "p1", icon: "shield-check", nome: "Antiparassitario", quando: giorno(5) },
  { id: "p2", icon: "syringe", nome: "Richiamo vaccino", quando: giorno(31) },
  { id: "p3", icon: "bath", nome: "Bagno", quando: giorno(14) },
  { id: "p4", icon: "scissors", nome: "Toelettatura", quando: giorno(28) },
  { id: "p5", icon: "stethoscope", nome: "Visita di controllo", quando: giorno(60) },
];

export const LIBRETTO = {
  vaccini: [
    { nome: "Polivalente (cimurro, epatite, parvovirosi, leptospirosi)", data: giorno(-120), richiamo: giorno(31) },
    { nome: "Antirabbica", data: giorno(-60), richiamo: giorno(305) },
  ],
  antiparassitari: [{ nome: "Antipulci e zecche", data: giorno(-25), prossimo: giorno(5) }],
  visite: [
    { nome: "Prima visita e microchip", data: giorno(-130), dove: "Ambulatorio veterinario di zona" },
    { nome: "Controllo crescita", data: giorno(-40), dove: "Ambulatorio veterinario di zona" },
  ],
  peso: [["2 m", 2.1], ["3 m", 3.4], ["4 m", 4.6], ["5 m", 5.6], ["6 m", 6.8]] as [string, number][],
};

export const ATTIVITA: [string, number][] = [["Lun", 70], ["Mar", 85], ["Mer", 95], ["Gio", 55], ["Ven", 80], ["Sab", 45], ["Dom", 60]];

export const SUGGERIMENTI = [
  { icon: "soup", nome: "Alimentazione di un cucciolo", q: "Quanto e quante volte deve mangiare alla sua età?" },
  { icon: "heart-handshake", nome: "Ansia da separazione", q: "Piange quando esco di casa: cosa posso fare?" },
  { icon: "graduation-cap", nome: "Addestramento di base", q: "Come gli insegno a non tirare al guinzaglio?" },
];

export type Categoria = "vet" | "nutri" | "comp" | "toel" | "sitter";
export const CATEGORIE: { id: Categoria; nome: string }[] = [
  { id: "vet", nome: "Veterinari" },
  { id: "nutri", nome: "Nutrizionisti" },
  { id: "comp", nome: "Comportamento ed educazione" },
  { id: "toel", nome: "Toelettatori" },
  { id: "sitter", nome: "Pet sitter e pensioni" },
];

export type Modo = "chat" | "video" | "studio";
export type Professionista = {
  id: string; nome: string; cat: Categoria; ruolo: string; km: number | null;
  prezzi: Partial<Record<Modo, number>>; unita?: string; specie: Specie[]; disponibile: string;
};
export const PROFESSIONISTI: Professionista[] = [
  { id: "ferri", nome: "Dr.ssa Giulia Ferri", cat: "vet", ruolo: "Medico veterinario · medicina interna e dermatologia", km: 2.1, prezzi: { chat: 15, video: 25, studio: 50 }, specie: ["cane", "gatto"], disponibile: "Oggi alle 18:30" },
  { id: "rinaldi", nome: "Dr. Davide Rinaldi", cat: "vet", ruolo: "Medico veterinario · ortopedia", km: 4.3, prezzi: { video: 30, studio: 60 }, specie: ["cane", "gatto"], disponibile: "Domani alle 10:00" },
  { id: "neri", nome: "Dr. Paolo Neri", cat: "vet", ruolo: "Medico veterinario · animali esotici e conigli", km: 6.2, prezzi: { chat: 15, video: 30, studio: 55 }, specie: ["coniglio", "altro"], disponibile: "Domani alle 15:00" },
  { id: "conti", nome: "Dr.ssa Sara Conti", cat: "nutri", ruolo: "Veterinaria nutrizionista · diete su misura", km: null, prezzi: { chat: 20, video: 35 }, specie: ["cane", "gatto", "coniglio"], disponibile: "Giovedì alle 17:00" },
  { id: "bassi", nome: "Luca Bassi", cat: "comp", ruolo: "Educatore cinofilo e consulente comportamentale", km: 3.0, prezzi: { video: 25, studio: 40 }, specie: ["cane"], disponibile: "Sabato alle 9:30" },
  { id: "moretti", nome: "Elena Moretti", cat: "toel", ruolo: "Toelettatura per cani e gatti", km: 1.5, prezzi: { studio: 30 }, specie: ["cane", "gatto"], disponibile: "Venerdì alle 11:00" },
  { id: "galli", nome: "Chiara Galli", cat: "sitter", ruolo: "Pet sitter certificata · passeggiate e visite a domicilio", km: 0.8, prezzi: { studio: 12 }, unita: "ora", specie: ["cane", "gatto", "coniglio"], disponibile: "Da domani" },
];

export type Evento = { id: string; titolo: string; luogo: string; data: string; specie: string; piano: "Gratuito" | "Avanzato"; icon: string };
export const EVENTI: Evento[] = [
  { id: "e1", titolo: "Giornata degli spitz giapponesi", luogo: "Centro cinofilo · Roma", data: "2027-01-16", specie: "Cani", piano: "Gratuito", icon: "dog" },
  { id: "e2", titolo: "Yoga con il cane al parco", luogo: "Parco urbano · La Spezia", data: "2027-01-24", specie: "Cani", piano: "Avanzato", icon: "sun" },
  { id: "e3", titolo: "Incontro con la nutrizionista: l'alimentazione mista", luogo: "Online", data: "2027-01-28", specie: "Tutte le specie", piano: "Gratuito", icon: "apple" },
  { id: "e4", titolo: "Laboratorio del collare personalizzato", luogo: "Atelier · Roma", data: "2027-02-06", specie: "Cani e gatti", piano: "Avanzato", icon: "sparkles" },
  { id: "e5", titolo: "Serata per chi vive con un gatto", luogo: "Libreria · La Spezia", data: "2027-02-07", specie: "Gatti", piano: "Gratuito", icon: "cat" },
  { id: "e6", titolo: "Conigli in casa: spazi, fieno e veterinario", luogo: "Online", data: "2027-02-11", specie: "Conigli", piano: "Gratuito", icon: "rabbit" },
];

export type Richiesta = { id: string; specie: string; razza: string; eta: string; motivo: string; livello: Livello; km: number; ora: string; canale: string; qa: [string, string][] };
export const RICHIESTE: Richiesta[] = [
  { id: "r1", specie: "Cane", razza: "Shiba Inu", eta: "6 mesi", motivo: "Zoppia della zampa posteriore da ieri, appoggia poco", livello: "giallo", km: 2.1, ora: "9:42", canale: "Teleconsulto video", qa: [["Da quanto tempo zoppica?", "Da ieri"], ["Appoggia la zampa?", "Poco"], ["Gonfiore o dolore al tocco?", "Dolore lieve"]] },
  { id: "r2", specie: "Gatto", razza: "Europeo", eta: "9 anni", motivo: "Beve molto più del solito e sta dimagrendo", livello: "giallo", km: 3.4, ora: "8:15", canale: "Visita in studio", qa: [["Da quanto beve di più?", "Da circa due settimane"], ["Mangia normalmente?", "Sì, ma dimagrisce"]] },
  { id: "r3", specie: "Coniglio", razza: "Ariete nano", eta: "2 anni", motivo: "Non mangia e non produce feci da 12 ore", livello: "rosso", km: 5.8, ora: "7:58", canale: "Visita urgente", qa: [["Da quanto non mangia?", "Da circa 12 ore"], ["Produce feci?", "No"]] },
  { id: "r4", specie: "Cane", razza: "Meticcio", eta: "4 anni", motivo: "Si gratta le orecchie, leggero arrossamento", livello: "verde", km: 1.2, ora: "ieri", canale: "Consulto in chat", qa: [["Dove si gratta?", "Orecchie"], ["Antiparassitario in regola?", "Sì"]] },
  { id: "r5", specie: "Cane", razza: "Barboncino", eta: "3 anni", motivo: "Abbaia e distrugge oggetti quando resta solo", livello: "verde", km: 2.7, ora: "ieri", canale: "Consulto comportamentale", qa: [["Quando succede?", "Quando resta solo"]] },
];

export const INSIGHT = {
  bisogni: [["Alimentazione", 31], ["Pelle e prurito", 18], ["Comportamento", 16], ["Gastrointestinale", 14], ["Parassiti", 12], ["Ortopedia", 9]] as [string, number][],
  specie: [["Cani", 62], ["Gatti", 31], ["Altre specie", 7]] as [string, number][],
  stagioni: [["Gen", 22], ["Feb", 28], ["Mar", 55], ["Apr", 78], ["Mag", 92], ["Giu", 100], ["Lug", 96], ["Ago", 88], ["Set", 70], ["Ott", 48], ["Nov", 30], ["Dic", 20]] as [string, number][],
  aree: [["Nord", 46], ["Centro", 31], ["Sud e isole", 23]] as [string, number][],
  alimentazione: [["Solo secco", 38], ["Misto secco e umido", 44], ["Casalinga o fresca", 12], ["Altro", 6]] as [string, number][],
};

export const SCENE = [
  { id: "pet", titolo: "Il profilo del pet", det: "Avatar, esigenze, libretto e promemoria" },
  { id: "triage", titolo: "Il triage con l'AI", det: "Zoppia da ieri: esito giallo" },
  { id: "prenota", titolo: "Il teleconsulto", det: "Scelta dello specialista e prenotazione" },
  { id: "pro", titolo: "Il professionista riceve la richiesta", det: "Richiesta anonimizzata con esito del triage" },
  { id: "insight", titolo: "L'azienda: insight di mercato", det: "Dati aggregati e non sensibili" },
  { id: "powered", titolo: "L'azienda: Powered by PetVerse", det: "L'AI sul sito del produttore" },
  { id: "eventi", titolo: "Eventi e community", det: "Il motivo per tornare quando il pet sta bene" },
] as const;
