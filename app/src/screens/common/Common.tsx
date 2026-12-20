// SCHERMATE COMUNI: voci di "Altro", info sulla beta, commento, modello per i partner, eventi da sponsorizzare, riepilogo.
import { useState } from "react";
import { EVENTI } from "@/data/sample";
import { dtl } from "@/lib/format";
import { useApp } from "@/lib/store";
import { flush, localLog, track } from "@/lib/tracking";
import { Button, Card, Chip, Chips, Field, H2, Icon, Item, Note, inputCls } from "@/components/ui";
import { DemoSheet } from "@/components/DemoSheet";

export function CommonMore() {
  const a = useApp();
  return (
    <>
      <Item icon="message-square-heart" title="Lascia un commento" sub="Ci aiuta a migliorare la beta" t="altro:commento" onClick={() => a.go("commento")} />
      <Item icon="info" title="Info sulla beta" sub="Cosa registriamo e cosa no" t="altro:info" onClick={() => a.go("info")} />
      <Item icon="presentation" title="Modalità dimostrativa" sub="Percorso guidato per la presentazione" t="altro:demo" onClick={() => { if (!a.s.demo) a.startDemo(); a.openSheet(<DemoSheet />); }} />
      <Item icon="repeat" title="Cambia profilo" sub="Proprietario, professionista o azienda" t="altro:cambia-profilo" onClick={a.resetRole} />
    </>
  );
}

export function Info() {
  const blocks: [string, string][] = [
    ["Che cos'è questa beta", "Una versione dimostrativa di PetVerse, in fase di validazione con proprietari, professionisti e aziende. Professionisti, prezzi, eventi e numeri sono di esempio."],
    ["Cosa registriamo", "In forma anonima: le schermate che apri, quanto ci resti e i pulsanti che tocchi, più le risposte che scegli di dare (per esempio quanto pagheresti un servizio). Ogni visita ha un codice casuale che non è collegato a te."],
    ["Cosa non registriamo", "Nome, email, telefono, posizione. Il testo che scrivi all'AI non viene salvato: registriamo solo il tipo di domanda e il livello di urgenza. Le foto per l'avatar non vengono registrate né conservate."],
    ["L'intelligenza artificiale", "In questa beta le risposte dell'AI sono simulate. La versione definitiva userà una base di conoscenza veterinaria, nutrizionale e comportamentale specialistica. PetVerse orienta e non sostituisce il veterinario."],
    ["L'avatar dalla foto", "Se carichi una foto del tuo pet, l'intelligenza artificiale la trasforma nel suo avatar. La foto viene inviata al servizio solo per questo e non viene conservata; prima dell'invio togliamo i dati dello scatto, come la posizione. L'avatar resta salvato solo in questo browser."],
    ["Cosa è simulato", "Foto in app e GPS del percorso Reward, QR agli eventi, acquisti confermati dai partner, pagamenti e piani, chat e videochiamate. Le regole del percorso Reward invece funzionano davvero, con parametri di prova."],
    ["Le reazioni dell'avatar", "Sono un modo per giocare con il proprio animale: non rappresentano il suo stato di salute."],
  ];
  return <div className="space-y-2.5">{blocks.map(([t, d]) => <Card key={t}><b>{t}</b><p className="mt-1 text-[12.5px] text-mute">{d}</p></Card>)}</div>;
}

export function Feedback() {
  const a = useApp();
  const [voto, setVoto] = useState(0);
  const [chips, setChips] = useState<string[]>([]);
  const [txt, setTxt] = useState("");
  const send = () => {
    if (!voto && !txt.trim() && !chips.length) return a.toast("Scrivi qualcosa o dai un voto");
    track("answer", "feedback", { val: `voto ${voto || "-"} · ${chips.join(" | ")} · ${txt.trim().slice(0, 500)}` });
    flush(); a.back(); a.toast("Grazie per il commento!");
  };
  return (
    <>
      <p className="text-mute">Com'è stata la tua esperienza con la beta?</p>
      <div className="mt-2 flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" data-t={`voto:${n}`} aria-label={`${n} su 5`} onClick={() => setVoto(n)}
            className={`grid h-[52px] w-[52px] place-items-center rounded-xl border bg-card ${n <= voto ? "border-yellow-400 text-yellow-400" : "border-line"}`}><Icon name="star" /></button>
        ))}
      </div>
      <Field label="Cosa ti è piaciuto, cosa manca, cosa useresti davvero?">
        <Chips>{["L'avatar", "Il percorso Reward", "Il social", "L'AI Guida", "Il libretto", "I teleconsulti", "Gli eventi", "Manca qualcosa"].map((c) => (
          <Chip key={c} on={chips.includes(c)} t={`feedback-tema:${c}`} onClick={() => setChips((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]))}>{c}</Chip>
        ))}</Chips>
      </Field>
      <Field label="Commento facoltativo (non inserire dati personali)"><textarea className={`${inputCls} min-h-[90px]`} maxLength={500} value={txt} onChange={(e) => setTxt(e.target.value)} /></Field>
      <Button variant="grad" className="mt-3.5" t="feedback-invia" onClick={send}>Invia</Button>
    </>
  );
}

export function PartnerModel() {
  return (
    <div className="space-y-2.5">
      <Card><b>Per i professionisti</b><ul className="mt-1 list-disc pl-[18px] text-[12.5px] text-mute"><li>Iscrizione e vetrina gratuite, con dashboard diverse per veterinari, toelettatori, educatori, pensioni e pet sitter.</li><li>Ricevi richieste già filtrate dal triage o riassunte dall'AI, con profilo del pet e risposte; puoi accettarle o proporre un'altra data.</li><li>Formule in valutazione: pagare solo i contatti qualificati, oppure un piano Avanzato con teleconsulti, agenda, chat e video.</li><li>Per i veterinari: libretti condivisi dai proprietari, con note visibili solo a te.</li></ul></Card>
      <Card><b>Per le aziende</b><ul className="mt-1 list-disc pl-[18px] text-[12.5px] text-mute"><li>Licenza dell'AI sul proprio sito («Powered by PetVerse»), con prezzo per fasce.</li><li>Insight di mercato su dati aggregati e anonimi.</li><li>Campagne mirate definite nell'accordo, con risultati in tempo reale.</li><li>Campagne nel programma Rewards: challenge, premi, prove prodotto.</li><li>Sponsorizzazione di eventi della community.</li></ul></Card>
      <Note>Prezzi e formule in definizione: la beta serve anche a capire quali hanno valore per te.</Note>
    </div>
  );
}

export function Sponsor() {
  const a = useApp();
  return (
    <>
      <p className="mb-3 text-[12.5px] text-mute">Gli eventi della community portano i proprietari a usare PetVerse anche quando il pet sta bene.</p>
      {EVENTI.map((e) => (
        <Item key={e.id} icon={e.icon} title={e.titolo} sub={`${dtl(e.data)} · ${e.luogo}`}
          right={<Button small variant="ghost" t={`sponsorizza:${e.id}`} onClick={() => { track("answer", "interesse", { val: `sponsor-${e.id}` }); a.toast("Grazie, interesse registrato in forma anonima."); }}>Sponsorizza</Button>} />
      ))}
    </>
  );
}

// Riepilogo delle interazioni registrate in questo browser (con un endpoint esterno i dati completi sono nel foglio).
export function Admin() {
  const a = useApp();
  const evs = localLog();
  const count = (f: (e: (typeof evs)[number]) => string | false) => Object.entries(evs.reduce<Record<string, number>>((acc, e) => { const k = f(e); if (k) acc[k] = (acc[k] ?? 0) + 1; return acc; }, {})).sort((x, y) => y[1] - x[1]).slice(0, 15);
  const tempo: Record<string, number> = {};
  evs.filter((e) => e.ty === "view").forEach((e) => { tempo[e.n] = (tempo[e.n] ?? 0) + (e.ms ?? 0); });
  const csv = ["sid,ts,tipo,nome,ruolo,schermata,demo,ms,valore", ...evs.map((e) => [e.sid, e.ts, e.ty, e.n, e.r, e.v, e.d, e.ms ?? "", e.val ?? ""].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(","))].join("\n");
  const Table = ({ rows, time }: { rows: [string, number][]; time?: boolean }) => (
    <Card className="text-[12.5px]">{rows.length ? rows.map(([k, v]) => <div key={k} className="my-1 flex justify-between gap-2"><span className="text-mute">{k}</span><b>{v}{time ? ` · ${Math.round((tempo[k] ?? 0) / 1000)} s` : ""}</b></div>) : <span className="text-mute">Ancora nessun dato.</span>}</Card>
  );
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5">
        <Card><b className="block font-display text-[22px] font-semibold">{new Set(evs.map((e) => e.sid)).size}</b><span className="text-[12.5px] text-mute">Sessioni</span></Card>
        <Card><b className="block font-display text-[22px] font-semibold">{evs.length}</b><span className="text-[12.5px] text-mute">Eventi registrati</span></Card>
      </div>
      <H2>Profili scelti</H2><Table rows={count((e) => e.ty === "tap" && e.n.startsWith("role:") && e.n.slice(5))} />
      <H2>Schermate più viste (visite · tempo)</H2><Table rows={count((e) => e.ty === "view" && e.n)} time />
      <H2>Pulsanti più toccati</H2><Table rows={count((e) => e.ty === "tap" && `${e.r}:${e.n}`)} />
      <H2>Risposte, interessi e voti</H2><Table rows={count((e) => e.ty === "answer" && `${e.n}: ${e.val}`)} />
      <Button variant="grad" className="mt-3.5" t="admin-csv" onClick={async () => { try { await navigator.clipboard.writeText(csv); a.toast("CSV copiato"); } catch { a.toast("Copia non riuscita"); } }}><Icon name="copy" /> Copia tutto in CSV</Button>
      <Note>Questo riepilogo legge i dati salvati in questo browser. Con l'endpoint esterno attivo, i dati di tutti sono nel Foglio Google.</Note>
    </>
  );
}
