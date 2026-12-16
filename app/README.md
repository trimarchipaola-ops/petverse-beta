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
| `src/lib/avatars.ts` | Avatar caricati in automatico da `src/assets/avatars/` per nome di razza o specie |
| `src/data/sample.ts` | Tutti i contenuti di esempio |
| `src/components/` | Componenti grafici di base, cornice, modalità dimostrativa |
| `src/screens/` | Schermate: ingresso, proprietario, professionista, azienda, comuni |

## Registrazione delle interazioni

Ogni visita ha un codice casuale; si registrano schermate (con il tempo di permanenza), tocchi sugli elementi con `data-t` e risposte volontarie (test di prezzo, interessi, voti, commenti). Il testo scritto all'AI non viene salvato.

Per raccogliere i dati di tutti i visitatori serve un endpoint: in un file `.env` impostare `VITE_PV_ENDPOINT=https://script.google.com/macros/s/…/exec`, cioè l'URL della web app creata con `registrazione_google_sheets.gs` (istruzioni nel file). Senza endpoint i dati restano solo nel browser di chi usa l'app. Per usare un altro backend basta cambiare `sendBatch()` in `src/lib/tracking.ts`.

## Il triage

Nella beta le risposte sono simulate (`src/lib/triage.ts`). In produzione servirà un backend che chiama un modello AI con una base di conoscenza veterinaria e nutrizionale validata; le chiavi API non vanno mai nel frontend.

## Privacy e limiti

Nessun login, nessun dato personale, nessun pagamento reale, videochiamata simulata. Professionisti, prezzi, eventi, richieste e insight sono dati di esempio. Una riga nella schermata iniziale e la sezione «Info sulla beta» spiegano cosa viene registrato.

Icone: Lucide (licenza ISC). Immagini: dalla presentazione di PetVerse.
