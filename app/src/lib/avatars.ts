// AVATAR DEI PET — nessun codice da toccare per cambiarli.
// L'app legge in automatico tutte le immagini in src/assets/avatars/ e le abbina per nome:
//   - prima la razza:  "shiba-inu.jpg", "maine-coon.png", "ariete-nano.png" ...
//   - poi la specie:   "cane.webp", "gatto.webp", "coniglio.webp", "altro.webp"
// Formato: PNG o WEBP con sfondo trasparente = figura intera (mostrata su un alone viola);
//          JPG = ritratto quadrato, ritagliato nel cerchio.
// Le miniature delle razze nella scelta della razza sono in src/assets/razze/ (stessa regola dei nomi).
import type { Pet, Specie } from "@/data/sample";

export type Av = { src: string; fit: "figure" | "portrait" };

const load = (files: Record<string, string>) => {
  const out: Record<string, Av> = {};
  for (const [path, src] of Object.entries(files)) {
    const name = path.split("/").pop()!.replace(/\.[^.]+$/, "");
    out[name] = { src, fit: /\.jpe?g$/i.test(path) ? "portrait" : "figure" };
  }
  return out;
};
const AV = load(import.meta.glob("../assets/avatars/*.{png,webp,jpg,jpeg}", { eager: true, import: "default" }) as Record<string, string>);
const THUMB = load(import.meta.glob("../assets/razze/*.{png,webp,jpg,jpeg}", { eager: true, import: "default" }) as Record<string, string>);

export const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const AVATAR_SPECIE: Record<Specie, Av> = { cane: AV.cane, gatto: AV.gatto, coniglio: AV.coniglio, altro: AV.altro };

// avatar grande del pet: razza se c'è, altrimenti specie
export const avatarOf = (p: Pick<Pet, "specie" | "razza">): Av => AV[slug(p.razza)] ?? AVATAR_SPECIE[p.specie] ?? AV.altro;

// miniatura per la scelta della razza (se manca, la scheda mostra solo il nome)
export const razzaThumb = (razza: string): string | undefined => THUMB[slug(razza)]?.src ?? AV[slug(razza)]?.src;
