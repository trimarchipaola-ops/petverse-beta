// CREAZIONE DEL PROFILO DEL PET (tre passi + avatar facoltativo) — grafica libera per Lovable.
import { useState } from "react";
import { RAZZE, SPECIE, type Pet, type Specie } from "@/data/sample";
import { AVATAR_SPECIE } from "@/lib/avatars";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Button, Chip, Chips, Field, Icon, Item, PetFigure, inputCls } from "@/components/ui";

const ETA = ["2 mesi", "4 mesi", "6 mesi", "1 anno", "2 anni", "3 anni", "4 anni", "6 anni", "9 anni", "12 anni o più"];

export default function Onboarding() {
  const a = useApp();
  const [step, setStep] = useState(1);
  const own = a.s.pet;
  const [o, setO] = useState({ specie: (own?.specie ?? "cane") as Specie, razza: own?.razza ?? RAZZE.cane[0], nome: own?.nome ?? "", eta: own?.eta ?? "1 anno", peso: own?.peso ?? "", alim: "Secco", pass: "2" });
  const set = (p: Partial<typeof o>) => setO((c) => ({ ...c, ...p }));

  const crea = (avatar: "razza" | "foto" | "dopo") => {
    const pet: Pet = { nome: o.nome.trim() || "Il mio pet", specie: o.specie, razza: o.razza, eta: o.eta, peso: o.peso || "-", microchip: "Da inserire", avatar: own?.avatar ?? null };
    const nuovo = !own;
    a.savePet(pet, nuovo);
    track("answer", "onboarding", { val: `${o.specie}/${o.alim}/avatar-${avatar}` });
    a.setRole("owner");
    if (avatar !== "dopo") a.go("avatar", { modo: avatar });
    else a.toast(`Profilo di ${pet.nome} pronto. L'avatar puoi crearlo quando vuoi dal profilo.`);
  };
  const backStep = () => (step > 1 ? setStep(step - 1) : a.s.role ? a.back() : a.resetRole());

  return (
    <>
      <div className="flex min-h-[62px] items-center gap-2.5 px-[18px] pb-2 pt-[18px]">
        <button type="button" data-t="onb-indietro" onClick={backStep} aria-label="Indietro" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card"><Icon name="chevron-left" /></button>
        <h1 className="flex-1 font-display text-lg font-semibold leading-tight">{own ? "Modifica il profilo" : "Crea il profilo del pet"}<span className="mt-0.5 block font-sans text-xs font-medium text-mute">Passo {step} di 4</span></h1>
      </div>
      <div className="flex-1 overflow-y-auto px-[18px] pb-8 [scrollbar-width:none]">
        <div className="mb-3.5 mt-1 flex gap-1.5">{[1, 2, 3, 4].map((n) => <span key={n} className={`h-1 flex-1 rounded ${n <= step ? "bg-vio2" : "bg-line"}`} />)}</div>

        {step === 1 && (
          <>
            <h2 className="mb-2.5 font-display text-[15px] font-semibold">Chi è il tuo compagno di avventure?</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {SPECIE.map((sp) => (
                <button key={sp.id} type="button" data-t={`onb-specie:${sp.id}`} onClick={() => set({ specie: sp.id, razza: RAZZE[sp.id][0] })}
                  className={`rounded-[20px] p-[2px] text-center transition ${o.specie === sp.id ? "bg-brand shadow-[0_10px_30px_-12px_#d946ef]" : "bg-line"}`}>
                  <span className="block rounded-[18px] bg-[linear-gradient(180deg,#1f1a2e,#15131d)] px-2 pb-3 pt-1">
                    <PetFigure av={AVATAR_SPECIE[sp.id]} size={110} className="mx-auto" />
                    <b className="block">{sp.nome}</b>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-[11.5px] text-dim">PetVerse non è solo per i cani: profilo, consigli, promemoria e percorso Reward cambiano con la specie.</p>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="mb-2.5 font-display text-[15px] font-semibold">Scegli la razza</h2>
            <Chips>{RAZZE[o.specie].map((r) => <Chip key={r} on={o.razza === r} t={`onb-razza:${r}`} onClick={() => set({ razza: r })}>{r}</Chip>)}</Chips>
            <Field label="Come si chiama?"><input className={inputCls} value={o.nome} placeholder="Il suo nome" maxLength={24} onChange={(e) => set({ nome: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="Età"><select className={inputCls} value={o.eta} onChange={(e) => set({ eta: e.target.value })}>{ETA.map((e) => <option key={e}>{e}</option>)}</select></Field>
              <Field label="Peso (kg)"><input className={inputCls} inputMode="decimal" value={o.peso} placeholder="Es. 4,5" maxLength={5} onChange={(e) => set({ peso: e.target.value })} /></Field>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="mb-1 font-display text-[15px] font-semibold">Le sue abitudini</h2>
            <p className="text-[12.5px] text-mute">Servono all'AI per dare consigli adatti e al percorso Reward per proporre attività su misura.</p>
            <Field label="Alimentazione"><Chips>{["Secco", "Umido", "Misto", "Casalinga o fresca"].map((x) => <Chip key={x} on={o.alim === x} onClick={() => set({ alim: x })}>{x}</Chip>)}</Chips></Field>
            {o.specie === "cane" && <Field label="Passeggiate al giorno"><Chips>{["1", "2", "3", "4 o più"].map((x) => <Chip key={x} on={o.pass === x} onClick={() => set({ pass: x })}>{x}</Chip>)}</Chips></Field>}
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="mb-1 font-display text-[15px] font-semibold">Vuoi creare il suo avatar?</h2>
            <p className="text-[12.5px] text-mute">È facoltativo: puoi usare tutte le funzioni anche senza, e crearlo più avanti dal profilo.</p>
            <div className="mt-3">
              <Item icon="paw-print" title="Dalla razza" sub="Modello standard, poi scegli mantello e taglia" t="onb-avatar:razza" onClick={() => crea("razza")} />
              <Item icon="camera" title="Da una foto" sub="Una basta, tre sono consigliate. La foto resta sul telefono" t="onb-avatar:foto" onClick={() => crea("foto")} />
              <Item icon="clock" title="Più tardi" sub="Vai subito alla home" t="onb-avatar:dopo" onClick={() => crea("dopo")} />
            </div>
          </>
        )}

        {step < 4 && <Button variant="grad" className="mt-5" t={`onb-avanti:${step}`} onClick={() => setStep(step + 1)}>Avanti <Icon name="arrow-right" /></Button>}
        <Button variant="ghost" className="mt-2.5" t="onb-esempio" onClick={() => { a.up({ pet: null }); a.setRole("owner"); }}>Usa il pet di esempio (Kenzo)</Button>
      </div>
    </>
  );
}
