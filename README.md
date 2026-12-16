# PetVerse — beta dimostrativa

Questa è l'unica versione di riferimento della beta.

- **Sito pubblicato** (GitHub Pages, ramo `main`, cartella principale): `index.html` e `assets/` sono la versione già compilata, pronta da aprire nel browser.
- **Codice sorgente**: cartella `app/`, progetto React + Vite + TypeScript + Tailwind, compatibile con Lovable. Istruzioni in `app/README.md`, regole per chi modifica in `app/AGENTS.md`, uso di Lovable e degli avatar in `app/GUIDA_LOVABLE.md`.

## Aggiornare il sito dopo una modifica al codice

```
cd app
npm install
npm run build
cp -r dist/. ..
```

poi commit e push: GitHub Pages pubblica la nuova versione in un paio di minuti.

Aggiungendo `#admin` all'indirizzo si apre il riepilogo delle interazioni registrate in quel browser.
