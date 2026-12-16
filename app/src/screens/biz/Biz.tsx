// LATO AZIENDA: formule, insight, Powered by, campagne, altro — grafica libera per Lovable.
import { useState } from "react";
import { INSIGHT } from "@/data/sample";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { Badge, Bars, Button, Card, Chip, Chips, Field, GradText, H2, Icon, Item, Note, Seg, inputCls } from "@/components/ui";
import { CommonMore } from "../common/Common";

const interesse = (a: ReturnType<typeof useApp>, what: string) => { track("answer", "interesse", { val: what }); a.toast("Grazie, interesse registrato in forma anonima."); };

export function BizDashboard() {
  const a = useApp();
  const [sel, setSel] = useState<string[]>([]);
  const formule: [string, string, string, string][] = [
    ["insight", "chart-column", "Insight di mercato", "Bisogni, tendenze e stagionalità da dati aggregati e anonimi"],
    ["powered", "plug", "Powered by PetVerse", "L'assistente AI di PetVerse sul tuo sito e nel tuo e-commerce"],
    ["campagne", "megaphone", "Campagne mirate", "Contenuti informativi per segmenti di proprietari"],
    ["sponsor", "calendar-heart", "Eventi della community", "Sponsorizza incontri per specie e territorio"],
  ];
  return (
    <>
      <p className="mb-3 text-mute">Raggiungi i proprietari giusti senza entrare nei consigli dell'AI: il triage resta indipendente.</p>
      {formule.map(([id, ic, t, d]) => <Item key={id} icon={ic} title={t} sub={d} t={`formula:${id}`} onClick={() => (id === "sponsor" ? a.go("sponsor") : a.tab(id))} />)}
      <H2>Cosa ti interessa di più?</H2>
      <Chips>{["Insight di mercato", "Powered by", "Campagne mirate", "Eventi", "Pilota assicurativo", "Nessuna per ora"].map((c) => (
        <Chip key={c} on={sel.includes(c)} t="interesse-azienda" onClick={() => setSel((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]))}>{c}</Chip>
      ))}</Chips>
      <Button variant="grad" className="mt-3" t="interessi-invia" onClick={() => { if (!sel.length) return a.toast("Scegli almeno una voce"); track("answer", "interessi-azienda", { val: sel.join(" | ") }); a.toast("Grazie, preferenze registrate."); }}>Invia le preferenze</Button>
      <Note>Le risposte sono anonime e servono a capire quali formule sviluppare per prime.</Note>
    </>
  );
}

export function BizInsight() {
  const a = useApp();
  const seg = a.s.seg.ins ?? "bisogni";
  const map: Record<string, [string, [string, number][], string]> = {
    bisogni: ["Di cosa chiedono i proprietari", INSIGHT.bisogni, "Quota delle conversazioni con l'AI per tema"],
    specie: ["Per specie", INSIGHT.specie, "Profili attivi per specie"],
    stagioni: ["Stagionalità dei parassiti", INSIGHT.stagioni, "Domande su pulci e zecche, mese di picco = 100"],
    cibo: ["Come mangiano", INSIGHT.alimentazione, "Tipo di alimentazione dichiarato nel profilo"],
  };
  const [t, rows, d] = map[seg];
  return (
    <>
      <Seg value={seg} t="insight-seg" onChange={(v) => a.setSeg("ins", v)} options={[["bisogni", "Bisogni"], ["specie", "Specie"], ["stagioni", "Stagioni"], ["cibo", "Cibo"]]} />
      <Card><b className="font-display text-base font-semibold">{t}</b><div className="text-[12.5px] text-mute">{d}</div><Bars rows={rows} unit={seg === "stagioni" ? "" : "%"} /></Card>
      <H2>Distribuzione per area</H2>
      <Card><Bars rows={INSIGHT.aree} /></Card>
      <Card className="mt-3 flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="shield" className="h-5 w-5 flex-none" />Nella versione reale i dati sono sempre aggregati e anonimi, con soglie minime: mai riferiti a un singolo proprietario o animale.</Card>
      <Button variant="grad" className="mt-3" t="insight-report" onClick={() => interesse(a, "insight-report")}>Vorrei un report per il mio mercato</Button>
      <Note>Dati di esempio, non reali.</Note>
    </>
  );
}

export function BizPowered() {
  const a = useApp();
  const [brand, setBrand] = useState("Il tuo brand");
  const [col, setCol] = useState("#0f766e");
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="text-[12.5px] text-mute">L'assistente di PetVerse, con la sua base di conoscenza veterinaria e nutrizionale, dentro le schede prodotto del tuo sito.</p>
      <Field label="Nome del brand"><input className={inputCls} value={brand} maxLength={28} onChange={(e) => setBrand(e.target.value)} /></Field>
      <Field label="Colore del brand">
        <Chips>{["#0f766e", "#b91c1c", "#1d4ed8", "#7c3aed", "#c2410c"].map((c) => (
          <button key={c} type="button" data-t="powered-colore" aria-label={`Colore ${c}`} onClick={() => setCol(c)} className={`grid h-10 w-10 place-items-center rounded-full border ${col === c ? "border-white" : "border-line"}`}><span className="h-5 w-5 rounded-full" style={{ background: c }} /></button>
        ))}</Chips>
      </Field>
      <H2>Anteprima sul tuo sito</H2>
      <div className="overflow-hidden rounded-2xl bg-[#f6f3ee] text-[#222]">
        <div className="px-3.5 py-2.5 font-bold text-white" style={{ background: col }}>{brand || "Il tuo brand"}</div>
        <div className="px-3.5 py-3">
          <div className="grid h-[110px] place-items-center rounded-xl bg-[linear-gradient(135deg,#e9e3d8,#d6cfc2)] text-xs text-[#8a8172]">Foto del prodotto</div>
          <b className="mt-2.5 block">Crocchette Adult Mini 2 kg</b><span className="text-xs text-[#666]">Per cani adulti di taglia piccola</span>
        </div>
        {open ? (
          <div className="m-2.5 rounded-[14px] border border-[#ddd] bg-white p-2.5 text-[13px]">
            <b>Quanto ne do al mio cane di 7 kg?</b>
            <p className="my-1.5">La tabella in confezione è il punto di partenza. Dimmi età, attività e se è sterilizzato: adatto la razione e ti ricordo di ricontrollare il peso tra due settimane.</p>
            <span className="text-[11px] text-[#888]">Powered by PetVerse</span>
          </div>
        ) : (
          <button type="button" data-t="powered-demo" onClick={() => setOpen(true)} className="m-2.5 block w-[calc(100%-20px)] rounded-[14px] border border-[#ddd] bg-white p-2.5 text-left text-[13px]">
            <b style={{ color: col }}>Hai dubbi sulla razione?</b> Chiedi all'assistente<br /><span className="text-[11px] text-[#888]">Powered by PetVerse</span>
          </button>
        )}
      </div>
      <Card className="mt-3 text-[12.5px]"><b>Come funziona</b><ul className="mt-1 list-disc pl-[18px] text-mute"><li>Licenza mensile in base alle conversazioni.</li><li>Risposte basate su dati veterinari, senza denigrare altri prodotti.</li><li>Dati aggregati sulle domande dei tuoi clienti.</li></ul></Card>
      <Button variant="grad" className="mt-3" t="powered-interesse" onClick={() => interesse(a, "powered-by")}>Mi interessa il Powered by</Button>
      <Note>Prezzo da definire. Prodotto e brand di esempio.</Note>
    </>
  );
}

export function BizCampaigns() {
  const a = useApp();
  const [c, setC] = useState({ ob: "Informativa", sp: "Cani", eta: "Adulti", bis: "Alimentazione" });
  const base = ({ Cani: 62, Gatti: 31, Conigli: 4 } as Record<string, number>)[c.sp] ?? 50;
  const reach = Math.round(base * (({ Cuccioli: 0.22, Adulti: 0.55, Anziani: 0.23 } as Record<string, number>)[c.eta] ?? 0.5) * (({ Alimentazione: 0.6, "Pelle e parassiti": 0.35, Comportamento: 0.3 } as Record<string, number>)[c.bis] ?? 0.4) * 10) / 10;
  const group = (k: keyof typeof c, l: string, opts: string[]) => (
    <Field label={l}><Chips>{opts.map((o) => <Chip key={o} on={c[k] === o} t={`campagna-${k}:${o}`} onClick={() => setC((x) => ({ ...x, [k]: o }))}>{o}</Chip>)}</Chips></Field>
  );
  return (
    <>
      <p className="text-[12.5px] text-mute">Contenuti informativi per segmenti di proprietari. Le campagne non entrano mai nei consigli del triage.</p>
      {group("ob", "Obiettivo", ["Informativa", "Evento", "Campione omaggio"])}
      {group("sp", "Specie", ["Cani", "Gatti", "Conigli"])}
      {group("eta", "Età", ["Cuccioli", "Adulti", "Anziani"])}
      {group("bis", "Bisogno", ["Alimentazione", "Pelle e parassiti", "Comportamento"])}
      <Card className="mt-3.5 flex items-center"><div className="flex-1"><b>Pubblico stimato</b><div className="text-[12.5px] text-mute">Quota dei profili attivi nel segmento</div></div><b className="font-display text-[22px] font-semibold"><GradText>{String(reach).replace(".", ",")}%</GradText></b></Card>
      <H2>Anteprima nella home del proprietario</H2>
      <Card><Badge>Contenuto informativo · Il tuo brand</Badge><b className="mt-2 block">{c.ob === "Evento" ? "Un incontro dedicato" : c.ob === "Campione omaggio" ? "Un campione omaggio" : "Una guida pratica"}: {c.bis.toLowerCase()}</b><div className="text-[12.5px] text-mute">Per {c.sp.toLowerCase()} {c.eta.toLowerCase()}</div></Card>
      <Button variant="grad" className="mt-3" t="campagna-invia" onClick={() => { track("answer", "campagna", { val: `${c.ob}/${c.sp}/${c.eta}/${c.bis}` }); a.toast("Richiesta di campagna registrata (simulazione)"); }}>Invia la richiesta di campagna</Button>
      <Note>Simulazione: nessuna campagna viene attivata. Stime di esempio.</Note>
    </>
  );
}

export function BizMore() {
  const a = useApp();
  return (
    <>
      <Item icon="trending-up" title="Formule per le aziende" sub="Licenza, insight, campagne, eventi" t="biz-altro:modello" onClick={() => a.go("modello")} />
      <Item icon="calendar-heart" title="Sponsorizza un evento" sub="Community per specie e territorio" t="biz-altro:sponsor" onClick={() => a.go("sponsor")} />
      <CommonMore />
    </>
  );
}
