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
  cane: ["Volpino di Pomerania", "Shiba Inu", "Bassotto", "Barboncino", "Husky", "Meticcio", "Altra razza"],
  gatto: ["British Shorthair", "Europeo", "Persiano", "Maine Coon", "Siamese", "Altra razza"],
  coniglio: ["Ariete nano", "Testa di leone", "Altra razza"],
  altro: ["Criceto", "Uccello", "Rettile", "Furetto", "Cavia", "Altro"],
};

// Avatar facoltativo: modello della specie (da razza o da foto), mantello, taglia e un accessorio alla volta.
// img: avatar generato dalla foto (salvato a parte, in avatarFoto.ts); opaco: l'AI non ha tolto lo sfondo.
export type AvatarCfg = { modo: "razza" | "foto"; mantello: string; taglia: number; accessorio: string; img?: "pet" | "demo" | "anteprima"; opaco?: boolean };
export type Pet = { nome: string; specie: Specie; razza: string; eta: string; peso: string; sesso?: string; microchip?: string; avatar?: AvatarCfg | null };

export const PET_ESEMPIO: Pet = {
  nome: "Kenzo", specie: "cane", razza: "Volpino di Pomerania", eta: "3 anni", peso: "2,1", sesso: "Maschio", microchip: "380 260 0000 12345",
  avatar: { modo: "foto", mantello: "originale", taglia: 1, accessorio: "base" },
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
  peso: [["Lug", 2.2], ["Ago", 2.1], ["Set", 2.1], ["Ott", 2.0], ["Nov", 2.1], ["Dic", 2.1]] as [string, number][],
};

export const ATTIVITA: [string, number][] = [["Lun", 70], ["Mar", 85], ["Mer", 95], ["Gio", 55], ["Ven", 80], ["Sab", 45], ["Dom", 60]];

export const SUGGERIMENTI = [
  { icon: "heart-handshake", nome: "Paura dei rumori e degli altri cani", q: "Si spaventa se sente abbaiare altri cani in lontananza" },
  { icon: "paw-print", nome: "Giochi per stimolarlo in casa", q: "Come lo faccio giocare in casa quando piove?" },
  { icon: "scissors", nome: "Cura del mantello", q: "Ogni quanto va spazzolato il mantello?" },
  { icon: "graduation-cap", nome: "Camminare bene al guinzaglio", q: "Come gli insegno a non tirare al guinzaglio?" },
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
  { id: "e1", titolo: "Raduno dei Volpini di Pomerania", luogo: "Centro cinofilo · Roma", data: "2027-01-16", specie: "Cani", piano: "Gratuito", icon: "dog" },
  { id: "e2", titolo: "Yoga con il cane, dal toelettatore", luogo: "Salone di toelettatura · Roma", data: "2027-01-24", specie: "Cani", piano: "Avanzato", icon: "sun" },
  { id: "e3", titolo: "Incontro con la nutrizionista: l'alimentazione mista", luogo: "Online", data: "2027-01-28", specie: "Tutte le specie", piano: "Gratuito", icon: "apple" },
  { id: "e4", titolo: "Laboratorio del collare personalizzato", luogo: "Atelier · Roma", data: "2027-02-06", specie: "Cani e gatti", piano: "Avanzato", icon: "sparkles" },
  { id: "e5", titolo: "Serata per chi vive con un gatto", luogo: "Libreria · Milano", data: "2027-02-07", specie: "Gatti", piano: "Gratuito", icon: "cat" },
  { id: "e6", titolo: "Conigli in casa: spazi, fieno e veterinario", luogo: "Online", data: "2027-02-11", specie: "Conigli", piano: "Gratuito", icon: "rabbit" },
];

export type Richiesta = { id: string; specie: string; razza: string; eta: string; motivo: string; livello: Livello; km: number; ora: string; canale: string; qa: [string, string][] };
export const RICHIESTE: Richiesta[] = [
  { id: "r1", specie: "Cane", razza: "Volpino di Pomerania", eta: "3 anni", motivo: "Zoppia della zampa posteriore da ieri, appoggia poco", livello: "giallo", km: 2.1, ora: "9:42", canale: "Teleconsulto video", qa: [["Da quanto tempo zoppica?", "Da ieri"], ["Appoggia la zampa?", "Poco"], ["Gonfiore o dolore al tocco?", "Dolore lieve"]] },
  { id: "r2", specie: "Gatto", razza: "Europeo", eta: "9 anni", motivo: "Beve molto più del solito e sta dimagrendo", livello: "giallo", km: 3.4, ora: "8:15", canale: "Visita in studio", qa: [["Da quanto beve di più?", "Da circa due settimane"], ["Mangia normalmente?", "Sì, ma dimagrisce"]] },
  { id: "r3", specie: "Coniglio", razza: "Ariete nano", eta: "2 anni", motivo: "Non mangia e non produce feci da 12 ore", livello: "rosso", km: 5.8, ora: "7:58", canale: "Visita urgente", qa: [["Da quanto non mangia?", "Da circa 12 ore"], ["Produce feci?", "No"]] },
  { id: "r4", specie: "Cane", razza: "Meticcio", eta: "4 anni", motivo: "Si gratta le orecchie, leggero arrossamento", livello: "verde", km: 1.2, ora: "ieri", canale: "Consulto in chat", qa: [["Dove si gratta?", "Orecchie"], ["Antiparassitario in regola?", "Sì"]] },
  { id: "r5", specie: "Cane", razza: "Barboncino", eta: "3 anni", motivo: "Abbaia e distrugge oggetti quando resta solo", livello: "verde", km: 2.7, ora: "ieri", canale: "Consulto comportamentale", qa: [["Quando succede?", "Quando resta solo"]] },
];

// PROFESSIONISTI: dashboard differenziate per professione (call del 20/12).
export type ProTipo = "vet" | "toel" | "edu" | "pens";
export const PRO_TIPI: { id: ProTipo; nome: string; det: string; icon: string; persona: string; saluto: string }[] = [
  { id: "vet", nome: "Veterinario", det: "Medicina generale e specialistica", icon: "stethoscope", persona: "Dr.ssa Giulia Ferri", saluto: "Buongiorno, Dr.ssa Ferri" },
  { id: "toel", nome: "Toelettatore", det: "Bagno, taglio, cura del mantello", icon: "scissors", persona: "Elena Moretti", saluto: "Buongiorno, Elena" },
  { id: "edu", nome: "Educatore e comportamentalista", det: "Educazione, paure, gestione al guinzaglio", icon: "graduation-cap", persona: "Luca Bassi", saluto: "Buongiorno, Luca" },
  { id: "pens", nome: "Pensione e pet sitter", det: "Custodia, passeggiate, visite a domicilio", icon: "house", persona: "Chiara Galli", saluto: "Buongiorno, Chiara" },
];
export const VET_SPEC = ["Medicina interna", "Dermatologia", "Oculistica", "Ortopedia", "Cardiologia", "Nutrizione clinica", "Comportamento", "Animali esotici"];

// Richieste per le altre professioni: niente livello di urgenza, ma il riassunto dell'AI e il servizio richiesto.
export type RichiestaServizio = { id: string; specie: string; razza: string; eta: string; servizio: string; motivo: string; km: number; ora: string; quando: string; qa: [string, string][] };
export const RICHIESTE_SERVIZI: Record<Exclude<ProTipo, "vet">, RichiestaServizio[]> = {
  toel: [
    { id: "t1", specie: "Cane", razza: "Volpino di Pomerania", eta: "3 anni", servizio: "Bagno e spazzolatura profonda", motivo: "Mantello folto, nodi dietro le orecchie", km: 1.5, ora: "9:10", quando: "Sabato mattina", qa: [["Ultima toelettatura", "Circa 2 mesi fa"], ["Carattere sul tavolo", "Agitato con il phon"]] },
    { id: "t2", specie: "Gatto", razza: "Persiano", eta: "6 anni", servizio: "Taglio igienico", motivo: "Pelo lungo infeltrito sul ventre", km: 2.8, ora: "ieri", quando: "In settimana", qa: [["Abituato al trasportino", "Sì"], ["Patologie note", "Nessuna"]] },
    { id: "t3", specie: "Cane", razza: "Barboncino", eta: "5 anni", servizio: "Taglio completo", motivo: "Taglio di mantenimento", km: 3.2, ora: "ieri", quando: "Venerdì pomeriggio", qa: [["Frequenza", "Ogni 6 settimane"]] },
  ],
  edu: [
    { id: "d1", specie: "Cane", razza: "Volpino di Pomerania", eta: "3 anni", servizio: "Percorso per paure e rumori", motivo: "Si spaventa quando sente abbaiare altri cani in lontananza", km: 3.0, ora: "10:05", quando: "Sabato mattina", qa: [["Cosa lo spaventa", "Altri cani che abbaiano"], ["Come reagisce", "Si blocca e vuole tornare a casa"], ["Da quanto", "Da qualche mese"]] },
    { id: "d2", specie: "Cane", razza: "Husky", eta: "1 anno", servizio: "Gestione al guinzaglio", motivo: "Tira molto e salta sulle persone", km: 4.1, ora: "ieri", quando: "Fine settimana", qa: [["Passeggiate al giorno", "Due, da 40 minuti"], ["Sport o attività", "Nessuna"]] },
    { id: "d3", specie: "Cane", razza: "Meticcio", eta: "2 anni", servizio: "Ansia da separazione", motivo: "Abbaia e distrugge quando resta solo", km: 2.7, ora: "ieri", quando: "In settimana", qa: [["Quanto resta solo", "Circa 5 ore"]] },
  ],
  pens: [
    { id: "s1", specie: "Gatto", razza: "Europeo", eta: "4 anni", servizio: "Visite a domicilio", motivo: "Due visite al giorno per 5 giorni", km: 0.8, ora: "8:40", quando: "Dal 27 dicembre", qa: [["Terapie", "Nessuna"], ["Altri animali in casa", "No"]] },
    { id: "s2", specie: "Cane", razza: "Bassotto", eta: "9 anni", servizio: "Pensione", motivo: "Una settimana, cane anziano e tranquillo", km: 5.5, ora: "ieri", quando: "Dal 2 gennaio", qa: [["Va d'accordo con altri cani", "Sì"], ["Alimentazione", "Umido, due pasti"]] },
    { id: "s3", specie: "Coniglio", razza: "Ariete nano", eta: "2 anni", servizio: "Visite a domicilio", motivo: "Fieno e verdure, controllo giornaliero", km: 1.9, ora: "ieri", quando: "Weekend", qa: [["Libero in casa", "Sì, in una stanza"]] },
  ],
};

// SOCIAL interno della community (dati inventati).
export type Post = { id: string; autore: string; pet: string; specie: Specie; mantello: string; testo: string; tipo: "progresso" | "foto" | "evento"; quando: string; like: number };
export const POST: Post[] = [
  { id: "po1", autore: "Giulia", pet: "Milo", specie: "gatto", mantello: "originale", testo: "Milo ha raggiunto la milestone delle 12 settimane: il workshop sull'arricchimento ha fatto la differenza.", tipo: "progresso", quando: "2 h", like: 24 },
  { id: "po2", autore: "Marco", pet: "Luna", specie: "cane", mantello: "nero", testo: "Prima volta al raduno della domenica: Luna ha trovato tre amici nuovi.", tipo: "evento", quando: "5 h", like: 41 },
  { id: "po3", autore: "Sara", pet: "Fiocco", specie: "coniglio", mantello: "originale", testo: "Tunnel nuovo, esploratore instancabile. Challenge «Giochiamo insieme» completata.", tipo: "foto", quando: "ieri", like: 33 },
  { id: "po4", autore: "Andrea", pet: "Brina", specie: "cane", mantello: "crema", testo: "Una settimana di esercizi al guinzaglio: tira molto meno. Consigli dell'educatore preziosi.", tipo: "progresso", quando: "ieri", like: 18 },
];
export type Vicino = { id: string; pet: string; specie: Specie; mantello: string; razza: string; distanza: string; aPasseggio?: string; amico?: boolean };
export const VICINI: Vicino[] = [
  { id: "v1", pet: "Luna", specie: "cane", mantello: "nero", razza: "Shiba Inu", distanza: "600 m", aPasseggio: "al parco da 10 minuti", amico: true },
  { id: "v2", pet: "Brina", specie: "cane", mantello: "crema", razza: "Volpino di Pomerania", distanza: "1,2 km", amico: true },
  { id: "v3", pet: "Otto", specie: "cane", mantello: "cioccolato", razza: "Bassotto", distanza: "900 m", aPasseggio: "lungo il fiume" },
  { id: "v4", pet: "Milo", specie: "gatto", mantello: "originale", razza: "British Shorthair", distanza: "2 km" },
  { id: "v5", pet: "Fiocco", specie: "coniglio", mantello: "originale", razza: "Ariete nano", distanza: "1,6 km" },
];

// CAMPAGNE DEI PARTNER: definite nell'accordo con PetVerse; l'azienda ne vede i risultati in tempo reale.
export type Campagna = { id: string; nome: string; brand: string; tipo: string; stato: "In corso" | "Conclusa"; inizio: string; fine: string; giorni: [number, number];
  kpi: { raggiunti: number; adesioni: number; peso: [number, number, number]; presenze: number; acquisti: number; riscatti: number } };
export const CAMPAGNE: Campagna[] = [
  { id: "c1", nome: "Giochiamo insieme", brand: "Brand partner di esempio", tipo: "Challenge Rewards con kit snack", stato: "In corso", inizio: "2026-12-01", fine: "2027-01-31", giorni: [20, 62],
    kpi: { raggiunti: 3840, adesioni: 612, peso: [1480, 690, 214], presenze: 96, acquisti: 118, riscatti: 74 } },
  { id: "c2", nome: "Pet Care Week", brand: "Brand partner di esempio", tipo: "Contenuti informativi e quiz", stato: "Conclusa", inizio: "2026-11-10", fine: "2026-11-17", giorni: [7, 7],
    kpi: { raggiunti: 2210, adesioni: 388, peso: [702, 241, 305], presenze: 0, acquisti: 41, riscatti: 52 } },
];

export const INSIGHT = {
  bisogni: [["Alimentazione", 31], ["Pelle e prurito", 18], ["Comportamento", 16], ["Gastrointestinale", 14], ["Parassiti", 12], ["Ortopedia", 9]] as [string, number][],
  specie: [["Cani", 62], ["Gatti", 31], ["Altre specie", 7]] as [string, number][],
  stagioni: [["Gen", 22], ["Feb", 28], ["Mar", 55], ["Apr", 78], ["Mag", 92], ["Giu", 100], ["Lug", 96], ["Ago", 88], ["Set", 70], ["Ott", 48], ["Nov", 30], ["Dic", 20]] as [string, number][],
  aree: [["Nord", 46], ["Centro", 31], ["Sud e isole", 23]] as [string, number][],
  alimentazione: [["Solo secco", 38], ["Misto secco e umido", 44], ["Casalinga o fresca", 12], ["Altro", 6]] as [string, number][],
};

export const SCENE = [
  { id: "pet", titolo: "Il pet e il suo avatar", det: "Avatar interattivo, profilo, libretto e promemoria" },
  { id: "reward", titolo: "Il percorso Reward", det: "Obiettivo, attività pesate, settimane valide e premi" },
  { id: "social", titolo: "Social e community", det: "Bacheca, amici vicini, eventi e challenge" },
  { id: "triage", titolo: "L'AI Guida", det: "Comportamento e salute: dal consiglio al triage" },
  { id: "prenota", titolo: "Il teleconsulto", det: "Scelta dello specialista e prenotazione" },
  { id: "pro", titolo: "Il professionista riceve la richiesta", det: "Richiesta anonimizzata, accetta o riprogramma" },
  { id: "campagne", titolo: "L'azienda: risultati delle campagne", det: "KPI in tempo reale della campagna Rewards" },
  { id: "powered", titolo: "L'azienda: Powered by PetVerse", det: "L'AI sul sito del produttore, con promozione" },
  { id: "insight", titolo: "L'azienda: insight di mercato", det: "Dati aggregati e non sensibili" },
] as const;
