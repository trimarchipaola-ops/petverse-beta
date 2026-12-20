// AVATAR DEI PET — stile Soft Cartoon 3D (documento 01 di Olimpia, Brand & Avatar Design Guidelines).
// Le immagini sono in src/assets/avatar3d/ con nome "specie-posa.webp" (cane-idle, gatto-riposo…)
// e vengono lette in automatico: per aggiungere una posa basta aggiungere il file.
// Pose usate: idle, curioso, gioco, riposo, carezza (gatto), scrollata (cane), bandana/coroncina/medaglia (cane).
// Le specie senza modello 3D ("altro") usano le immagini di src/assets/avatars/.
import type { AvatarCfg, Pet, Specie } from "@/data/sample";
import { leggiFoto } from "./avatarFoto";

export type Av = { src: string; fit: "figure" | "portrait"; filter?: string; scale?: number };

const files = (g: Record<string, string>) => {
  const out: Record<string, string> = {};
  for (const [p, src] of Object.entries(g)) out[p.split("/").pop()!.replace(/\.[^.]+$/, "")] = src;
  return out;
};
const F3D = files(import.meta.glob("../assets/avatar3d/*.{png,webp}", { eager: true, import: "default" }) as Record<string, string>);
const OLD = files(import.meta.glob("../assets/avatars/*.{png,webp,jpg,jpeg}", { eager: true, import: "default" }) as Record<string, string>);

export const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const HA_MODELLO = (sp: Specie) => sp !== "altro";
export const MODELLO: Record<Specie, string> = { cane: "Volpino di Pomerania", gatto: "British Shorthair", coniglio: "Ariete nano", altro: "Modello generico" };

// colore del mantello: variazioni del modello base (nella versione definitiva un modello per razza)
export const MANTELLI: Record<Specie, [string, string, string][]> = {
  cane: [["originale", "Rame", ""], ["crema", "Crema", "saturate(.45) brightness(1.18)"], ["cioccolato", "Cioccolato", "brightness(.62) saturate(.9) contrast(1.08)"], ["nero", "Nero focato", "grayscale(.85) brightness(.42) contrast(1.35)"], ["bianco", "Bianco", "grayscale(1) brightness(1.45) contrast(.9)"]],
  gatto: [["originale", "Blu", ""], ["crema", "Crema", "sepia(.85) saturate(1.5) brightness(1.25)"], ["rosso", "Rosso", "sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(1.05)"], ["nero", "Nero", "brightness(.45) contrast(1.3)"], ["bianco", "Bianco", "grayscale(1) brightness(1.6) contrast(.85)"]],
  coniglio: [["originale", "Crema", ""], ["grigio", "Grigio", "grayscale(.95) brightness(.95)"], ["marrone", "Marrone", "sepia(.6) brightness(.68) saturate(1.3)"], ["bianco", "Bianco", "grayscale(1) brightness(1.2)"]],
  altro: [["originale", "Originale", ""]],
};
export const filtro = (sp: Specie, mantello?: string) => MANTELLI[sp].find((m) => m[0] === mantello)?.[2] ?? "";

// accessori: uno alla volta, il muso resta visibile. Free: base e bandana. Rewards: coroncina, medaglia. Premium: stagionali.
export const ACCESSORI: { id: string; nome: string; disp: "free" | "reward" | "premium" }[] = [
  { id: "base", nome: "Nessuno", disp: "free" },
  { id: "bandana", nome: "Bandana", disp: "free" },
  { id: "coroncina", nome: "Coroncina", disp: "reward" },
  { id: "medaglia", nome: "Medaglia del partner", disp: "reward" },
  { id: "sciarpa", nome: "Sciarpa d'inverno", disp: "premium" },
];

export type Posa = "idle" | "curioso" | "gioco" | "riposo" | "carezza" | "scrollata";
export const posaSrc = (sp: Specie, posa: Posa, accessorio = "base"): string | undefined => {
  if (sp === "altro") return undefined;
  if (posa === "idle" && sp === "cane" && F3D[`cane-${accessorio}`]) return F3D[`cane-${accessorio}`];
  return F3D[`${sp}-${posa}`];
};

const OLD_ALTRO: Record<string, string> = { criceto: "criceto", uccello: "uccello", rettile: "rettile" };
// immagine base della specie (anche senza avatar creato)
export const baseOf = (p: Pick<Pet, "specie" | "razza">): Av => {
  if (p.specie === "altro") return { src: OLD[OLD_ALTRO[slug(p.razza)] ?? "altro"] ?? OLD.altro, fit: "figure" };
  return { src: F3D[`${p.specie}-idle`], fit: "figure" };
};

// avatar del pet per le miniature: modello con mantello e accessorio scelti, altrimenti immagine base
// immagine generata dalla foto del pet, se c'è
export const fotoOf = (cfg?: AvatarCfg | null) => (cfg?.img ? leggiFoto(cfg.img) : undefined);

export const avatarOf = (p: Pick<Pet, "specie" | "razza" | "avatar">): Av => {
  const cfg = p.avatar;
  const f = fotoOf(cfg);
  if (f) return { src: f, fit: cfg?.opaco ? "portrait" : "figure", scale: cfg?.taglia };
  if (!cfg || p.specie === "altro") return baseOf(p);
  return { src: posaSrc(p.specie, "idle", cfg.accessorio) ?? baseOf(p).src, fit: "figure", filter: filtro(p.specie, cfg.mantello), scale: cfg.taglia };
};
export const avatarMantello = (sp: Specie, mantello: string): Av => ({ src: F3D[`${sp}-idle`] ?? OLD.altro, fit: "figure", filter: filtro(sp, mantello) });
export const AVATAR_SPECIE: Record<Specie, Av> = {
  cane: { src: F3D["cane-idle"], fit: "figure" }, gatto: { src: F3D["gatto-idle"], fit: "figure" },
  coniglio: { src: F3D["coniglio-idle"], fit: "figure" }, altro: { src: OLD.altro, fit: "figure" },
};

// dalla foto: colore medio della zona centrale → mantello più vicino (elaborazione locale, la foto non esce dal telefono)
const RIF: Record<Specie, [string, [number, number, number]][]> = {
  cane: [["originale", [190, 120, 60]], ["crema", [215, 190, 150]], ["cioccolato", [100, 65, 40]], ["nero", [45, 40, 40]], ["bianco", [235, 232, 228]]],
  gatto: [["originale", [120, 120, 135]], ["crema", [215, 190, 150]], ["rosso", [200, 120, 60]], ["nero", [40, 40, 45]], ["bianco", [235, 235, 235]]],
  coniglio: [["originale", [220, 200, 175]], ["grigio", [130, 130, 130]], ["marrone", [120, 85, 60]], ["bianco", [240, 240, 240]]],
  altro: [["originale", [128, 128, 128]]],
};
export async function mantelloDaFoto(file: File, sp: Specie): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = url; });
    const c = document.createElement("canvas"); c.width = 40; c.height = 40;
    const g = c.getContext("2d")!;
    g.drawImage(img, img.width * 0.3, img.height * 0.3, img.width * 0.4, img.height * 0.4, 0, 0, 40, 40);
    const d = g.getImageData(0, 0, 40, 40).data;
    let r = 0, gg = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; }
    const n = d.length / 4, m: [number, number, number] = [r / n, gg / n, b / n];
    let best = "originale", bd = Infinity;
    for (const [id, c3] of RIF[sp]) {
      const dist = (c3[0] - m[0]) ** 2 + (c3[1] - m[1]) ** 2 + (c3[2] - m[2]) ** 2;
      if (dist < bd) { bd = dist; best = id; }
    }
    return best;
  } catch {
    return "originale";
  } finally {
    URL.revokeObjectURL(url);
  }
}
export type { AvatarCfg };
