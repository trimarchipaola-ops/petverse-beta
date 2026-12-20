# PetVerse — beta dimostrativa

Questa è l'unica versione di riferimento della beta. **Versione 0.5 del 20 dicembre 2026**: avatar interattivo, percorso Reward, social, dashboard per professione e risultati delle campagne (dettagli in `app/README.md`). La versione precedente è conservata nel ramo `beta-v0.4-2026-12-16`.

- **Sito pubblicato** (GitHub Pages, ramo `main`, cartella principale): `index.html` e `assets/` sono la versione già compilata, pronta da aprire nel browser.
- **Codice sorgente**: cartella `app/`, progetto React + Vite + TypeScript + Tailwind, compatibile con Lovable. Istruzioni in `app/README.md`, regole per chi modifica in `app/AGENTS.md`, uso di Lovable e degli avatar in `app/GUIDA_LOVABLE.md`.

## Avatar dalla foto

La foto del pet viene trasformata in avatar dall'intelligenza artificiale tramite lo script `app/avatar_da_foto.gs` (Google Apps Script): le istruzioni di installazione sono in testa al file. Una volta installato lo script, basta incollare il suo URL (finisce con `/exec`) nel file `config.json` di questa cartella, alla voce `avatarEndpoint`: si può fare direttamente da GitHub con la matita «Edit», senza ricompilare. Con la voce vuota l'app usa la simulazione.

## Aggiornare il sito dopo una modifica al codice

```
cd app
npm install
npm run build
cp -r dist/. ..
```

poi commit e push: GitHub Pages pubblica la nuova versione in un paio di minuti.

Aggiungendo `#admin` all'indirizzo si apre il riepilogo delle interazioni registrate in quel browser.
