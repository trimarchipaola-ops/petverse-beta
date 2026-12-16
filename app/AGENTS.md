# Regole per chi modifica questo progetto (Lovable, Claude Code, sviluppatori)

PetVerse beta è una web app React + Vite + TypeScript + Tailwind. La **struttura e la logica sono già complete**: il lavoro da fare in Lovable riguarda **solo la grafica** (aspetto delle schermate, illustrazioni, avatar, animazioni).

## Cosa si può cambiare liberamente

- `src/components/ui.tsx`: componenti grafici di base (pulsanti, card, chip, badge, grafici).
- `src/components/Shell.tsx`: cornice del telefono, barra in alto, menu in basso, fogli, avvisi, videochiamata simulata.
- `src/screens/**`: impaginazione e stile di ogni schermata.
- `tailwind.config.ts`: colori, font, raggi del brand.
- `src/assets/avatars/` e `src/assets/brand/`: immagini.

## Cosa NON cambiare

- `src/lib/` (stato, navigazione, triage, registrazione delle interazioni) e `src/data/sample.ts` (contenuti), salvo richiesta esplicita.
- Gli attributi `data-t="…"` su pulsanti e link: servono alla registrazione anonima dei tocchi. Se un elemento viene ridisegnato, il suo `data-t` va mantenuto.
- Le chiamate alle azioni di `useApp()` (per esempio `a.go(...)`, `a.tab(...)`, `a.toast(...)`, `track(...)`): si può cambiare l'aspetto dell'elemento che le chiama, non cosa fanno.
- Il registro delle schermate in `src/App.tsx`.
- Non aggiungere login, raccolta di dati personali, pagamenti o chiamate a servizi esterni.

## Brand

Tema scuro, viola `#7C3AED` / `#A855F7`, rosa `#DB2777` / `#FF3EA5`, corallo `#FB7185`, gradiente `bg-brand` da viola a rosa a corallo usato con parsimonia. Wordmark «PETVERSE» con spaziatura larga, «VERSE» sfumato. Font Montserrat (titoli) e Plus Jakarta Sans (testo). Testi in italiano. Niente emoji come icone: si usano le icone Lucide.

## Avatar

Gli avatar si caricano in automatico da `src/assets/avatars/` in base al nome del file (`shiba-inu.png`, `maine-coon.png`, `gatto.png`…): vedi `src/lib/avatars.ts`. Per cambiarli basta sostituire o aggiungere file, senza toccare il codice.
