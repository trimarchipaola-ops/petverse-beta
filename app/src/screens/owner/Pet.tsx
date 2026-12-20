// PROFILO DEL PET: profilo con avatar, libretto, promemoria — grafica libera per Lovable.
// Il social è ora una voce del menu in basso (Social.tsx).
import { LIBRETTO } from "@/data/sample";
import { baseOf } from "@/lib/avatars";
import { dt, rid, tra } from "@/lib/format";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { LV } from "@/lib/triage";
import { AvatarStage } from "@/components/Avatar";
import { Badge, Button, Card, Chip, Chips, H2, Icon, Item, LevelBadge, PetFigure, Seg, WeightChart } from "@/components/ui";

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
      <Seg value={seg} t="pet-seg" onChange={(v) => a.setSeg("pet", v)} options={[["profilo", "Profilo"], ["libretto", "Libretto"], ["promemoria", "Promemoria"]]} />

      {seg === "profilo" && (
        <>
          <div className="text-center">
            {p.avatar
              ? <div className="flex justify-center"><AvatarStage pet={p} size={200} controls t="avatar-pet" onLongPress={() => a.go("avatar")} /></div>
              : <PetFigure av={baseOf(p)} size={170} className="mx-auto -mb-2" />}
            <h2 className="mb-1 mt-2.5 font-display text-[22px] font-semibold">{p.nome}</h2>
            <Chips className="justify-center">{[p.razza, p.eta, p.peso !== "-" ? `${p.peso} kg` : "", p.sesso].filter(Boolean).map((x) => <Chip key={x}>{x}</Chip>)}</Chips>
            <Button small variant={p.avatar ? "ghost" : "grad"} className="mx-auto mt-3" t="pet-avatar" onClick={() => a.go("avatar")}><Icon name="wand" /> {p.avatar ? "Modifica l'avatar" : "Crea il suo avatar"}</Button>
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
          <Button variant="ghost" className="mt-2.5" t="pet-altro-animale" onClick={() => (a.premium ? a.toast("Nella versione reale aggiungi qui il secondo animale, con il suo profilo e il suo avatar.") : avanzato("piu-animali"))}>
            <Icon name="plus" /> Aggiungi un altro animale {!a.premium && <Badge>Avanzato</Badge>}
          </Button>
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
          <Button variant="ghost" className="mt-3" t="libretto-condividi" onClick={() => (a.premium ? a.openSheet(
            <div>
              <b className="font-display text-lg font-semibold">Libretto condiviso</b>
              <p className="text-[12.5px] text-mute">Il veterinario vede vaccini, visite, peso ed esiti del triage che scegli di condividere, e può aggiungere le sue note. Tu vedi la tua parte, lui la sua.</p>
              <Card className="mt-3 flex items-center gap-3"><Icon name="qr-code" className="h-10 w-10" /><div className="flex-1 text-[12.5px]"><b>Mostra il codice in ambulatorio</b><div className="text-mute">Valido 24 ore · simulazione</div></div></Card>
              <Button variant="grad" className="mt-3" t="libretto-condiviso" onClick={() => { track("answer", "libretto-condiviso", { val: "si" }); a.closeSheet(); a.toast("Libretto condiviso con la Dr.ssa Ferri (simulazione)"); }}>Condividi con la Dr.ssa Ferri</Button>
            </div>,
          ) : avanzato("condividi-libretto"))}><Icon name="share-2" /> Condividi il libretto con il veterinario {!a.premium && <Badge>Avanzato</Badge>}</Button>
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
          <Item icon="trophy" title="Obiettivi e attività della settimana" sub="Sono nel percorso Reward, su misura per specie, razza ed età" t="promemoria-reward" onClick={() => a.tab("reward")} />
        </>
      )}

    </>
  );
}
