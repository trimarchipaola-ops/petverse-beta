// SCHERMATA INIZIALE — grafica libera per Lovable (mantenere i tre profili e la modalità dimostrativa).
import mascotte from "@/assets/brand/mascotte.webp";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Button, GradText, Icon } from "@/components/ui";
import { DemoSheet } from "@/components/DemoSheet";

const ROLES = [
  { id: "owner", icon: "paw-print", t: "Ho un animale", d: "Profilo del pet, AI Guida, servizi ed eventi" },
  { id: "pro", icon: "stethoscope", t: "Sono un professionista", d: "Veterinari, nutrizionisti, educatori, toelettatori, pet sitter" },
  { id: "biz", icon: "building-2", t: "Sono un'azienda", d: "Produttori, farmaceutiche, catene, assicurazioni" },
] as const;

export default function Splash() {
  const a = useApp();
  const choose = (r: (typeof ROLES)[number]["id"]) => {
    track("tap", "role:" + r);
    if (r === "owner" && !a.s.pet) a.go("onboarding", {}, false);
    else a.setRole(r);
  };
  return (
    <div className="flex h-full flex-col items-center overflow-y-auto px-[22px] pb-[22px] pt-[18px] text-center [scrollbar-width:none]">
      <img src={mascotte} alt="Cane, gatto e coniglio, la mascotte di PetVerse" className="h-[min(24vh,230px)] w-auto [mask-image:radial-gradient(closest-side,#000_70%,transparent)]" />
      <div className="mt-1 font-display text-[32px] font-light leading-none tracking-[.32em] [margin-left:.32em]">PET<GradText>VERSE</GradText></div>
      <div className="mt-2 font-display text-[9.5px] font-semibold tracking-[.18em] text-[#cfc9ea]">FROM PET <GradText>CARE</GradText> TO PET <GradText>UNIVERSE</GradText></div>
      <div className="mx-auto my-2.5 h-0.5 w-[72%] rounded bg-brand" />
      <p className="mb-1.5 font-display text-[19px] font-medium">Il layer intelligente del <GradText>pet care</GradText>.</p>
      <div className="mb-3.5 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11.5px] text-mute">
        <span>Pet Avatar</span><span>AI Guidance</span><span>Smart Reminders</span><span>Trusted Services</span>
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
      <Button variant="ghost" className="mt-3" t="demo-avvio" onClick={() => { a.up({ demo: true }); a.setRole("owner"); a.openSheet(<DemoSheet />); }}>
        <Icon name="presentation" /> Modalità dimostrativa
      </Button>
      <p className="mt-2.5 text-[11.5px] text-dim">Versione beta. Non chiediamo dati personali: registriamo in forma anonima schermate e tocchi per capire cosa è utile.</p>
    </div>
  );
}
