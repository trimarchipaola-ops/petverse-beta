# Come usare Lovable sulla beta di PetVerse spendendo pochissimi crediti

La struttura dell'app è completa e funzionante. In Lovable si lavora **solo sulla grafica**: schermate, avatar, illustrazioni, dettagli visivi.

## 1. Collegare Lovable al codice (una volta sola)

Lovable non importa codice esistente: crea lui un repository su GitHub e da quel momento sincronizza nei due sensi.

1. In Lovable apri il progetto (quello esistente o uno nuovo, anche vuoto).
2. Vai in **Impostazioni → GitHub → Collega** e autorizza l'app di Lovable sul tuo account GitHub. Lovable crea un repository nuovo.
3. Comunica il nome del repository: il codice della beta viene caricato lì e compare nel progetto Lovable in pochi istanti.
4. Da quel momento ogni modifica fatta in Lovable finisce su GitHub, e ogni file caricato su GitHub finisce in Lovable.

## 2. Gli avatar senza spendere crediti

Gli avatar non richiedono Lovable. L'app legge in automatico le immagini nella cartella `src/assets/avatars/` del repository e le abbina per nome. Per cambiarli:

1. Genera le immagini con un qualsiasi generatore (per esempio ChatGPT), usando il prompt qui sotto e allegando come riferimento la mascotte (`src/assets/brand/mascotte.webp`).
2. Salva ogni immagine con il nome esatto della tabella: in PNG o WEBP con sfondo trasparente se è la figura intera dell'animale (viene mostrata su un alone viola), in JPG se è un ritratto quadrato (viene ritagliato nel cerchio).
3. Su GitHub, nella cartella `src/assets/avatars/`, usa **Add file → Upload files** e carica le immagini. Lovable le riceve da solo.

**Prompt per il generatore di immagini** (cambia solo l'animale tra parentesi quadre):

> Avatar 3D in stile film d'animazione di un [cucciolo di Shiba Inu], busto frontale e centrato, grandi occhi espressivi, espressione dolce e simpatica, pelo morbido e dettagliato. Luce da studio morbida con luce di contorno viola (#A855F7) e rosa (#FF3EA5). Sfondo trasparente. Immagine quadrata 1024×1024, nessun testo, nessun collare con scritte. Stesso stile della mascotte allegata (cane, gatto e coniglio impilati, toni lilla e rosa), stessa illuminazione per tutta la serie.

| File | Animale |
| --- | --- |
| `cane` | cane generico, usato se la razza non ha un'immagine (oggi: il cucciolo viola del questionario) |
| `gatto`, `coniglio` | gatto e coniglio generici (oggi: quelli del questionario) |
| `altro` | altri animali (oggi: il criceto) |
| `shiba-inu` | Tobia, il pet di esempio (oggi: il ritratto della presentazione, in JPG) |
| `criceto`, `uccello`, `rettile` | già presenti (criceto, uccellino e geco del questionario) |
| `bassotto.png`, `barboncino.png`, `husky.png`, `meticcio.png` | razze di cane nell'elenco |
| `europeo.png`, `persiano.png`, `maine-coon.png`, `siamese.png` | razze di gatto |
| `ariete-nano.png`, `testa-di-leone.png` | razze di coniglio |
| `furetto`, `cavia` | altri animali |

Le razze senza un file usano l'avatar generico della specie. Le piccole foto nella scelta della razza stanno in `src/assets/razze/`, con gli stessi nomi.

## 3. I crediti di Lovable

- Il piano gratuito dà 5 crediti al giorno, ma solo fino a 30 al mese: di fatto i primi sei giorni del mese. Conviene concentrare il lavoro grafico in quei giorni.
- Le modifiche di solo testo fatte cliccando direttamente nell'anteprima sono gratuite, fino a 100 al giorno: usale per ritocchi di parole e titoli.
- Una richiesta precisa che tocca una sola area costa meno di una richiesta vaga. Ogni prompt qui sotto è pensato per un messaggio solo.
- Prima di ogni prompt costoso puoi chiedere a Lovable in modalità chat «cosa cambieresti?»: la modalità chat non modifica il codice.

## 4. Prompt per Lovable (uno per messaggio, in quest'ordine)

Ogni prompt inizia con la stessa frase di sicurezza, che evita che Lovable rifaccia la logica e consumi crediti.

**Prompt 1 · Stile generale**
> Lavora solo sulla grafica, seguendo AGENTS.md: non modificare src/lib, src/data, src/App.tsx, gli attributi data-t e le azioni dei pulsanti. Rifinisci lo stile dei componenti in src/components/ui.tsx e src/components/Shell.tsx per un look da app premium, coerente con la presentazione di PetVerse: tema scuro, card con leggera profondità, gradiente viola-rosa solo su pulsante principale e menu centrale, micro-animazioni morbide al tocco e al cambio schermata, icone più leggere. Non cambiare colori del brand né testi.

**Prompt 2 · Schermata iniziale e creazione del pet**
> Lavora solo sulla grafica, seguendo AGENTS.md. Ridisegna src/screens/Splash.tsx e src/screens/Onboarding.tsx: la mascotte grande con un bagliore viola dietro, il wordmark PETVERSE con il claim, i tre profili come card eleganti; nella creazione del pet le specie come grandi avatar selezionabili con un anello sfumato sul selezionato, la scelta della razza come griglia di avatar invece che come chip. Mantieni testi, data-t e azioni.

**Prompt 3 · Home, profilo del pet e AI Guida**
> Lavora solo sulla grafica, seguendo AGENTS.md. Ridisegna src/screens/owner/Home.tsx, Pet.tsx e AIGuide.tsx prendendo come riferimento le schermate della presentazione (avatar circolare grande con alone viola, elenco delle esigenze con icone in riquadri, promemoria con campanella, anello dell'attività settimanale, chat dell'AI con bolle e card dell'esito colorata per livello). Mantieni testi, data-t e azioni.

**Prompt 4 · Servizi, prenotazione e videochiamata**
> Lavora solo sulla grafica, seguendo AGENTS.md. Ridisegna src/screens/owner/Services.tsx, Booking.tsx e la videochiamata in src/components/Shell.tsx: schede dei professionisti con foto segnaposto illustrata al posto delle iniziali, eventi come card con immagine, conferma della prenotazione con un'animazione di successo. Mantieni testi, data-t e azioni.

**Prompt 5 · Lato professionisti e aziende**
> Lavora solo sulla grafica, seguendo AGENTS.md. Ridisegna src/screens/pro/Pro.tsx e src/screens/biz/Biz.tsx come dashboard professionali e pulite: indicatori grandi, grafici a barre più curati, richieste del triage come card con il livello di urgenza ben visibile, anteprima «Powered by» realistica. Mantieni testi, data-t e azioni.

Dopo ogni prompt controlla l'anteprima: se qualcosa si è rotto, il pulsante **Try to fix** di Lovable è gratuito.
