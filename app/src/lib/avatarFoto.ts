// AVATAR DALLA FOTO — trasformazione reale della foto in avatar Soft Cartoon 3D.
// Percorso: foto (max 3) → il telefono le rimpicciolisce e toglie i dati dello scatto (posizione GPS)
// → un collage viene inviato allo script Google (avatar_da_foto.gs), che tiene la chiave dell'AI
// → l'avatar torna come immagine con sfondo trasparente e viene salvato solo in questo browser.
// L'indirizzo dello script si imposta in public/config.json ("avatarEndpoint") o in VITE_PV_AVATAR_ENDPOINT.
// Se l'indirizzo manca, l'app usa la simulazione (colore del mantello sul modello della specie).
import { store } from "./format";

let cfgP: Promise<string> | null = null;
export function avatarEndpoint(): Promise<string> {
  if (!cfgP) {
    const env = (import.meta.env.VITE_PV_AVATAR_ENDPOINT as string) || "";
    cfgP = env ? Promise.resolve(env) : fetch("./config.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : {}))
      .then((c: { avatarEndpoint?: string }) => (c.avatarEndpoint || "").trim())
      .catch(() => "");
  }
  return cfgP;
}

const carica = (file: File) => new Promise<HTMLImageElement>((ok, ko) => {
  const url = URL.createObjectURL(file);
  const i = new Image();
  i.onload = () => { URL.revokeObjectURL(url); ok(i); };
  i.onerror = (e) => { URL.revokeObjectURL(url); ko(e); };
  i.src = url;
});

// collage quadrato per foto (ritaglio centrale), ricodificato in JPEG: i metadati dello scatto non passano
export async function collage(files: File[], lato = 640): Promise<string> {
  const imgs = await Promise.all(files.slice(0, 3).map(carica));
  const c = document.createElement("canvas");
  c.width = lato * imgs.length; c.height = lato;
  const g = c.getContext("2d")!;
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, c.width, c.height);
  imgs.forEach((im, k) => {
    const s = Math.min(im.width, im.height);
    g.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, k * lato, 0, lato, lato);
  });
  return c.toDataURL("image/jpeg", 0.86).split(",")[1];
}

// toglie i margini vuoti, riduce a 512 px e controlla se lo sfondo è davvero trasparente
async function riduci(b64png: string): Promise<{ src: string; opaco: boolean }> {
  const im = await new Promise<HTMLImageElement>((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = "data:image/png;base64," + b64png; });
  const w = im.width, h = im.height;
  const c0 = document.createElement("canvas"); c0.width = w; c0.height = h;
  const g0 = c0.getContext("2d")!;
  g0.drawImage(im, 0, 0);
  const d = g0.getImageData(0, 0, w, h).data;
  const a = (x: number, y: number) => d[(y * w + x) * 4 + 3];
  const opaco = [a(2, 2), a(w - 3, 2), a(2, h - 3), a(w - 3, h - 3)].every((v) => v > 240);
  let x0 = 0, y0 = 0, x1 = w - 1, y1 = h - 1;
  if (!opaco) {
    x0 = w; y0 = h; x1 = 0; y1 = 0;
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (a(x, y) > 16) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 <= x0 || y1 <= y0) { x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1; }
  }
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  const k = Math.min(1, 512 / Math.max(bw, bh));
  const c = document.createElement("canvas"); c.width = Math.round(bw * k); c.height = Math.round(bh * k);
  c.getContext("2d")!.drawImage(c0, x0, y0, bw, bh, 0, 0, c.width, c.height);
  const webp = c.toDataURL("image/webp", 0.9);
  return { src: webp.startsWith("data:image/webp") ? webp : c.toDataURL("image/png"), opaco };
}

export type Esito = { ok: true; src: string; opaco: boolean } | { ok: false; errore: string };
export async function generaAvatar(files: File[], info: { specie: string; razza: string }): Promise<Esito> {
  const url = await avatarEndpoint();
  if (!url) return { ok: false, errore: "servizio non configurato" };
  try {
    const foto = await collage(files);
    const ctrl = new AbortController();
    const t = window.setTimeout(() => ctrl.abort(), 150000);
    // text/plain evita la richiesta preliminare del browser: è il formato che lo script Google accetta senza problemi
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ foto, n: Math.min(3, files.length), ...info }), signal: ctrl.signal });
    window.clearTimeout(t);
    const j = (await r.json()) as { ok: boolean; png?: string; errore?: string };
    if (!j.ok || !j.png) return { ok: false, errore: j.errore || "risposta vuota" };
    return { ok: true, ...(await riduci(j.png)) };
  } catch (e) {
    return { ok: false, errore: (e as Error)?.name === "AbortError" ? "tempo scaduto" : "rete non raggiungibile" };
  }
}

// immagine generata: in memoria per la demo, salvata nel browser per il pet vero
// "anteprima": l'immagine appena generata nell'editor, prima del salvataggio
export type FotoKey = "pet" | "demo" | "anteprima";
const mem: Record<string, string> = {};
export const leggiFoto = (k: FotoKey): string | undefined => mem[k] ?? (k === "pet" ? store.get<string | null>("avatarImg", null) ?? undefined : undefined);
export const salvaFoto = (k: FotoKey, src: string | null) => {
  if (src) mem[k] = src; else delete mem[k];
  if (k === "pet") store.set("avatarImg", src);
};
