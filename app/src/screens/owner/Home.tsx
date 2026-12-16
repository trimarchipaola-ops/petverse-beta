// HOME DEL PROPRIETARIO — grafica libera per Lovable.
import { ATTIVITA, EVENTI, PROFESSIONISTI, SUGGERIMENTI } from "@/data/sample";
import { avatarOf } from "@/lib/avatars";
import { dt, dtl, euro, km, tra } from "@/lib/format";
import { useApp } from "@/lib/store";
import { Button, Card, H2, Icon, Item, PetFigure, Ring, SampleNote } from "@/components/ui";

export default function Home() {
  const a = useApp();
  const p = a.pet;
  const next = [...a.s.promemoria].sort((x, y) => +x.quando - +y.quando).slice(0, 2);
  const pros = PROFESSIONISTI.filter((x) => x.specie.includes(p.specie)).slice(0, 3);
  const ask = (q: string) => { a.newChat(); a.tab("ai"); a.userSays(q); };
  const toServ = (seg: string) => { a.setSeg("serv", seg); a.tab("servizi"); };

  return (
    <>
      <div className="relative overflow-hidden rounded-[22px] border border-white/[.08] bg-[radial-gradient(120%_120%_at_85%_10%,#5b21b6_0,#2a1650_45%,#17121f_100%)] p-4">
        <div className="relative z-[1] min-h-[124px] max-w-[58%]">
          <span className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#d8c4ff]">Il tuo pet</span>
          <b className="mt-1 block font-display text-[26px] font-semibold leading-none">{p.nome}</b>
          <div className="mt-1.5 text-[12.5px] text-[#d9d3f5]">{p.razza} · {p.eta} · {p.peso} kg</div>
          <Button small variant="ghost" className="mt-3 border-white/10 bg-white/10" t="home-profilo" onClick={() => a.tab("pet")}>Profilo</Button>
        </div>
        <div className="absolute -bottom-2 right-0"><PetFigure av={avatarOf(p)} size={150} /></div>
      </div>

      <button type="button" data-t="home-chiedi" onClick={() => a.tab("ai")} className="mt-2.5 flex w-full items-center gap-3 rounded-xl2 border border-line bg-card p-3.5 text-left">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand"><Icon name="sparkles" /></span>
        <span className="flex-1"><b>Come sta {p.nome} oggi?</b><span className="block text-[12.5px] text-mute">Descrivi un sintomo o un dubbio: l'AI ti dice quanto è urgente</span></span>
        <Icon name="chevron-right" className="h-5 w-5 text-dim" />
      </button>

      <H2 action="Tutti" t="home-promemoria-tutti" onAction={() => { a.setSeg("pet", "promemoria"); a.tab("pet"); }}>Prossimi promemoria</H2>
      {next.map((r) => <Item key={r.id} icon={r.icon} title={r.nome} sub={`${tra(r.quando)} · ${dt(r.quando)}`} right={<Icon name="bell" className="h-5 w-5 text-dim" />} />)}

      <H2>Attività settimanale</H2>
      <Card className="flex items-center gap-3">
        <Ring pct={75} />
        <div className="flex-1">
          <b className="font-display text-xl font-semibold">7h 45m <span className="text-[12.5px] text-mute">/ 10h</span></b>
          <div className="text-[12.5px] text-mute">Obiettivo di passeggiate e gioco per {p.nome}</div>
          <div className="mt-2 flex h-[46px] items-end gap-1.5">
            {ATTIVITA.map(([g, v]) => <div key={g} className="flex-1 text-center"><div className="rounded-[5px] bg-brand" style={{ height: v * 0.36 }} /><div className="text-[11px] text-dim">{g[0]}</div></div>)}
          </div>
        </div>
      </Card>

      <H2>Suggerimenti per te</H2>
      {SUGGERIMENTI.map((sg) => <Item key={sg.nome} icon={sg.icon} title={sg.nome} sub="Chiedi all'AI Guida" t="home-suggerimento" onClick={() => ask(sg.q)} />)}

      <H2 action="Tutti" t="home-pro-tutti" onAction={() => toServ("pro")}>Professionisti vicino a te</H2>
      {pros.map((x) => <Item key={x.id} icon="badge-check" title={x.nome} sub={`${x.ruolo.split(" · ")[0]} · ${km(x.km)} · da ${euro(Math.min(...Object.values(x.prezzi) as number[]))}`} t={`home-pro:${x.id}`} onClick={() => a.go("professionista", { id: x.id })} />)}

      <H2 action="Tutti" t="home-eventi-tutti" onAction={() => toServ("eventi")}>Eventi della community</H2>
      {EVENTI.slice(0, 2).map((e) => <Item key={e.id} icon={e.icon} title={e.titolo} sub={`${dtl(e.data)} · ${e.luogo}`} t={`home-evento:${e.id}`} onClick={() => toServ("eventi")} />)}
      <SampleNote />
    </>
  );
}
