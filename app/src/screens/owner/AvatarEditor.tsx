// CREAZIONE E MODIFICA DELL'AVATAR — dalla razza o da una foto, mantello, taglia, un accessorio alla volta.
// La generazione completa dalle foto è SIMULATA: nella beta l'avatar parte dal modello della specie
// e prende il colore del mantello dalla foto, elaborata solo nel browser (non viene caricata da nessuna parte).
import { useEffect, useRef, useState } from "react";
import k1 from "@/assets/esempio/kenzo-foto-1.jpg";
import k2 from "@/assets/esempio/kenzo-foto-2.jpg";
import k3 from "@/assets/esempio/kenzo-foto-3.jpg";
import type { AvatarCfg } from "@/data/sample";
import { ACCESSORI, AVATAR_SPECIE, HA_MODELLO, MANTELLI, MODELLO, mantelloDaFoto } from "@/lib/avatars";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { AvatarStage } from "@/components/Avatar";
import { Badge, Button, Card, Chip, Chips, H2, Icon, Note, PetFigure, Seg } from "@/components/ui";

const BASE: AvatarCfg = { modo: "razza", mantello: "originale", taglia: 1, accessorio: "base" };
const TAGLIE: [number, string][] = [[0.86, "Piccola"], [1, "Media"], [1.1, "Grande"]];

export default function AvatarEditor() {
  const a = useApp();
  const p = a.pet;
  const sp = p.specie;
  const [cfg, setCfg] = useState<AvatarCfg>(p.avatar ?? { ...BASE, modo: (a.s.params.modo as AvatarCfg["modo"]) ?? "razza" });
  const [foto, setFoto] = useState<{ file: File; url: string }[]>([]);
  const [fase, setFase] = useState<"" | "analisi" | "fatto">("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => () => foto.forEach((f) => URL.revokeObjectURL(f.url)), [foto]);
  const set = (x: Partial<AvatarCfg>) => setCfg((c) => ({ ...c, ...x }));

  if (!HA_MODELLO(sp)) {
    return (
      <>
        <div className="text-center"><PetFigure av={AVATAR_SPECIE.altro} size={170} className="mx-auto" /></div>
        <Card className="mt-3 text-[12.5px] text-mute">Per {p.razza.toLowerCase()} e le altre specie il modello 3D arriverà più avanti: per ora usiamo un'immagine generica. Profilo, AI Guida, Reward e servizi funzionano normalmente.</Card>
      </>
    );
  }

  const genera = async () => {
    if (!foto.length) return;
    setFase("analisi");
    track("answer", "avatar-foto", { val: `${foto.length} foto` });
    const m = await mantelloDaFoto(foto[0].file, sp);
    window.setTimeout(() => { set({ modo: "foto", mantello: m }); setFase("fatto"); }, 2200);
  };
  const salva = () => {
    a.savePet({ ...p, avatar: cfg });
    track("answer", "avatar-salvato", { val: `${cfg.modo}/${cfg.mantello}/${cfg.accessorio}` });
    a.toast(`Avatar di ${p.nome} salvato`);
    a.back();
  };
  const disp = (id: string) => {
    const acc = ACCESSORI.find((x) => x.id === id)!;
    if (acc.disp === "free") return true;
    if (acc.disp === "reward") return a.rw.accessori.includes(id);
    return a.premium;
  };

  return (
    <>
      <div className="flex justify-center"><AvatarStage pet={{ ...p, avatar: cfg }} size={200} controls listen={false} t="avatar-editor" /></div>
      <p className="mt-1 text-center text-[11.5px] text-dim">Tocca la testa per accarezzarlo, il corpo per giocare, due tocchi per fare festa.</p>

      <Seg value={cfg.modo} t="avatar-modo" onChange={(v) => set({ modo: v as AvatarCfg["modo"] })} options={[["razza", "Dalla razza"], ["foto", "Da una foto"]]} />

      {cfg.modo === "razza" ? (
        <Card className="text-[12.5px] text-mute">
          <b className="text-ink">Modello: {MODELLO[sp]}</b>
          {p.razza !== MODELLO[sp] && <p className="mt-1">Per {p.razza} usiamo il modello base della specie con il mantello che scegli: i modelli per razza arriveranno con la versione definitiva.</p>}
        </Card>
      ) : (
        <>
          <Card className="text-[12.5px] text-mute">
            Una foto basta. Per una somiglianza maggiore consigliamo tre foto da angolazioni diverse: in piedi, da seduto, di profilo. <b className="text-ink">La foto resta sul tuo telefono.</b>
          </Card>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" data-t="avatar-foto-slot" onClick={() => input.current?.click()} className="grid aspect-square place-items-center overflow-hidden rounded-xl border border-dashed border-line bg-card text-[11px] text-mute">
                {foto[i] ? <img src={foto[i].url} alt="" className="h-full w-full object-cover" /> : <span className="grid place-items-center gap-1"><Icon name="camera" />{["In piedi", "Da seduto", "Di profilo"][i]}</span>}
              </button>
            ))}
          </div>
          <input ref={input} type="file" accept="image/*" multiple className="hidden" onChange={(e) => {
            const fs = Array.from(e.target.files ?? []).slice(0, 3 - foto.length).map((file) => ({ file, url: URL.createObjectURL(file) }));
            setFoto((x) => [...x, ...fs].slice(0, 3)); setFase(""); e.target.value = "";
          }} />
          <Button variant="grad" className="mt-2.5" t="avatar-genera" disabled={!foto.length || fase === "analisi"} onClick={genera}>
            <Icon name="wand" /> {fase === "analisi" ? "Analizzo mantello e colori…" : foto.length ? `Crea l'avatar da ${foto.length === 1 ? "questa foto" : `${foto.length} foto`}` : "Aggiungi almeno una foto"}
          </Button>
          {fase === "fatto" && <Card className="mt-2.5 text-[12.5px] text-mute"><b className="text-ink">Fatto.</b> Il colore del mantello viene dalla tua foto. In questa beta la generazione completa dalle foto è simulata: l'avatar parte dal modello della specie. Puoi correggere i dettagli qui sotto.</Card>}
          <H2>Come funzionerà: l'esempio di Kenzo</H2>
          <Card>
            <div className="flex items-center gap-2">
              {[k1, k2, k3].map((src) => <img key={src} src={src} alt="" className="h-16 w-16 rounded-lg object-cover" />)}
              <Icon name="arrow-right" className="h-5 w-5 flex-none text-dim" />
              <PetFigure av={AVATAR_SPECIE.cane} size={72} />
            </div>
            <p className="mt-2 text-[12px] text-mute">Tre foto in piedi, da seduto e di profilo: il modello riprende mascherina scura, pelo color rame e criniera crema.</p>
          </Card>
        </>
      )}

      <H2>Mantello</H2>
      <Chips>{MANTELLI[sp].map(([id, nome]) => <Chip key={id} on={cfg.mantello === id} t={`avatar-mantello:${id}`} onClick={() => set({ mantello: id })}>{nome}</Chip>)}</Chips>
      <H2>Taglia</H2>
      <Chips>{TAGLIE.map(([v, l]) => <Chip key={l} on={cfg.taglia === v} t={`avatar-taglia:${l}`} onClick={() => set({ taglia: v })}>{l}</Chip>)}</Chips>
      <Note>Orecchie e muso si potranno ritoccare nella versione definitiva.</Note>

      <H2>Accessori</H2>
      <div className="grid grid-cols-2 gap-2">
        {ACCESSORI.map((acc) => {
          const ok = disp(acc.id);
          return (
            <button key={acc.id} type="button" data-t={`avatar-accessorio:${acc.id}`} disabled={!ok} onClick={() => set({ accessorio: acc.id })}
              className={`rounded-2xl border px-3 py-2.5 text-left text-[13px] ${cfg.accessorio === acc.id ? "border-vio2 bg-deep" : "border-line bg-card"} ${ok ? "" : "opacity-50"}`}>
              <b className="block">{acc.nome}</b>
              <span className="text-[11px] text-mute">{ok ? (acc.disp === "free" ? "Incluso" : acc.disp === "reward" ? "Sbloccato con i Reward" : "Piano Avanzato") : acc.disp === "reward" ? "Si sblocca con un traguardo" : "Riservato all'Avanzato"}</span>
            </button>
          );
        })}
      </div>
      <Note>Un accessorio alla volta, senza coprire occhi, muso o orecchie. Il modello base resta sempre disponibile.</Note>

      <Button variant="grad" className="mt-4" t="avatar-salva" onClick={salva}><Icon name="check" /> Salva l'avatar</Button>
      <Button variant="ghost" className="mt-2" t="avatar-ripristina" onClick={() => setCfg({ ...BASE })}><Icon name="rotate-ccw" /> Ripristina il modello base</Button>
      {p.avatar && <Button variant="ghost" className="mt-2" t="avatar-rimuovi" onClick={() => { a.savePet({ ...p, avatar: null }); a.toast("Avatar rimosso: puoi ricrearlo quando vuoi"); a.back(); }}>Usa PetVerse senza avatar</Button>}
      <div className="mt-2 flex justify-center"><Badge>Le reazioni dell'avatar non indicano lo stato di salute reale</Badge></div>
    </>
  );
}
