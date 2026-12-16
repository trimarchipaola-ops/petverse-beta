// LATO PROFESSIONISTA: dashboard, richieste, dettaglio richiesta, agenda, vetrina, altro — grafica libera per Lovable.
import { useState } from "react";
import { PROFESSIONISTI, RICHIESTE, type Richiesta } from "@/data/sample";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Badge, Bars, Button, Card, Chip, Chips, Field, H2, Icon, Initials, Item, LevelBadge, Note, SampleNote, Seg, inputCls } from "@/components/ui";
import { CommonMore } from "../common/Common";

function useFeeSheet() {
  const a = useApp();
  return () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Quanto è giusto pagare un contatto qualificato?</b>
      <p className="text-[12.5px] text-mute">Un proprietario che ha già fatto il triage e chiede un appuntamento con te.</p>
      <div className="mt-3 space-y-2">
        {["Non pagherei per i contatti", "2 € a contatto", "5 € a contatto", "10 € a contatto", "Meglio il 10% sul consulto", "Meglio un canone mensile"].map((v) => (
          <Button key={v} variant="ghost" t={`fee:${v}`} onClick={() => { track("answer", "prova-fee", { val: v }); a.closeSheet(); a.toast("Grazie, risposta registrata in forma anonima."); }}>{v}</Button>
        ))}
      </div>
    </div>,
  );
}

const specieIcon = (s: string) => (s === "Gatto" ? "cat" : s === "Coniglio" ? "rabbit" : "dog");
function RequestItem({ r }: { r: Richiesta }) {
  const a = useApp();
  return (
    <Item icon={specieIcon(r.specie)} t={`richiesta:${r.id}`} onClick={() => a.go("richiesta", { id: r.id })}
      title={`${r.specie} · ${r.razza} · ${r.eta}`}
      sub={<>{r.motivo}<span className="block text-[11px] text-dim">{String(r.km).replace(".", ",")} km · {r.ora} · {r.canale}</span></>}
      right={<LevelBadge level={r.livello} />} />
  );
}

export function ProDashboard() {
  const a = useApp();
  const fee = useFeeSheet();
  const nuove = RICHIESTE.filter((r) => !a.s.accettate.includes(r.id));
  const kpi: [string, string][] = [[String(nuove.length), "Richieste nuove"], ["7", "Consulti questa settimana"], ["245 €", "Incassi stimati"], ["78%", "Richieste accettate"]];
  return (
    <>
      <p className="mb-3 text-mute">Buongiorno, Dr.ssa Ferri. Ecco cosa arriva da PetVerse oggi.</p>
      <div className="grid grid-cols-2 gap-2.5">{kpi.map(([v, l]) => <Card key={l}><b className="block font-display text-[22px] font-semibold">{v}</b><span className="text-[12.5px] text-mute">{l}</span></Card>)}</div>
      <H2 action="Tutte" t="pro-richieste-tutte" onAction={() => a.tab("richieste")}>Nuove richieste dal triage</H2>
      {nuove.slice(0, 3).map((r) => <RequestItem key={r.id} r={r} />)}
      <H2>Cosa chiedono i proprietari nella tua zona</H2>
      <Card><Bars rows={[["Pelle e prurito", 34], ["Gastrointestinale", 22], ["Comportamento", 18], ["Ortopedia", 14], ["Controlli", 12]]} /><Note>Ultimi 30 giorni, entro 10 km. Dati aggregati.</Note></Card>
      <H2>Il tuo piano partner</H2>
      <Card>
        <b>Iscrizione gratuita</b>
        <p className="my-1 text-[12.5px] text-mute">Paghi solo i contatti qualificati: proprietari che hanno fatto il triage e chiedono un appuntamento. Il prezzo è in definizione.</p>
        <Button variant="grad" t="pro-fee" onClick={fee}><Icon name="euro" /> Dicci qual è un prezzo giusto</Button>
      </Card>
      <SampleNote />
    </>
  );
}

export function ProRequests() {
  const a = useApp();
  const seg = a.s.seg.req ?? "nuove";
  const list = RICHIESTE.filter((r) => (seg === "nuove" ? !a.s.accettate.includes(r.id) : a.s.accettate.includes(r.id)));
  return (
    <>
      <Seg value={seg} t="richieste-seg" onChange={(v) => a.setSeg("req", v)} options={[["nuove", "Nuove"], ["accettate", "Accettate"]]} />
      {list.length ? list.map((r) => <RequestItem key={r.id} r={r} />) : <p className="text-[12.5px] text-mute">Nessuna richiesta in questo elenco.</p>}
      <Note>Le richieste arrivano anonime e riassunte dall'AI. I contatti del proprietario si vedono solo dopo l'accettazione.</Note>
    </>
  );
}

export function ProRequestDetail() {
  const a = useApp();
  const fee = useFeeSheet();
  const r = RICHIESTE.find((x) => x.id === a.s.params.id) ?? RICHIESTE[0];
  const ok = a.s.accettate.includes(r.id);
  const [slot, setSlot] = useState<string>("");
  const decline = () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Perché non puoi prenderla?</b>
      <div className="mt-3 space-y-2">
        {["Fuori dalla mia specializzazione", "Troppo lontano", "Nessuna disponibilità", "Richiesta poco chiara"].map((x) => (
          <Button key={x} variant="ghost" t={`rifiuta:${x}`} onClick={() => { track("answer", "richiesta-rifiutata", { val: `${r.id}:${x}` }); a.closeSheet(); a.back(); a.toast("Grazie: la richiesta passa al prossimo professionista."); }}>{x}</Button>
        ))}
      </div>
    </div>,
  );
  return (
    <>
      <Card>
        <div className="flex items-center"><LevelBadge level={r.livello} /><span className="flex-1" /><span className="text-[11px] text-dim">ricevuta alle {r.ora}</span></div>
        <b className="mt-2 block font-display text-[17px] font-semibold">{r.specie} · {r.razza} · {r.eta}</b>
        <p className="mt-1 text-[12.5px] text-mute">{r.motivo}</p>
        <Chips className="mt-2.5"><Badge>{String(r.km).replace(".", ",")} km</Badge><Badge>{r.canale}</Badge></Chips>
      </Card>
      <H2>Riassunto del triage</H2>
      <Card className="text-[12.5px]">{r.qa.map(([q, ans]) => <div key={q} className="my-1 flex justify-between gap-2"><span className="text-mute">{q}</span><b>{ans}</b></div>)}</Card>
      <H2>Il proprietario</H2>
      <Card className="flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="lock" className="h-4 w-4" />{ok ? "Contatti disponibili nella chat della richiesta (simulazione)." : "Nome e contatti visibili dopo l'accettazione."}</Card>
      {ok ? (
        <Button variant="ghost" className="mt-3.5" t="pro-avvia-teleconsulto" onClick={() => a.up({ call: "ferri" })}><Icon name="video" /> Avvia il teleconsulto (simulazione)</Button>
      ) : (
        <>
          <H2>Proponi un orario</H2>
          <Chips>{["Oggi 18:30", "Domani 10:00", "Domani 17:30"].map((s) => <Chip key={s} on={slot === s} t={`proponi:${s}`} onClick={() => setSlot(s)}>{s}</Chip>)}</Chips>
          <Button variant="grad" className="mt-3.5" t="accetta" onClick={() => { a.up((c) => ({ accettate: [...c.accettate, r.id] })); track("answer", "richiesta-accettata", { val: `${r.id}/${slot}` }); a.toast("Richiesta accettata: il proprietario riceve la proposta."); }}><Icon name="check" /> Accetta la richiesta</Button>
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

export function ProShowcase() {
  const a = useApp();
  const p = PROFESSIONISTI[0];
  const [spec, setSpec] = useState(["Medicina interna", "Dermatologia"]);
  const [serv, setServ] = useState(["Consulto in chat", "Videoconsulto", "Visita in studio"]);
  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  return (
    <>
      <p className="text-[12.5px] text-mute">Così ti vedono i proprietari in PetVerse.</p>
      <Item leading={<Initials name={p.nome} size={48} />} title={p.nome} sub={<>{p.ruolo}<span className="block text-[#d8c4ff]">2,1 km · da 15 € · {p.disponibile}</span></>} right={<Badge><Icon name="badge-check" className="h-3.5 w-3.5" /></Badge>} />
      <H2>Specializzazioni</H2>
      <Chips>{["Medicina interna", "Dermatologia", "Nutrizione clinica", "Comportamento", "Animali esotici", "Geriatria"].map((c) => <Chip key={c} on={spec.includes(c)} t="vetrina-specializzazione" onClick={() => toggle(spec, setSpec, c)}>{c}</Chip>)}</Chips>
      <H2>Servizi offerti</H2>
      <Chips>{["Consulto in chat", "Videoconsulto", "Visita in studio", "Visita a domicilio", "Reperibilità serale"].map((c) => <Chip key={c} on={serv.includes(c)} t="vetrina-servizio" onClick={() => toggle(serv, setServ, c)}>{c}</Chip>)}</Chips>
      <H2>Verifica</H2>
      <Card className="flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="badge-check" className="h-5 w-5 text-vio2" />Iscrizione all'albo e assicurazione professionale verificate dal team PetVerse prima della pubblicazione.</Card>
      <Button variant="grad" className="mt-3.5" t="vetrina-salva" onClick={() => a.toast("Vetrina salvata (simulazione)")}>Salva la vetrina</Button>
    </>
  );
}

export function ProMore() {
  const a = useApp();
  const fee = useFeeSheet();
  return (
    <>
      <Item icon="euro" title="Il prezzo giusto per un contatto" sub="Prova della fee: dicci la tua" t="pro-altro:fee" onClick={fee} />
      <Item icon="trending-up" title="Come funziona per i partner" sub="Iscrizione gratuita, paghi i contatti qualificati" t="pro-altro:modello" onClick={() => a.go("modello")} />
      <CommonMore />
    </>
  );
}
