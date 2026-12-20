// AVATAR INTERATTIVO — documento 01 (Brand & Avatar Design Guidelines) e documento 03 (Beta Implementation Brief).
// Tocco sulla testa = carezza, tocco sul corpo = scrollata/strusciata, doppio tocco = festa, inattività = riposo.
// Le reazioni sono brevi e non si accodano; al ritorno l'avatar saluta sempre, senza rimproveri.
// Le animazioni non rappresentano lo stato clinico reale dell'animale.
import { useCallback, useEffect, useRef, useState } from "react";
import type { Pet, Specie } from "@/data/sample";
import { avatarOf, baseOf, filtro, fotoOf, posaSrc, type Posa } from "@/lib/avatars";
import { isMuted, onMute, play, setMuted, type Suono } from "@/lib/sound";
import { track } from "@/lib/tracking";
import { Icon } from "./ui";

export type Reazione = "saluto" | "carezza" | "tocco" | "festa" | "gioco" | "curioso" | "riposo" | "traguardo";
type Def = { posa: Posa; anim: string; ms: number; suono?: Suono; fx?: "cuori" | "coriandoli" | "zzz"; testo: string };

const R: Record<Exclude<Specie, "altro">, Record<Reazione, Def>> = {
  cane: {
    saluto: { posa: "idle", anim: "pv-wag", ms: 1100, testo: "scodinzola" },
    carezza: { posa: "idle", anim: "pv-nuzzle", ms: 1300, fx: "cuori", testo: "chiude gli occhi e rilassa le orecchie" },
    tocco: { posa: "scrollata", anim: "pv-shake", ms: 900, suono: "fruscio", testo: "si scuote e il pelo segue il movimento" },
    festa: { posa: "idle", anim: "pv-hop", ms: 1000, suono: "verso", testo: "fa un saltello e scodinzola" },
    gioco: { posa: "gioco", anim: "pv-bounce", ms: 1500, suono: "verso", testo: "abbassa il petto e invita al gioco" },
    curioso: { posa: "curioso", anim: "pv-tilt", ms: 1300, testo: "inclina la testa" },
    riposo: { posa: "riposo", anim: "pv-breathe", ms: 0, fx: "zzz", testo: "si accuccia e appoggia il muso sulle zampe" },
    traguardo: { posa: "idle", anim: "pv-hop3", ms: 1700, suono: "festa", fx: "coriandoli", testo: "festeggia con la coda" },
  },
  gatto: {
    saluto: { posa: "gioco", anim: "pv-stretch", ms: 1300, testo: "si stiracchia" },
    carezza: { posa: "carezza", anim: "pv-nuzzle", ms: 1500, suono: "fusa", fx: "cuori", testo: "si struscia e fa le fusa" },
    tocco: { posa: "carezza", anim: "pv-nuzzle", ms: 1300, suono: "fusa", testo: "si struscia" },
    festa: { posa: "idle", anim: "pv-hop", ms: 1000, suono: "fusa", testo: "alza la coda" },
    gioco: { posa: "gioco", anim: "pv-swat", ms: 1400, testo: "allunga una zampa per afferrare il bersaglio" },
    curioso: { posa: "curioso", anim: "pv-tilt", ms: 1300, testo: "segue il dito con lo sguardo" },
    riposo: { posa: "riposo", anim: "pv-breathe", ms: 0, fx: "zzz", testo: "si raggomitola" },
    traguardo: { posa: "idle", anim: "pv-hop3", ms: 1700, suono: "festa", fx: "coriandoli", testo: "alza la coda e si strofina" },
  },
  coniglio: {
    saluto: { posa: "idle", anim: "pv-nose", ms: 1000, testo: "muove il naso" },
    carezza: { posa: "idle", anim: "pv-bow", ms: 1300, fx: "cuori", testo: "abbassa la testa" },
    tocco: { posa: "idle", anim: "pv-nose", ms: 900, suono: "zampe", testo: "muove il naso" },
    festa: { posa: "gioco", anim: "pv-jump", ms: 1000, suono: "zampe", testo: "fa un salto" },
    gioco: { posa: "gioco", anim: "pv-jump2", ms: 1400, suono: "zampe", testo: "fa piccoli salti in avanti" },
    curioso: { posa: "curioso", anim: "pv-rise", ms: 1300, testo: "si alza sulle zampe posteriori" },
    riposo: { posa: "riposo", anim: "pv-breathe", ms: 0, fx: "zzz", testo: "si distende sul fianco" },
    traguardo: { posa: "gioco", anim: "pv-spin", ms: 1500, suono: "festa", fx: "coriandoli", testo: "salta e si gira in aria" },
  },
};

// eventi globali: le altre schermate fanno reagire l'avatar (attività registrata, traguardo…)
export const avatarSay = (r: Reazione, testo?: string) => window.dispatchEvent(new CustomEvent("pv-avatar", { detail: { r, testo } }));

// accessori disegnati sopra gatto e coniglio (per il cane ci sono le immagini dedicate)
function Accessorio({ sp, id, foto }: { sp: Specie; id: string; foto?: boolean }) {
  if (id === "base" || (!foto && (sp === "altro" || (sp === "cane" && id !== "sciarpa")))) return null;
  const pos: Record<string, { head: [number, number]; neck: [number, number]; w: number }> = {
    gatto: { head: [50, 3], neck: [50, 43], w: 42 }, coniglio: { head: [50, 1], neck: [50, 55], w: 36 }, cane: { head: [52, 2], neck: [52, 47], w: 46 },
    foto: { head: [50, 4], neck: [50, 45], w: 40 },
  };
  const p = foto ? pos.foto : pos[sp];
  const at = id === "coroncina" ? p.head : p.neck;
  const style = { left: `${at[0]}%`, top: `${at[1]}%`, width: `${id === "coroncina" ? p.w * 0.55 : p.w}%` };
  return (
    <svg viewBox="0 0 100 60" style={style} className="pointer-events-none absolute -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(0,0,0,.35)]" aria-hidden="true">
      {id === "coroncina" && <path d="M10 55 L18 15 L35 38 L50 5 L65 38 L82 15 L90 55 Z" fill="#f5c542" stroke="#b8860b" strokeWidth="3" />}
      {id === "bandana" && <path d="M5 8 Q50 22 95 8 L50 58 Z" fill="#8b1e3f" stroke="#5c1029" strokeWidth="2" />}
      {id === "medaglia" && <><path d="M8 6 Q50 26 92 6" fill="none" stroke="#7c3aed" strokeWidth="5" /><circle cx="50" cy="38" r="15" fill="#7c3aed" stroke="#d8c4ff" strokeWidth="3" /><circle cx="50" cy="38" r="5" fill="#f6f4ff" /></>}
      {id === "sciarpa" && <><path d="M4 10 Q50 32 96 10 L96 24 Q50 46 4 24 Z" fill="#db2777" /><path d="M60 30 L72 58 L84 54 L74 28 Z" fill="#be185d" /></>}
    </svg>
  );
}

function Fx({ kind, k }: { kind?: Def["fx"]; k: number }) {
  if (!kind) return null;
  if (kind === "zzz") return <span key={k} className="pointer-events-none absolute right-[14%] top-[8%] animate-[pv-zzz_2.4s_ease-in-out_infinite] font-display text-lg font-semibold text-[#d8c4ff]">z z z</span>;
  const n = kind === "cuori" ? 4 : 12;
  return (
    <span key={k} className="pointer-events-none absolute inset-0">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${15 + ((i * 53) % 70)}%`, top: `${20 + ((i * 37) % 40)}%`, animationDelay: `${(i % 5) * 70}ms`, background: kind === "coriandoli" ? ["#a855f7", "#fb7185", "#f5c542", "#22d3ee"][i % 4] : undefined }}
          className={kind === "cuori" ? "absolute animate-[pv-up_1.2s_ease-out_forwards] text-pink-400" : "absolute h-2 w-1.5 animate-[pv-confetti_1.4s_ease-out_forwards] rounded-sm"}>
          {kind === "cuori" && <Icon name="heart" className="h-4 w-4 fill-pink-400 text-pink-400" />}
        </i>
      ))}
    </span>
  );
}

export function useMute() {
  const [m, setM] = useState(isMuted());
  useEffect(() => onMute(setM), []);
  return [m, (v: boolean) => { setMuted(v); track("answer", "audio-avatar", { val: v ? "muto" : "attivo" }); }] as const;
}

type StageProps = { pet: Pet; size: number; controls?: boolean; className?: string; bubble?: boolean; bubbleRight?: boolean; listen?: boolean; onLongPress?: () => void; t?: string };
export function AvatarStage({ pet, size, controls, className = "", bubble = true, bubbleRight, listen = true, onLongPress, t = "avatar" }: StageProps) {
  const sp = pet.specie;
  const cfg = pet.avatar;
  const foto = fotoOf(cfg); // avatar generato dalla foto: stessa immagine per tutte le reazioni, animate dal movimento
  const interattivo = !!cfg && (sp !== "altro" || !!foto);
  const [posa, setPosa] = useState<Posa>("idle");
  const [anim, setAnim] = useState("");
  const [fx, setFx] = useState<{ kind?: Def["fx"]; k: number }>({ k: 0 });
  const [msg, setMsg] = useState<string | null>(null);
  const busy = useRef(false), last = useRef(0), single = useRef<number>(), idle = useRef<number>(), msgT = useRef<number>(), press = useRef<number>();
  const [muto, setMuto] = useMute();

  const armIdle = useCallback(() => {
    window.clearTimeout(idle.current);
    if (!interattivo) return;
    idle.current = window.setTimeout(() => {
      const d = R[(sp === "altro" ? "coniglio" : sp) as Exclude<Specie, "altro">].riposo;
      setPosa(d.posa); setAnim(d.anim); setFx({ kind: d.fx, k: Date.now() });
    }, 25000);
  }, [interattivo, sp]);

  const react = useCallback((r: Reazione, testo?: string, silent?: boolean) => {
    if (!interattivo) return;
    const d = R[(sp === "altro" ? "coniglio" : sp) as Exclude<Specie, "altro">][r];
    if (busy.current && r !== "traguardo") return; // niente code infinite
    busy.current = d.ms > 0;
    setPosa(d.posa); setAnim(""); requestAnimationFrame(() => setAnim(d.anim));
    setFx({ kind: d.fx, k: Date.now() });
    if (d.suono && !silent) play(d.suono);
    if (testo && bubble) { setMsg(testo); window.clearTimeout(msgT.current); msgT.current = window.setTimeout(() => setMsg(null), 2600); }
    if (d.ms) window.setTimeout(() => { busy.current = false; setPosa("idle"); setAnim(""); setFx({ k: 0 }); }, d.ms);
    armIdle();
  }, [interattivo, sp, bubble, armIdle]);

  // saluto all'apertura, sempre positivo e senza suono
  useEffect(() => { if (interattivo) { react("saluto", undefined, true); } return () => { window.clearTimeout(idle.current); window.clearTimeout(single.current); }; }, [interattivo, react]);
  useEffect(() => {
    if (!listen) return;
    const h = (e: Event) => { const d = (e as CustomEvent<{ r: Reazione; testo?: string }>).detail; react(d.r, d.testo); };
    window.addEventListener("pv-avatar", h);
    return () => window.removeEventListener("pv-avatar", h);
  }, [listen, react]);

  const onTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!interattivo) return;
    const box = e.currentTarget.getBoundingClientRect();
    const testa = (e.clientY - box.top) / box.height < 0.42;
    const now = Date.now();
    if (now - last.current < 280) {
      window.clearTimeout(single.current); last.current = 0; busy.current = false;
      track("tap", `${t}:doppio-tocco`); react("festa");
      return;
    }
    last.current = now;
    if (posa === "riposo") { busy.current = false; react("saluto"); return; }
    single.current = window.setTimeout(() => { track("tap", `${t}:${testa ? "carezza" : "tocco"}`); react(testa ? "carezza" : "tocco"); }, 280);
  };

  const src = foto ?? (interattivo ? posaSrc(sp, posa, cfg!.accessorio) : undefined) ?? avatarOf(pet).src ?? baseOf(pet).src;
  const flt = cfg && !foto ? filtro(sp, cfg.mantello) : "";
  const opaco = !!foto && !!cfg?.opaco;
  const scale = cfg?.taglia ?? 1;
  return (
    <div className={`relative ${className}`} style={{ width: size }}>
      <button type="button" aria-label={interattivo ? `Avatar di ${pet.nome}: tocca la testa per accarezzarlo, il corpo per giocare, due tocchi per fare festa` : `Immagine di ${pet.nome}`}
        onClick={onTap}
        onPointerDown={() => { if (onLongPress) press.current = window.setTimeout(() => { window.clearTimeout(single.current); onLongPress(); }, 650); }}
        onPointerUp={() => window.clearTimeout(press.current)} onPointerLeave={() => window.clearTimeout(press.current)}
        className="relative block w-full select-none [-webkit-touch-callout:none]" style={{ height: size }}>
        <span className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,#a855f7aa_0,#7c3aed44_45%,transparent_70%)] blur-md" />
        <span className="absolute bottom-[4%] left-1/2 h-[9%] w-[55%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-md" />
        <span className={`absolute inset-0 origin-bottom ${!anim && interattivo ? "animate-float" : ""}`}
          style={{ animation: anim ? `${anim} ${anim === "pv-breathe" ? "3.2s" : anim === "pv-hop3" ? "1.6s" : "0.9s"} ease-in-out ${anim === "pv-breathe" ? "infinite" : "1"}` : undefined }}>
          <span className="absolute inset-0 origin-bottom" style={{ transform: `scale(${scale})` }}>
            <img src={src} alt="" draggable={false} style={{ filter: flt || undefined }} className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,.5)] ${opaco ? "[mask-image:radial-gradient(closest-side,#000_72%,transparent)]" : ""}`} />
            {interattivo && (posa === "idle" || !!foto) && <Accessorio sp={sp} id={cfg!.accessorio} foto={!!foto} />}
          </span>
        </span>
        <Fx kind={fx.kind} k={fx.k} />
      </button>
      {msg && <span role="status" className={`absolute -top-2 z-[2] ${bubbleRight ? "right-1" : "left-1/2 -translate-x-1/2"}`}><span className="block animate-pop whitespace-nowrap rounded-full bg-[#2a1650] px-3 py-1 text-[12px] font-semibold text-[#f1e8ff] ring-1 ring-vio2/50">{msg}</span></span>}
      {controls && interattivo && (
        <div className="mt-2 flex justify-center gap-2">
          {([["gioco", "Gioca", "paw-print"], ["curioso", "Chiamalo", "hand"], ["riposo", "Riposo", "moon"]] as [Reazione, string, string][]).map(([r, l, ic]) => (
            <button key={r} type="button" data-t={`${t}:${r}`} onClick={() => { busy.current = false; react(r); }} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-card2 px-3 text-[12.5px]"><Icon name={ic} className="h-4 w-4" />{l}</button>
          ))}
          <button type="button" data-t={`${t}:audio`} aria-label={muto ? "Attiva l'audio dell'avatar" : "Disattiva l'audio dell'avatar"} onClick={() => setMuto(!muto)} className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card2"><Icon name={muto ? "volume-x" : "volume-2"} className="h-4 w-4" /></button>
        </div>
      )}
    </div>
  );
}
