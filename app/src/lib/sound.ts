// SUONI DELL'AVATAR — brevi, diversi per specie, generati nel browser (nessun file audio).
// Regole: nessuna musica, nessun suono a riposo o automatico ripetuto; interruttore persistente.
import { store } from "./format";

let ctx: AudioContext | null = null;
let muted = store.get<boolean>("muto", false);
const subs = new Set<(m: boolean) => void>();

export const isMuted = () => muted;
export const setMuted = (m: boolean) => { muted = m; store.set("muto", m); subs.forEach((f) => f(m)); };
export const onMute = (f: (m: boolean) => void) => { subs.add(f); return () => { subs.delete(f); }; };

const ac = () => {
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
};

// rumore filtrato: fruscio di orecchie o pelo
function fruscio(c: AudioContext, t0: number, dur: number, freq: number, gain = 0.18) {
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / len);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 0.9;
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(c.destination);
  src.start(t0);
}
// tono breve con inviluppo
function tono(c: AudioContext, t0: number, f0: number, f1: number, dur: number, type: OscillatorType = "sine", gain = 0.12) {
  const o = c.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}

export type Suono = "fruscio" | "fusa" | "zampe" | "verso" | "festa";
export function play(s: Suono) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t = c.currentTime + 0.01;
  if (s === "fruscio") { fruscio(c, t, 0.12, 2600); fruscio(c, t + 0.16, 0.12, 2300); }
  if (s === "zampe") { [0, 0.11, 0.22].forEach((k) => fruscio(c, t + k, 0.04, 900, 0.25)); }
  if (s === "verso") tono(c, t, 520, 880, 0.16, "triangle", 0.09);
  if (s === "fusa") {
    // fusa: rumore grave modulato, breve
    const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = 26;
    const lfo = c.createOscillator(); lfo.frequency.value = 2.2;
    const lg = c.createGain(); lg.gain.value = 0.05;
    const g = c.createGain(); g.gain.value = 0.06;
    const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 220;
    lfo.connect(lg).connect(g.gain); o.connect(f).connect(g).connect(c.destination);
    o.start(t); lfo.start(t); o.stop(t + 0.9); lfo.stop(t + 0.9);
  }
  if (s === "festa") { tono(c, t, 660, 990, 0.12, "triangle", 0.08); tono(c, t + 0.12, 880, 1320, 0.16, "triangle", 0.08); }
}

export const SUONO_SPECIE: Record<string, Suono> = { cane: "fruscio", gatto: "fusa", coniglio: "zampe", altro: "zampe" };
