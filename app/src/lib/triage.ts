// TRIAGE — logica, da non modificare per la grafica.
// Nella beta le risposte sono simulate con percorsi a domande e punteggio.
// In produzione askBackend() chiamerà un modello AI con base di conoscenza veterinaria validata.
import type { Categoria, Livello } from "@/data/sample";

export const LV: Record<Livello, { t: string; s: string }> = {
  verde: { t: "Situazione gestibile a casa", s: "Tieni d'occhio la situazione con i consigli qui sotto." },
  giallo: { t: "Visita consigliata entro 24-48 ore", s: "Non è un'emergenza, ma è bene che lo veda un veterinario." },
  rosso: { t: "Vai subito dal veterinario", s: "Contatta ora il tuo veterinario o un pronto soccorso veterinario." },
};

type Opz = [string, number];
export type Flow = { id: string; kw: string[]; not?: string[]; cat: Categoria; info?: boolean; obiettivo?: string; qs: [string, Opz[]][]; adv: Partial<Record<Livello | "info", string[]>> };

export const FLOWS: Flow[] = [
  { id: "zoppia", kw: ["zopp", "zampa", "cammina male", "gamba", "claudic"], cat: "vet", qs: [
      ["Da quanto tempo zoppica?", [["Da poche ore", 0], ["Da ieri", 1], ["Da più di 3 giorni", 2]]],
      ["Appoggia la zampa?", [["Sì, normalmente", 0], ["Poco", 1], ["Per niente", 3]]],
      ["Vedi gonfiore, una ferita o dolore al tocco?", [["No", 0], ["Gonfiore o dolore lieve", 1], ["Ferita aperta o dolore forte", 3]]]],
    adv: { verde: ["Limita corse e salti per 24-48 ore, solo passeggiate brevi al guinzaglio.", "Controlla polpastrelli e spazi tra le dita: spine e piccoli tagli sono frequenti.", "Se dopo due giorni zoppica ancora, prenota una visita."],
      giallo: ["Riposo: niente corse, scale e salti fino alla visita.", "Non dare farmaci per uso umano: alcuni sono tossici per cani e gatti.", "Annota quando zoppica di più (al risveglio, dopo lo sforzo): aiuta il veterinario."],
      rosso: ["Tienilo fermo e al caldo, sorreggilo se deve spostarsi.", "Se c'è una ferita che sanguina, copri con una garza pulita e premi leggermente.", "Avvisa il veterinario mentre sei in viaggio."] } },
  { id: "vomito", kw: ["vomit", "rigurgit", "nausea"], cat: "vet", qs: [
      ["Quante volte ha vomitato nelle ultime 24 ore?", [["Una volta", 0], ["Due o tre volte", 1], ["Più di tre volte", 3]]],
      ["Beve e trattiene l'acqua?", [["Sì", 0], ["Beve poco", 1], ["Vomita anche l'acqua", 3]]],
      ["È abbattuto o ha la pancia gonfia e tesa?", [["No, è vivace", 0], ["Un po' abbattuto", 1], ["Molto abbattuto o pancia tesa", 4]]]],
    adv: { verde: ["Lascia lo stomaco a riposo qualche ora, con acqua fresca sempre disponibile.", "Poi piccoli pasti leggeri e frequenti.", "Se il vomito si ripete, riapri il triage."],
      giallo: ["Offri acqua a piccole quantità.", "Niente cibo fino al parere del veterinario.", "Se possibile fotografa il vomito: è un'informazione utile."],
      rosso: ["Non dargli da mangiare né da bere.", "Una pancia gonfia e tesa può essere un'emergenza: parti subito.", "Porta con te eventuali confezioni di cibo o sostanze ingerite."] } },
  { id: "gastro", kw: ["diarr", "feci", "cacca", "scarich"], cat: "vet", qs: [
      ["Da quanto tempo?", [["Da oggi", 0], ["Da 2 giorni", 1], ["Da più di 2 giorni", 2]]],
      ["Vedi sangue nelle feci?", [["No", 0], ["Qualche striatura", 1], ["Molto sangue", 4]]],
      ["Mangia e gioca come sempre?", [["Sì", 0], ["Meno del solito", 1], ["No, è abbattuto", 2]]]],
    adv: { verde: ["Acqua fresca sempre a disposizione: la disidratazione è il rischio principale.", "Pasti piccoli e leggeri per un giorno.", "Se dura più di 48 ore, prenota una visita."],
      giallo: ["Controlla che beva e urini regolarmente.", "Porta un campione di feci alla visita.", "Evita cambi di cibo fino al parere del veterinario."],
      rosso: ["Il sangue abbondante richiede una visita subito.", "Tienilo al caldo e tranquillo durante il viaggio.", "Porta un campione di feci se possibile."] } },
  { id: "appetito", kw: ["non mangia", "mangia poco", "appetito", "rifiuta il cibo"], cat: "vet", qs: [
      ["Da quanto non mangia?", [["Salta un pasto", 0], ["Da un giorno", 1], ["Da più di un giorno", 2]]],
      ["Beve normalmente?", [["Sì", 0], ["Meno del solito", 1], ["Non beve", 3]]],
      ["Ci sono altri segni (vomito, abbattimento, dolore)?", [["Nessuno", 0], ["Qualcuno, lieve", 1], ["Sì, evidenti", 3]]]],
    adv: { verde: ["Un pasto saltato è spesso transitorio: offri il cibo abituale a orari regolari.", "Evita di cambiare alimento per invogliarlo.", "Nei conigli invece anche poche ore senza cibo sono un segnale da non aspettare."],
      giallo: ["Annota cosa mangia e beve fino alla visita.", "Controlla gengive e denti, se riesci.", "Non forzare l'alimentazione."],
      rosso: ["Se non beve o è molto abbattuto, parti subito.", "Nei conigli e nei piccoli animali il digiuno è un'urgenza.", "Porta con te il cibo che mangia di solito."] } },
  // CURA E IGIENE: prima della pelle, ma solo se non ci sono segni clinici
  { id: "cura", kw: ["spazzol", "bagno", "toelett", "unghie", "igiene", "lavar", "nodi", "mantello"], not: ["grat", "prurit", "arross", "ferit", "sangue", "crost", "perde il pelo"], cat: "toel", info: true, obiettivo: "cura", qs: [
      ["Che tipo di mantello ha?", [["Corto", 0], ["Lungo o folto", 0], ["Riccio", 0]]]],
    adv: { info: ["Mantello corto: una spazzolata a settimana basta; folto o lungo: due o tre, insistendo dietro le orecchie e sotto le zampe.", "Il bagno ogni 4-8 settimane, con shampoo specifico per la specie: quello per persone altera la pelle.", "Controlla unghie e orecchie ogni una o due settimane.", "Per nodi stretti o un taglio, un toelettatore evita strappi e stress."] } },
  { id: "pelle", kw: ["grat", "prurit", "pelle", "pelo", "dermat", "orecchi", "arross"], cat: "vet", qs: [
      ["Dove si gratta di più?", [["In un punto solo", 0], ["In più zone", 1], ["Su tutto il corpo", 1]]],
      ["Vedi ferite, croste o perdita di pelo?", [["No", 0], ["Qualche arrossamento", 1], ["Ferite o zone senza pelo", 2]]],
      ["L'antiparassitario è in regola?", [["Sì", 0], ["Non ricordo", 1], ["No", 1]]]],
    adv: { verde: ["Controlla pulci e zecche pettinando il pelo controcorrente.", "Verifica la data dell'ultimo antiparassitario nel libretto.", "Evita shampoo per persone: alterano la pelle."],
      giallo: ["Non applicare creme o pomate senza indicazione del veterinario.", "Fotografa le zone arrossate: utile per un consulto video.", "Annota se il prurito è peggiorato dopo un cambio di cibo."],
      rosso: ["Gonfiore improvviso di muso o occhi può essere una reazione allergica: vai subito.", "Tienilo lontano dall'ultima cosa nuova con cui è entrato in contatto.", "Avvisa il veterinario mentre sei in viaggio."] } },
  { id: "respiro", kw: ["respir", "tosse", "affann", "soffoc"], cat: "vet", qs: [
      ["Respira con fatica anche a riposo?", [["No, solo dopo lo sforzo", 0], ["Un po'", 2], ["Sì, chiaramente", 5]]],
      ["Le gengive hanno un colore normale (rosa)?", [["Sì", 0], ["Non riesco a vederle", 1], ["Pallide o bluastre", 5]]]],
    adv: { verde: ["Tienilo a riposo in un ambiente fresco.", "Se la tosse dura più di due giorni, prenota una visita.", "Evita fumo e profumi forti in casa."],
      giallo: ["Evita sforzi fino alla visita.", "Registra un breve video della tosse: è molto utile.", "Controlla se mangia e beve."],
      rosso: ["La difficoltà respiratoria è un'emergenza: parti subito.", "Tienilo calmo e non stringere collare o pettorina.", "Avvisa il pronto soccorso veterinario mentre arrivi."] } },
  { id: "ingestione", kw: ["ingoiat", "ha mangiato", "cioccolat", "veleno", "uva", "xilitolo", "farmaco", "pianta"], cat: "vet", qs: [
      ["Sai cosa ha ingerito e quanto tempo fa?", [["Sì, meno di 2 ore fa", 3], ["Sì, più di 2 ore fa", 3], ["Non lo so con certezza", 3]]]],
    adv: { rosso: ["Non provocare il vomito di tua iniziativa.", "Porta con te la confezione o un campione di ciò che ha ingerito.", "Chiama subito il veterinario o un pronto soccorso veterinario."] } },
  // PAURE E RUMORI: comportamento, non salute (es. «si spaventa se sente abbaiare altri cani»)
  { id: "paura", kw: ["spavent", "paura", "rumor", "botti", "temporal", "trema", "si nasconde", "timoros", "fobia"], cat: "comp", info: true, obiettivo: "serenita", qs: [
      ["Cosa lo spaventa di più?", [["Altri cani che abbaiano", 0], ["Rumori forti (botti, temporali)", 0], ["Persone o luoghi nuovi", 0]]],
      ["Come reagisce?", [["Si blocca o vuole tornare a casa", 0], ["Abbaia o tira", 0], ["Trema o ansima", 0]]]],
    adv: { info: ["Non forzarlo verso ciò che lo spaventa: lascia che osservi da una distanza a cui resta tranquillo.", "Associa il suono a qualcosa di bello: un premio o un gioco ogni volta che sente abbaiare in lontananza, a volume che tollera.", "Accorcia la distanza a piccoli passi, in giorni diversi, e fermati se lo vedi irrigidirsi.", "Tremori, ansimare o paura che peggiora meritano un educatore o un comportamentalista: costruisce un percorso su misura."] } },
  // GIOCO E STIMOLAZIONE
  { id: "gioco", kw: ["gioc", "annoi", "stimol", "energia", "piove", "in casa cosa", "arricchiment", "attivit"], cat: "comp", info: true, obiettivo: "gioco", qs: [
      ["Quanto tempo gioca con te ogni giorno?", [["Meno di 15 minuti", 0], ["Tra 15 e 30 minuti", 0], ["Più di 30 minuti", 0]]]],
    adv: { info: ["Giochi olfattivi: nascondi qualche crocchetta in una coperta arrotolata o in scatole di cartone. Stancano la mente più di una corsa.", "Sessioni brevi e ripetute, da 5-10 minuti, funzionano meglio di una lunga.", "Alterna i giochi: tenerne alcuni da parte e riproporli li rende di nuovo interessanti.", "Il percorso Reward ti propone ogni settimana attività di gioco adatte alla sua specie."] } },
  { id: "comportamento", kw: ["ansia", "abbai", "distrugg", "aggress", "separaz", "piange", "morde", "guinzaglio", "addestr", "educa"], cat: "comp", info: true, qs: [
      ["Quando succede?", [["Quando resta solo", 0], ["In passeggiata", 0], ["Con persone o animali", 0]]]],
    adv: { info: ["Lavora a piccoli passi: brevi uscite di casa, rientri tranquilli, senza saluti enfatici.", "Un gioco di attivazione mentale prima di uscire aiuta a scaricare la tensione.", "Premia i comportamenti calmi invece di sgridare quelli sbagliati.", "Se dura da settimane, un educatore cinofilo può costruire un percorso su misura."] } },
  { id: "alimentazione", kw: ["mangiare", "cibo", "crocch", "dieta", "razione", "alimentaz", "umido", "quanto deve"], cat: "nutri", info: true, qs: [
      ["Che tipo di alimentazione segue?", [["Solo secco", 0], ["Misto secco e umido", 0], ["Casalinga o fresca", 0]]]],
    adv: { info: ["La razione di partenza è quella in tabella sulla confezione, da adattare a età, attività e condizione corporea.", "Un cucciolo mangia di solito 3 volte al giorno fino ai 6 mesi, poi 2.", "Pesalo ogni 2 settimane: il libretto ti mostra l'andamento.", "Per una dieta su misura o un'alimentazione mista, una nutrizionista veterinaria può impostare il razionamento."] } },
];

export const GENERIC: Flow = { id: "generico", kw: [], cat: "vet", qs: [
    ["Da quanto tempo hai notato il problema?", [["Da oggi", 0], ["Da qualche giorno", 1], ["Da più di una settimana", 1]]],
    ["Mangia e beve normalmente?", [["Sì", 0], ["Meno del solito", 1], ["No", 3]]],
    ["È più abbattuto del solito?", [["No", 0], ["Un po'", 1], ["Molto", 3]]]],
  adv: { verde: ["Osserva per 24 ore appetito, energia, feci e urine.", "Annota ogni cambiamento: il triage può essere ripetuto.", "Se compaiono nuovi segni, riapri la chat."],
    giallo: ["Prenota una visita nei prossimi giorni.", "Annota i sintomi e quando compaiono.", "Evita farmaci per uso umano."],
    rosso: ["Contatta subito il veterinario.", "Tienilo tranquillo e al caldo.", "Porta con te il libretto."] } };

export const pickFlow = (text: string) => {
  const t = text.toLowerCase();
  return FLOWS.find((f) => f.kw.some((k) => t.includes(k)) && !(f.not ?? []).some((k) => t.includes(k))) ?? GENERIC;
};

export const levelOf = (score: number, f: Flow): Livello | null => {
  if (f.info) return null;
  if (f.id === "ingestione") return "rosso";
  return score >= 5 ? "rosso" : score >= 2 ? "giallo" : "verde";
};

export const adviceOf = (f: Flow, lv: Livello | null) => (lv ? f.adv[lv] : f.adv.info) ?? [];
