// AI GUIDA: chat di triage con esito verde/giallo/rosso — grafica libera per Lovable.
import { useEffect, useRef, useState } from "react";
import { PROFESSIONISTI, giorno } from "@/data/sample";
import { avatarOf } from "@/lib/avatars";
import { euro } from "@/lib/format";
import { useApp, type Msg } from "@/lib/store";
import { track } from "@/lib/tracking";
import { FLOWS, LV } from "@/lib/triage";
import { OBIETTIVI } from "@/lib/rewards";
import { Button, Chip, Chips, GradText, H2, Icon, LevelBadge, PetFigure } from "@/components/ui";

const PROVE = ["Si spaventa se sente abbaiare altri cani", "Come lo faccio giocare in casa?", "Ogni quanto va spazzolato?", "Quanto deve mangiare?", "Piange quando esco di casa", "Zoppica da ieri", "Ha vomitato due volte"];

function Result({ m, i }: { m: Extract<Msg, { who: "res" }>; i: number }) {
  const a = useApp();
  const lv = m.level;
  const cat = lv ? "vet" : m.cat;
  const pro = PROFESSIONISTI.find((x) => x.cat === cat && x.specie.includes(a.pet.specie)) ?? PROFESSIONISTI.find((x) => x.cat === cat) ?? PROFESSIONISTI[0];
  const flow = FLOWS.find((f) => f.info && f.cat === m.cat && f.adv.info?.[0] === m.advice[0]);
  const ob = flow?.obiettivo ? OBIETTIVI.find((o) => o.id === flow.obiettivo && o.specie.includes(a.pet.specie)) : undefined;
  const book = (mode: string) => a.go("prenota", { id: pro.id, mode, triage: 1, day: 0 });
  return (
    <div className="rounded-[18px] border border-line bg-[linear-gradient(180deg,#1d1a2c,#15131f)] p-3.5">
      <div className="flex items-center"><LevelBadge level={lv} /><span className="flex-1" /><span className="text-[11px] text-dim">Simulazione</span></div>
      <b className="mt-2 block font-display text-base font-semibold">{lv ? LV[lv].t : "Il consiglio dell'AI"}</b>
      {lv && <div className="text-[12.5px] text-mute">{LV[lv].s}</div>}
      <ul className="mt-2 list-disc pl-[18px] text-[12.5px]">{m.advice.map((x) => <li key={x} className="my-1">{x}</li>)}</ul>
      <div className="mt-3 space-y-2">
        {lv === "rosso" && <Button variant="danger" t="triage-pronto-soccorso" onClick={() => a.toast("Nella versione reale: pronto soccorso veterinari aperti vicino a te, con mappa e telefono.")}><Icon name="phone" /> Trova un pronto soccorso veterinario</Button>}
        {lv === "giallo" && (
          <>
            <p className="text-[12.5px] text-mute">Disponibile: {pro.nome}, {pro.disponibile.toLowerCase()}</p>
            <Button variant="grad" t="triage-videoconsulto" onClick={() => book("video")}><Icon name="video" /> Videoconsulto · {euro(pro.prezzi.video ?? pro.prezzi.studio)}</Button>
            <Button variant="ghost" t="triage-visita" onClick={() => book("studio")}><Icon name="calendar-days" /> Prenota una visita in studio</Button>
          </>
        )}
        {lv === "verde" && (
          <>
            <Button variant="ghost" t="triage-ricontrolla" onClick={() => { a.up((c) => ({ promemoria: [...c.promemoria, { id: "r" + Date.now(), icon: "bell", nome: `Ricontrollare ${a.pet.nome}`, quando: giorno(1) }] })); a.toast("Ti ricordiamo di ricontrollare domani"); }}><Icon name="bell" /> Ricordami di ricontrollare domani</Button>
            {pro.prezzi.chat && <Button variant="ghost" t="triage-chat" onClick={() => book("chat")}><Icon name="message-circle" /> Consulto in chat · {euro(pro.prezzi.chat)}</Button>}
          </>
        )}
        {!lv && <Button variant="grad" t="triage-esperto" onClick={() => a.go("professionista", { id: pro.id })}><Icon name="user-round" /> Parla con un esperto: {pro.nome}</Button>}
        {!lv && ob && <Button variant="ghost" t="triage-obiettivo" onClick={() => { if (a.rw.obiettivo !== ob.id && ob.specie.includes(a.pet.specie)) { a.rwObiettivo(ob.id, a.pet.specie); a.toast(`Nuovo obiettivo Reward: ${ob.nome}`); } a.tab("reward"); }}><Icon name="target" /> {a.rw.obiettivo === ob.id ? "Vai al tuo percorso Reward" : `Fanne un obiettivo: ${ob.nome.toLowerCase()}`}</Button>}
      </div>
      <Button small variant="ghost" className="mt-2 w-full" t="triage-salva" onClick={() => { a.saveTriage(i); if (!m.saved) a.toast("Esito salvato nel libretto"); }}>
        <Icon name={m.saved ? "check" : "file-text"} /> {m.saved ? "Salvato nel libretto" : "Salva nel libretto"}
      </Button>
    </div>
  );
}

export default function AIGuide() {
  const a = useApp();
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [a.s.chat.length, a.s.busy]);
  const last = a.s.chat[a.s.chat.length - 1];
  const send = (t: string) => { if (!t.trim() || a.s.busy) return; track("tap", "ai-invio"); a.userSays(t.trim()); setText(""); };

  return (
    <>
      <div className="flex items-start gap-2.5 rounded-xl2 border border-line bg-card p-3.5 text-[12.5px] text-mute">
        <Icon name="info" className="h-5 w-5 flex-none text-dim" />
        <span>Chiedi di salute, comportamento, alimentazione, gioco e cura. PetVerse orienta, non fa diagnosi: in emergenza contatta subito il tuo veterinario. In questa beta le risposte sono simulate; la versione definitiva userà una base di conoscenza veterinaria, nutrizionale e comportamentale specialistica.</span>
      </div>

      {!a.s.chat.length ? (
        <>
          <div className="mb-2.5 mt-5 text-center">
            <PetFigure av={avatarOf(a.pet)} size={130} className="mx-auto" />
            <h2 className="mb-0.5 mt-2.5 font-display text-xl font-semibold"><GradText>AI Guida</GradText></h2>
            <p className="text-[12.5px] text-mute">Il tuo assistente per la vita con {a.pet.nome}: non solo quando sta male.</p>
          </div>
          <H2>Prova a chiedere</H2>
          <Chips>{PROVE.map((q) => <Chip key={q} t={`ai-prova:${q}`} onClick={() => send(q)}>{q}</Chip>)}</Chips>
        </>
      ) : (
        <div className="mt-3 flex flex-col gap-2.5 pb-2">
          {a.s.chat.map((m, i) =>
            m.who === "u" ? <div key={i} className="max-w-[86%] self-end whitespace-pre-wrap rounded-2xl rounded-br-md bg-vio px-3 py-2.5 text-sm">{m.text}</div>
            : m.who === "a" ? (
              <div key={i} className="flex flex-col gap-2">
                <div className="max-w-[86%] self-start whitespace-pre-wrap rounded-2xl rounded-bl-md border border-line bg-card px-3 py-2.5 text-sm">{m.text}</div>
                {m === last && m.opts?.length && !a.s.busy ? <Chips>{m.opts.map((o) => <Chip key={o} t={`ai-risposta:${o}`} onClick={() => send(o)}>{o}</Chip>)}</Chips> : null}
              </div>
            )
            : <Result key={i} m={m} i={i} />,
          )}
          {a.s.busy && <div className="text-[13px] text-mute">PetVerse sta pensando…</div>}
          <Button small variant="ghost" className="mx-auto mt-3.5" t="ai-nuova" onClick={a.newChat}><Icon name="refresh-cw" /> Nuova domanda</Button>
        </div>
      )}
      <div ref={end} className="h-16" />

      <div className="pointer-events-none absolute inset-x-0 bottom-[80px] z-[3] h-24 bg-[linear-gradient(180deg,transparent,#0b0a12_55%)]" />
      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="absolute inset-x-2.5 bottom-[88px] z-[4] flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} disabled={a.s.busy} placeholder="Scrivi la tua domanda…" maxLength={300}
          className="min-h-12 flex-1 rounded-2xl border border-line bg-card px-3.5 text-base outline-none focus:border-vio2" />
        <button type="submit" aria-label="Invia" className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white"><Icon name="send" /></button>
      </form>
    </>
  );
}
