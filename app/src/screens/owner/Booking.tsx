// SCHEDA PROFESSIONISTA, PRENOTAZIONE E CONFERMA — grafica libera per Lovable.
import { PROFESSIONISTI, SPECIE, giorno, type Modo } from "@/data/sample";
import { dtl, euro, km } from "@/lib/format";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Badge, Button, Card, Chip, Chips, H2, Icon, Initials, Note } from "@/components/ui";

const MODI: [Modo, string, string, string][] = [
  ["chat", "Consulto in chat", "15 minuti, risposte scritte", "message-circle"],
  ["video", "Videoconsulto", "20 minuti in videochiamata", "video"],
  ["studio", "Visita in studio", "Prezzo di partenza", "calendar-days"],
];
const LABEL: Record<Modo, string> = { chat: "Consulto in chat", video: "Videoconsulto", studio: "Visita in studio" };

export function ProfessionalDetail() {
  const a = useApp();
  const p = PROFESSIONISTI.find((x) => x.id === a.s.params.id) ?? PROFESSIONISTI[0];
  return (
    <>
      <div className="text-center">
        <div className="flex justify-center"><Initials name={p.nome} size={84} /></div>
        <h2 className="mb-0.5 mt-2.5 font-display text-xl font-semibold">{p.nome}</h2>
        <p className="text-[12.5px] text-mute">{p.ruolo}</p>
        <Chips className="mt-2.5 justify-center">
          <Badge><Icon name="badge-check" className="h-3.5 w-3.5" /> Verificato PetVerse</Badge>
          <Badge>{km(p.km)}</Badge>
          <Badge>{p.specie.map((x) => SPECIE.find((s) => s.id === x)?.nome).join(", ")}</Badge>
        </Chips>
      </div>
      <H2>Prossima disponibilità</H2>
      <Card className="flex items-center gap-2.5"><Icon name="clock" />{p.disponibile}</Card>
      <H2>Servizi e prezzi indicativi</H2>
      <div className="space-y-2">
        {MODI.filter(([m]) => p.prezzi[m]).map(([m, l, d, ic]) => (
          <div key={m} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-3.5 py-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-deep text-vio2"><Icon name={ic} /></span>
            <span className="flex-1"><b className="block text-sm">{p.cat === "sitter" && m === "studio" ? "Servizio a domicilio" : l}</b><span className="text-[12.5px] text-mute">{p.unita && m === "studio" ? "Tariffa oraria" : d}</span></span>
            <Button small t={`prenota:${p.id}:${m}`} onClick={() => a.go("prenota", { id: p.id, mode: m, day: 0 })}>{euro(p.prezzi[m])}{p.unita && m === "studio" ? `/${p.unita}` : ""}</Button>
          </div>
        ))}
      </div>
      <Note>Prezzi di esempio. Il professionista riceve il profilo del pet e, se c'è, l'esito del triage: non deve ripetere le domande iniziali.</Note>
    </>
  );
}

export function Booking() {
  const a = useApp();
  const pr = a.s.params;
  const p = PROFESSIONISTI.find((x) => x.id === pr.id) ?? PROFESSIONISTI[0];
  const mode = (pr.mode as Modo) ?? "video";
  const sconto = a.premium && mode !== "studio" ? 0.15 : 0;
  const tot = Math.round((p.prezzi[mode] ?? 0) * (1 - sconto) * 100) / 100;
  const day = Number(pr.day ?? 0);
  const setP = (k: string, v: string | number) => a.up((c) => ({ params: { ...c.params, [k]: v } }));
  return (
    <>
      <Card className="flex items-center gap-3"><Initials name={p.nome} size={46} /><div className="flex-1"><b>{p.nome}</b><div className="text-[12.5px] text-mute">{LABEL[mode]} · {euro(p.prezzi[mode])}</div></div></Card>
      <H2>Scegli il giorno</H2>
      <Chips>{[1, 2, 3, 4, 5].map((n, i) => <Chip key={n} on={day === i} t={`prenota-giorno:${i}`} onClick={() => setP("day", i)}>{dtl(giorno(n))}</Chip>)}</Chips>
      <H2>Scegli l'orario</H2>
      <Chips>{["9:30", "11:00", "12:30", "15:00", "17:30", "18:30"].map((s) => <Chip key={s} on={pr.slot === s} t={`prenota-ora:${s}`} onClick={() => setP("slot", s)}>{s}</Chip>)}</Chips>
      <H2>Cosa riceve il professionista</H2>
      <Card className="space-y-2 text-[12.5px]">
        <div className="flex items-center gap-2"><Icon name="paw-print" className="h-4 w-4" />Profilo di {a.pet.nome}: {a.pet.razza}, {a.pet.eta}, {a.pet.peso} kg</div>
        {pr.triage ? <div className="flex items-center gap-2"><Icon name="sparkles" className="h-4 w-4" />Esito del triage con le risposte date all'AI</div> : null}
        <div className="flex items-center gap-2 text-mute"><Icon name="lock" className="h-4 w-4" />Nessun tuo dato di contatto finché non confermi</div>
      </Card>
      <Card className="mt-3.5 flex items-center"><span className="flex-1">Totale{sconto ? <span className="block text-[12px] text-mute">Sconto Avanzato del 15% sui teleconsulti</span> : null}</span>{sconto ? <s className="mr-2 text-mute">{euro(p.prezzi[mode])}</s> : null}<b className="font-display text-xl font-semibold">{String(tot).replace(".", ",")} €</b></Card>
      <Button variant="grad" className="mt-3.5" t="prenota-conferma" disabled={!pr.slot}
        onClick={() => { track("answer", "prenotazione", { val: `${p.id}/${mode}` }); a.go("prenotato", { ...pr }, false); }}>
        {pr.slot ? "Invia la richiesta" : "Scegli un orario"}
      </Button>
      <Note>Simulazione: nessun pagamento e nessun appuntamento reale.</Note>
    </>
  );
}

export function Booked() {
  const a = useApp();
  const pr = a.s.params;
  const p = PROFESSIONISTI.find((x) => x.id === pr.id) ?? PROFESSIONISTI[0];
  const mode = pr.mode as Modo;
  return (
    <>
      <div className="pt-8 text-center">
        <div className="mx-auto grid h-[84px] w-[84px] animate-pop place-items-center rounded-full bg-brand shadow-[0_14px_40px_-10px_#d946ef]"><Icon name="check" className="h-10 w-10" /></div>
        <h2 className="mb-1.5 mt-4 font-display text-[21px] font-semibold">Richiesta inviata</h2>
        <p className="text-mute">{p.nome} riceve la richiesta con il profilo di {a.pet.nome}{pr.triage ? " e l'esito del triage" : ""}.<br />{dtl(giorno(Number(pr.day ?? 0) + 1))} alle {pr.slot}.</p>
      </div>
      <div className="mt-5 space-y-2.5">
        {mode !== "studio" && <Button variant="grad" t="prova-chiamata" onClick={() => a.up({ call: p.id })}><Icon name={mode === "chat" ? "message-circle" : "video"} /> Prova {mode === "chat" ? "la chat" : "la videochiamata"} (simulazione)</Button>}
        <Button variant="ghost" t="torna-home" onClick={() => a.tab("home")}>Torna alla home</Button>
        <Button variant="ghost" t="vedi-lato-pro" onClick={() => { a.setRole("pro", "richieste"); a.go("richiesta", { id: "r1" }); }}><Icon name="repeat" /> Guarda cosa vede il professionista</Button>
      </div>
      <Note>In questa beta non avviene nessun pagamento.</Note>
    </>
  );
}
