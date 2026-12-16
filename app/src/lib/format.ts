// Piccole utilità di formattazione in italiano.
export const dt = (d: Date | string) => new Date(d).toLocaleDateString("it-IT", { day: "numeric", month: "short" });
export const dtl = (d: Date | string) => new Date(d).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" });
export const tra = (d: Date | string) => {
  const n = Math.round((new Date(d).getTime() - Date.now()) / 864e5);
  if (n <= 0) return "oggi";
  if (n === 1) return "domani";
  if (n < 14) return `tra ${n} giorni`;
  if (n < 60) return `tra ${Math.round(n / 7)} settimane`;
  return `tra ${Math.round(n / 30)} mesi`;
};
export const euro = (n?: number) => `${n ?? "-"} €`;
export const km = (n: number | null) => (n == null ? "Solo online" : `${String(n).replace(".", ",")} km`);
export const iniziali = (s: string) => s.replace(/^(Dr\.ssa|Dr\.)\s/, "").split(" ").map((w) => w[0]).join("").slice(0, 2);
export const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const store = {
  get<T>(k: string, d: T): T {
    try {
      const v = localStorage.getItem("pv_" + k);
      return v ? (JSON.parse(v) as T) : d;
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem("pv_" + k, JSON.stringify(v));
    } catch {
      /* archiviazione non disponibile */
    }
  },
};
