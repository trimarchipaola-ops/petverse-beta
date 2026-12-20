// STATO E NAVIGAZIONE — logica, da non modificare per la grafica.
// Le schermate leggono lo stato con useApp() e chiamano le azioni esposte qui.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ESIGENZE, PET_ESEMPIO, PROMEMORIA, type Categoria, type Esigenza, type Livello, type Pet, type ProTipo, type Promemoria } from "@/data/sample";
import { ATTIVITA, CONFIG, METODI, OBIETTIVI, PREMI, conferme, crediti, milestoneRaggiunte, nuovoPiano, settimanaValida, statoDemo, statoVuoto, type Metodo, type RewardState } from "./rewards";
import { adviceOf, levelOf, pickFlow, type Flow } from "./triage";
import { setTrackingContext, track, viewChanged } from "./tracking";
import { store } from "./format";

export type Role = "owner" | "pro" | "biz";
export type Msg =
  | { who: "u"; text: string }
  | { who: "a"; text: string; opts?: string[] }
  | { who: "res"; level: Livello | null; advice: string[]; cat: Categoria; at: string; saved?: boolean };

type Params = Record<string, string | number | undefined>;
type Hist = { view: string; tab: string; params: Params };

export const TABS: Record<Role, string[]> = {
  owner: ["home", "pet", "servizi", "ai", "reward", "social", "altro"],
  pro: ["dash", "richieste", "agenda", "vetrina", "altro"],
  biz: ["dash", "insight", "powered", "campagne", "altro"],
};

type State = {
  role: Role | null;
  view: string;
  tab: string;
  params: Params;
  hist: Hist[];
  demo: boolean;
  pet: Pet | null;
  plan: string;
  esigenze: Esigenza[];
  promemoria: Promemoria[];
  triageSalvati: { level: Livello | null; at: string }[];
  chat: Msg[];
  busy: boolean;
  seg: Record<string, string>;
  cat: string;
  preiscritto: string[];
  accettate: string[];
  sheet: ReactNode | null;
  toast: string | null;
  call: string | null;
  demoPet: Pet;
  proTipo: ProTipo;
  vetSpec: string[];
  rw: RewardState;
  rwDemo: RewardState;
  social: { posizione: boolean; profilo: boolean; zona: boolean; amici: string[]; like: string[]; miei: { id: string; testo: string; quando: string }[] };
};

const petSalvato = store.get<Pet | null>("pet", null);
const initial: State = {
  role: null, view: "intro", tab: "", params: {}, hist: [],
  demo: false, pet: petSalvato, plan: store.get("plan", "Gratuito"),
  esigenze: ESIGENZE, promemoria: PROMEMORIA, triageSalvati: [],
  chat: [], busy: false, seg: {}, cat: "tutti",
  preiscritto: store.get<string[]>("pre", []), accettate: [],
  sheet: null, toast: null, call: null,
  demoPet: PET_ESEMPIO,
  proTipo: store.get<ProTipo>("proTipo", "vet"), vetSpec: store.get<string[]>("vetSpec", ["Medicina interna", "Dermatologia"]),
  rw: store.get<RewardState | null>("rw", null) ?? (petSalvato ? statoVuoto() : statoDemo("cane")),
  rwDemo: statoDemo("cane"),
  social: store.get("social", { posizione: false, profilo: true, zona: true, amici: ["v1", "v2"], like: [], miei: [] }),
};
export const ruoloSalvato = () => store.get<Role | null>("ruolo", null);

function useAppState() {
  const [s, setS] = useState<State>(initial);
  const up = useCallback((p: Partial<State> | ((s: State) => Partial<State>)) => setS((cur) => ({ ...cur, ...(typeof p === "function" ? p(cur) : p) })), []);
  const flow = useRef<{ f: Flow; i: number; score: number } | null>(null);
  const toastTimer = useRef<number>();

  const pet: Pet = s.demo ? s.demoPet : s.pet ?? PET_ESEMPIO;
  const rw: RewardState = s.demo ? s.rwDemo : s.rw;
  const premium = s.plan.startsWith("Avanzato");
  // aggiorna il percorso Reward giusto (demo in memoria, altrimenti salvato nel browser)
  const upRw = useCallback((f: (r: RewardState, cur: State) => RewardState) => setS((cur) => {
    if (cur.demo) return { ...cur, rwDemo: f(cur.rwDemo, cur) };
    const next = f(cur.rw, cur); store.set("rw", next); return { ...cur, rw: next };
  }), []);
  // navigazione del browser: il tasto Indietro del telefono o del browser torna alla schermata precedente
  const depth = useRef(0);
  const push = () => { try { history.pushState({ pv: ++depth.current }, ""); } catch { /* ok */ } };

  useEffect(() => {
    setTrackingContext({ role: s.role ?? "-", view: s.view, demo: s.demo });
  }, [s.role, s.view, s.demo]);

  const toast = useCallback((msg: string) => {
    up({ toast: msg });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => up({ toast: null }), 2600);
  }, [up]);

  const go = useCallback((view: string, params: Params = {}, pushHist = true) => {
    push();
    setS((cur) => {
      viewChanged(`${cur.role}:${view}`);
      return { ...cur, view, params, sheet: null, hist: pushHist ? [...cur.hist, { view: cur.view, tab: cur.tab, params: cur.params }] : cur.hist };
    });
  }, []);

  const tab = useCallback((id: string) => {
    push();
    setS((cur) => {
      viewChanged(`${cur.role}:${id}`);
      return { ...cur, tab: id, view: id, params: {}, hist: cur.role && id !== TABS[cur.role][0] ? [{ view: TABS[cur.role][0], tab: TABS[cur.role][0], params: {} }] : [], sheet: null };
    });
  }, []);

  // indietro "interno": schermata precedente, poi prima scheda, poi scelta del profilo
  const backInner = useCallback(() => {
    setS((cur) => {
      if (cur.sheet) return { ...cur, sheet: null };
      if (cur.call) return { ...cur, call: null };
      const h = cur.hist[cur.hist.length - 1];
      if (!h) {
        if (!cur.role || cur.view === "splash" || cur.view === "intro") return cur;
        viewChanged("splash");
        return { ...cur, role: null, view: "splash", tab: "", params: {}, hist: [] };
      }
      viewChanged(`${cur.role}:${h.view}`);
      return { ...cur, view: h.view, tab: h.tab, params: h.params, hist: cur.hist.slice(0, -1), sheet: null };
    });
  }, []);
  const back = useCallback(() => { if (depth.current > 0) history.back(); else backInner(); }, [backInner]);
  useEffect(() => {
    const onPop = () => { depth.current = Math.max(0, depth.current - 1); backInner(); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [backInner]);

  const setRole = useCallback((role: Role, first?: string) => {
    const t = first ?? TABS[role][0];
    viewChanged(`${role}:${t}`);
    store.set("ruolo", role);
    push();
    up({ role, view: t, tab: TABS[role].includes(t) ? t : TABS[role][0], params: {}, hist: t !== TABS[role][0] && TABS[role].includes(t) ? [{ view: TABS[role][0], tab: TABS[role][0], params: {} }] : [], sheet: null });
  }, [up]);

  const resetRole = useCallback(() => {
    viewChanged("splash");
    store.set("ruolo", null);
    up({ role: null, view: "splash", tab: "", params: {}, hist: [], sheet: null, demo: false });
  }, [up]);

  const addResult = (level: Livello | null, advice: string[], cat: Categoria): Msg => ({ who: "res", level, advice, cat, at: new Date().toISOString() });

  const userSays = useCallback((text: string) => {
    if (!text.trim()) return;
    if (!flow.current) {
      const f = pickFlow(text);
      flow.current = { f, i: 0, score: 0 };
      track("ai", "sim-avvio", { flow: f.id });
    } else {
      const q = flow.current.f.qs[flow.current.i - 1];
      const o = q?.[1].find((x) => x[0] === text);
      if (o) flow.current.score += o[1];
    }
    up((cur) => ({ chat: [...cur.chat, { who: "u", text }], busy: true }));
    window.setTimeout(() => {
      const fl = flow.current;
      if (!fl) return up({ busy: false });
      const extra: Msg[] = [];
      if (fl.i < fl.f.qs.length) {
        const [q, os] = fl.f.qs[fl.i];
        fl.i++;
        const pre = fl.i === 1 ? (fl.f.info ? "Ti aiuto volentieri. " : "Capito. Ti faccio qualche domanda per capire quanto è urgente. ") : "";
        extra.push({ who: "a", text: pre + q, opts: os.map((o) => o[0]) });
      } else {
        const lv = levelOf(fl.score, fl.f);
        extra.push(addResult(lv, adviceOf(fl.f, lv), fl.f.cat));
        track("ai", "sim-esito", { flow: fl.f.id, lv: lv ?? "info" });
        flow.current = null;
      }
      up((cur) => ({ chat: [...cur.chat, ...extra], busy: false }));
    }, 650);
  }, [up]);

  const newChat = useCallback(() => {
    flow.current = null;
    up({ chat: [] });
  }, [up]);

  const loadDemoTriage = useCallback(() => {
    flow.current = null;
    const f = pickFlow("zoppica");
    up((cur) => ({
      chat: [
        { who: "u", text: `${(cur.demo ? cur.demoPet : cur.pet ?? PET_ESEMPIO).nome} zoppica dalla zampa posteriore da ieri` },
        { who: "a", text: "Capito. Ti faccio qualche domanda per capire quanto è urgente. Da quanto tempo zoppica?" },
        { who: "u", text: "Da ieri" },
        { who: "a", text: "Appoggia la zampa?" },
        { who: "u", text: "Poco" },
        { who: "a", text: "Vedi gonfiore, una ferita o dolore al tocco?" },
        { who: "u", text: "Gonfiore o dolore lieve" },
        addResult("giallo", adviceOf(f, "giallo"), "vet"),
      ],
    }));
  }, [up]);

  // PERCORSO REWARD: le regole sono in rewards.ts (CONFIG); qui solo le azioni.
  const rwActions = useMemo(() => ({
    rwObiettivo: (id: string, sp: Pet["specie"]) => upRw((r) => ({ ...r, obiettivo: id, settimana: nuovoPiano(id, sp), sostituzioni: 0 })),
    // una sola registrazione per attività: un secondo tocco non aggiunge crediti
    rwRegistra: (i: number, metodo: Metodo, dettaglio?: string) => upRw((r) => {
      const slot = r.settimana[i];
      if (!slot || slot.reg || r.freeze) return r;
      const m = METODI[metodo];
      const stato = metodo === "qr" || metodo === "acquisto" ? "in-attesa" : m.simulato ? "simulata" : "valida";
      track("answer", "reward-attivita", { val: `${slot.attivita}/${metodo}/peso${m.peso}` });
      const settimana = r.settimana.map((x, k) => (k === i ? { ...x, reg: { metodo, peso: m.peso, stato, at: new Date().toISOString(), dettaglio } as const } : x));
      return { ...r, settimana };
    }),
    // convalida del partner o dell'organizzatore (simulata): solo allora il peso 3 conta
    rwConvalida: (i: number) => upRw((r) => {
      const slot = r.settimana[i];
      if (!slot?.reg || slot.reg.stato !== "in-attesa") return r;
      const settimana = r.settimana.map((x, k) => (k === i && x.reg ? { ...x, reg: { ...x.reg, stato: "simulata" as const } } : x));
      return { ...r, settimana, peso3Tipi: Array.from(new Set([...r.peso3Tipi, slot.reg.metodo])) };
    }),
    rwQuizOk: () => upRw((r) => ({ ...r, peso3Tipi: Array.from(new Set([...r.peso3Tipi, "quiz" as Metodo])) })),
    rwSostituisci: (i: number, nuovo: string) => upRw((r) => {
      if (r.sostituzioni >= CONFIG.sostituzioniMax || r.settimana[i]?.reg) return r;
      const sponsor = r.settimana.filter((x) => ATTIVITA[x.attivita].sponsor).length;
      if (ATTIVITA[nuovo].sponsor && sponsor >= CONFIG.sponsorMaxPerPiano) return r;
      track("answer", "reward-sostituzione", { val: `${r.settimana[i].attivita}>${nuovo}` });
      return { ...r, sostituzioni: r.sostituzioni + 1, settimana: r.settimana.map((x, k) => (k === i ? { attivita: nuovo } : x)) };
    }),
    rwFreeze: () => upRw((r) => (r.freeze || r.freezeUsati >= CONFIG.freezeMax ? r : { ...r, freeze: true, freezeUsati: r.freezeUsati + 1 })),
    rwRiprendi: () => upRw((r) => ({ ...r, freeze: false })),
    // fine settimana (simulata): avanza solo con almeno 10 crediti e una conferma di peso 3
    rwChiudi: (sp: Pet["specie"]) => {
      const r = rw;
      if (r.freeze || !r.obiettivo) return null;
      const valida = settimanaValida(r.settimana);
      const n = r.settimaneValide + (valida ? 1 : 0);
      const prima = milestoneRaggiunte(r.settimaneValide).length, dopo = milestoneRaggiunte(n).length;
      const esito = { valida, crediti: crediti(r.settimana), conferme: conferme(r.settimana), milestone: dopo > prima ? milestoneRaggiunte(n)[dopo - 1] : null };
      track("answer", "reward-settimana", { val: `${valida ? "valida" : "non valida"}/${esito.crediti}c/${esito.conferme}p3` });
      upRw((cur) => ({ ...cur, settimaneValide: n, storico: [...cur.storico, { at: new Date().toISOString(), crediti: esito.crediti, peso3: esito.conferme, valida }], settimana: nuovoPiano(cur.obiettivo ?? "movimento", sp), sostituzioni: 0 }));
      return esito;
    },
    rwScegliPremio: (milestone: number, premio: string) => upRw((r) => {
      if (r.premi.some((x) => x.milestone === milestone)) return r; // un premio per traguardo, mai due volte
      const pr = PREMI.find((x) => x.id === premio);
      track("answer", "reward-premio", { val: `${milestone}/${premio}` });
      return { ...r, premi: [...r.premi, { milestone, premio, stato: "scelto" }], accessori: pr?.accessorio ? Array.from(new Set([...r.accessori, pr.accessorio])) : r.accessori,
        peso3Tipi: pr?.tipo === "valore" && pr.requisito ? r.peso3Tipi.filter((x) => x !== pr.requisito) : r.peso3Tipi };
    }),
    rwRiscatta: (milestone: number) => upRw((r) => ({ ...r, premi: r.premi.map((x) => (x.milestone === milestone ? { ...x, stato: "riscattato" as const } : x)) })),
    rwChallenge: (id: string) => upRw((r) => ({ ...r, challenge: r.challenge.includes(id) ? r.challenge : [...r.challenge, id] })),
    rwCandidatura: () => upRw((r) => ({ ...r, candidatura: true })),
    rwRicomincia: () => upRw(() => statoVuoto()),
    obiettivoNome: () => OBIETTIVI.find((o) => o.id === rw.obiettivo)?.nome ?? "",
  }), [upRw, rw]);

  const actions = useMemo(() => ({
    up, go, tab, back, setRole, resetRole, toast, userSays, newChat, loadDemoTriage,
    setProTipo: (t: ProTipo, spec?: string[]) => { store.set("proTipo", t); if (spec) store.set("vetSpec", spec); up((c) => ({ proTipo: t, vetSpec: spec ?? c.vetSpec })); },
    setSocial: (p: Partial<State["social"]>) => up((c) => { const social = { ...c.social, ...p }; store.set("social", social); return { social }; }),
    startDemo: () => up({ demo: true, demoPet: PET_ESEMPIO, rwDemo: statoDemo("cane"), chat: [] }),
    openSheet: (node: ReactNode) => up({ sheet: node }),
    closeSheet: () => up({ sheet: null }),
    setSeg: (k: string, v: string) => up((cur) => ({ seg: { ...cur.seg, [k]: v } })),
    savePet: (p: Pet, nuovo?: boolean) => setS((cur) => {
      if (cur.demo) return { ...cur, demoPet: p };
      store.set("pet", p);
      if (nuovo) { const r = statoVuoto(); store.set("rw", r); return { ...cur, pet: p, rw: r }; }
      return { ...cur, pet: p };
    }),
    setPlan: (p: string) => { store.set("plan", p); up({ plan: p }); },
    togglePre: (id: string) => up((cur) => {
      const on = cur.preiscritto.includes(id);
      const pre = on ? cur.preiscritto.filter((x) => x !== id) : [...cur.preiscritto, id];
      store.set("pre", pre);
      track("answer", "preiscrizione", { val: id + (on ? "-annullata" : "") });
      return { preiscritto: pre };
    }),
    saveTriage: (i: number) => up((cur) => {
      const m = cur.chat[i];
      if (!m || m.who !== "res" || m.saved) return {};
      track("answer", "triage-salvato", { val: m.level ?? "info" });
      const chat = cur.chat.map((x, k) => (k === i ? { ...m, saved: true } : x));
      return { chat, triageSalvati: [{ level: m.level, at: m.at }, ...cur.triageSalvati] };
    }),
  }), [up, go, tab, back, setRole, resetRole, toast, userSays, newChat, loadDemoTriage]);

  return { s, pet, rw, premium, ...actions, ...rwActions };
}

type AppCtx = ReturnType<typeof useAppState>;
const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const v = useAppState();
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export const useApp = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp fuori da AppProvider");
  return v;
};
