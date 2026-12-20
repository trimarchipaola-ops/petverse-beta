// SERVIZI: professionisti verificati ed eventi della community — grafica libera per Lovable.
import { CATEGORIE, EVENTI, PROFESSIONISTI } from "@/data/sample";
import { euro, km } from "@/lib/format";
import { useApp } from "@/lib/store";
import { Badge, Button, Card, Chip, Chips, Icon, Initials, Note, SampleNote, Seg } from "@/components/ui";

export default function Services() {
  const a = useApp();
  const seg = a.s.seg.serv ?? "pro";
  const list = PROFESSIONISTI.filter((p) => a.s.cat === "tutti" || p.cat === a.s.cat);
  return (
    <>
      <Seg value={seg} t="servizi-seg" onChange={(v) => a.setSeg("serv", v)} options={[["pro", "Professionisti"], ["eventi", "Eventi"]]} />
      {seg === "eventi" ? (
        <>
          <p className="mb-3 text-[12.5px] text-mute">Incontri per chi vive con un animale: un motivo per usare PetVerse anche quando il pet sta bene.</p>
          <div className="space-y-2.5">
            {EVENTI.map((e) => {
              const on = a.s.preiscritto.includes(e.id), d = new Date(e.data);
              return (
                <Card key={e.id}>
                  <div className="flex items-start gap-3">
                    <div className="w-[52px] flex-none rounded-xl bg-deep py-1.5 text-center"><b className="block font-display text-lg font-semibold">{d.getDate()}</b><span className="text-[11px] text-mute">{d.toLocaleDateString("it-IT", { month: "short" })}</span></div>
                    <div className="flex-1">
                      <b>{e.titolo}</b>
                      <div className="text-[12.5px] text-mute">{e.luogo} · {e.specie}</div>
                      <div className="mt-1.5">{e.piano === "Avanzato" ? <Badge>Riservato al piano Avanzato</Badge> : <Badge className="bg-[#0f2e1c] text-green-300">Gratuito</Badge>}</div>
                    </div>
                  </div>
                  <Button small variant={on ? "ghost" : "primary"} className="mt-2.5 w-full" t={`evento-preiscrizione:${e.id}`} onClick={() => a.togglePre(e.id)}>
                    {on ? <><Icon name="check" /> Preiscritto: ti avviseremo</> : "Preiscriviti"}
                  </Button>
                </Card>
              );
            })}
          </div>
          <Note>La preiscrizione non chiede dati personali: in questa beta registra solo l'interesse per l'evento.</Note>
        </>
      ) : (
        <>
          <Card className="flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="badge-check" className="h-5 w-5 flex-none text-vio2" />Professionisti verificati. I consigli dell'AI non sono sponsorizzati e PetVerse non guadagna sui prodotti consigliati.</Card>
          <Chips className="my-3">
            {([["tutti", "Tutti"], ...CATEGORIE.map((c) => [c.id, c.nome])] as [string, string][]).map(([id, l]) => <Chip key={id} on={a.s.cat === id} t={`categoria:${id}`} onClick={() => a.up({ cat: id })}>{l}</Chip>)}
          </Chips>
          <div className="space-y-2">
            {list.map((p) => (
              <button key={p.id} type="button" data-t={`professionista:${p.id}`} onClick={() => a.go("professionista", { id: p.id })} className="flex w-full items-center gap-3 rounded-2xl border border-line bg-card px-3.5 py-3 text-left">
                <Initials name={p.nome} size={48} />
                <span className="flex-1">
                  <b className="block text-sm">{p.nome}</b>
                  <span className="block text-[12.5px] text-mute">{p.ruolo}</span>
                  <span className="block text-[12.5px] text-[#d8c4ff]">{km(p.km)} · da {euro(Math.min(...(Object.values(p.prezzi) as number[])))}{p.unita ? `/${p.unita}` : ""} · {p.disponibile}</span>
                  {p.cat === "toel" && <span className="mt-1 inline-flex"><Badge>{a.premium ? "-20%" : "-10%"} con i Reward</Badge></span>}
                  {p.cat === "comp" && <span className="mt-1 inline-flex"><Badge>Prima lezione di prova gratuita</Badge></span>}
                  {a.premium && (p.prezzi.chat || p.prezzi.video) && p.cat !== "toel" && <span className="ml-1 mt-1 inline-flex"><Badge>-15% teleconsulti</Badge></span>}
                </span>
                <Icon name="chevron-right" className="h-5 w-5 text-dim" />
              </button>
            ))}
          </div>
          <SampleNote />
        </>
      )}
    </>
  );
}
