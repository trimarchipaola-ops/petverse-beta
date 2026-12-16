// REGISTRAZIONE ANONIMA DELLE INTERAZIONI — logica, da non modificare per la grafica.
// Ogni visita ha un codice casuale; si registrano schermate, tocchi e risposte volontarie.
// Il testo scritto all'AI non viene mai salvato.
// Destinazioni: endpoint esterno (VITE_PV_ENDPOINT, es. Google Apps Script) e copia locale.
import { rid, store } from "./format";

export type Evento = { ts: string; ty: "tap" | "view" | "answer" | "ai"; n: string; r: string; v: string; d: 0 | 1; ms?: number; val?: string; [k: string]: unknown };

const ENDPOINT: string = (import.meta.env.VITE_PV_ENDPOINT as string) || "";
const device = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop";
const T = { sid: rid(), buf: [] as Evento[], sent: 0, pend: 0, viewKey: "splash", viewAt: Date.now() };
let ctx = { role: "-", view: "splash", demo: false };

export const setTrackingContext = (c: Partial<typeof ctx>) => {
  ctx = { ...ctx, ...c };
};

export function track(ty: Evento["ty"], n: string, x: Partial<Evento> = {}) {
  const e: Evento = { ts: new Date().toISOString(), ty, n: String(n).slice(0, 90), r: ctx.role, v: ctx.view, d: ctx.demo ? 1 : 0, ...x };
  T.buf.push(e);
  T.pend++;
  const loc = store.get<(Evento & { sid: string })[]>("log", []);
  loc.push({ sid: T.sid, ...e });
  store.set("log", loc.slice(-3000));
  if (T.pend >= 15) flush();
}

// Punto unico da sostituire per usare un altro backend (Supabase, Firebase, server proprio).
function sendBatch(batch: { sid: string; device: string; ev: Evento[] }) {
  if (!ENDPOINT || !batch.ev.length) return;
  try {
    fetch(ENDPOINT, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify(batch) });
  } catch {
    /* rete non disponibile */
  }
}

export function flush() {
  if (!T.pend) return;
  T.pend = 0;
  sendBatch({ sid: T.sid, device, ev: T.buf.slice(T.sent) });
  T.sent = T.buf.length;
  if (T.buf.length >= 200) {
    T.buf = [];
    T.sent = 0;
  }
}

export function viewChanged(key: string) {
  if (key === T.viewKey) return;
  track("view", T.viewKey, { ms: Date.now() - T.viewAt });
  T.viewKey = key;
  T.viewAt = Date.now();
  flush();
}

setInterval(flush, 20000);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    track("view", T.viewKey, { ms: Date.now() - T.viewAt, bg: 1 });
    T.viewAt = Date.now();
    flush();
  }
});

export const localLog = () => store.get<(Evento & { sid: string })[]>("log", []);
