// CORNICE DELL'APP: telefono, barra in alto, menu in basso, fogli, avvisi, videochiamata simulata.
// Lovable può ridisegnarla; vanno mantenuti i data-t e le chiamate alle azioni di useApp().
import { useEffect, useState, type ReactNode } from "react";
import { useApp, type Role } from "@/lib/store";
import { PROFESSIONISTI, PRO_TIPI } from "@/data/sample";
import { avatarOf } from "@/lib/avatars";
import { Icon, Initials, PetAvatar, Badge, Item } from "./ui";
import { DemoSheet } from "./DemoSheet";
import { AvatarStage } from "./Avatar";

// Proprietario: a sinistra la cura (Home, Pet, Servizi), al centro l'AI, a destra l'ingaggio (Reward, Social) e Altro.
export const NAV: Record<Role, [string, string, string, boolean?][]> = {
  owner: [["home", "Home", "house"], ["pet", "Pet", "paw-print"], ["servizi", "Servizi", "stethoscope"], ["ai", "AI Guida", "sparkles", true], ["reward", "Reward", "trophy"], ["social", "Social", "users"], ["altro", "Altro", "ellipsis"]],
  pro: [["dash", "Dashboard", "layout-dashboard"], ["richieste", "Richieste", "inbox"], ["agenda", "Agenda", "calendar-days"], ["vetrina", "Vetrina", "badge-check"], ["altro", "Altro", "ellipsis"]],
  biz: [["dash", "Dashboard", "layout-dashboard"], ["insight", "Insight", "chart-column"], ["powered", "Powered by", "plug"], ["campagne", "Campagne", "megaphone"], ["altro", "Altro", "ellipsis"]],
};

export const Phone = ({ children }: { children: ReactNode }) => (
  <div className="grid min-h-dvh place-items-center bg-[radial-gradient(1200px_700px_at_50%_-10%,#24124a_0,#07060c_60%)] max-[520px]:block">
    <div className="relative flex h-[min(860px,100dvh)] w-[min(400px,100vw)] flex-col overflow-hidden rounded-[44px] border border-[#2b2840] bg-bg shadow-[0_30px_80px_#0009,0_0_0_10px_#12101b] max-[520px]:h-dvh max-[520px]:w-screen max-[520px]:rounded-none max-[520px]:border-0 max-[520px]:shadow-none">
      {children}
    </div>
  </div>
);

const ROLE_ICON: Record<Role, string> = { owner: "paw-print", pro: "stethoscope", biz: "building-2" };
// Cambio profilo sempre a portata di mano: serve a chi prova la beta e vuole vedere tutti e tre i lati.
export function RoleSheet() {
  const a = useApp();
  const pick = (r: Role) => {
    a.closeSheet();
    if (r === "pro") return a.go("pro-tipo", {}, false);
    a.setRole(r);
  };
  return (
    <div>
      <b className="font-display text-lg font-semibold">Cambia profilo</b>
      <p className="text-[12.5px] text-mute">Nella beta puoi passare liberamente da un lato all'altro.</p>
      <div className="mt-3">
        <Item icon="paw-print" title="Ho un animale" sub={a.s.role === "owner" ? "Il profilo che stai usando" : "Proprietario"} t="profilo:owner" onClick={() => pick("owner")} />
        <Item icon="stethoscope" title="Sono un professionista" sub={a.s.role === "pro" ? `Ora: ${PRO_TIPI.find((x) => x.id === a.s.proTipo)?.nome}` : "Scegli la tua professione"} t="profilo:pro" onClick={() => pick("pro")} />
        <Item icon="building-2" title="Sono un'azienda" sub={a.s.role === "biz" ? "Il profilo che stai usando" : "Partner commerciale"} t="profilo:biz" onClick={() => pick("biz")} />
        <Item icon="house" title="Schermata iniziale" sub="Torna alla scelta del profilo" t="profilo:inizio" onClick={() => { a.closeSheet(); a.resetRole(); }} />
      </div>
    </div>
  );
}

export function TopBar({ title, sub, back }: { title: string; sub?: string; back?: boolean }) {
  const { s, back: goBack, openSheet, petSegTo, roles } = useTopActions();
  return (
    <div className="flex min-h-[62px] items-center gap-2.5 px-[18px] pb-2 pt-[18px]">
      {back && (
        <button type="button" data-t="indietro" onClick={goBack} aria-label="Indietro" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card"><Icon name="chevron-left" /></button>
      )}
      <h1 className="flex-1 font-display text-lg font-semibold leading-tight">
        {title}
        {sub && <span className="mt-0.5 block font-sans text-xs font-medium text-mute">{sub}</span>}
      </h1>
      {s.demo && (
        <button type="button" data-t="demo-apri" onClick={openSheet} className="inline-flex min-h-8 items-center gap-1 rounded-full bg-deep px-2.5 text-[11px] font-semibold text-[#d8c4ff]"><Icon name="presentation" className="h-4 w-4" />Demo</button>
      )}
      {s.role === "owner" && s.view === "home" && (
        <button type="button" data-t="home-campanella" onClick={petSegTo} aria-label="Promemoria" className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card"><Icon name="bell" /></button>
      )}
      {s.role && (
        <button type="button" data-t="cambia-profilo" onClick={roles} aria-label="Cambia profilo" className="flex h-10 items-center gap-0.5 rounded-xl border border-line bg-card px-2"><Icon name={ROLE_ICON[s.role]} className="h-[18px] w-[18px]" /><Icon name="chevron-down" className="h-3.5 w-3.5 text-dim" /></button>
      )}
    </div>
  );
}
// piccole azioni della barra in alto, separate per tenere TopBar solo grafica
function useTopActions() {
  const a = useApp();
  return { s: a.s, back: a.back, openSheet: () => a.openSheet(<DemoSheet />), petSegTo: () => { a.setSeg("pet", "promemoria"); a.tab("pet"); }, roles: () => a.openSheet(<RoleSheet />) };
}

// Avatar fisso in basso a destra: resta lì mentre si scorre e reagisce ai tocchi. Tenendo premuto si apre l'editor.
export function FloatingAvatar() {
  const a = useApp();
  const [hero, setHero] = useState(false);
  useEffect(() => {
    const h = (e: Event) => setHero((e as CustomEvent<boolean>).detail);
    window.addEventListener("pv-hero", h);
    return () => window.removeEventListener("pv-hero", h);
  }, []);
  const p = a.pet;
  const v = a.s.view;
  const show = a.s.role === "owner" && !!p.avatar && (p.specie !== "altro" || !!p.avatar.img) && !a.s.sheet && !a.s.call
    && ["home", "pet", "servizi", "reward", "social", "altro", "piani", "professionista"].includes(v)
    && !(v === "home" && hero) && !(v === "pet" && (a.s.seg.pet ?? "profilo") === "profilo");
  if (!show) return null;
  return (
    <div className="pointer-events-none absolute bottom-[86px] right-2 z-[6]">
      <div className="pointer-events-auto"><AvatarStage pet={p} size={78} bubbleRight t="avatar-fisso" onLongPress={() => a.go("avatar")} /></div>
    </div>
  );
}

export function BottomNav() {
  const { s, tab } = useApp();
  if (!s.role) return null;
  const items = NAV[s.role];
  const sette = items.length === 7;
  return (
    <nav className={`absolute inset-x-2 bottom-2.5 z-10 grid h-[70px] items-center rounded-3xl border border-line bg-[#121019ee] backdrop-blur-md ${sette ? "grid-cols-7" : "grid-cols-5"}`}>
      {items.map(([id, label, icon, mid]) => (
        <button key={id} type="button" data-t={`menu:${id}`} onClick={() => tab(id)} aria-label={label}
          className={`flex min-h-14 min-w-0 flex-col items-center gap-0.5 py-2 ${sette ? "text-[9.5px]" : "text-[10.5px]"} ${s.tab === id ? "text-vio2" : "text-dim"}`}>
          {mid ? <span className="-mt-7 grid h-[52px] w-[52px] place-items-center rounded-[18px] bg-brand text-white shadow-[0_8px_24px_#a855f766]"><Icon name={icon} className="h-6 w-6" /></span> : <Icon name={icon} />}
          {!mid && <span>{label}</span>}
          {!mid && s.tab === id && <i className="h-1 w-1 rounded-full bg-vio2" />}
        </button>
      ))}
    </nav>
  );
}

export function SheetOverlay() {
  const { s, closeSheet } = useApp();
  if (!s.sheet) return null;
  return (
    <div className="absolute inset-0 z-20 flex items-end bg-black/60" onClick={(e) => e.target === e.currentTarget && closeSheet()}>
      <div className="max-h-[86%] w-full overflow-y-auto rounded-t-[26px] border-t border-line bg-[#14121d] px-[18px] pb-6 pt-[18px]">{s.sheet}</div>
    </div>
  );
}

export function Toast() {
  const { s } = useApp();
  if (!s.toast) return null;
  return <div role="status" className="absolute inset-x-[18px] bottom-[94px] z-30 rounded-[14px] border border-[#5b2bb0] bg-[#2a1650] px-3.5 py-3 text-[13.5px] text-[#f1e8ff]">{s.toast}</div>;
}

export function CallOverlay() {
  const { s, pet, up, toast } = useApp();
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (!s.call) return;
    setSec(0);
    const t = window.setInterval(() => setSec((x) => x + 1), 1000);
    return () => window.clearInterval(t);
  }, [s.call]);
  if (!s.call) return null;
  const p = PROFESSIONISTI.find((x) => x.id === s.call) ?? PROFESSIONISTI[0];
  const isPro = s.role === "pro";
  const mm = String((sec / 60) | 0).padStart(2, "0"), ss = String(sec % 60).padStart(2, "0");
  return (
    <div className="absolute inset-0 z-[25] flex flex-col items-center justify-between bg-[radial-gradient(600px_500px_at_50%_30%,#3b1d75,#07060c)] px-5 pb-10 pt-[60px] text-center">
      <div>
        <Badge>Simulazione</Badge>
        <p className="mt-3.5 text-mute">{isPro ? `Teleconsulto con il proprietario di ${pet.nome}` : "Videoconsulto con"}</p>
        <h2 className="font-display text-[22px] font-semibold">{isPro ? `${pet.razza} · ${pet.eta}` : p.nome}</h2>
        <p className="text-mute">{mm}:{ss}</p>
      </div>
      <div className="relative">
        {isPro ? <PetAvatar av={avatarOf(pet)} size={160} /> : <Initials name={p.nome} size={160} />}
        <div className="absolute -bottom-2.5 -right-7">{isPro ? <Initials name={p.nome} size={64} /> : <PetAvatar av={avatarOf(pet)} size={64} />}</div>
      </div>
      <div className="flex gap-[18px]">
        <button type="button" aria-label="Microfono" className="grid h-[58px] w-[58px] place-items-center rounded-full bg-white/10"><Icon name="mic" /></button>
        <button type="button" aria-label="Fotocamera" className="grid h-[58px] w-[58px] place-items-center rounded-full bg-white/10"><Icon name="camera" /></button>
        <button type="button" data-t="chiamata-fine" aria-label="Chiudi" onClick={() => { up({ call: null }); toast("Chiamata terminata (simulazione)"); }} className="grid h-[58px] w-[58px] place-items-center rounded-full bg-red-500"><Icon name="phone-off" /></button>
      </div>
    </div>
  );
}
