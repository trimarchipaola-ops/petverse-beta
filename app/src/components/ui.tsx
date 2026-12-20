// COMPONENTI GRAFICI DI BASE — qui Lovable può intervenire liberamente sullo stile.
// Regola: mantenere le props e l'attributo data-t (serve alla registrazione anonima dei tocchi).
import type { ReactNode } from "react";
import {
  Apple, ArrowRight, Bath, BadgeCheck, Bell, BellOff, Building2, CalendarDays, CalendarHeart, Camera, Cat, ChartColumn, Check, ChevronLeft,
  ChevronRight, CirclePlus, Clock, Copy, Crown, Dog, Ellipsis, Euro, FileText, Footprints, GraduationCap, HeartHandshake, House, Inbox, Info,
  LayoutDashboard, Lock, Megaphone, MessageCircle, MessageSquareHeart, Mic, PawPrint, Phone, PhoneOff, Play, Plug, Plus, Presentation, Rabbit,
  RefreshCw, Repeat, ScanLine, Scissors, Send, Share2, Shield, ShieldCheck, ShieldPlus, Soup, Sparkles, Star, Stethoscope, Sun, Syringe,
  TrendingUp, UserRound, Users, Video, X, Trophy, Gift, Pause, Snowflake, MapPin, Search, Heart, Volume2, VolumeX, UserPlus, Image, Upload,
  WandSparkles, QrCode, Receipt, ShoppingBag, Navigation, Target, Award, Medal, CalendarClock, Hand, Hourglass, Eye, EyeOff, RotateCcw, Timer,
  PartyPopper, Moon, Smile, Globe, ChevronDown, Newspaper, CircleCheck, CircleDashed, Layers, type LucideIcon,
} from "lucide-react";
import type { Livello } from "@/data/sample";
import { iniziali } from "@/lib/format";
import type { Av } from "@/lib/avatars";

const ICONS: Record<string, LucideIcon> = {
  apple: Apple, "arrow-right": ArrowRight, bath: Bath, "badge-check": BadgeCheck, bell: Bell, "bell-off": BellOff, "building-2": Building2,
  "calendar-days": CalendarDays, "calendar-heart": CalendarHeart, camera: Camera, cat: Cat, "chart-column": ChartColumn, check: Check,
  "chevron-left": ChevronLeft, "chevron-right": ChevronRight, "circle-plus": CirclePlus, clock: Clock, copy: Copy, crown: Crown, dog: Dog,
  ellipsis: Ellipsis, euro: Euro, "file-text": FileText, footprints: Footprints, "graduation-cap": GraduationCap, "heart-handshake": HeartHandshake,
  house: House, inbox: Inbox, info: Info, "layout-dashboard": LayoutDashboard, lock: Lock, megaphone: Megaphone, "message-circle": MessageCircle,
  "message-square-heart": MessageSquareHeart, mic: Mic, "paw-print": PawPrint, phone: Phone, "phone-off": PhoneOff, play: Play, plug: Plug,
  plus: Plus, presentation: Presentation, rabbit: Rabbit, "refresh-cw": RefreshCw, repeat: Repeat, "scan-line": ScanLine, scissors: Scissors,
  send: Send, "share-2": Share2, shield: Shield, "shield-check": ShieldCheck, "shield-plus": ShieldPlus, soup: Soup, sparkles: Sparkles,
  star: Star, stethoscope: Stethoscope, sun: Sun, syringe: Syringe, "trending-up": TrendingUp, "user-round": UserRound, users: Users,
  video: Video, x: X, trophy: Trophy, gift: Gift, pause: Pause, snowflake: Snowflake, "map-pin": MapPin, search: Search, heart: Heart,
  "volume-2": Volume2, "volume-x": VolumeX, "user-plus": UserPlus, image: Image, upload: Upload, wand: WandSparkles, "qr-code": QrCode,
  receipt: Receipt, "shopping-bag": ShoppingBag, navigation: Navigation, target: Target, award: Award, medal: Medal, "calendar-clock": CalendarClock,
  hand: Hand, hourglass: Hourglass, eye: Eye, "eye-off": EyeOff, "rotate-ccw": RotateCcw, timer: Timer, party: PartyPopper, moon: Moon, smile: Smile,
  globe: Globe, "chevron-down": ChevronDown, newspaper: Newspaper, "circle-check": CircleCheck, "circle-dashed": CircleDashed, layers: Layers,
};

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const C = ICONS[name] ?? Sparkles;
  return <C className={className} aria-hidden="true" />;
}

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

type BtnProps = { children: ReactNode; onClick?: () => void; variant?: "primary" | "grad" | "ghost" | "danger"; small?: boolean; t?: string; disabled?: boolean; className?: string };
export function Button({ children, onClick, variant = "primary", small, t, disabled, className }: BtnProps) {
  return (
    <button
      type="button" data-t={t} disabled={disabled} onClick={onClick}
      className={cx(
        "flex items-center justify-center gap-2 rounded-[14px] font-semibold transition active:scale-[.98] disabled:opacity-50",
        small ? "min-h-10 px-3.5 text-[13.5px]" : "min-h-12 w-full",
        variant === "primary" && "bg-vio text-white shadow-[0_10px_24px_-12px_#7c3aed]",
        variant === "grad" && "bg-brand text-white shadow-[0_10px_26px_-10px_#d946ef]",
        variant === "ghost" && "border border-line bg-card2 text-ink",
        variant === "danger" && "bg-red-500 text-white",
        className,
      )}
    >
      {children}
    </button>
  );
}

export const Card = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx("rounded-xl2 border border-white/[.06] bg-[linear-gradient(180deg,#1b1926,#15141d)] p-3.5 shadow-[0_10px_30px_-18px_#000]", className)}>{children}</div>
);

export const H2 = ({ children, action, onAction, t }: { children: ReactNode; action?: string; onAction?: () => void; t?: string }) => (
  <div className="mb-2.5 mt-5 flex items-baseline justify-between">
    <h2 className="font-display text-[15px] font-semibold">{children}</h2>
    {action && <button type="button" data-t={t} onClick={onAction} className="text-xs font-medium text-vio2">{action}</button>}
  </div>
);

type ItemProps = { icon?: string; title: ReactNode; sub?: ReactNode; onClick?: () => void; right?: ReactNode; t?: string; leading?: ReactNode };
export function Item({ icon, title, sub, onClick, right, t, leading }: ItemProps) {
  const inner = (
    <>
      {leading ?? (icon && <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[linear-gradient(135deg,#3b1d75,#24163f)] text-[#c4a1ff] ring-1 ring-white/[.06]"><Icon name={icon} /></span>)}
      <span className="min-w-0 flex-1">
        <b className="block text-sm font-semibold">{title}</b>
        {sub && <span className="block text-[12.5px] text-mute">{sub}</span>}
      </span>
      {right ?? (onClick && <Icon name="chevron-right" className="h-5 w-5 text-dim" />)}
    </>
  );
  const cls = "flex w-full items-center gap-3 rounded-2xl border border-white/[.06] bg-[linear-gradient(180deg,#1b1926,#15141d)] px-3.5 py-3 text-left shadow-[0_8px_24px_-18px_#000] transition active:scale-[.99] [&+&]:mt-2";
  return onClick ? <button type="button" data-t={t} onClick={onClick} className={cls}>{inner}</button> : <div className={cls}>{inner}</div>;
}

export const Chip = ({ children, on, onClick, t }: { children: ReactNode; on?: boolean; onClick?: () => void; t?: string }) => (
  <button type="button" data-t={t} onClick={onClick} className={cx("inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-[13px]", on ? "border-transparent bg-brand text-white shadow-[0_6px_18px_-8px_#d946ef]" : "border-line bg-card2")}>
    {children}
  </button>
);
export const Chips = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cx("flex flex-wrap gap-2", className)}>{children}</div>;

export function Seg({ value, options, onChange, t }: { value: string; options: [string, string][]; onChange: (v: string) => void; t: string }) {
  return (
    <div role="tablist" className="mb-3.5 mt-1.5 grid auto-cols-fr grid-flow-col gap-1 rounded-[14px] border border-line bg-card p-1">
      {options.map(([id, l]) => (
        <button key={id} role="tab" type="button" data-t={`${t}:${id}`} onClick={() => onChange(id)} className={cx("min-h-[38px] rounded-[10px] text-[13px] font-semibold", value === id ? "bg-[linear-gradient(135deg,#5b21b6,#7c3aed)] text-white shadow-[0_6px_16px_-8px_#7c3aed]" : "text-mute")}>{l}</button>
      ))}
    </div>
  );
}

export const Badge = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cx("inline-flex items-center gap-1 rounded-full bg-deep px-2.5 py-0.5 text-[11px] font-semibold text-[#d8c4ff]", className)}>{children}</span>
);

const LVC: Record<Livello, string> = { verde: "bg-[#0f2e1c] text-green-400", giallo: "bg-[#352a05] text-yellow-400", rosso: "bg-[#3a0d12] text-red-400" };
export const LevelBadge = ({ level }: { level: Livello | null }) =>
  level ? (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold", LVC[level])}>
      <i className="h-2 w-2 rounded-full bg-current" />{level[0].toUpperCase() + level.slice(1)}
    </span>
  ) : <Badge>Consiglio</Badge>;

export const PetAvatar = ({ av, size = 56, className, ring }: { av: Av; size?: number; className?: string; ring?: boolean }) => (
  <span style={{ width: size, height: size }} className={cx("relative grid flex-none place-items-center", ring && "rounded-full bg-brand p-[2px]", className)}>
    <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#7c3aed_0,#3b1d75_55%,#1a1030_100%)]">
      {av.fit === "portrait"
        ? <img src={av.src} alt="" className="h-full w-full object-cover" />
        : <img src={av.src} alt="" style={{ filter: av.filter || undefined }} className="h-[90%] w-[90%] translate-y-[6%] object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,.45)]" />}
    </span>
  </span>
);
// figura intera del pet su alone viola, per le schermate "hero" (statica: l'avatar interattivo è in Avatar.tsx)
export const PetFigure = ({ av, size = 150, className }: { av: Av; size?: number; className?: string }) => (
  <span style={{ width: size, height: size }} className={cx("relative grid flex-none place-items-center", className)}>
    <span className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,#a855f7aa_0,#7c3aed55_45%,transparent_70%)] blur-md" />
    <span className="absolute bottom-[6%] h-[10%] w-[55%] rounded-[50%] bg-black/50 blur-md" />
    {av.fit === "portrait"
      ? <img src={av.src} alt="" className="absolute inset-[7%] h-[86%] w-[86%] rounded-full object-cover ring-2 ring-vio2/60" />
      : <img src={av.src} alt="" style={{ filter: av.filter || undefined }} className="absolute inset-[4%] h-[92%] w-[92%] animate-float object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,.5)]" />}
  </span>
);
export const Initials = ({ name, size = 52 }: { name: string; size?: number }) => (
  <div style={{ width: size, height: size, fontSize: Math.round(size / 2.8) }} className="grid flex-none place-items-center rounded-full bg-[radial-gradient(circle_at_50%_30%,#c084fc,#6d28d9_55%,#3b1d75)] font-display font-semibold ring-2 ring-white/10">{iniziali(name)}</div>
);

export const Bars = ({ rows, unit = "%" }: { rows: [string, number][]; unit?: string }) => (
  <div>
    {rows.map(([l, v]) => (
      <div key={l} className="my-1.5 grid grid-cols-[118px_1fr_40px] items-center gap-2 text-[12.5px]">
        <span>{l}</span>
        <span className="h-2 overflow-hidden rounded-full bg-[#24213a]"><i className="block h-full rounded-full bg-brand" style={{ width: `${v}%` }} /></span>
        <span className="text-mute">{v}{unit}</span>
      </div>
    ))}
  </div>
);

export function Ring({ pct, size = 96 }: { pct: number; size?: number }) {
  const r = 40, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" style={{ width: size, height: size }} className="flex-none">
      <defs><linearGradient id="pvring" x1="0" x2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#fb7185" /></linearGradient></defs>
      <circle cx="50" cy="50" r={r} stroke="#24213a" strokeWidth="9" fill="none" />
      <circle cx="50" cy="50" r={r} stroke="url(#pvring)" strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 50 50)" />
      <text x="50" y="56" textAnchor="middle" fill="#f6f4ff" fontFamily="Montserrat" fontWeight="600" fontSize="20">{pct}%</text>
    </svg>
  );
}

export function WeightChart({ pts }: { pts: [string, number][] }) {
  const w = 300, h = 120, pad = 22, max = Math.max(...pts.map((p) => p[1])) * 1.15;
  const xy = pts.map((p, i) => [pad + (i * (w - 2 * pad)) / (pts.length - 1), h - pad - (p[1] / max) * (h - 2 * pad)]);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full">
      <polyline points={xy.map((p) => p.join(",")).join(" ")} fill="none" stroke="#a855f7" strokeWidth="3" strokeLinejoin="round" />
      {xy.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="4" fill="#fb7185" />
          <text x={p[0]} y={p[1] - 9} textAnchor="middle" fill="#cfc9ea" fontSize="10">{String(pts[i][1]).replace(".", ",")}</text>
          <text x={p[0]} y={h - 5} textAnchor="middle" fill="#77748f" fontSize="10">{pts[i][0]}</text>
        </g>
      ))}
    </svg>
  );
}

export const Progress = ({ value, max, className }: { value: number; max: number; className?: string }) => (
  <span className={cx("block h-2 overflow-hidden rounded-full bg-[#24213a]", className)}><i className="block h-full rounded-full bg-brand transition-all" style={{ width: `${Math.min(100, (value / Math.max(1, max)) * 100)}%` }} /></span>
);

export function Toggle({ on, onChange, label, sub, t }: { on: boolean; onChange: (v: boolean) => void; label: string; sub?: string; t: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} data-t={t} onClick={() => onChange(!on)} className="flex w-full items-center gap-3 rounded-2xl border border-white/[.06] bg-[linear-gradient(180deg,#1b1926,#15141d)] px-3.5 py-3 text-left [&+&]:mt-2">
      <span className="min-w-0 flex-1"><b className="block text-sm font-semibold">{label}</b>{sub && <span className="block text-[12.5px] text-mute">{sub}</span>}</span>
      <span className={cx("relative h-7 w-12 flex-none rounded-full transition", on ? "bg-vio" : "bg-[#2a2838]")}><i className={cx("absolute top-1 h-5 w-5 rounded-full bg-white transition-all", on ? "left-6" : "left-1")} /></span>
    </button>
  );
}

export const SampleNote = () => <p className="mt-2.5 text-[11.5px] text-dim">Dati di esempio: nomi, prezzi e numeri sono inventati per la beta.</p>;
export const Note = ({ children }: { children: ReactNode }) => <p className="mt-2.5 text-[11.5px] text-dim">{children}</p>;

export const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="mt-3 block"><span className="mb-1.5 block text-[12.5px] text-mute">{label}</span>{children}</label>
);
export const inputCls = "min-h-[46px] w-full rounded-xl border border-line bg-card px-3 py-2.5 text-base outline-none focus:border-vio2";

export const Wordmark = ({ size = 15 }: { size?: number }) => (
  <span className="font-display font-light" style={{ fontSize: size, letterSpacing: ".3em" }}>
    PET<span className="bg-brand bg-clip-text font-medium text-transparent">VERSE</span>
  </span>
);
export const GradText = ({ children }: { children: ReactNode }) => <span className="bg-brand bg-clip-text text-transparent">{children}</span>;
