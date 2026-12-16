/* =====================================================================
   PetVerse beta — DATI DI ESEMPIO
   Tutti i contenuti qui sotto sono inventati per la dimostrazione:
   nomi, prezzi, distanze e numeri non si riferiscono a persone o
   aziende reali. Per cambiare un testo o un prezzo basta modificarlo qui.
   ===================================================================== */

window.PV_DATA = (function () {

  /* ---------- Specie e razze (onboarding) ---------- */
  const SPECIE = {
    cane: {
      nome: 'Cane', img: 'assets/sp_cane.jpg',
      razze: [
        { nome: 'Shiba Inu', img: 'assets/razza_shiba.jpg' },
        { nome: 'Bassotto', img: 'assets/razza_bassotto.jpg' },
        { nome: 'Barboncino', img: 'assets/razza_barboncino.jpg' },
        { nome: 'Husky', img: 'assets/razza_husky.jpg' },
        { nome: 'Meticcio', img: 'assets/cane_felice.webp' }
      ]
    },
    gatto: {
      nome: 'Gatto', img: 'assets/sp_gatto.jpg',
      razze: [
        { nome: 'Europeo', img: 'assets/gatto_felice.webp' },
        { nome: 'Maine Coon', img: 'assets/sp_gatto.jpg' },
        { nome: 'Persiano', img: 'assets/gatto_felice.webp' },
        { nome: 'Siamese', img: 'assets/sp_gatto.jpg' }
      ]
    },
    coniglio: {
      nome: 'Coniglio', img: 'assets/sp_coniglio.jpg',
      razze: [
        { nome: 'Ariete nano', img: 'assets/coniglio_felice.webp' },
        { nome: 'Nano olandese', img: 'assets/sp_coniglio.jpg' },
        { nome: 'Testa di leone', img: 'assets/coniglio_felice.webp' }
      ]
    },
    altro: {
      nome: 'Altro', img: 'assets/criceto_felice.webp',
      razze: [
        { nome: 'Criceto', img: 'assets/criceto_felice.webp' },
        { nome: 'Pappagallino', img: 'assets/uccellino_felice.webp' },
        { nome: 'Geco leopardino', img: 'assets/geco_felice.webp' }
      ]
    }
  };

  /* ---------- Pet di esempio: Tobia ---------- */
  const TOBIA = {
    nome: 'Tobia', specie: 'cane', razza: 'Shiba Inu', img: 'assets/razza_shiba.jpg',
    eta: 3, peso: 11.2, sesso: 'Maschio', abitudini: ['2 pasti al giorno', '3 passeggiate', 'Vive in appartamento', 'Socievole'],
    microchip: '380 260 000 123 456',
    esigenze: [
      { id: 'alim', icona: 'utensils', titolo: 'Alimentazione', breve: 'Crocchette · 2 volte al giorno', dettaglio: 'Crocchette per taglia media, circa 160 g al giorno divisi in due pasti (8:00 e 19:00). Acqua fresca sempre disponibile. Niente avanzi dalla tavola.' },
      { id: 'pass', icona: 'footprints', titolo: 'Passeggiate', breve: '3 volte al giorno · 30 min', dettaglio: 'Tre uscite al giorno, una più lunga nel weekend. Lo Shiba ama esplorare: meglio guinzaglio lungo in aree sicure.' },
      { id: 'salute', icona: 'heart-pulse', titolo: 'Salute', breve: 'Nessuna patologia nota', dettaglio: 'Vaccini in regola. Antiparassitario mensile da marzo a novembre. Controllo annuale a maggio.' },
      { id: 'igiene', icona: 'bath', titolo: 'Igiene', breve: 'Bagno ogni 4 settimane', dettaglio: 'Spazzolatura 2 volte a settimana, quotidiana durante la muta (primavera e autunno). Bagno ogni 4 settimane.' },
      { id: 'comp', icona: 'paw-print', titolo: 'Comportamento', breve: 'Giocoso, socievole', dettaglio: 'Indipendente ma affettuoso. Un po\' di ansia quando resta solo più di 4 ore: utili giochi di attivazione mentale.' }
    ],
    vaccini: [
      { nome: 'Polivalente (cimurro, parvovirosi, epatite)', data: '2026-05-14', scadenza: '2027-05-14' },
      { nome: 'Leptospirosi', data: '2026-05-14', scadenza: '2027-05-14' },
      { nome: 'Rabbia', data: '2025-06-02', scadenza: '2028-06-02' }
    ],
    antiparassitari: [
      { nome: 'Antipulci e zecche (compressa)', data: '2026-11-03' },
      { nome: 'Antiparassitario interno', data: '2026-09-10' }
    ],
    visite: [
      { data: '2026-05-14', motivo: 'Controllo annuale', note: 'Tutto nella norma, peso ideale.' },
      { data: '2026-02-20', motivo: 'Otite lieve orecchio destro', note: 'Risolta con pulizia e gocce.' }
    ],
    pesi: [ ['giu', 10.6], ['lug', 10.8], ['ago', 10.9], ['set', 11.0], ['ott', 11.1], ['nov', 11.2], ['dic', 11.2] ],
    // giorni da oggi per i promemoria (calcolati all'avvio)
    promemoria: [
      { id: 'r1', icona: 'shield-check', titolo: 'Antiparassitario', tra: 5, attivo: true },
      { id: 'r2', icona: 'syringe', titolo: 'Richiamo vaccino', tra: 149, attivo: true },
      { id: 'r3', icona: 'bath', titolo: 'Bagno', tra: 12, attivo: true },
      { id: 'r4', icona: 'scissors', titolo: 'Toelettatura', tra: 30, attivo: false }
    ],
    // minuti di attività per giorno (lun → dom), obiettivo settimanale 600
    attivita: [70, 85, 95, 50, 80, 45, 40],
    obiettivo: 600,
    social: { bio: 'Shiba curioso, ama le foglie secche e le passeggiate al parco.', amici: 12 }
  };

  /* ---------- Suggerimenti personalizzati (Home) ---------- */
  const SUGGERIMENTI = [
    { id: 'alim', icona: 'utensils', titolo: 'Alimentazione', testo: 'Quante crocchette dare a uno Shiba di 11 kg?', domanda: 'Quante crocchette dovrebbe mangiare al giorno Tobia, Shiba Inu di 3 anni e 11 kg?' },
    { id: 'ansia', icona: 'house', titolo: 'Ansia da separazione', testo: 'Come aiutarlo quando resta solo in casa', domanda: 'Tobia soffre un po\' quando resta solo in casa: cosa posso fare?' },
    { id: 'addestr', icona: 'graduation-cap', titolo: 'Addestramento di base', testo: 'Richiamo e condotta al guinzaglio', domanda: 'Come insegno a Tobia il richiamo e a non tirare al guinzaglio?' }
  ];

  /* ---------- Professionisti (Servizi) ---------- */
  const CATEGORIE = [
    { id: 'vet', nome: 'Veterinari', icona: 'stethoscope' },
    { id: 'nutri', nome: 'Nutrizionisti', icona: 'apple' },
    { id: 'comp', nome: 'Comportamentalisti ed educatori', icona: 'brain' },
    { id: 'toel', nome: 'Toelettatori', icona: 'scissors' },
    { id: 'sitter', nome: 'Pet sitter', icona: 'hand-heart' },
    { id: 'pens', nome: 'Pensioni', icona: 'hotel' }
  ];

  const PRO = [
    { id: 'p1', cat: 'vet', nome: 'Dott.ssa Elena Marchi', ruolo: 'Medico veterinario', img: 'assets/sp_cane.jpg', spec: ['Ortopedia', 'Medicina interna', 'Cani e gatti'], km: 2.8, disp: 'Oggi alle 17:30', prezzi: { chat: 25, video: 35, studio: 55 }, specie: ['cane', 'gatto'] },
    { id: 'p2', cat: 'vet', nome: 'Clinica Veterinaria San Rocco', ruolo: 'Struttura veterinaria · pronto soccorso h24', img: 'assets/mascotte.jpg', spec: ['Pronto soccorso', 'Diagnostica', 'Chirurgia'], km: 4.1, disp: 'Sempre aperta', prezzi: { chat: null, video: 40, studio: 70 }, specie: ['cane', 'gatto', 'coniglio', 'altro'] },
    { id: 'p3', cat: 'vet', nome: 'Dott. Marco Ricci', ruolo: 'Veterinario esotici', img: 'assets/sp_coniglio.jpg', spec: ['Conigli', 'Roditori', 'Rettili e uccelli'], km: 6.5, disp: 'Domani alle 10:00', prezzi: { chat: 25, video: 35, studio: 60 }, specie: ['coniglio', 'altro'] },
    { id: 'p4', cat: 'nutri', nome: 'Dott.ssa Sara Bellini', ruolo: 'Veterinaria nutrizionista', img: 'assets/pianeta_crocchetta.webp', spec: ['Diete casalinghe', 'Sovrappeso', 'Allergie alimentari'], km: 3.6, disp: 'Giovedì alle 15:00', prezzi: { chat: 20, video: 40, studio: 60 }, specie: ['cane', 'gatto'] },
    { id: 'p5', cat: 'comp', nome: 'Luca Ferrante', ruolo: 'Educatore cinofilo', img: 'assets/cane_felice.webp', spec: ['Ansia da separazione', 'Richiamo', 'Cuccioli'], km: 1.9, disp: 'Sabato alle 9:30', prezzi: { chat: 15, video: 30, studio: 45 }, specie: ['cane'] },
    { id: 'p6', cat: 'comp', nome: 'Dott.ssa Anna Conti', ruolo: 'Veterinaria comportamentalista', img: 'assets/gatto_felice.webp', spec: ['Gatti in casa', 'Aggressività', 'Paure e fobie'], km: 5.2, disp: 'Venerdì alle 18:00', prezzi: { chat: 25, video: 45, studio: 70 }, specie: ['cane', 'gatto'] },
    { id: 'p7', cat: 'toel', nome: 'Toelettatura Pelo Felice', ruolo: 'Toelettatura', img: 'assets/coniglio_felice.webp', spec: ['Bagno e asciugatura', 'Muta', 'Taglio unghie'], km: 1.2, disp: 'Domani alle 11:00', prezzi: { chat: null, video: null, studio: 35 }, specie: ['cane', 'gatto'] },
    { id: 'p8', cat: 'sitter', nome: 'Giorgia M.', ruolo: 'Pet sitter', img: 'assets/uccellino_felice.webp', spec: ['Passeggiate', 'Visite a domicilio', 'Gatti'], km: 0.8, disp: 'Da lunedì', prezzi: { chat: null, video: null, studio: 15 }, specie: ['cane', 'gatto', 'coniglio', 'altro'] },
    { id: 'p9', cat: 'pens', nome: 'Pensione Il Prato', ruolo: 'Pensione per cani e gatti', img: 'assets/cane_volo.webp', spec: ['Aree verdi', 'Box riscaldati', 'Gatti separati'], km: 9.4, disp: 'Posti liberi a gennaio', prezzi: { chat: null, video: null, studio: 28 }, specie: ['cane', 'gatto'] }
  ];

  /* ---------- Eventi della community ---------- */
  const EVENTI = [
    { id: 'e1', titolo: 'Giornata dello Shiba al centro cinofilo', specie: 'Cani', quando: 'Sab 10 gen · 10:00', dove: 'Centro cinofilo, 6 km', piano: 'Gratuito', icona: 'dog' },
    { id: 'e2', titolo: 'Yoga con il cane', specie: 'Cani', quando: 'Dom 18 gen · 11:00', dove: 'Parco cittadino, 3 km', piano: 'Avanzato', icona: 'flower-2' },
    { id: 'e3', titolo: 'Incontro con la nutrizionista: leggere le etichette', specie: 'Cani e gatti', quando: 'Mer 21 gen · 18:30', dove: 'Online', piano: 'Gratuito', icona: 'apple' },
    { id: 'e4', titolo: 'Laboratorio del collare personalizzato', specie: 'Cani e gatti', quando: 'Sab 31 gen · 15:00', dove: 'Spazio creativo, 4 km', piano: 'Avanzato', icona: 'palette' },
    { id: 'e5', titolo: 'Incontro per proprietari di gatti', specie: 'Gatti', quando: 'Gio 5 feb · 19:00', dove: 'Biblioteca di quartiere, 2 km', piano: 'Gratuito', icona: 'cat' }
  ];

  /* ---------- AI Guida: scenari simulati ----------
     Ogni opzione ha un livello: v (verde), g (giallo), r (rosso).
     L'esito finale è il livello più alto tra quelli scelti. */
  const ROSSO_SUBITO = ['convuls', 'avvelen', 'veleno', 'ingerit', 'ingoiat', 'cioccolat', 'investit', 'sangue', 'non respira', 'respira a fatica', 'svenut', 'pancia gonfia', 'addome gonfio', 'non urina', 'collass'];

  const SCENARI = [
    {
      id: 'zoppia', chiavi: ['zopp', 'zampa', 'cammina male', 'arto', 'non salta'], spec: 'vet',
      domande: [
        { q: 'Da quanto tempo zoppica?', o: [['Da oggi', 'v'], ['Da 1-3 giorni', 'g'], ['Da più di una settimana', 'g']] },
        { q: 'Appoggia la zampa a terra?', o: [['Sì, ma zoppica', 'g'], ['Poco', 'g'], ['Per niente', 'r']] },
        { q: 'Vedi gonfiore, ferite o sangue?', o: [['No', 'v'], ['Un po\' di gonfiore', 'g'], ['Ferita o sangue', 'r']] }
      ],
      esiti: {
        v: { titolo: 'Probabile affaticamento lieve', consigli: ['Riposo e passeggiate brevi al guinzaglio per 48 ore', 'Controlla polpastrelli e unghie (spine, piccoli tagli)', 'Se non migliora in 2 giorni, prenota una visita'] },
        g: { titolo: 'Visita consigliata entro 24-48 ore', consigli: ['Limita salti, scale e corse fino alla visita', 'Non dare farmaci per uso umano: alcuni sono tossici', 'Annota quando zoppica di più (al risveglio, dopo il gioco)'] },
        r: { titolo: 'Vai subito dal veterinario', consigli: ['Tieni il pet fermo e al caldo', 'Copri un\'eventuale ferita con una garza pulita', 'Chiama la clinica mentre sei in viaggio'] }
      }
    },
    {
      id: 'gastro', chiavi: ['vomit', 'diarre', 'feci', 'rigurgit', 'mal di pancia'], spec: 'vet',
      domande: [
        { q: 'Quante volte è successo nelle ultime 24 ore?', o: [['Una volta', 'v'], ['2-3 volte', 'g'], ['Più di 3 volte', 'r']] },
        { q: 'Beve e tiene giù l\'acqua?', o: [['Sì', 'v'], ['Beve poco', 'g'], ['Vomita anche l\'acqua', 'r']] },
        { q: 'Com\'è il suo umore?', o: [['Vivace come sempre', 'v'], ['Un po\' giù', 'g'], ['Molto abbattuto', 'r']] }
      ],
      esiti: {
        v: { titolo: 'Gestibile a casa, con attenzione', consigli: ['Digiuno leggero di qualche ora, poi pasti piccoli e frequenti', 'Acqua fresca sempre disponibile', 'Se si ripete o compare sangue, contatta il veterinario'] },
        g: { titolo: 'Visita consigliata entro 24-48 ore', consigli: ['Pasti piccoli e leggeri, solo cibo abituale', 'Controlla che beva e urini', 'Porta alla visita una foto delle feci o del vomito'] },
        r: { titolo: 'Vai subito dal veterinario', consigli: ['Il rischio di disidratazione è alto', 'Non dare cibo né farmaci', 'Chiama la clinica prima di partire'] }
      }
    },
    {
      id: 'pelle', chiavi: ['prurit', 'gratta', 'pelo', 'pelle', 'arross', 'lecca', 'orecch'], spec: 'vet',
      domande: [
        { q: 'Da quanto tempo si gratta?', o: [['Pochi giorni', 'v'], ['Più di una settimana', 'g'], ['Da mesi', 'g']] },
        { q: 'Vedi zone senza pelo, croste o arrossamenti?', o: [['No', 'v'], ['Qualche zona', 'g'], ['Ferite che sanguinano', 'g']] },
        { q: 'L\'antiparassitario è in regola?', o: [['Sì', 'v'], ['Non ricordo', 'g'], ['No', 'g']] }
      ],
      esiti: {
        v: { titolo: 'Gestibile a casa, con attenzione', consigli: ['Controlla pulci e zecche con un pettine fitto', 'Verifica la data dell\'ultimo antiparassitario nel libretto', 'Se il prurito continua oltre una settimana, prenota una visita'] },
        g: { titolo: 'Visita consigliata entro 24-48 ore', consigli: ['Evita bagni con prodotti nuovi fino alla visita', 'Impedisci che si lecchi o gratti le ferite', 'Annota cosa ha mangiato di diverso di recente'] },
        r: { titolo: 'Vai subito dal veterinario', consigli: ['Copri le ferite aperte', 'Chiama la clinica prima di partire'] }
      }
    },
    {
      id: 'appetito', chiavi: ['non mangia', 'inappetent', 'appetito', 'rifiuta il cibo', 'dimagr'], spec: 'vet',
      domande: [
        { q: 'Da quanto non mangia normalmente?', o: [['Salta un pasto', 'v'], ['Da 1-2 giorni', 'g'], ['Da più di 2 giorni', 'r']] },
        { q: 'Beve normalmente?', o: [['Sì', 'v'], ['Meno del solito', 'g'], ['Non beve', 'r']] },
        { q: 'Ci sono altri sintomi (vomito, febbre, apatia)?', o: [['No', 'v'], ['Uno', 'g'], ['Più di uno', 'r']] }
      ],
      esiti: {
        v: { titolo: 'Gestibile a casa, con attenzione', consigli: ['Offri il cibo abituale a orari regolari, senza forzarlo', 'Riduci snack e premietti', 'Se salta anche il pasto successivo, contatta il veterinario'] },
        g: { titolo: 'Visita consigliata entro 24-48 ore', consigli: ['Annota quanto mangia e beve', 'Non cambiare alimentazione prima della visita'] },
        r: { titolo: 'Vai subito dal veterinario', consigli: ['Nei conigli e nei gatti il digiuno è pericoloso già dopo poche ore', 'Chiama la clinica prima di partire'] }
      }
    },
    {
      id: 'respiro', chiavi: ['tosse', 'tossisc', 'respir', 'starnut', 'ansima'], spec: 'vet',
      domande: [
        { q: 'Quando tossisce o fa fatica?', o: [['Solo ogni tanto', 'v'], ['Spesso, anche a riposo', 'g'], ['Respira con la bocca aperta o le gengive sono bluastre', 'r']] },
        { q: 'Da quanto tempo?', o: [['Da oggi', 'v'], ['Da qualche giorno', 'g'], ['Da più di una settimana', 'g']] },
        { q: 'Ha frequentato altri cani di recente (pensione, area cani)?', o: [['No', 'v'], ['Sì', 'g'], ['Non so', 'v']] }
      ],
      esiti: {
        v: { titolo: 'Gestibile a casa, con attenzione', consigli: ['Usa la pettorina al posto del collare', 'Evita sforzi e ambienti con fumo o polvere', 'Se peggiora o compare febbre, prenota una visita'] },
        g: { titolo: 'Visita consigliata entro 24-48 ore', consigli: ['Riposo e niente sforzi', 'Tienilo lontano da altri animali fino alla visita'] },
        r: { titolo: 'Vai subito dal veterinario', consigli: ['La difficoltà respiratoria è un\'emergenza', 'Tienilo calmo e al fresco durante il viaggio'] }
      }
    },
    {
      id: 'comportamento', tipo: 'info', chiavi: ['solo in casa', 'ansia', 'abbaia', 'morde', 'graffia', 'distrugge', 'guinzaglio', 'richiamo', 'addestr', 'educa', 'paura', 'aggress'], spec: 'comp',
      domande: [
        { q: 'Quando succede di più?', o: [['Quando resta solo', 'v'], ['In passeggiata', 'v'], ['Con altri animali o persone', 'v']] },
        { q: 'Da quanto tempo?', o: [['Da poco', 'v'], ['Da qualche mese', 'v'], ['Da sempre', 'v']] }
      ],
      esiti: {
        v: { titolo: 'Consigli per il comportamento', consigli: ['Lavora con sessioni brevi (5 minuti) e premi subito il comportamento giusto', 'Per la solitudine: uscite progressive, gioco di attivazione prima di andare via, saluti brevi', 'Un educatore cinofilo o un veterinario comportamentalista può costruire un piano su misura'] }
      }
    },
    {
      id: 'alimentazione', tipo: 'info', chiavi: ['crocchett', 'mangiare', 'cibo', 'dieta', 'pasti', 'alimenta', 'sovrappeso', 'peso', 'umido'], spec: 'nutri',
      domande: [
        { q: 'Cosa mangia oggi?', o: [['Crocchette', 'v'], ['Umido', 'v'], ['Dieta casalinga', 'v']] },
        { q: 'Qual è il tuo obiettivo?', o: [['Mantenere il peso', 'v'], ['Farlo dimagrire', 'v'], ['Capire le quantità', 'v']] }
      ],
      esiti: {
        v: { titolo: 'Consigli per l\'alimentazione', consigli: ['Parti dalla dose in etichetta per il peso ideale e pesa la razione con la bilancia', 'Dividi la razione in 2 pasti; gli snack non superano il 10% delle calorie', 'Pesalo ogni mese: PetVerse aggiorna il grafico nel libretto', 'Un nutrizionista veterinario può costruire una dieta su misura'] }
      }
    }
  ];

  const SCENARIO_GENERICO = {
    id: 'generico', chiavi: [], spec: 'vet',
    domande: [
      { q: 'Da quando hai notato il problema?', o: [['Da oggi', 'v'], ['Da qualche giorno', 'g'], ['Da più di una settimana', 'g']] },
      { q: 'Mangia e beve normalmente?', o: [['Sì', 'v'], ['Meno del solito', 'g'], ['No', 'r']] },
      { q: 'Com\'è il suo umore?', o: [['Come sempre', 'v'], ['Un po\' giù', 'g'], ['Molto abbattuto', 'r']] }
    ],
    esiti: {
      v: { titolo: 'Gestibile a casa, con attenzione', consigli: ['Osservalo nelle prossime 24 ore', 'Annota eventuali cambiamenti nel libretto', 'Se compaiono altri sintomi, ripeti il triage o contatta il veterinario'] },
      g: { titolo: 'Visita consigliata entro 24-48 ore', consigli: ['Prenota una visita o un teleconsulto', 'Annota i sintomi e quando compaiono'] },
      r: { titolo: 'Vai subito dal veterinario', consigli: ['Chiama la clinica prima di partire', 'Tieni il pet calmo e al caldo'] }
    }
  };

  /* ---------- Lato professionista ---------- */
  const RICHIESTE = [
    { id: 'q1', specie: 'Cane', eta: 6, sintesi: 'zoppia posteriore da 2 giorni', livello: 'g', km: 3, quando: '12 min fa', tipo: 'Visita o teleconsulto' },
    { id: 'q2', specie: 'Gatto', eta: 11, sintesi: 'beve molto più del solito da una settimana', livello: 'g', km: 5, quando: '40 min fa', tipo: 'Visita in studio' },
    { id: 'q3', specie: 'Cane', eta: 1, sintesi: 'prurito alle orecchie, nessuna ferita', livello: 'v', km: 2, quando: '1 ora fa', tipo: 'Consulto in chat' },
    { id: 'q4', specie: 'Coniglio', eta: 4, sintesi: 'non mangia da ieri sera', livello: 'r', km: 7, quando: '1 ora fa', tipo: 'Urgente' },
    { id: 'q5', specie: 'Cane', eta: 9, sintesi: 'tosse secca dopo la passeggiata da 4 giorni', livello: 'g', km: 4, quando: '3 ore fa', tipo: 'Videoconsulto' }
  ];
  const CONSULTI_SETTIMANA = [['Lun', 4], ['Mar', 6], ['Mer', 5], ['Gio', 8], ['Ven', 7], ['Sab', 3], ['Dom', 1]];
  const DOMANDA_ZONA = [['Dermatologia', 31], ['Gastroenterico', 24], ['Ortopedia', 18], ['Comportamento', 15], ['Alimentazione', 12]];
  const FEE_OPZIONI = ['3 €', '5 €', '8 €', '12 €', 'Preferisco una % sui consulti', 'Non pagherei'];

  /* ---------- Lato azienda (market intelligence, dati aggregati di esempio) ---------- */
  const INSIGHT = {
    bisogniPerSpecie: [
      { specie: 'Cane', v: [['Salute', 38], ['Alimentazione', 27], ['Comportamento', 22], ['Servizi', 13]] },
      { specie: 'Gatto', v: [['Salute', 44], ['Alimentazione', 31], ['Comportamento', 15], ['Servizi', 10]] },
      { specie: 'Coniglio', v: [['Salute', 52], ['Alimentazione', 34], ['Comportamento', 6], ['Servizi', 8]] }
    ],
    alimentazione: [['Grain free', 18], ['Monoproteico', 14], ['Umido + secco', 9], ['Dieta casalinga', 6], ['Snack funzionali', 11]],
    antiparassitari: [['G', 12], ['F', 18], ['M', 46], ['A', 71], ['M', 88], ['G', 95], ['L', 90], ['A', 74], ['S', 62], ['O', 40], ['N', 24], ['D', 14]],
    aree: [['Nord-ovest', 34], ['Nord-est', 22], ['Centro', 24], ['Sud', 14], ['Isole', 6]]
  };

  const LISTINO = [
    { fase: 'Fase 1', nome: 'Report di market intelligence', desc: 'Report trimestrale su bisogni, tendenze e stagionalità, solo dati aggregati e anonimi.', prezzo: 'da definire' },
    { fase: 'Fase 2', nome: 'Licenza «Powered by PetVerse»', desc: 'L\'assistente AI di PetVerse incorporato sul sito del produttore.', prezzo: 'esempio: canone mensile + quota per conversazione' },
    { fase: 'Fase 3', nome: 'Campagne informative mirate', desc: 'Contenuti informativi verso segmenti di proprietari, separati dai consigli del triage.', prezzo: 'esempio: costo per mille visualizzazioni' },
    { fase: 'Fase 3', nome: 'Sponsorizzazione eventi', desc: 'Il marchio accanto agli eventi della community.', prezzo: 'da definire' }
  ];

  /* ---------- Piani e test di prezzo ---------- */
  const PIANI = {
    gratuito: ['Profilo del pet e libretto sanitario', 'AI Guida per il triage', 'Promemoria smart', 'Ricerca professionisti verificati', 'Eventi aperti a tutti'],
    avanzato: ['Tutto il piano Gratuito', 'Più pet nello stesso account', 'Storico completo e report per il veterinario', 'Sconti sui teleconsulti', 'Eventi riservati della community']
  };
  const PREZZO_OPZIONI = ['2,99 €', '4,99 €', '7,99 €', '9,99 €', 'Non pagherei'];

  return { SPECIE, TOBIA, SUGGERIMENTI, CATEGORIE, PRO, EVENTI, ROSSO_SUBITO, SCENARI, SCENARIO_GENERICO, RICHIESTE, CONSULTI_SETTIMANA, DOMANDA_ZONA, FEE_OPZIONI, INSIGHT, LISTINO, PIANI, PREZZO_OPZIONI };
})();
