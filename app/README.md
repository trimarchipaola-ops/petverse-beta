# PetVerse — beta (React + Vite + Tailwind, compatibile con Lovable)

Beta dimostrativa di PetVerse, ipotesi di startup: un'app basata sull'intelligenza artificiale per la cura degli animali da compagnia, che collega proprietari, professionisti e aziende. La specifica funzionale completa è in `PROMPT_CLAUDE_CODE.md`; le regole per chi modifica il codice sono in `AGENTS.md`; il lavoro grafico in Lovable è descritto in `GUIDA_LOVABLE.md`.

## Avvio

```
npm install
npm run dev      # sviluppo su http://localhost:8080
npm run build    # versione statica in dist/
```

Aggiungendo `#admin` all'indirizzo si apre il riepilogo delle interazioni registrate nel browser.

## Struttura

| Percorso | Contenuto |
| --- | --- |
| `src/App.tsx` | Registro delle schermate e registrazione dei tocchi (`data-t`) |
| `src/lib/store.tsx` | Stato, navigazione, chat di triage, azioni (`useApp()`) |
| `src/lib/triage.ts` | Percorsi di triage simulati: domande, punteggio, livello verde/giallo/rosso, consigli |
| `src/lib/tracking.ts` | Registrazione anonima delle interazioni e invio all'endpoint esterno (`sendBatch()`) |
| `src/lib/avatars.ts` | Modelli dell'avatar (cane, gatto, coniglio), mantelli, accessori, colore del mantello ricavato dalla foto |
| `src/lib/rewards.ts` | Programma Loyalty & Rewards: parametri di prova (`CONFIG`), attività, pesi, obiettivi, premi, challenge |
| `src/lib/sound.ts` | Suoni brevi dell'avatar, generati nel browser, con interruttore persistente |
| `src/components/Avatar.tsx` | Avatar interattivo: carezza, tocco, doppio tocco, gioco, riposo, accessori |
| `src/data/sample.ts` | Tutti i contenuti di esempio |
| `src/components/` | Componenti grafici di base, cornice, modalità dimostrativa |
| `src/screens/` | Schermate: ingresso, proprietario, professionista, azienda, comuni |

## Versione 0.5 — 20 dicembre 2026

Modifiche concordate nella call del 20/12/2026 tra Paola Trimarchi e Olimpia Cordeschi e nei documenti di Olimpia (01 Brand & Avatar Design Guidelines, 02 Loyalty & Rewards Programme, 03 Beta Implementation Brief). La versione precedente è conservata nel ramo Git `beta-v0.4-2026-12-16`.

**Proprietario**
- Apertura di circa un secondo con logo e mascotte; il profilo scelto viene ricordato. Il cambio profilo è sempre nel pulsante in alto a destra e il tasto Indietro del browser o del telefono torna alla schermata precedente, fino alla scelta del profilo.
- Menu in basso a sette voci: a sinistra la cura (Home, Pet, Servizi), al centro l'AI Guida, a destra l'ingaggio (Reward, Social) e Altro.
- Avatar facoltativo in stile Soft Cartoon 3D: dalla razza o da una foto (simulata: prende il colore del mantello), mantello, taglia, un accessorio alla volta. Reazioni per specie (carezza, scrollata, festa, gioco, curiosità, riposo), suoni brevi disattivabili, saluto al ritorno senza rimproveri. Grande nella Home, poi fisso in basso a destra; tenendolo premuto si apre l'editor.
- Percorso Reward: obiettivo personale, 7 attività a settimana (2 sostituibili), pesi 1/2/3, settimana valida con 10 crediti e una conferma di peso 3, traguardi a 4/12/24/36/52 settimane, pausa con un massimo di settimane, durata di 12 mesi, premi a scelta Free e Premium, sconti base, challenge e Best Pet Owners.
- Social interno gratuito: bacheca, pet vicini, amici a passeggio (solo con consenso, solo la zona), privacy.
- AI Guida meno sanitaria: paure e rumori, gioco, cura del mantello, con collegamento agli obiettivi Reward.
- Piani: social e Reward Free nel Gratuito; prova dell'Avanzato di 30 giorni; sconto del 15% sui teleconsulti nell'Avanzato.

**Professionista**: scelta della professione (veterinario con specializzazioni, toelettatore, educatore e comportamentalista, pensione e pet sitter) con dashboard, richieste e vetrina diverse; «Riprogramma» per proporre un'altra data; libretti condivisi per i veterinari.

**Azienda**: «Le tue campagne» mostra i risultati in tempo reale delle campagne definite nell'accordo (non è più una richiesta di campagna); Powered by con promozione in evidenza; nuova formula Campagne Rewards.

**Parametri di prova** (da validare): tutti in `CONFIG` di `src/lib/rewards.ts`.

**Avatar dalla foto (reale)**: la foto viene trasformata in avatar Soft Cartoon 3D dall'intelligenza artificiale di OpenAI tramite lo script `avatar_da_foto.gs` (Google Apps Script, che custodisce la chiave). Il telefono rimpicciolisce le foto, toglie i dati dello scatto e ne invia un collage; l'avatar torna con sfondo trasparente e resta salvato solo nel browser. Per attivarlo: installare lo script (istruzioni in testa al file) e incollare il suo URL in `config.json` alla voce `avatarEndpoint` (nel sito pubblicato si modifica direttamente il file `config.json` nella radice del repository, senza ricompilare). Con l'indirizzo vuoto l'app usa la simulazione: colore del mantello sul modello della specie. Lo script ha un limite giornaliero di avatar (`LIMITE_GIORNALIERO`) per contenere la spesa.

**Simulazioni e limiti**: foto in app e GPS del percorso Reward, QR, acquisti confermati, pagamenti e piani, chat e videochiamate sono simulati; le regole del percorso Reward funzionano davvero. Per orecchie e muso e per i modelli di razza servono nuovi asset. Premi, challenge e privacy (foto, GPS, QR, storie) vanno verificati con il legale prima del lancio.

## Registrazione delle interazioni

Ogni visita ha un codice casuale; si registrano schermate (con il tempo di permanenza), tocchi sugli elementi con `data-t` e risposte volontarie (test di prezzo, interessi, voti, commenti). Il testo scritto all'AI non viene salvato.

Per raccogliere i dati di tutti i visitatori serve un endpoint: in un file `.env` impostare `VITE_PV_ENDPOINT=https://script.google.com/macros/s/…/exec`, cioè l'URL della web app creata con `registrazione_google_sheets.gs` (istruzioni nel file). Senza endpoint i dati restano solo nel browser di chi usa l'app. Per usare un altro backend basta cambiare `sendBatch()` in `src/lib/tracking.ts`.

## Il triage

Nella beta le risposte sono simulate (`src/lib/triage.ts`). In produzione servirà un backend che chiama un modello AI con una base di conoscenza veterinaria e nutrizionale validata; le chiavi API non vanno mai nel frontend.

## Privacy e limiti

Nessun login, nessun dato personale, nessun pagamento reale, videochiamata simulata. Professionisti, prezzi, eventi, richieste e insight sono dati di esempio. Una riga nella schermata iniziale e la sezione «Info sulla beta» spiegano cosa viene registrato.

Icone: Lucide (licenza ISC). Immagini: dalla presentazione di PetVerse; avatar 3D dalle Brand & Avatar Design Guidelines di Olimpia Cordeschi (sfondi rimossi).
