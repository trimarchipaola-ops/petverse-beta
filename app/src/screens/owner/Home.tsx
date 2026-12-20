// HOME DEL PROPRIETARIO — grafica libera per Lovable.
// L'avatar è il protagonista in alto; scorrendo, resta un piccolo avatar fisso in basso a destra.
import { useEffect, useRef } from "react";
import { EVENTI, PROFESSIONISTI, SUGGERIMENTI } from "@/data/sample";
import { CONFIG, OBIETTIVI, conferme, crediti, prossimaMilestone } from "@/lib/rewards";
import { baseOf } from "@/lib/avatars";
import { dt, dtl, euro, km, tra } from "@/lib/format";
import { useApp } from "@/lib/store";
import { AvatarStage } from "@/components/Avatar";
import { Button, Card, H2, Icon, Item, PetFigure, Progress, SampleNote } from "@/components/ui";

export default function Home() {
  const a = useApp();
  const p = a.pet;
  const hero = useRef<HTMLDivElement>(null);
  const next = [...a.s.promemoria].sort((x, y) => +x.quando - +y.quando).slice(0, 2);
  const pros = PROFESSIONISTI.filter((x) => x.specie.includes(p.specie)).slice(0, 3);
  const ask = (q: string) => { a.newChat(); a.tab("ai"); a.userSays(q); };
  const toServ = (seg: string) => { a.setSeg("serv", seg); a.tab("servizi"); };
  const rw = a.rw;
  const cr = crediti(rw.settimana), c3 = conferme(rw.settimana), pm = prossimaMilestone(rw.settimaneValide);
  const ob = OBIETTIVI.find((o) => o.id === rw.obiettivo);

  // quando l'avatar grande esce dallo schermo compare quello piccolo in basso a destra
  useEffect(() => {
    const el = hero.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => window.dispatchEvent(new CustomEvent("pv-hero", { detail: e.isIntersecting })), { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); window.dispatchEvent(new CustomEvent("pv-hero", { detail: false })); };
  }, []);

  return (
    <>
      <div ref={hero} className="relative overflow-hidden rounded-[22px] border border-white/[.08] bg-[radial-gradient(120%_120%_at_85%_10%,#5b21b6_0,#2a1650_45%,#17121f_100%)] p-4">
        <div className="relative z-[1] min-h-[150px] max-w-[52%]">
          <span className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#d8c4ff]">Il tuo pet</span>
          <b className="mt-1 block font-display text-[26px] font-semibold leading-none">{p.nome}</b>
          <div className="mt-1.5 text-[12.5px] text-[#d9d3f5]">{p.razza} · {p.eta}{p.peso !== "-" ? ` · ${p.peso} kg` : ""}</div>
          {p.avatar
            ? <Button small variant="ghost" className="mt-3 border-white/10 bg-white/10" t="home-profilo" onClick={() => a.tab("pet")}>Profilo</Button>
            : <Button small variant="grad" className="mt-3" t="home-crea-avatar" onClick={() => a.go("avatar")}><Icon name="wand" /> Crea il suo avatar</Button>}
        </div>
        <div className="absolute -bottom-1 right-0">
          {p.avatar ? <AvatarStage pet={p} size={176} t="avatar-home" onLongPress={() => a.go("avatar")} /> : <PetFigure av={baseOf(p)} size={160} />}
        </div>
      </div>

      <button type="button" data-t="home-chiedi" onClick={() => a.tab("ai")} className="mt-2.5 flex w-full items-center gap-3 rounded-xl2 border border-line bg-card p-3.5 text-left">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand"><Icon name="sparkles" /></span>
        <span className="flex-1"><b>Come sta {p.nome} oggi?</b><span className="block text-[12.5px] text-mute">Salute, comportamento, gioco, cura: chiedi all'AI Guida</span></span>
        <Icon name="chevron-right" className="h-5 w-5 text-dim" />
      </button>

      <H2 action="Apri" t="home-reward-apri" onAction={() => a.tab("reward")}>Il tuo percorso Reward</H2>
      <button type="button" data-t="home-reward" onClick={() => a.tab("reward")} className="block w-full text-left">
        <Card>
          {ob ? (
            <>
              <div className="flex items-center gap-2"><Icon name="target" className="h-5 w-5 text-vio2" /><b className="flex-1">{ob.nome}</b>{rw.freeze && <span className="text-[11px] text-mute">In pausa</span>}</div>
              <div className="mt-2.5 flex items-center justify-between text-[12.5px]"><span className="text-mute">Crediti della settimana</span><b>{cr} / {CONFIG.creditiMinimi}</b></div>
              <Progress value={cr} max={CONFIG.creditiMinimi} className="mt-1" />
              <div className="mt-2 flex items-center justify-between text-[12.5px]">
                <span className={c3 ? "text-green-400" : "text-mute"}><Icon name={c3 ? "circle-check" : "circle-dashed"} className="mr-1 inline h-4 w-4" />{c3 ? "Attività confermata fatta" : "Manca un'attività confermata"}</span>
                {pm && <span className="text-mute">{rw.settimaneValide}/{pm} settimane al traguardo</span>}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3"><Icon name="target" className="h-6 w-6 text-vio2" /><span className="flex-1 text-[12.5px] text-mute">Scegli un obiettivo per {p.nome}: attività su misura, crediti, traguardi e premi.</span><Icon name="chevron-right" className="h-5 w-5 text-dim" /></div>
          )}
        </Card>
      </button>

      <H2 action="Tutti" t="home-promemoria-tutti" onAction={() => { a.setSeg("pet", "promemoria"); a.tab("pet"); }}>Prossimi promemoria</H2>
      {next.map((r) => <Item key={r.id} icon={r.icon} title={r.nome} sub={`${tra(r.quando)} · ${dt(r.quando)}`} right={<Icon name="bell" className="h-5 w-5 text-dim" />} />)}

      <H2>Suggerimenti per te</H2>
      {SUGGERIMENTI.map((sg) => <Item key={sg.nome} icon={sg.icon} title={sg.nome} sub="Chiedi all'AI Guida" t="home-suggerimento" onClick={() => ask(sg.q)} />)}

      <H2 action="Social" t="home-social" onAction={() => a.tab("social")}>Dalla community</H2>
      <Item icon="users" title="Luna è al parco a 600 m" sub="Amica di passeggio · visibile perché ha scelto di condividerlo" t="home-amico" onClick={() => { a.setSeg("social", "vicini"); a.tab("social"); }} />

      <H2 action="Tutti" t="home-pro-tutti" onAction={() => toServ("pro")}>Professionisti vicino a te</H2>
      {pros.map((x) => <Item key={x.id} icon="badge-check" title={x.nome} sub={`${x.ruolo.split(" · ")[0]} · ${km(x.km)} · da ${euro(Math.min(...Object.values(x.prezzi) as number[]))}`} t={`home-pro:${x.id}`} onClick={() => a.go("professionista", { id: x.id })} />)}

      <H2 action="Tutti" t="home-eventi-tutti" onAction={() => toServ("eventi")}>Eventi della community</H2>
      {EVENTI.slice(0, 2).map((e) => <Item key={e.id} icon={e.icon} title={e.titolo} sub={`${dtl(e.data)} · ${e.luogo}`} t={`home-evento:${e.id}`} onClick={() => toServ("eventi")} />)}
      <SampleNote />
    </>
  );
}
