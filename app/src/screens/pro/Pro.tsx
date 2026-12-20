// LATO PROFESSIONISTA: dashboard, richieste, dettaglio richiesta, agenda, vetrina, altro — grafica libera per Lovable.
// Dashboard, richieste e vetrina cambiano con la professione (veterinario, toelettatore, educatore, pensione e pet sitter);
// l'agenda è comune a tutti. Il veterinario riceve le richieste filtrate dal triage, gli altri il riassunto dell'AI.
import { useState } from "react";
import { PROFESSIONISTI, PRO_TIPI, RICHIESTE, RICHIESTE_SERVIZI, type Richiesta, type RichiestaServizio } from "@/data/sample";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Badge, Bars, Button, Card, Chip, Chips, Field, H2, Icon, Initials, Item, LevelBadge, Note, SampleNote, Seg, inputCls } from "@/components/ui";
import { CommonMore } from "../common/Common";

function useFeeSheet() {
  const a = useApp();
  return () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Quanto è giusto pagare un contatto qualificato?</b>
      <p className="text-[12.5px] text-mute">Un proprietario che ha già descritto il bisogno all'AI e chiede un appuntamento con te.</p>
      <div className="mt-3 space-y-2">
        {["Non pagherei per i contatti", "2 € a contatto", "5 € a contatto", "10 € a contatto", "Meglio il 10% sul consulto", "Meglio un canone mensile"].map((v) => (
          <Button key={v} variant="ghost" t={`fee:${v}`} onClick={() => { track("answer", "prova-fee", { val: v }); a.closeSheet(); a.toast("Grazie, risposta registrata in forma anonima."); }}>{v}</Button>
        ))}
      </div>
    </div>,
  );
}

const specieIcon = (s: string) => (s === "Gatto" ? "cat" : s === "Coniglio" ? "rabbit" : "dog");
type Req = { vet: true; r: Richiesta } | { vet: false; r: RichiestaServizio };
function useRichieste(): Req[] {
  const a = useApp();
  return a.s.proTipo === "vet" ? RICHIESTE.map((r) => ({ vet: true as const, r })) : RICHIESTE_SERVIZI[a.s.proTipo].map((r) => ({ vet: false as const, r }));
}
function RequestItem({ q }: { q: Req }) {
  const a = useApp();
  const r = q.r;
  return (
    <Item icon={specieIcon(r.specie)} t={`richiesta:${r.id}`} onClick={() => a.go("richiesta", { id: r.id })}
      title={`${r.specie} · ${r.razza} · ${r.eta}`}
      sub={<>{q.vet ? q.r.motivo : `${q.r.servizio}: ${q.r.motivo.toLowerCase()}`}<span className="block text-[11px] text-dim">{String(r.km).replace(".", ",")} km · {r.ora} · {q.vet ? q.r.canale : q.r.quando}</span></>}
      right={q.vet ? <LevelBadge level={q.r.livello} /> : <Badge>Nuova</Badge>} />
  );
}

const KPI: Record<string, [string, string][]> = {
  vet: [["7", "Consulti questa settimana"], ["245 €", "Incassi stimati"], ["78%", "Richieste accettate"]],
  toel: [["9", "Appuntamenti questa settimana"], ["320 €", "Incassi stimati"], ["4,8", "Valutazione media"]],
  edu: [["6", "Lezioni questa settimana"], ["210 €", "Incassi stimati"], ["3", "Percorsi in corso"]],
  pens: [["5", "Prenotazioni questo mese"], ["480 €", "Incassi stimati"], ["2", "Ospiti in arrivo"]],
};
const ZONA: Record<string, [string, number][]> = {
  vet: [["Pelle e prurito", 34], ["Gastrointestinale", 22], ["Comportamento", 18], ["Ortopedia", 14], ["Controlli", 12]],
  toel: [["Bagno e spazzolatura", 41], ["Taglio completo", 27], ["Nodi e infeltriture", 18], ["Unghie", 14]],
  edu: [["Paure e rumori", 32], ["Guinzaglio", 28], ["Ansia da separazione", 24], ["Socializzazione", 16]],
  pens: [["Visite a domicilio", 44], ["Pensione", 31], ["Passeggiate", 25]],
};

export function ProDashboard() {
  const a = useApp();
  const fee = useFeeSheet();
  const tipo = PRO_TIPI.find((x) => x.id === a.s.proTipo)!;
  const req = useRichieste();
  const nuove = req.filter((q) => !a.s.accettate.includes(q.r.id));
  return (
    <>
      <p className="text-mute">{tipo.saluto}. Ecco cosa arriva da PetVerse oggi.</p>
      <div className="mb-3 mt-1.5 flex flex-wrap gap-1.5"><Badge><Icon name={tipo.icon} className="h-3.5 w-3.5" />{tipo.nome}</Badge>{a.s.proTipo === "vet" && a.s.vetSpec.map((x) => <Badge key={x}>{x}</Badge>)}</div>
      <div className="grid grid-cols-2 gap-2.5">{([[String(nuove.length), "Richieste nuove"], ...KPI[a.s.proTipo]] as [string, string][]).map(([v, l]) => <Card key={l}><b className="block font-display text-[22px] font-semibold">{v}</b><span className="text-[12.5px] text-mute">{l}</span></Card>)}</div>
      <H2 action="Tutte" t="pro-richieste-tutte" onAction={() => a.tab("richieste")}>{a.s.proTipo === "vet" ? "Nuove richieste dal triage" : "Nuove richieste"}</H2>
      {nuove.slice(0, 3).map((q) => <RequestItem key={q.r.id} q={q} />)}
      {a.s.proTipo === "vet" && (
        <>
          <H2>Libretti condivisi con te</H2>
          {[["Kenzo · Volpino di Pomerania", "Vaccini, peso, 1 esito del triage"], ["Milo · British Shorthair", "Visite e peso"]].map(([t, d]) => (
            <Item key={t} icon="file-text" title={t} sub={d} t="pro-libretto" onClick={() => a.openSheet(
              <div>
                <b className="font-display text-lg font-semibold">{t}</b>
                <p className="text-[12.5px] text-mute">Il proprietario ha condiviso il libretto. Tu vedi i dati che ha scelto di condividere e aggiungi le tue note, visibili solo a te.</p>
                <Card className="mt-3 space-y-1 text-[12.5px]"><div className="flex justify-between"><span className="text-mute">Ultimo vaccino</span><b>4 mesi fa</b></div><div className="flex justify-between"><span className="text-mute">Peso</span><b>stabile</b></div><div className="flex justify-between"><span className="text-mute">Triage salvati</span><b>giallo, zoppia</b></div></Card>
                <Field label="Le tue note (solo per te)"><textarea className={`${inputCls} min-h-[70px]`} placeholder="Es. controllo a 15 giorni" /></Field>
                <Button className="mt-3" t="pro-libretto-salva" onClick={() => { a.closeSheet(); a.toast("Nota salvata (simulazione)"); }}>Salva la nota</Button>
              </div>,
            )} />
          ))}
          <Note>Un unico strumento leggero: la parte del proprietario la vede solo il proprietario, la parte del veterinario solo il veterinario. Non è un gestionale.</Note>
        </>
      )}
      <H2>Cosa chiedono i proprietari nella tua zona</H2>
      <Card><Bars rows={ZONA[a.s.proTipo]} /><Note>Ultimi 30 giorni, entro 10 km. Dati aggregati.</Note></Card>
      <H2>Il tuo piano partner</H2>
      <Card>
        <b>Iscrizione e vetrina gratuite</b>
        <p className="my-1 text-[12.5px] text-mute">Stiamo valutando due formule: pagare solo i contatti qualificati, oppure un piano Avanzato con richieste già filtrate, teleconsulti, agenda, chat e video. Il prezzo è in definizione.</p>
        <Button variant="grad" t="pro-fee" onClick={fee}><Icon name="euro" /> Dicci qual è un prezzo giusto</Button>
      </Card>
      <SampleNote />
    </>
  );
}

export function ProRequests() {
  const a = useApp();
  const seg = a.s.seg.req ?? "nuove";
  const list = useRichieste().filter((q) => (seg === "nuove" ? !a.s.accettate.includes(q.r.id) : a.s.accettate.includes(q.r.id)));
  return (
    <>
      <Seg value={seg} t="richieste-seg" onChange={(v) => a.setSeg("req", v)} options={[["nuove", "Nuove"], ["accettate", "Accettate"]]} />
      {list.length ? list.map((q) => <RequestItem key={q.r.id} q={q} />) : <p className="text-[12.5px] text-mute">Nessuna richiesta in questo elenco.</p>}
      <Note>Le richieste arrivano anonime e riassunte dall'AI. I contatti del proprietario si vedono solo dopo l'accettazione.</Note>
    </>
  );
}

const ORARI = ["Oggi 18:30", "Domani 10:00", "Domani 17:30", "Lunedì 9:30", "Lunedì 15:00", "Martedì 12:00"];
export function ProRequestDetail() {
  const a = useApp();
  const fee = useFeeSheet();
  const all = useRichieste();
  const q = all.find((x) => x.r.id === a.s.params.id) ?? all[0];
  const r = q.r;
  const ok = a.s.accettate.includes(r.id);
  const [slot, setSlot] = useState<string>("");
  const riprogramma = () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Proponi un'altra data</b>
      <p className="text-[12.5px] text-mute">Il proprietario riceve la proposta e può accettarla o scegliere un altro professionista.</p>
      <Chips className="mt-3">{ORARI.slice(2).map((s) => <Chip key={s} t={`riprogramma:${s}`} onClick={() => { track("answer", "richiesta-riprogrammata", { val: `${r.id}:${s}` }); a.closeSheet(); a.back(); a.toast(`Nuova data proposta: ${s}`); }}>{s}</Chip>)}</Chips>
    </div>,
  );
  const decline = () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Perché non puoi prenderla?</b>
      <div className="mt-3 space-y-2">
        {["Fuori dalla mia specializzazione", "Troppo lontano", "Richiesta poco chiara"].map((x) => (
          <Button key={x} variant="ghost" t={`rifiuta:${x}`} onClick={() => { track("answer", "richiesta-rifiutata", { val: `${r.id}:${x}` }); a.closeSheet(); a.back(); a.toast("Grazie: la richiesta passa al prossimo professionista."); }}>{x}</Button>
        ))}
        <Button variant="ghost" t="rifiuta:disponibilita" onClick={riprogramma}>Nessuna disponibilità: proponi un'altra data</Button>
      </div>
    </div>,
  );
  return (
    <>
      <Card>
        <div className="flex items-center">{q.vet ? <LevelBadge level={q.r.livello} /> : <Badge>{q.r.servizio}</Badge>}<span className="flex-1" /><span className="text-[11px] text-dim">ricevuta alle {r.ora}</span></div>
        <b className="mt-2 block font-display text-[17px] font-semibold">{r.specie} · {r.razza} · {r.eta}</b>
        <p className="mt-1 text-[12.5px] text-mute">{r.motivo}</p>
        <Chips className="mt-2.5"><Badge>{String(r.km).replace(".", ",")} km</Badge><Badge>{q.vet ? q.r.canale : q.r.quando}</Badge></Chips>
      </Card>
      <H2>{q.vet ? "Riassunto del triage" : "Riassunto dell'AI"}</H2>
      <Card className="text-[12.5px]">{r.qa.map(([d, ans]) => <div key={d} className="my-1 flex justify-between gap-2"><span className="text-mute">{d}</span><b className="text-right">{ans}</b></div>)}</Card>
      <H2>Il proprietario</H2>
      <Card className="flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="lock" className="h-4 w-4" />{ok ? "Contatti disponibili nella chat della richiesta (simulazione)." : "Nome e contatti visibili dopo l'accettazione."}</Card>
      {ok ? (
        q.vet ? <Button variant="ghost" className="mt-3.5" t="pro-avvia-teleconsulto" onClick={() => a.up({ call: "ferri" })}><Icon name="video" /> Avvia il teleconsulto (simulazione)</Button>
          : <Button variant="ghost" className="mt-3.5" t="pro-apri-chat" onClick={() => a.toast("Chat con il proprietario (simulazione)")}><Icon name="message-circle" /> Scrivi al proprietario</Button>
      ) : (
        <>
          <H2>Proponi un orario</H2>
          <Chips>{ORARI.slice(0, 3).map((s) => <Chip key={s} on={slot === s} t={`proponi:${s}`} onClick={() => setSlot(s)}>{s}</Chip>)}</Chips>
          <Button variant="grad" className="mt-3.5" t="accetta" onClick={() => { a.up((c) => ({ accettate: [...c.accettate, r.id] })); track("answer", "richiesta-accettata", { val: `${r.id}/${slot}` }); a.toast("Richiesta accettata: il proprietario riceve la proposta."); }}><Icon name="check" /> Accetta la richiesta</Button>
          <Button variant="ghost" className="mt-2" t="riprogramma" onClick={riprogramma}><Icon name="calendar-clock" /> Riprogramma: proponi un'altra data</Button>
          <Button variant="ghost" className="mt-2" t="rifiuta" onClick={decline}>Non posso prenderla</Button>
        </>
      )}
      <Note>Costo del contatto qualificato: in definizione. <button type="button" data-t="pro-fee-link" className="text-vio2" onClick={fee}>Dicci il tuo prezzo giusto</button></Note>
    </>
  );
}

export function ProAgenda() {
  const a = useApp();
  const days = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab"], hours = ["9:30", "12:30", "15:00", "18:30"];
  const [slots, setSlots] = useState<string[]>(["Lun 18:30", "Mer 18:30", "Gio 12:30", "Sab 9:30"]);
  const [chat, setChat] = useState("15"), [video, setVideo] = useState("25");
  return (
    <>
      <p className="text-[12.5px] text-mute">Tocca gli orari in cui accetti teleconsulti e visite proposte da PetVerse.</p>
      <Card className="mt-2 overflow-x-auto">
        <table className="w-full text-xs">
          <thead><tr><td />{days.map((d) => <th key={d} className="p-1 font-semibold text-mute">{d}</th>)}</tr></thead>
          <tbody>{hours.map((h) => (
            <tr key={h}><td className="py-1 pr-1.5 text-mute">{h}</td>{days.map((d) => { const k = `${d} ${h}`, on = slots.includes(k); return (
              <td key={k} className="p-[3px]"><button type="button" data-t="agenda-slot" aria-label={k} onClick={() => setSlots((x) => (on ? x.filter((y) => y !== k) : [...x, k]))} className={`grid h-[34px] w-full place-items-center rounded-[9px] ${on ? "bg-vio" : "bg-[#24213a]"}`}>{on && <Icon name="check" className="h-4 w-4" />}</button></td>
            ); })}</tr>
          ))}</tbody>
        </table>
      </Card>
      <H2>Tariffe dei teleconsulti</H2>
      <div className="grid grid-cols-2 gap-2.5">
        <Field label="Chat (15 min)"><input className={inputCls} inputMode="numeric" value={chat} onChange={(e) => setChat(e.target.value)} /></Field>
        <Field label="Video (20 min)"><input className={inputCls} inputMode="numeric" value={video} onChange={(e) => setVideo(e.target.value)} /></Field>
      </div>
      <Button variant="grad" className="mt-3.5" t="agenda-salva" onClick={() => { track("answer", "tariffe", { val: `chat ${chat} / video ${video}` }); a.toast("Disponibilità salvata (simulazione)"); }}>Salva disponibilità</Button>
    </>
  );
}

const VETRINA: Record<string, { spec: string[]; serv: string[]; verifica: string }> = {
  vet: { spec: ["Medicina interna", "Dermatologia", "Oculistica", "Ortopedia", "Cardiologia", "Nutrizione clinica", "Comportamento", "Animali esotici"], serv: ["Consulto in chat", "Videoconsulto", "Visita in studio", "Visita a domicilio", "Reperibilità serale"], verifica: "Iscrizione all'albo e assicurazione professionale verificate dal team PetVerse prima della pubblicazione." },
  toel: { spec: ["Cani di taglia piccola", "Cani di taglia grande", "Gatti", "Mantelli lunghi", "Stripping", "Animali anziani"], serv: ["Bagno", "Taglio completo", "Taglio igienico", "Unghie e orecchie", "Ritiro e consegna a domicilio"], verifica: "Attività, assicurazione e recensioni verificate dal team PetVerse." },
  edu: { spec: ["Cuccioli", "Paure e rumori", "Guinzaglio", "Ansia da separazione", "Reattività", "Gatti"], serv: ["Lezione in presenza", "Lezione online", "Percorso di più incontri", "Lezione di prova gratuita"], verifica: "Certificazioni (ENCI o equivalenti) e assicurazione verificate dal team PetVerse." },
  pens: { spec: ["Cani", "Gatti", "Conigli e piccoli animali", "Animali anziani", "Terapie"], serv: ["Pensione", "Visite a domicilio", "Passeggiate", "Pet sitting notturno"], verifica: "Struttura, assicurazione e referenze verificate dal team PetVerse." },
};

export function ProShowcase() {
  const a = useApp();
  const tipo = PRO_TIPI.find((x) => x.id === a.s.proTipo)!;
  const p = PROFESSIONISTI.find((x) => x.nome === tipo.persona) ?? PROFESSIONISTI[0];
  const v = VETRINA[a.s.proTipo];
  const [spec, setSpec] = useState(a.s.proTipo === "vet" ? a.s.vetSpec : v.spec.slice(0, 2));
  const [serv, setServ] = useState(v.serv.slice(0, 3));
  const toggle = (arr: string[], set: (x: string[]) => void, x: string) => set(arr.includes(x) ? arr.filter((y) => y !== x) : [...arr, x]);
  return (
    <>
      <p className="text-[12.5px] text-mute">Così ti vedono i proprietari in PetVerse.</p>
      <Item leading={<Initials name={p.nome} size={48} />} title={p.nome} sub={<>{p.ruolo}<span className="block text-[#d8c4ff]">{String(p.km ?? "online").replace(".", ",")} km · {p.disponibile}</span></>} right={<Badge><Icon name="badge-check" className="h-3.5 w-3.5" /></Badge>} />
      <H2>{a.s.proTipo === "vet" ? "Specializzazioni" : "In cosa sei specializzato"}</H2>
      <Chips>{v.spec.map((c) => <Chip key={c} on={spec.includes(c)} t="vetrina-specializzazione" onClick={() => toggle(spec, setSpec, c)}>{c}</Chip>)}</Chips>
      <H2>Servizi offerti</H2>
      <Chips>{v.serv.map((c) => <Chip key={c} on={serv.includes(c)} t="vetrina-servizio" onClick={() => toggle(serv, setServ, c)}>{c}</Chip>)}</Chips>
      <H2>Vantaggi per i membri Reward</H2>
      <Card className="text-[12.5px] text-mute">Puoi offrire uno sconto ai proprietari che partecipano al programma Reward (per esempio il 10% o una prima lezione di prova). Ti porta clienti già attivi, senza costi di pubblicità.</Card>
      <H2>Verifica</H2>
      <Card className="flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="badge-check" className="h-5 w-5 flex-none text-vio2" />{v.verifica}</Card>
      <Button variant="grad" className="mt-3.5" t="vetrina-salva" onClick={() => { if (a.s.proTipo === "vet") a.setProTipo("vet", spec); a.toast("Vetrina salvata (simulazione)"); }}>Salva la vetrina</Button>
    </>
  );
}

export function ProMore() {
  const a = useApp();
  const fee = useFeeSheet();
  return (
    <>
      <Item icon="repeat" title="Cambia professione" sub={PRO_TIPI.find((x) => x.id === a.s.proTipo)?.nome} t="pro-altro:professione" onClick={() => a.go("pro-tipo", {}, false)} />
      <Item icon="euro" title="Il prezzo giusto per un contatto" sub="Prova della fee: dicci la tua" t="pro-altro:fee" onClick={fee} />
      <Item icon="trending-up" title="Come funziona per i partner" sub="Iscrizione gratuita, formule in valutazione" t="pro-altro:modello" onClick={() => a.go("modello")} />
      <CommonMore />
    </>
  );
}
