// ALTRO E PIANI DEL PROPRIETARIO — grafica libera per Lovable.
import { avatarOf } from "@/lib/avatars";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Badge, Button, Card, Icon, Item, Note, PetAvatar } from "@/components/ui";
import { CommonMore } from "../common/Common";

export function OwnerMore() {
  const a = useApp();
  return (
    <>
      <Card className="flex items-center gap-3">
        <PetAvatar av={avatarOf(a.pet)} size={52} />
        <div className="flex-1"><b>{a.pet.nome}</b><div className="text-[12.5px] text-mute">Piano {a.s.plan}</div></div>
        <Button small variant="ghost" t="altro-piani" onClick={() => a.go("piani")}>Piani</Button>
      </Card>
      <div className="mt-3">
        <Item icon="crown" title="Piani Gratuito e Avanzato" sub="Cosa include ciascuno" t="altro:piani" onClick={() => a.go("piani")} />
        <Item icon="bell" title="Promemoria" sub="Vaccini, antiparassitari, igiene" t="altro:promemoria" onClick={() => { a.setSeg("pet", "promemoria"); a.tab("pet"); }} />
        <Item icon="calendar-heart" title="Eventi e community" sub="Incontri per più specie" t="altro:eventi" onClick={() => { a.setSeg("serv", "eventi"); a.tab("servizi"); }} />
        <CommonMore />
      </div>
    </>
  );
}

const FEATURES: [string, boolean, boolean][] = [
  ["AI Guida e triage di base", true, true], ["Profilo, libretto e promemoria", true, true], ["Ricerca e prenotazione dei professionisti", true, true],
  ["Storico completo delle conversazioni con l'AI", false, true], ["Libretto condivisibile con il veterinario", false, true],
  ["Eventi riservati e community", false, true], ["Sconto sui teleconsulti", false, true], ["Più animali nello stesso account", false, true],
];

export function Plans() {
  const a = useApp();
  const plan = (name: string, idx: 1 | 2, desc: string) => (
    <Card className={idx === 2 ? "mt-2.5 border-vio bg-[linear-gradient(180deg,#22143f,#17161f)]" : ""}>
      <div className="flex items-center"><b className="flex-1 font-display text-lg font-semibold">{name}</b>{a.s.plan.startsWith(name) && <Badge>Il tuo piano</Badge>}</div>
      <div className="text-[12.5px] text-mute">{desc}</div>
      <ul className="mt-2.5 space-y-1.5">{FEATURES.map((f) => <li key={f[0]} className={`flex items-center gap-2 text-[12.5px] ${f[idx] ? "" : "opacity-45"}`}><Icon name={f[idx] ? "check" : "x"} className="h-4 w-4" />{f[0]}</li>)}</ul>
    </Card>
  );
  const ask = () => a.openSheet(
    <div>
      <b className="font-display text-lg font-semibold">Quanto pagheresti al mese per l'Avanzato?</b>
      <p className="text-[12.5px] text-mute">Una risposta anonima ci aiuta a fissare il prezzo.</p>
      <div className="mt-3 space-y-2">
        {["Niente: userei solo il gratuito", "1,99 €", "3,99 €", "5,99 €", "7,99 € o più"].map((v) => (
          <Button key={v} variant="ghost" t={`prezzo-avanzato:${v}`} onClick={() => {
            track("answer", "prezzo-avanzato", { val: v });
            if (!v.startsWith("Niente")) a.setPlan("Avanzato (prova)");
            a.closeSheet(); a.toast("Grazie! In questa beta non c'è nessun pagamento.");
          }}>{v}</Button>
        ))}
      </div>
    </div>,
  );
  return (
    <>
      {plan("Gratuito", 1, "Per sempre, senza costi")}
      {plan("Avanzato", 2, "Prezzo in definizione: aiutaci a sceglierlo")}
      <Button variant="grad" className="mt-3.5" t="avanzato-interesse" onClick={ask}><Icon name="sparkles" /> Mi interessa l'Avanzato</Button>
      <Note>Nessun pagamento in questa beta.</Note>
    </>
  );
}
