# PetVerse — beta dimostrativa

Web app statica, mobile-first, in italiano. Nessun build step.

- `index.html`: struttura e stile (colori e font del brand in cima al CSS)
- `data.js`: tutti i **dati di esempio** (pet Tobia, professionisti, eventi, scenari del triage, insight, listino, opzioni dei test di prezzo)
- `app.js`: logica, commentata per sezioni (navigazione, schermate, AI Guida, demo, registrazione anonima)
- `assets/`: mascotte e avatar in stile 3D

## Profili
All'avvio si sceglie: proprietario, professionista, azienda, oppure la **modalità dimostrativa**
(percorso guidato: profilo del pet → triage giallo → teleconsulto → richiesta al professionista → insight → Powered by).
Il profilo si cambia da **Altro → Cambia profilo**.

## AI Guida
- Dentro l'artifact di Claude usa un modello generale (capacità `sample`), se disponibile.
- Altrimenti, in demo, o con **Info sulla beta → Usa sempre risposte simulate**, usa gli scenari di `data.js`.
- Le parole di emergenza (`ROSSO_SUBITO` in `data.js`) danno sempre esito rosso, anche con il modello.

## Registrazione anonima
- Ogni sessione ha un id casuale; si registrano profilo, schermate e tempo, tocchi su elementi con `data-t`, test di prezzo, voti, flag `demo`.
- Salvataggio a blocchi (ogni 15 eventi, al cambio di tab o profilo, quando la pagina va in background).
- Destinazioni, tutte in `sendBatch()` in `app.js`:
  1. copia locale nel browser;
  2. `CONFIG.ENDPOINT` (es. un Google Apps Script) se compilato — funziona su GitHub Pages, non nell'artifact;
  3. database dell'artifact di Claude, collezione `interazioni`, un documento per sessione, leggibile solo dalla proprietaria.
- Riepilogo e copia CSV: aggiungi `#admin` all'indirizzo.

## Pubblicare su GitHub Pages
Carica il contenuto della cartella in un repository e attiva Pages sul ramo `main`.
