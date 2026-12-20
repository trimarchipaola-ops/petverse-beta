// PROGRAMMA LOYALTY & REWARDS — logica pura, senza grafica.
// Fonte: documento 02 di Olimpia (Loyalty & Rewards Programme) e call del 20/12/2026.
// Tutti i valori in CONFIG sono PARAMETRI DI TEST, da validare: si cambiano solo qui.
import type { Specie } from "@/data/sample";

export const CONFIG = {
  attivitaPerSettimana: 7,      // attività proposte nel piano settimanale
  sostituzioniMax: 2,           // attività sostituibili per settimana
  creditiMinimi: 10,            // crediti per una settimana valida
  confermePeso3Minime: 1,       // almeno una attività confermata (peso 3)
  milestone: [4, 12, 24, 36, 52], // settimane valide cumulate, anche non consecutive
  durataMesi: 12,               // durata del percorso: le settimane si maturano entro questo periodo
  freezeMax: 4,                 // settimane di pausa disponibili nel periodo
  sponsorMaxPerPiano: 1,        // attività sponsor facoltativa, mai obbligatoria
} as const;

export type Peso = 1 | 2 | 3;
export type Metodo = "auto" | "foto" | "gps" | "scontrino" | "quiz" | "qr" | "acquisto";
export const METODI: Record<Metodo, { peso: Peso; nome: string; come: string; simulato: boolean }> = {
  auto: { peso: 1, nome: "Registro io", come: "Autodichiarata: nessuna prova indipendente", simulato: false },
  foto: { peso: 2, nome: "Foto scattata ora", come: "Documentata: foto in app, senza galleria, con orario", simulato: true },
  gps: { peso: 2, nome: "Traccia GPS", come: "Documentata: misura il percorso del telefono", simulato: true },
  scontrino: { peso: 2, nome: "Foto dello scontrino", come: "Documentata: evidenza parziale", simulato: true },
  quiz: { peso: 3, nome: "Quiz in app", come: "Confermata: risultato registrato dall'app", simulato: false },
  qr: { peso: 3, nome: "QR all'evento", come: "Confermata: QR monouso convalidato dall'organizzatore", simulato: true },
  acquisto: { peso: 3, nome: "Acquisto confermato dal partner", come: "Confermata: transazione verificata dal partner", simulato: true },
};

export type Attivita = { id: string; nome: string; icon: string; metodi: Metodo[]; sponsor?: boolean; quiz?: string; specie?: Specie[] };

// Catalogo delle attività. Il piano ne propone 7 in base a obiettivo e specie.
export const ATTIVITA: Record<string, Attivita> = {
  passeggiata: { id: "passeggiata", nome: "Passeggiata di 30 minuti", icon: "footprints", metodi: ["auto", "gps", "foto"], specie: ["cane"] },
  "passeggiata-nuova": { id: "passeggiata-nuova", nome: "Passeggiata in un posto nuovo", icon: "footprints", metodi: ["auto", "foto"], specie: ["cane"] },
  spazzolatura: { id: "spazzolatura", nome: "Spazzolatura del mantello", icon: "scissors", metodi: ["auto"] },
  "gioco-olfattivo": { id: "gioco-olfattivo", nome: "Gioco olfattivo in casa", icon: "paw-print", metodi: ["auto", "foto"], specie: ["cane"] },
  "gioco-insieme": { id: "gioco-insieme", nome: "Momento di gioco insieme", icon: "heart-handshake", metodi: ["auto", "foto"] },
  "gioco-ricerca": { id: "gioco-ricerca", nome: "Gioco di ricerca con un premio", icon: "paw-print", metodi: ["auto", "foto"], specie: ["gatto"] },
  tunnel: { id: "tunnel", nome: "Esplorazione di un tunnel", icon: "rabbit", metodi: ["auto", "foto"], specie: ["coniglio"] },
  fieno: { id: "fieno", nome: "Fieno fresco e verdure del giorno", icon: "soup", metodi: ["auto", "foto"], specie: ["coniglio"] },
  "quiz-cura": { id: "quiz-cura", nome: "Quiz: la cura quotidiana", icon: "graduation-cap", metodi: ["quiz"], quiz: "cura" },
  "quiz-guinzaglio": { id: "quiz-guinzaglio", nome: "Quiz: camminare bene al guinzaglio", icon: "graduation-cap", metodi: ["quiz"], quiz: "guinzaglio", specie: ["cane"] },
  "quiz-gioco": { id: "quiz-gioco", nome: "Quiz: il gioco che stimola", icon: "graduation-cap", metodi: ["quiz"], quiz: "gioco" },
  "esercizio-guinzaglio": { id: "esercizio-guinzaglio", nome: "Esercizio al guinzaglio, 10 minuti", icon: "footprints", metodi: ["auto", "foto"], specie: ["cane"] },
  "esercizio-calma": { id: "esercizio-calma", nome: "Esercizio di calma con i rumori", icon: "heart-handshake", metodi: ["auto"], specie: ["cane"] },
  unghie: { id: "unghie", nome: "Controllo di unghie e orecchie", icon: "scissors", metodi: ["auto", "foto"] },
  pesata: { id: "pesata", nome: "Pesata e aggiornamento del libretto", icon: "trending-up", metodi: ["auto", "foto"] },
  evento: { id: "evento", nome: "Evento della community", icon: "calendar-heart", metodi: ["qr"] },
  workshop: { id: "workshop", nome: "Workshop riservato (Avanzato)", icon: "sparkles", metodi: ["qr"] },
  sponsor: { id: "sponsor", nome: "Prova lo snack del brand partner", icon: "apple", metodi: ["acquisto"], sponsor: true },
};

export type Obiettivo = { id: string; nome: string; det: string; icon: string; specie: Specie[]; piano: string[]; alternative: string[] };
export const OBIETTIVI: Obiettivo[] = [
  { id: "movimento", nome: "Movimento e relazione", det: "Passeggiate, gioco e tempo insieme", icon: "footprints", specie: ["cane"],
    piano: ["spazzolatura", "passeggiata", "quiz-cura", "gioco-olfattivo", "passeggiata-nuova", "gioco-insieme", "evento"], alternative: ["unghie", "pesata", "sponsor", "esercizio-guinzaglio"] },
  { id: "guinzaglio", nome: "Camminare bene al guinzaglio", det: "Esercizi brevi e costanti", icon: "graduation-cap", specie: ["cane"],
    piano: ["esercizio-guinzaglio", "passeggiata", "quiz-guinzaglio", "esercizio-guinzaglio", "passeggiata-nuova", "gioco-insieme", "evento"], alternative: ["spazzolatura", "pesata", "sponsor"] },
  { id: "serenita", nome: "Più sereno con rumori e altri cani", det: "Abituarsi a poco a poco", icon: "heart-handshake", specie: ["cane"],
    piano: ["esercizio-calma", "passeggiata", "quiz-gioco", "gioco-olfattivo", "esercizio-calma", "gioco-insieme", "evento"], alternative: ["spazzolatura", "unghie", "sponsor"] },
  { id: "gioco", nome: "Gioco e stimolazione", det: "Attività per la mente e il corpo", icon: "paw-print", specie: ["cane", "gatto", "coniglio", "altro"],
    piano: ["gioco-insieme", "gioco-ricerca", "quiz-gioco", "spazzolatura", "gioco-insieme", "tunnel", "evento"], alternative: ["unghie", "pesata", "sponsor", "workshop"] },
  { id: "cura", nome: "Cura e igiene", det: "Mantello, unghie, peso e controlli", icon: "scissors", specie: ["cane", "gatto", "coniglio", "altro"],
    piano: ["spazzolatura", "unghie", "quiz-cura", "pesata", "spazzolatura", "fieno", "evento"], alternative: ["gioco-insieme", "sponsor", "workshop"] },
];
export const obiettiviPer = (sp: Specie) => OBIETTIVI.filter((o) => o.specie.includes(sp));

// Le attività di un'altra specie vengono sostituite con un'alternativa adatta.
export const adattaAllaSpecie = (ids: string[], sp: Specie, fallback: string[]) => {
  const ok = (id: string) => !ATTIVITA[id].specie || ATTIVITA[id].specie!.includes(sp);
  const pool = [...fallback, "gioco-insieme", "spazzolatura", "unghie", "pesata"].filter(ok);
  let k = 0;
  return ids.map((id) => (ok(id) ? id : pool[k++ % pool.length]));
};

export type Registrazione = { metodo: Metodo; peso: Peso; stato: "valida" | "in-attesa" | "simulata"; at: string; dettaglio?: string };
export type Slot = { attivita: string; reg?: Registrazione };
export type PremioScelto = { milestone: number; premio: string; stato: "scelto" | "riscattato" };
export type RewardState = {
  obiettivo: string | null;
  inizio: string;            // inizio del periodo del percorso
  settimana: Slot[];
  sostituzioni: number;
  settimaneValide: number;
  storico: { at: string; crediti: number; peso3: number; valida: boolean }[];
  freeze: boolean;
  freezeUsati: number;
  premi: PremioScelto[];
  accessori: string[];       // accessori dell'avatar sbloccati
  peso3Tipi: Metodo[];       // conferme di peso 3 ottenute dall'ultima milestone (per i premi di valore)
  challenge: string[];
  candidatura: boolean;
};

export const crediti = (w: Slot[]) => w.reduce((n, s) => n + (s.reg && s.reg.stato !== "in-attesa" ? s.reg.peso : 0), 0);
export const conferme = (w: Slot[]) => w.filter((s) => s.reg && s.reg.peso === 3 && s.reg.stato !== "in-attesa").length;
export const settimanaValida = (w: Slot[]) => crediti(w) >= CONFIG.creditiMinimi && conferme(w) >= CONFIG.confermePeso3Minime;
export const prossimaMilestone = (n: number) => CONFIG.milestone.find((m) => m > n) ?? null;
export const milestoneRaggiunte = (n: number) => CONFIG.milestone.filter((m) => m <= n);
export const scadenza = (inizio: string) => { const d = new Date(inizio); d.setMonth(d.getMonth() + CONFIG.durataMesi); return d; };

export const nuovoPiano = (obiettivoId: string, sp: Specie): Slot[] => {
  const o = OBIETTIVI.find((x) => x.id === obiettivoId) ?? OBIETTIVI[0];
  return adattaAllaSpecie(o.piano, sp, o.alternative).slice(0, CONFIG.attivitaPerSettimana).map((attivita) => ({ attivita }));
};

// Stato iniziale della demo: 3 settimane valide su 4, settimana in corso già avviata.
export const statoDemo = (sp: Specie): RewardState => {
  const inizio = new Date(); inizio.setDate(inizio.getDate() - 7 * 5);
  const w = nuovoPiano(sp === "cane" ? "movimento" : "gioco", sp);
  const at = new Date().toISOString();
  w[0].reg = { metodo: "auto", peso: 1, stato: "valida", at };
  w[1].reg = { metodo: ATTIVITA[w[1].attivita].metodi.includes("gps") ? "gps" : "foto", peso: 2, stato: "simulata", at };
  return {
    obiettivo: sp === "cane" ? "movimento" : "gioco", inizio: inizio.toISOString(), settimana: w, sostituzioni: 0,
    settimaneValide: 3, storico: [
      { at: inizio.toISOString(), crediti: 11, peso3: 1, valida: true },
      { at: inizio.toISOString(), crediti: 12, peso3: 2, valida: true },
      { at: inizio.toISOString(), crediti: 8, peso3: 1, valida: false },
      { at: inizio.toISOString(), crediti: 10, peso3: 1, valida: true },
    ],
    freeze: false, freezeUsati: 1, premi: [], accessori: ["base", "bandana"], peso3Tipi: ["quiz"], challenge: [], candidatura: false,
  };
};

export const statoVuoto = (): RewardState => ({
  obiettivo: null, inizio: new Date().toISOString(), settimana: [], sostituzioni: 0, settimaneValide: 0, storico: [],
  freeze: false, freezeUsati: 0, premi: [], accessori: ["base", "bandana"], peso3Tipi: [], challenge: [], candidatura: false,
});

// QUIZ: logica reale (peso 3 se almeno 2 risposte giuste su 3).
export const QUIZ: Record<string, { q: string; opts: string[]; ok: number }[]> = {
  cura: [
    { q: "Ogni quanto conviene controllare unghie e orecchie?", opts: ["Una volta l'anno", "Ogni settimana o due", "Solo se zoppica"], ok: 1 },
    { q: "Il peso va controllato…", opts: ["Ogni 2-4 settimane", "Mai, se mangia bene", "Solo dal veterinario"], ok: 0 },
    { q: "Lo shampoo per persone va bene per il pet?", opts: ["Sì, se è delicato", "No, altera la pelle", "Solo d'estate"], ok: 1 },
  ],
  guinzaglio: [
    { q: "Se il cane tira, la cosa più utile è…", opts: ["Strattonare il guinzaglio", "Fermarsi e ripartire quando il guinzaglio è morbido", "Correre con lui"], ok: 1 },
    { q: "Le sessioni di esercizio funzionano meglio se sono…", opts: ["Brevi e frequenti", "Lunghe una volta a settimana", "Solo quando c'è tempo"], ok: 0 },
    { q: "Il premio va dato…", opts: ["Subito dopo il comportamento giusto", "A fine passeggiata", "Quando tira meno del solito"], ok: 0 },
  ],
  gioco: [
    { q: "Un gioco olfattivo serve soprattutto a…", opts: ["Stancare la mente e calmare", "Insegnare a riportare", "Far perdere peso"], ok: 0 },
    { q: "Quanto dovrebbe durare una sessione di gioco?", opts: ["Pochi minuti, ripetuti", "Almeno due ore", "Non importa"], ok: 0 },
    { q: "Se il gioco diventa troppo eccitato…", opts: ["Si continua", "Si fa una pausa e si riprende con calma", "Si sgrida"], ok: 1 },
  ],
};

// PREMI. Free: riconoscimenti digitali, sconti base e voucher aperti a tutti gli idonei.
// Premium (piano Avanzato): esperienze e benefici riservati. Le soglie sono le stesse per tutti.
export type Premio = { id: string; nome: string; det: string; icon: string; tipo: "digitale" | "sconto" | "valore"; premium?: boolean; requisito?: Metodo; accessorio?: string; minMilestone: number };
export const PREMI: Premio[] = [
  { id: "coroncina", nome: "Coroncina per l'avatar", det: "Accessorio da traguardo", icon: "crown", tipo: "digitale", accessorio: "coroncina", minMilestone: 4 },
  { id: "medaglia", nome: "Medaglia del brand partner", det: "Accessorio per l'avatar realizzato con un partner", icon: "badge-check", tipo: "digitale", accessorio: "medaglia", minMilestone: 4 },
  { id: "toelettatura15", nome: "Toelettatura scontata del 15%", det: "Presso toelettatori selezionati", icon: "scissors", tipo: "sconto", minMilestone: 4 },
  { id: "lezione", nome: "Lezione di prova con un educatore", det: "Gratuita, presso educatori della rete", icon: "graduation-cap", tipo: "valore", requisito: "quiz", minMilestone: 4 },
  { id: "kit-snack", nome: "Kit snack del brand partner", det: "Contributo in natura del partner", icon: "apple", tipo: "valore", requisito: "acquisto", minMilestone: 4 },
  { id: "workshop", nome: "Workshop riservato", det: "Esperienza dedicata ai membri Avanzato", icon: "sparkles", tipo: "valore", premium: true, requisito: "qr", minMilestone: 4 },
  { id: "consulto-nutri", nome: "Consulto nutrizionale gratuito", det: "Con una nutrizionista della rete", icon: "soup", tipo: "valore", premium: true, requisito: "quiz", minMilestone: 4 },
  { id: "kit-cura", nome: "Kit cura e igiene", det: "Spazzola, salviette e shampoo specifico", icon: "bath", tipo: "valore", premium: true, requisito: "acquisto", minMilestone: 12 },
];

// Vantaggi sempre attivi per chi partecipa (sconti base) e quelli in più per l'Avanzato.
export const VANTAGGI: { nome: string; det: string; icon: string; premium?: boolean }[] = [
  { nome: "-10% toelettatura", det: "Toelettatori selezionati della rete", icon: "scissors" },
  { nome: "Prima lezione di prova con un educatore", det: "Gratuita, educatori della rete", icon: "graduation-cap" },
  { nome: "Offerte dei brand partner", det: "Promozioni inserite dai partner, scelte da PetVerse", icon: "apple" },
  { nome: "-20% toelettatura", det: "Al posto del -10%", icon: "scissors", premium: true },
  { nome: "-15% sui teleconsulti", det: "Con i professionisti della rete", icon: "video", premium: true },
  { nome: "Workshop ed eventi riservati", det: "Esperienze dedicate", icon: "sparkles", premium: true },
];

export const CHALLENGE = [
  { id: "giochiamo", nome: "Giochiamo insieme", det: "La community registra i momenti di gioco", obiettivo: 10000, attuale: 7420, sponsor: "Brand partner di esempio",
    perSpecie: { cane: "Ricerca olfattiva", gatto: "Gioco di ricerca", coniglio: "Esplora un tunnel", altro: "Momento di gioco" } as Record<Specie, string> },
  { id: "active", nome: "Active Together", det: "Chilometri di passeggiate della community", obiettivo: 50000, attuale: 18300 },
  { id: "carweek", nome: "Pet Care Week", det: "Una settimana di cura: mantello, unghie, peso", obiettivo: 3000, attuale: 950 },
  { id: "learn", nome: "Learn & Care", det: "Quiz completati sulla cura degli animali", obiettivo: 5000, attuale: 2210 },
];
