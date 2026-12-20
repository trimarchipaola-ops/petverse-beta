// APERTURA E SCELTA DEL PROFILO — grafica libera per Lovable (mantenere i tre profili e la modalità dimostrativa).
// All'apertura: circa un secondo di logo con le mascotte, poi la scelta del profilo (primo accesso)
// oppure direttamente la Home o la dashboard del profilo usato l'ultima volta.
import { useEffect, useState } from "react";
import mascotte from "@/assets/brand/mascotte.webp";
import { PRO_TIPI, VET_SPEC, type ProTipo } from "@/data/sample";
import { ruoloSalvato, useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Button, Chip, Chips, GradText, Icon } from "@/components/ui";
import { DemoSheet } from "@/components/DemoSheet";

const ROLES = [
  { id: "owner", icon: "paw-print", t: "Ho un animale", d: "Avatar, AI Guida, Reward, social e servizi" },
  { id: "pro", icon: "stethoscope", t: "Sono un professionista", d: "Veterinari, toelettatori, educatori, pensioni e pet sitter" },
  { id: "biz", icon: "building-2", t: "Sono un'azienda", d: "Produttori, farmaceutiche, catene, assicurazioni" },
] as const;

const Logo = ({ big }: { big?: boolean }) => (
  <>
    <img src={mascotte} alt="Cane, gatto e coniglio, la mascotte di PetVerse" className={`${big ? "h-[min(30vh,260px)]" : "h-[min(22vh,210px)]"} w-auto [mask-image:radial-gradient(closest-side,#000_70%,transparent)]`} />
    <div className="mt-1 font-display text-[32px] font-light leading-none tracking-[.32em] [margin-left:.32em]">PET<GradText>VERSE</GradText></div>
    <div className="mt-2 font-display text-[9.5px] font-semibold tracking-[.18em] text-[#cfc9ea]">FROM PET <GradText>CARE</GradText> TO PET <GradText>UNIVERSE</GradText></div>
  </>
);

export function Intro() {
  const a = useApp();
  useEffect(() => {
    const t = window.setTimeout(() => {
      const r = ruoloSalvato();
      if (r) a.setRole(r);
      else a.up({ view: "splash" });
    }, 1000);
    return () => window.clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#07060c] text-center">
      <div className="animate-[pv-intro_.6s_ease-out_both]"><Logo big /></div>
    </div>
  );
}

export default function Splash() {
  const a = useApp();
  const choose = (r: (typeof ROLES)[number]["id"]) => {
    track("tap", "role:" + r);
    if (r === "owner" && !a.s.pet) a.go("onboarding", {}, false);
    else if (r === "pro") a.go("pro-tipo", {}, false);
    else a.setRole(r);
  };
  return (
    <div className="flex h-full flex-col items-center overflow-y-auto px-[22px] pb-[22px] pt-[18px] text-center [scrollbar-width:none]">
      <Logo />
      <div className="mx-auto my-2.5 h-0.5 w-[72%] rounded bg-brand" />
      <p className="mb-1.5 font-display text-[19px] font-medium">La vita insieme al tuo <GradText>animale</GradText>, in un'app.</p>
      <div className="mb-3.5 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11.5px] text-mute">
        <span>Pet Avatar</span><span>AI Guidance</span><span>Rewards</span><span>Community</span><span>Trusted Services</span>
      </div>
      <div className="grid w-full gap-2.5">
        {ROLES.map((r) => (
          <button key={r.id} type="button" onClick={() => choose(r.id)} className="flex items-center gap-3 rounded-2xl border border-white/[.06] bg-[linear-gradient(180deg,#1b1926,#15141d)] px-3.5 py-3 text-left transition active:scale-[.99]">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-[13px] bg-[linear-gradient(135deg,#7c3aed,#db2777)] text-white shadow-[0_8px_20px_-10px_#d946ef]"><Icon name={r.icon} /></span>
            <span className="flex-1"><b className="block">{r.t}</b><span className="text-[12.5px] text-mute">{r.d}</span></span>
            <Icon name="chevron-right" className="h-5 w-5 text-dim" />
          </button>
        ))}
      </div>
      <Button variant="ghost" className="mt-3" t="demo-avvio" onClick={() => { a.startDemo(); a.setRole("owner"); a.openSheet(<DemoSheet />); }}>
        <Icon name="presentation" /> Modalità dimostrativa
      </Button>
      <p className="mt-2.5 text-[11.5px] text-dim">Versione beta. Non chiediamo dati personali: registriamo in forma anonima schermate e tocchi per capire cosa è utile. Puoi cambiare profilo in ogni momento dal pulsante in alto a destra.</p>
    </div>
  );
}

// Dopo «Sono un professionista»: la dashboard cambia in base alla professione.
export function ProTipoScreen() {
  const a = useApp();
  const [tipo, setTipo] = useState<ProTipo>(a.s.proTipo);
  const [spec, setSpec] = useState<string[]>(a.s.vetSpec);
  const enter = () => {
    track("answer", "professione", { val: tipo === "vet" ? `vet/${spec.join("+")}` : tipo });
    a.setProTipo(tipo, tipo === "vet" ? spec : undefined);
    a.setRole("pro");
  };
  return (
    <>
      <div className="flex min-h-[62px] items-center gap-2.5 px-[18px] pb-2 pt-[18px]">
        <button type="button" data-t="pro-tipo-indietro" onClick={() => (a.s.role ? a.back() : a.resetRole())} aria-label="Indietro" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card"><Icon name="chevron-left" /></button>
        <h1 className="flex-1 font-display text-lg font-semibold leading-tight">Che professionista sei?<span className="mt-0.5 block font-sans text-xs font-medium text-mute">Richieste e vetrina cambiano con la professione</span></h1>
      </div>
      <div className="flex-1 overflow-y-auto px-[18px] pb-8 [scrollbar-width:none]">
        <div className="space-y-2">
          {PRO_TIPI.map((p) => (
            <button key={p.id} type="button" data-t={`pro-tipo:${p.id}`} onClick={() => setTipo(p.id)}
              className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left ${tipo === p.id ? "border-vio2 bg-[linear-gradient(180deg,#22143f,#17161f)]" : "border-line bg-card"}`}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-deep text-vio2"><Icon name={p.icon} /></span>
              <span className="flex-1"><b className="block text-sm">{p.nome}</b><span className="text-[12.5px] text-mute">{p.det}</span></span>
              {tipo === p.id && <Icon name="circle-check" className="h-5 w-5 text-vio2" />}
            </button>
          ))}
        </div>
        {tipo === "vet" && (
          <>
            <h2 className="mb-2 mt-5 font-display text-[15px] font-semibold">Le tue specializzazioni</h2>
            <Chips>{VET_SPEC.map((c) => <Chip key={c} on={spec.includes(c)} t="pro-tipo-spec" onClick={() => setSpec((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]))}>{c}</Chip>)}</Chips>
          </>
        )}
        <Button variant="grad" className="mt-5" t="pro-tipo-entra" onClick={enter}>Entra nella tua area <Icon name="arrow-right" /></Button>
      </div>
    </>
  );
}
