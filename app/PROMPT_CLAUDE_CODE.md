# Prompt per Claude Code — Beta dell'app PetVerse

Copia tutto il testo qui sotto in una chat di Claude Code aperta sul repository del progetto: il codice esiste già e va **migliorato**, non riscritto da zero.

---

## Ruolo e obiettivo

Sei lo sviluppatore della **beta dimostrativa di PetVerse**, un'ipotesi di startup italiana: un'app basata sull'intelligenza artificiale che accompagna il proprietario di un animale da compagnia in tutto il percorso di cura (salute, alimentazione, comportamento, servizi) e collega proprietari, professionisti e aziende del settore. Lo slogan è «Il layer intelligente del pet care» e il claim «From pet care to pet universe».

La beta serve a tre cose:

1. **presentare** il progetto al tutor del master e in sede di discussione (modalità dimostrativa);
2. **far provare** l'app a professionisti e aziende (i "partner") per capire cosa li interessa davvero;
3. **registrare in forma anonima ogni interazione** (clic, schermate visitate, tempo passato) come feedback involontario, da analizzare dopo.

Non è un prodotto in produzione: niente registrazione utenti, niente pagamenti reali, niente dati personali. Deve però **sembrare un'app vera e completa**, curata e coerente con il brand.

## Vincoli tecnici

- Progetto **React + Vite + TypeScript + Tailwind**, compatibile con Lovable (alias `@` verso `src/`). La struttura esiste già: leggi `AGENTS.md` e parti dal codice presente, senza ricominciare.
- Web app **mobile-first**, in italiano. Su desktop l'app si mostra dentro una cornice di smartphone centrata; su telefono occupa tutto lo schermo.
- Logica separata dalla grafica: `src/lib/` (stato, navigazione, triage, registrazione) e `src/data/` (contenuti) da una parte, `src/components/` e `src/screens/` dall'altra.
- Icone Lucide (`lucide-react`). Niente emoji come icone.
- Nessun dato personale: nome e dati del pet sono di fantasia o liberi, nessuna email, nessun telefono, nessun login.
- Nessuna schermata di consenso all'ingresso. Una sola riga discreta nella schermata iniziale e una voce in «Altro → Info sulla beta» spiegano che le interazioni sono registrate in forma anonima per migliorare l'app.

## Brand (dalla presentazione)

- **Tema scuro** come nella presentazione: fondo quasi nero (`#0B0A12`), card scure (`#17161F`, bordo `#2A2838`), testo bianco e grigio lavanda (`#A9A6C4`).
- **Colore primario viola** `#7C3AED`, secondario `#A855F7`, accento rosa `#DB2777` / `#FF3EA5`, coda corallo `#FB7185`. Il gradiente del brand va da viola a rosa a corallo e si usa con parsimonia: wordmark, pulsante principale, anelli di avanzamento, linea sotto il logo.
- **Wordmark**: «PETVERSE» in maiuscolo con spaziatura larga; «PET» bianco, «VERSE» col gradiente; sotto, «FROM PET CARE TO PET UNIVERSE» in piccolo con «CARE» e «UNIVERSE» colorati.
- **Mascotte**: la pila di cane, gatto e coniglio in stile 3D della copertina; per gli avatar dei pet si usano illustrazioni nello stesso stile (Shiba Inu "Tobia" come pet di esempio).
- I quattro pilastri: **Pet Avatar · AI Guidance · Smart Reminders · Trusted Services**.
- Font: Montserrat per wordmark e titoli, Plus Jakarta Sans per il testo.
- Avatar dei pet caricati in automatico da `src/assets/avatars/` per nome di razza o specie (vedi `src/lib/avatars.ts`).

## Struttura dell'app

All'avvio: schermata con mascotte e wordmark, scelta del profilo **«Sono un proprietario» / «Sono un professionista» / «Sono un'azienda»** e accesso alla **modalità dimostrativa**. Si può cambiare profilo in ogni momento da «Altro».

### 1. Lato proprietario

Menu fisso in basso: **Home · Pet · AI Guida (pulsante centrale in evidenza) · Servizi · Altro**.

- **Creazione del pet (onboarding)**: specie (cane, gatto, coniglio, altro: PetVerse non è solo per i cani), razza con miniature, nome, età, peso, abitudini. Avatar del pet in stile 3D. Si può saltare caricando il pet di esempio.
- **Home**: card del pet con avatar; campo «Come sta Tobia oggi?» che apre il triage; prossimi promemoria; anello dell'attività settimanale; suggerimenti personalizzati (alimentazione, ansia da separazione, addestramento di base); professionisti vicini; eventi della community.
- **Pet (profilo)**: dati anagrafici; «Le sue esigenze» (alimentazione, passeggiate, salute, igiene, comportamento) con dettaglio e possibilità di aggiungerne; **libretto sanitario digitale** (microchip, vaccini, antiparassitari, visite, andamento del peso con grafico); **promemoria e progressi**; **profilo social del pet** collegato agli eventi.
- **AI Guida (cuore del prodotto)**: chat di **triage**. Il proprietario descrive un sintomo o un dubbio; l'AI fa due o tre domande mirate e restituisce un **livello di urgenza a tre colori**:
  - verde: gestibile a casa, con consigli pratici;
  - giallo: visita consigliata entro 24-48 ore;
  - rosso: andare subito dal veterinario o al pronto soccorso.
  Dopo l'esito propone: prenotare una visita, un **teleconsulto a pagamento in chat o in videochiamata** con uno specialista, oppure salvare l'esito nel libretto. Risponde anche a domande non sanitarie (alimentazione, comportamento, routine). Avvertenza sempre visibile: PetVerse orienta, non fa diagnosi; in emergenza si va dal veterinario. Nella beta l'AI usa un modello generale (se disponibile) o risposte simulate; va dichiarato che la versione definitiva userà una base di conoscenza veterinaria e nutrizionale specialistica.
- **Servizi**: professionisti verificati per categoria (veterinari, nutrizionisti, comportamentalisti ed educatori, toelettatori, pet sitter, pensioni). Scheda con specializzazioni, distanza, disponibilità e **prezzi indicativi** (consulto in chat, videoconsulto, visita in studio). Flusso di prenotazione con scelta dello slot e conferma simulata; schermata di videochiamata simulata. Riga di fiducia: i consigli dell'AI non sono sponsorizzati e PetVerse non guadagna sui prodotti consigliati.
- **Eventi e community**: eventi per più specie (giornata di razza al centro cinofilo, yoga con il cane, incontro con il nutrizionista, laboratorio del collare personalizzato, incontro per proprietari di gatti), alcuni riservati al piano Avanzato; **preiscrizione** senza dati personali.
- **Altro**: piani **Gratuito e Avanzato** (il prezzo dell'Avanzato è in test: chiedere «quanto pagheresti al mese?» con opzioni chiuse e registrare la risposta); impostazioni dei promemoria; info sulla beta; feedback volontario (voto da 1 a 5 e commento facoltativo); cambio profilo; modalità dimostrativa.

### 2. Lato professionista

Menu in basso: **Dashboard · Richieste · Agenda · Profilo · Altro**.

- **Dashboard**: richieste in arrivo dal triage, già **anonimizzate e riassunte** (es. «Cane, 6 anni, zoppia da 2 giorni, urgenza gialla, a 3 km»); consulti della settimana; incassi stimati; andamento della domanda nella zona (dati aggregati di esempio).
- **Richieste**: elenco con esito del triage; accetta, proponi uno slot o un teleconsulto, rifiuta.
- **Agenda**: disponibilità settimanale, slot per teleconsulto, prezzi.
- **Profilo / vetrina**: specializzazioni, servizi e prezzi, badge «Verificato PetVerse».
- **Modello per i partner**: iscrizione gratuita, si paga solo per i **contatti qualificati** (fee per contatto) o una percentuale sui consulti. **Prova della fee**: domanda «quanto pagheresti per un contatto qualificato?» con opzioni chiuse; registrare la risposta.

### 3. Lato azienda

Menu in basso: **Dashboard · Insight · Powered by · Campagne · Altro**.

- **Insight (market intelligence)**: dati **aggregati e non sensibili** di esempio: bisogni più frequenti per specie, tendenze di alimentazione, stagionalità degli antiparassitari, distribuzione per area. Grafici semplici.
- **Powered by PetVerse**: dimostrazione della licenza dell'AI sul sito del produttore: configuratore (nome del brand, colore) e anteprima di una scheda prodotto con l'assistente «Powered by PetVerse» incorporato.
- **Campagne mirate**: creazione di una campagna informativa verso segmenti di proprietari (specie, età, bisogno), con stima del pubblico; regola visibile: le campagne non entrano mai nei consigli del triage.
- **Eventi**: sponsorizzazione di eventi della community.
- **Listino partner** con le formule a fasi (licenza «Powered by», report di market intelligence, campagne): prezzi «da definire» o di esempio, chiaramente marcati come tali.

### 4. Modalità dimostrativa

Pulsante sempre raggiungibile che apre il **percorso guidato** per la presentazione: profilo del pet → triage con esito giallo → prenotazione del teleconsulto → lato professionista che riceve la richiesta → lato azienda: insight e «Powered by». Dati di esempio precaricati. Le interazioni in modalità dimostrativa si registrano con il flag `demo: true`.

## Registrazione anonima delle interazioni

- Ogni sessione ha un identificativo casuale, senza alcun dato personale.
- Si registrano: profilo scelto, schermate visitate con il tempo di permanenza, ogni tocco su elementi marcati (`data-t="nome-azione"`), risposte ai test di prezzo, voti e commenti volontari, flag `demo`.
- Gli eventi si accumulano e si salvano a blocchi (ogni 15 eventi, a ogni cambio di schermata importante e quando la pagina va in background).
- Destinazione: salvataggio locale e invio a un endpoint esterno configurato con `VITE_PV_ENDPOINT` (per esempio la web app Google Apps Script in `registrazione_google_sheets.gs`, che scrive su un Foglio Google), tramite una sola funzione `sendBatch()` facile da sostituire con un altro backend.
- Una schermata riservata (`#admin`) riassume i dati: sessioni per profilo, schermate più visitate, azioni più toccate, risposte ai test di prezzo, voti; con copia in CSV.

## Qualità attesa

- Aspetto da app pubblicata, coerente con la presentazione; transizioni leggere; target touch da 44 px; leggibile su schermi da 360 px.
- Contenuti di esempio credibili e marcati una volta come «dati di esempio»; nessuna recensione o testimonianza inventata.
- Codice semplice e commentato in italiano, così che un altro sviluppatore possa riprenderlo.
