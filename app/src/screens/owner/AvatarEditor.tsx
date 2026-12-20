// CREAZIONE E MODIFICA DELL'AVATAR — dalla razza o da una foto, taglia, un accessorio alla volta.
// Da una foto: se lo script Google è attivo (config.json → avatarEndpoint) la foto viene davvero trasformata
// in avatar Soft Cartoon 3D dall'intelligenza artificiale; altrimenti la beta simula (colore del mantello dalla foto).
import { useEffect, useRef, useState } from "react";
import k1 from "@/assets/esempio/kenzo-foto-1.jpg";
import k2 from "@/assets/esempio/kenzo-foto-2.jpg";
import k3 from "@/assets/esempio/kenzo-foto-3.jpg";
import type { AvatarCfg } from "@/data/sample";
import { ACCESSORI, AVATAR_SPECIE, HA_MODELLO, MANTELLI, MODELLO, mantelloDaFoto } from "@/lib/avatars";
import { avatarEndpoint, generaAvatar, leggiFoto, salvaFoto } from "@/lib/avatarFoto";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { AvatarStage } from "@/components/Avatar";
import { Badge, Button, Card, Chip, Chips, H2, Icon, Note, PetFigure, Seg } from "@/components/ui";

const BASE: AvatarCfg = { modo: "razza", mantello: "originale", taglia: 1, accessorio: "base" };
const TAGLIE: [number, string][] = [[0.86, "Piccola"], [1, "Media"], [1.1, "Grande"]];
const FASI = ["Preparo le foto e tolgo i dati dello scatto…", "Studio mantello, muso e proporzioni…", "Disegno l'avatar in 3D…", "Ultimi ritocchi…"];

export default function AvatarEditor() {
  const a = useApp();
  const p = a.pet;
  const sp = p.specie;
  const chiave: "pet" | "demo" = a.s.demo ? "demo" : "pet";
  const [cfg, setCfg] = useState<AvatarCfg>(p.avatar ?? { ...BASE, modo: (a.s.params.modo as AvatarCfg["modo"]) ?? (HA_MODELLO(sp) ? "razza" : "foto") });
  const [img, setImg] = useState<string | undefined>(p.avatar?.img ? leggiFoto(p.avatar.img) : undefined);
  const [foto, setFoto] = useState<{ file: File; url: string }[]>([]);
  const [fase, setFase] = useState<"" | "lavoro" | "fatto" | "errore">("");
  const [passo, setPasso] = useState(0);
  const [errore, setErrore] = useState("");
  const [reale, setReale] = useState<boolean | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => { if (fase === "fatto") stage.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [fase]);
  useEffect(() => { avatarEndpoint().then((u) => setReale(!!u)); }, []);
  useEffect(() => () => foto.forEach((f) => URL.revokeObjectURL(f.url)), [foto]);
  useEffect(() => {
    if (fase !== "lavoro") return;
    const t = window.setInterval(() => setPasso((x) => Math.min(FASI.length - 1, x + 1)), 7000);
    return () => window.clearInterval(t);
  }, [fase]);
  const set = (x: Partial<AvatarCfg>) => setCfg((c) => ({ ...c, ...x }));
  const conFoto = cfg.modo === "foto" && !!img;
  // l'anteprima usa l'immagine generata senza ancora salvarla
  if (conFoto) salvaFoto("anteprima", img!);
  const anteprima = { ...p, avatar: conFoto ? { ...cfg, img: "anteprima" as const } : { ...cfg, img: undefined } };

  const genera = async () => {
    if (!foto.length) return;
    setFase("lavoro"); setPasso(0); setErrore("");
    track("answer", "avatar-foto", { val: `${foto.length} foto/${reale ? "ai" : "simulata"}` });
    if (reale) {
      const e = await generaAvatar(foto.map((f) => f.file), { specie: sp, razza: p.razza });
      if (e.ok) { setImg(e.src); set({ modo: "foto", opaco: e.opaco }); setFase("fatto"); track("answer", "avatar-ai", { val: e.opaco ? "ok-sfondo" : "ok" }); return; }
      setErrore(e.errore); setFase("errore"); track("answer", "avatar-ai", { val: `errore:${e.errore}` });
      return;
    }
    if (!HA_MODELLO(sp)) { setFase("errore"); setErrore("servizio non configurato"); return; }
    const m = await mantelloDaFoto(foto[0].file, sp);
    window.setTimeout(() => { set({ modo: "foto", mantello: m }); setFase("fatto"); }, 2200);
  };
  const salva = () => {
    let fin: AvatarCfg = { ...cfg, img: undefined };
    if (conFoto) { salvaFoto(chiave, img!); fin = { ...cfg, img: chiave }; }
    else if (p.avatar?.img) salvaFoto(p.avatar.img, null);
    a.savePet({ ...p, avatar: fin });
    track("answer", "avatar-salvato", { val: `${fin.modo}${fin.img ? "/ai" : ""}/${fin.mantello}/${fin.accessorio}` });
    a.toast(`Avatar di ${p.nome} salvato`);
    a.back();
  };
  const disp = (id: string) => {
    const acc = ACCESSORI.find((x) => x.id === id)!;
    if (acc.disp === "free") return true;
    if (acc.disp === "reward") return a.rw.accessori.includes(id);
    return a.premium;
  };
  const senzaModello = !HA_MODELLO(sp);

  if (senzaModello && reale === false) {
    return (
      <>
        <div className="text-center"><PetFigure av={AVATAR_SPECIE.altro} size={170} className="mx-auto" /></div>
        <Card className="mt-3 text-[12.5px] text-mute">Per {p.razza.toLowerCase()} e le altre specie l'avatar si crea dalla foto, con il servizio di intelligenza artificiale: in questa beta non è ancora attivo, quindi usiamo un'immagine generica. Profilo, AI Guida, Reward e servizi funzionano normalmente.</Card>
      </>
    );
  }

  return (
    <>
      <div ref={stage} className="flex justify-center"><AvatarStage key={conFoto ? "f" : cfg.mantello} pet={anteprima} size={200} controls listen={false} t="avatar-editor" /></div>
      <p className="mt-1 text-center text-[11.5px] text-dim">Tocca la testa per accarezzarlo, il corpo per giocare, due tocchi per fare festa.</p>

      {!senzaModello && <Seg value={cfg.modo} t="avatar-modo" onChange={(v) => set({ modo: v as AvatarCfg["modo"] })} options={[["razza", "Dalla razza"], ["foto", "Da una foto"]]} />}

      {cfg.modo === "razza" && !senzaModello ? (
        <Card className="text-[12.5px] text-mute">
          <b className="text-ink">Modello: {MODELLO[sp]}</b>
          {p.razza !== MODELLO[sp] && <p className="mt-1">Per {p.razza} usiamo il modello base della specie con il mantello che scegli. Per un avatar che gli somigli davvero, usa una foto.</p>}
        </Card>
      ) : (
        <>
          <Card className="text-[12.5px] text-mute">
            Carica una foto del tuo pet: l'intelligenza artificiale la trasforma nel suo avatar. Una foto basta; con tre foto (in piedi, da seduto, di profilo) l'avatar gli somiglia di più.
            {reale ? <b className="mt-1.5 block text-ink">Le foto vengono inviate al servizio di intelligenza artificiale solo per creare l'avatar e non vengono conservate. Prima dell'invio togliamo i dati dello scatto, come la posizione.</b>
              : <b className="mt-1.5 block text-yellow-300">La trasformazione reale dalla foto non è ancora attiva: per ora l'avatar parte dal modello della specie e prende dalla foto solo il colore del mantello. La foto resta sul telefono.</b>}
          </Card>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" data-t="avatar-foto-slot" onClick={() => input.current?.click()} className="grid aspect-square place-items-center overflow-hidden rounded-xl border border-dashed border-line bg-card text-[11px] text-mute">
                {foto[i] ? <img src={foto[i].url} alt="" className="h-full w-full object-cover" /> : <span className="grid place-items-center gap-1"><Icon name="camera" />{["In piedi", "Da seduto", "Di profilo"][i]}</span>}
              </button>
            ))}
          </div>
          {foto.length > 0 && <button type="button" data-t="avatar-foto-svuota" onClick={() => { setFoto([]); setFase(""); }} className="mt-1.5 text-[12px] text-vio2">Cambia le foto</button>}
          <input ref={input} type="file" accept="image/*" multiple className="hidden" onChange={(e) => {
            const fs = Array.from(e.target.files ?? []).slice(0, 3 - foto.length).map((file) => ({ file, url: URL.createObjectURL(file) }));
            setFoto((x) => [...x, ...fs].slice(0, 3)); setFase(""); e.target.value = "";
          }} />
          <Button variant="grad" className="mt-2.5" t="avatar-genera" disabled={!foto.length || fase === "lavoro"} onClick={genera}>
            <Icon name="wand" /> {fase === "lavoro" ? FASI[reale ? passo : 0] : !foto.length ? "Aggiungi almeno una foto" : img ? "Rigenera l'avatar" : reale === false ? "Prova la simulazione" : `Crea l'avatar da ${foto.length === 1 ? "questa foto" : `${foto.length} foto`}`}
          </Button>
          {fase === "lavoro" && reale && <p className="mt-1.5 text-center text-[12px] text-mute">Di solito ci vogliono tra 20 e 60 secondi.</p>}
          {fase === "fatto" && (
            <Card className="mt-2.5 text-[12.5px] text-mute">
              <b className="text-ink">Ecco l'avatar di {p.nome}.</b> {reale ? "Se non ti convince puoi rigenerarlo, anche con altre foto. Salvalo per vederlo in tutta l'app." : "In questa beta l'avatar parte dal modello della specie con il colore del mantello della tua foto."}
            </Card>
          )}
          {fase === "errore" && (
            <Card className="mt-2.5 text-[12.5px] text-mute">
              <b className="text-ink">Non sono riuscito a creare l'avatar</b> ({errore === "limite" ? "raggiunto il numero massimo di avatar per oggi" : errore}). Puoi riprovare più tardi o usare il modello dalla razza.
            </Card>
          )}
          {!img && (
            <>
              <H2>L'esempio di Kenzo</H2>
              <Card>
                <div className="flex items-center gap-2">
                  {[k1, k2, k3].map((src) => <img key={src} src={src} alt="" className="h-16 w-16 rounded-lg object-cover" />)}
                  <Icon name="arrow-right" className="h-5 w-5 flex-none text-dim" />
                  <PetFigure av={AVATAR_SPECIE.cane} size={72} />
                </div>
                <p className="mt-2 text-[12px] text-mute">Tre foto in piedi, da seduto e di profilo: l'avatar riprende mascherina scura, pelo color rame e criniera crema.</p>
              </Card>
            </>
          )}
        </>
      )}

      {!conFoto && !senzaModello && (
        <>
          <H2>Mantello</H2>
          <Chips>{MANTELLI[sp].map(([id, nome]) => <Chip key={id} on={cfg.mantello === id} t={`avatar-mantello:${id}`} onClick={() => set({ mantello: id })}>{nome}</Chip>)}</Chips>
        </>
      )}
      <H2>Taglia</H2>
      <Chips>{TAGLIE.map(([v, l]) => <Chip key={l} on={cfg.taglia === v} t={`avatar-taglia:${l}`} onClick={() => set({ taglia: v })}>{l}</Chip>)}</Chips>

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

      <Button variant="grad" className="mt-4" t="avatar-salva" disabled={cfg.modo === "foto" && !img && fase !== "fatto"} onClick={salva}><Icon name="check" /> Salva l'avatar</Button>
      <Button variant="ghost" className="mt-2" t="avatar-ripristina" onClick={() => { setCfg({ ...BASE, modo: HA_MODELLO(sp) ? "razza" : "foto" }); setImg(undefined); setFase(""); }}><Icon name="rotate-ccw" /> Ripristina il modello base</Button>
      {p.avatar && <Button variant="ghost" className="mt-2" t="avatar-rimuovi" onClick={() => { if (p.avatar?.img) salvaFoto(p.avatar.img, null); a.savePet({ ...p, avatar: null }); a.toast("Avatar rimosso: puoi ricrearlo quando vuoi"); a.back(); }}>Usa PetVerse senza avatar</Button>}
      <div className="mt-2 flex justify-center"><Badge>Le reazioni dell'avatar non indicano lo stato di salute reale</Badge></div>
    </>
  );
}
