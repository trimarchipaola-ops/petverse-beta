// STATO E NAVIGAZIONE — logica, da non modificare per la grafica.
// Le schermate leggono lo stato con useApp() e chiamano le azioni esposte qui.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ESIGENZE, PET_ESEMPIO, PROMEMORIA, type Categoria, type Esigenza, type Livello, type Pet, type Promemoria } from "@/data/sample";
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
  owner: ["home", "pet", "ai", "servizi", "altro"],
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
};

const initial: State = {
  role: null, view: "splash", tab: "", params: {}, hist: [],
  demo: false, pet: store.get<Pet | null>("pet", null), plan: store.get("plan", "Gratuito"),
  esigenze: ESIGENZE, promemoria: PROMEMORIA, triageSalvati: [],
  chat: [], busy: false, seg: {}, cat: "tutti",
  preiscritto: store.get<string[]>("pre", []), accettate: [],
  sheet: null, toast: null, call: null,
};

function useAppState() {
  const [s, setS] = useState<State>(initial);
  const up = useCallback((p: Partial<State> | ((s: State) => Partial<State>)) => setS((cur) => ({ ...cur, ...(typeof p === "function" ? p(cur) : p) })), []);
  const flow = useRef<{ f: Flow; i: number; score: number } | null>(null);
  const toastTimer = useRef<number>();

  const pet: Pet = s.demo ? PET_ESEMPIO : s.pet ?? PET_ESEMPIO;

  useEffect(() => {
    setTrackingContext({ role: s.role ?? "-", view: s.view, demo: s.demo });
  }, [s.role, s.view, s.demo]);

  const toast = useCallback((msg: string) => {
    up({ toast: msg });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => up({ toast: null }), 2600);
  }, [up]);

  const go = useCallback((view: string, params: Params = {}, push = true) => {
    setS((cur) => {
      viewChanged(`${cur.role}:${view}`);
      return { ...cur, view, params, sheet: null, hist: push ? [...cur.hist, { view: cur.view, tab: cur.tab, params: cur.params }] : cur.hist };
    });
  }, []);

  const tab = useCallback((id: string) => {
    setS((cur) => {
      viewChanged(`${cur.role}:${id}`);
      return { ...cur, tab: id, view: id, params: {}, hist: [], sheet: null };
    });
  }, []);

  const back = useCallback(() => {
    setS((cur) => {
      const h = cur.hist[cur.hist.length - 1];
      const first = cur.role ? TABS[cur.role][0] : "splash";
      const next = h ?? { view: first, tab: first, params: {} };
      viewChanged(`${cur.role}:${next.view}`);
      return { ...cur, view: next.view, tab: next.tab, params: next.params, hist: cur.hist.slice(0, -1), sheet: null };
    });
  }, []);

  const setRole = useCallback((role: Role, first?: string) => {
    const t = first ?? TABS[role][0];
    viewChanged(`${role}:${t}`);
    up({ role, view: t, tab: TABS[role].includes(t) ? t : TABS[role][0], params: {}, hist: [], sheet: null });
  }, [up]);

  const resetRole = useCallback(() => {
    viewChanged("splash");
    up({ role: null, view: "splash", tab: "", params: {}, hist: [], sheet: null });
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
    up({
      chat: [
        { who: "u", text: "Tobia zoppica dalla zampa posteriore da ieri" },
        { who: "a", text: "Capito. Ti faccio qualche domanda per capire quanto è urgente. Da quanto tempo zoppica?" },
        { who: "u", text: "Da ieri" },
        { who: "a", text: "Appoggia la zampa?" },
        { who: "u", text: "Poco" },
        { who: "a", text: "Vedi gonfiore, una ferita o dolore al tocco?" },
        { who: "u", text: "Gonfiore o dolore lieve" },
        addResult("giallo", adviceOf(f, "giallo"), "vet"),
      ],
    });
  }, [up]);

  const actions = useMemo(() => ({
    up, go, tab, back, setRole, resetRole, toast, userSays, newChat, loadDemoTriage,
    openSheet: (node: ReactNode) => up({ sheet: node }),
    closeSheet: () => up({ sheet: null }),
    setSeg: (k: string, v: string) => up((cur) => ({ seg: { ...cur.seg, [k]: v } })),
    savePet: (p: Pet) => { store.set("pet", p); up({ pet: p }); },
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

  return { s, pet, ...actions };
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
