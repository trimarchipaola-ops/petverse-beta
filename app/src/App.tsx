// REGISTRO DELLE SCHERMATE: ogni chiave "profilo:schermata" ha componente, titolo e sottotitolo.
// Per aggiungere una schermata: crearla in src/screens e registrarla qui.
import { useEffect, useState, type ComponentType } from "react";
import { AppProvider, TABS, useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { BottomNav, CallOverlay, FloatingAvatar, Phone, SheetOverlay, Toast, TopBar } from "@/components/Shell";
import Splash, { Intro, ProTipoScreen } from "@/screens/Splash";
import Reward from "@/screens/owner/Reward";
import Social from "@/screens/owner/Social";
import AvatarEditor from "@/screens/owner/AvatarEditor";
import Onboarding from "@/screens/Onboarding";
import Home from "@/screens/owner/Home";
import Pet from "@/screens/owner/Pet";
import AIGuide from "@/screens/owner/AIGuide";
import Services from "@/screens/owner/Services";
import { Booked, Booking, ProfessionalDetail } from "@/screens/owner/Booking";
import { OwnerMore, Plans } from "@/screens/owner/More";
import { ProAgenda, ProDashboard, ProMore, ProRequestDetail, ProRequests, ProShowcase } from "@/screens/pro/Pro";
import { BizCampaigns, BizDashboard, BizInsight, BizMore, BizPowered, BizRewards } from "@/screens/biz/Biz";
import { Admin, Feedback, Info, PartnerModel, Sponsor } from "@/screens/common/Common";

type Def = { C: ComponentType; title: (pet: string) => string; sub?: (pet: string) => string };
const SCREENS: Record<string, Def> = {
  "owner:home": { C: Home, title: () => "Ciao!", sub: (p) => `Tutto quello che serve a ${p}` },
  "owner:pet": { C: Pet, title: (p) => p, sub: () => "Profilo, libretto e promemoria" },
  "owner:ai": { C: AIGuide, title: () => "AI Guida", sub: (p) => `Salute, comportamento e cura di ${p}` },
  "owner:servizi": { C: Services, title: () => "Servizi", sub: () => "Professionisti verificati ed eventi" },
  "owner:reward": { C: Reward, title: () => "Reward", sub: (p) => `Il percorso di ${p}` },
  "owner:social": { C: Social, title: () => "Social", sub: () => "La community di PetVerse" },
  avatar: { C: AvatarEditor, title: (p) => `L'avatar di ${p}`, sub: () => "Dalla razza o da una foto" },
  "owner:altro": { C: OwnerMore, title: () => "Altro" },
  "pro:dash": { C: ProDashboard, title: () => "Area professionisti", sub: () => "Dashboard" },
  "pro:richieste": { C: ProRequests, title: () => "Richieste", sub: () => "Arrivano già filtrate dal triage" },
  "pro:agenda": { C: ProAgenda, title: () => "Agenda", sub: () => "Disponibilità e tariffe" },
  "pro:vetrina": { C: ProShowcase, title: () => "La tua vetrina", sub: () => "Profilo pubblico" },
  "pro:altro": { C: ProMore, title: () => "Altro" },
  "biz:dash": { C: BizDashboard, title: () => "Area aziende", sub: () => "Formule per i partner" },
  "biz:insight": { C: BizInsight, title: () => "Insight di mercato", sub: () => "Dati aggregati e non sensibili" },
  "biz:powered": { C: BizPowered, title: () => "Powered by PetVerse", sub: () => "L'AI sul tuo sito" },
  "biz:campagne": { C: BizCampaigns, title: () => "Le tue campagne", sub: () => "Risultati in tempo reale" },
  "rewards-brand": { C: BizRewards, title: () => "Campagne Rewards", sub: () => "Nel programma loyalty" },
  "biz:altro": { C: BizMore, title: () => "Altro" },
  professionista: { C: ProfessionalDetail, title: () => "Professionista" },
  prenota: { C: Booking, title: () => "Prenota" },
  prenotato: { C: Booked, title: () => "Fatto" },
  piani: { C: Plans, title: () => "Piani", sub: () => "Gratuito e Avanzato" },
  info: { C: Info, title: () => "Info sulla beta" },
  commento: { C: Feedback, title: () => "Lascia un commento", sub: () => "Anonimo" },
  richiesta: { C: ProRequestDetail, title: () => "Richiesta", sub: () => "Dal triage di PetVerse" },
  modello: { C: PartnerModel, title: () => "Come funziona per i partner" },
  sponsor: { C: Sponsor, title: () => "Eventi da sponsorizzare" },
};

function Screen() {
  const a = useApp();
  const { s } = a;
  const [admin, setAdmin] = useState(location.hash === "#admin");
  useEffect(() => {
    const h = () => setAdmin(location.hash === "#admin");
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);

  if (admin) {
    return (
      <>
        <div className="flex min-h-[62px] items-center gap-2.5 px-[18px] pb-2 pt-[18px]">
          <h1 className="flex-1 font-display text-lg font-semibold">Riepilogo interazioni</h1>
          <button type="button" onClick={() => { location.hash = ""; }} className="rounded-xl border border-line bg-card px-3 py-2 text-sm">Chiudi</button>
        </div>
        <div className="flex-1 overflow-y-auto px-[18px] pb-8"><Admin /></div>
      </>
    );
  }
  if (s.view === "intro") return <Intro />;
  if (s.view === "onboarding") return <Onboarding />;
  if (s.view === "pro-tipo") return <ProTipoScreen />;
  if (!s.role) return <Splash />;

  const key = SCREENS[`${s.role}:${s.view}`] ? `${s.role}:${s.view}` : s.view;
  const def = SCREENS[key] ?? SCREENS[`${s.role}:${TABS[s.role][0]}`];
  const isTab = TABS[s.role].includes(s.view);
  const C = def.C;
  return (
    <>
      <TopBar title={def.title(a.pet.nome)} sub={def.sub?.(a.pet.nome)} back={!isTab} />
      <div key={key} className={`flex-1 animate-enter overflow-y-auto overflow-x-hidden px-[18px] pt-1 [scrollbar-width:none] ${s.view === "ai" ? "pb-[170px]" : s.role === "owner" ? "pb-[190px]" : "pb-[110px]"}`}>
        <C />
      </div>
      <FloatingAvatar />
      <BottomNav />
    </>
  );
}

export default function App() {
  // Registrazione anonima dei tocchi: ogni elemento con data-t viene contato.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-t]");
      if (el?.dataset.t) track("tap", el.dataset.t);
    };
    document.addEventListener("click", onClick, true);
    track("tap", "apertura");
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return (
    <AppProvider>
      <Phone>
        <Screen />
        <SheetOverlay />
        <Toast />
        <CallOverlay />
      </Phone>
    </AppProvider>
  );
}
