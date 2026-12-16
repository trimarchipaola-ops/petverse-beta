// PROFILO DEL PET: profilo, libretto, promemoria, social — grafica libera per Lovable.
import { EVENTI, LIBRETTO } from "@/data/sample";
import { avatarOf } from "@/lib/avatars";
import { dt, dtl, rid, tra } from "@/lib/format";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { LV } from "@/lib/triage";
import { Button, Card, Chip, Chips, H2, Icon, Item, LevelBadge, PetAvatar, PetFigure, Ring, Seg, WeightChart } from "@/components/ui";

export default function Pet() {
  const a = useApp();
  const p = a.pet;
  const seg = a.s.seg.pet ?? "profilo";
  const avanzato = (what: string) => { track("answer", "avanzato-interesse", { val: what }); a.toast("Funzione del piano Avanzato: ti abbiamo segnato come interessato."); };

  const addEsigenza = () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Aggiungi un'esigenza</b>
      <Chips className="mt-3">{["Dieta speciale", "Allenamento", "Terapia in corso", "Allergia", "Viaggi", "Altro"].map((x) => (
        <Chip key={x} t={`esigenza-nuova:${x}`} onClick={() => { a.up((c) => ({ esigenze: [...c.esigenze, { id: rid(), icon: "circle-plus", nome: x, det: "Aggiunta da te" }], sheet: null })); a.toast("Esigenza aggiunta"); }}>{x}</Chip>
      ))}</Chips>
    </div>,
  );
  const addPromemoria = () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Nuovo promemoria</b>
      <Chips className="mt-3">{([["Antiparassitario", 30], ["Bagno", 21], ["Taglio unghie", 30], ["Pesata", 14], ["Visita", 90]] as [string, number][]).map(([x, d]) => (
        <Chip key={x} t={`promemoria-nuovo:${x}`} onClick={() => { const q = new Date(); q.setDate(q.getDate() + d); a.up((c) => ({ promemoria: [...c.promemoria, { id: rid(), icon: "bell", nome: x, quando: q }], sheet: null })); a.toast(`Promemoria "${x}" aggiunto`); }}>{x}</Chip>
      ))}</Chips>
    </div>,
  );

  return (
    <>
      <Seg value={seg} t="pet-seg" onChange={(v) => a.setSeg("pet", v)} options={[["profilo", "Profilo"], ["libretto", "Libretto"], ["promemoria", "Promemoria"], ["social", "Social"]]} />

      {seg === "profilo" && (
        <>
          <div className="text-center">
            <PetFigure av={avatarOf(p)} size={180} className="mx-auto -mb-2" />
            <h2 className="mb-1 mt-2.5 font-display text-[22px] font-semibold">{p.nome}</h2>
            <Chips className="justify-center">{[p.razza, p.eta, `${p.peso} kg`, p.sesso].filter(Boolean).map((x) => <Chip key={x}>{x}</Chip>)}</Chips>
          </div>
          <H2>Le sue esigenze</H2>
          {a.s.esigenze.map((e) => (
            <Item key={e.id} icon={e.icon} title={e.nome} sub={e.det} t={`esigenza:${e.id}`} onClick={() => a.openSheet(
              <div>
                <b className="font-display text-lg font-semibold">{e.nome}</b>
                <p className="text-mute">{e.det}</p>
                <p className="text-[12.5px] text-mute">Le esigenze guidano promemoria e consigli dell'AI.</p>
                <Button variant="grad" t="esigenza-chiedi-ai" onClick={() => { a.closeSheet(); a.newChat(); a.tab("ai"); a.userSays(`Consigli su ${e.nome.toLowerCase()}`); }}><Icon name="sparkles" /> Chiedi all'AI</Button>
              </div>,
            )} />
          ))}
          <Button className="mt-3" t="esigenza-aggiungi" onClick={addEsigenza}><Icon name="plus" /> Aggiungi esigenza</Button>
          <Button variant="ghost" className="mt-2.5" t="pet-modifica" onClick={() => a.go("onboarding")}>Modifica il profilo</Button>
        </>
      )}

      {seg === "libretto" && (
        <>
          <Item icon="scan-line" title="Microchip" sub={p.microchip ?? "Da inserire"} />
          <H2>Vaccini</H2>
          {LIBRETTO.vaccini.map((v) => <Item key={v.nome} icon="syringe" title={v.nome} sub={`Fatto il ${dt(v.data)} · richiamo ${tra(v.richiamo)}`} />)}
          <H2>Antiparassitari</H2>
          {LIBRETTO.antiparassitari.map((v) => <Item key={v.nome} icon="shield-check" title={v.nome} sub={`Ultimo il ${dt(v.data)} · prossimo ${tra(v.prossimo)}`} />)}
          <H2>Visite</H2>
          {LIBRETTO.visite.map((v) => <Item key={v.nome} icon="stethoscope" title={v.nome} sub={`${dt(v.data)} · ${v.dove}`} />)}
          <H2>Andamento del peso</H2>
          <Card><WeightChart pts={LIBRETTO.peso} /></Card>
          <H2>Esiti del triage salvati</H2>
          {a.s.triageSalvati.length
            ? a.s.triageSalvati.map((t, i) => <Item key={i} icon="sparkles" title={t.level ? LV[t.level].t : "Consiglio dell'AI"} sub={dt(t.at)} right={<LevelBadge level={t.level} />} />)
            : <p className="text-[12.5px] text-mute">Nessun esito salvato. Dopo un triage puoi salvarlo qui con un tocco.</p>}
          <Button variant="ghost" className="mt-3" t="libretto-condividi" onClick={() => avanzato("condividi-libretto")}><Icon name="share-2" /> Condividi il libretto con il veterinario</Button>
        </>
      )}

      {seg === "promemoria" && (
        <>
          {[...a.s.promemoria].sort((x, y) => +x.quando - +y.quando).map((r) => (
            <Item key={r.id} icon={r.icon} title={r.nome} sub={`${tra(r.quando)} · ${dt(r.quando)}`} t={`promemoria-campanella:${r.id}`}
              onClick={() => a.up((c) => ({ promemoria: c.promemoria.map((x) => (x.id === r.id ? { ...x, off: !x.off } : x)) }))}
              right={<Icon name={r.off ? "bell-off" : "bell"} className={`h-5 w-5 ${r.off ? "text-dim" : ""}`} />} />
          ))}
          <Button className="mt-3" t="promemoria-aggiungi" onClick={addPromemoria}><Icon name="plus" /> Aggiungi promemoria</Button>
          <H2>Progressi</H2>
          <Card className="flex items-center gap-3"><Ring pct={75} size={84} /><div className="flex-1 text-[12.5px] text-mute">Obiettivo settimanale di attività raggiunto al 75%. Gli obiettivi si adattano a specie, razza ed età.</div></Card>
        </>
      )}

      {seg === "social" && (() => {
        const pre = EVENTI.filter((e) => a.s.preiscritto.includes(e.id));
        return (
          <>
            <Card className="flex items-center gap-3">
              <PetAvatar av={avatarOf(p)} size={60} />
              <div className="flex-1"><b>@{p.nome.toLowerCase().replace(/\s+/g, "")}.{p.razza.split(" ")[0].toLowerCase()}</b><div className="text-[12.5px] text-mute">Profilo social del pet · visibile solo nella community</div></div>
            </Card>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <Card><b className="block font-display text-[22px] font-semibold">{pre.length}</b><span className="text-[12.5px] text-mute">Eventi a cui partecipa</span></Card>
              <Card><b className="block font-display text-[22px] font-semibold">0</b><span className="text-[12.5px] text-mute">Amici a quattro zampe</span></Card>
            </div>
            <H2>Eventi in programma</H2>
            {pre.length ? pre.map((e) => <Item key={e.id} icon={e.icon} title={e.titolo} sub={`${dtl(e.data)} · ${e.luogo}`} />) : <p className="text-[12.5px] text-mute">Nessuna preiscrizione. Gli eventi sono in Servizi.</p>}
            <Button variant="ghost" className="mt-3" t="social-amici" onClick={() => avanzato("trova-amici")}><Icon name="users" /> Trova amici nella tua zona</Button>
          </>
        );
      })()}
    </>
  );
}
