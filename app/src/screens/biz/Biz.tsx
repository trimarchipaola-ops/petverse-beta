// LATO AZIENDA: formule, insight, Powered by, campagne, altro — grafica libera per Lovable.
// Le campagne si definiscono nell'accordo con PetVerse: qui l'azienda ne vede i risultati in tempo reale.
// Powered by: l'azienda modifica in autonomia solo poche cose (colore, promozione in evidenza).
import { useState } from "react";
import { CAMPAGNE, INSIGHT } from "@/data/sample";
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
    ["campagne", "megaphone", "Campagne mirate", "Contenuti per segmenti di proprietari, con risultati in tempo reale"],
    ["rewards", "trophy", "Campagne Rewards", "Challenge, premi e prove prodotto nel programma loyalty"],
    ["sponsor", "calendar-heart", "Eventi della community", "Sponsorizza incontri per specie e territorio"],
  ];
  return (
    <>
      <p className="mb-3 text-mute">Raggiungi i proprietari giusti senza entrare nei consigli dell'AI: il triage resta indipendente.</p>
      {formule.map(([id, ic, t, d]) => <Item key={id} icon={ic} title={t} sub={d} t={`formula:${id}`} onClick={() => (id === "sponsor" ? a.go("sponsor") : id === "rewards" ? a.go("rewards-brand") : a.tab(id))} />)}
      <H2>Cosa ti interessa di più?</H2>
      <Chips>{["Insight di mercato", "Powered by", "Campagne mirate", "Campagne Rewards", "Eventi", "Pilota assicurativo", "Nessuna per ora"].map((c) => (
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
      <Card className="mt-2 flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="lock" className="h-5 w-5 flex-none" />L'area si attiva dopo la firma dell'accordo: i dati si aggiornano in tempo reale per la durata del contratto (1, 3, 6 o 12 mesi).</Card>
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
  const [promo, setPromo] = useState(true);
  const [testoPromo, setTestoPromo] = useState("-15% sulle Crocchette Adult Mini fino al 31 gennaio");
  return (
    <>
      <p className="text-[12.5px] text-mute">L'assistente di PetVerse, con la sua base di conoscenza veterinaria e nutrizionale, dentro le schede prodotto del tuo sito. Da qui gestisci in autonomia poche cose: colore e promozione in evidenza. Il resto lo definiamo insieme nell'accordo.</p>
      <Field label="Nome del brand"><input className={inputCls} value={brand} maxLength={28} onChange={(e) => setBrand(e.target.value)} /></Field>
      <Field label="Colore del brand">
        <Chips>{["#0f766e", "#b91c1c", "#1d4ed8", "#7c3aed", "#c2410c"].map((c) => (
          <button key={c} type="button" data-t="powered-colore" aria-label={`Colore ${c}`} onClick={() => setCol(c)} className={`grid h-10 w-10 place-items-center rounded-full border ${col === c ? "border-white" : "border-line"}`}><span className="h-5 w-5 rounded-full" style={{ background: c }} /></button>
        ))}</Chips>
      </Field>
      <Field label="Promozione in evidenza nella chat">
        <div className="flex items-center gap-2">
          <input className={inputCls} value={testoPromo} maxLength={60} disabled={!promo} onChange={(e) => setTestoPromo(e.target.value)} />
          <button type="button" data-t="powered-promo" onClick={() => setPromo(!promo)} className={`h-[46px] flex-none rounded-xl border px-3 text-[13px] ${promo ? "border-vio2 bg-deep" : "border-line bg-card"}`}>{promo ? "Attiva" : "Spenta"}</button>
        </div>
      </Field>
      <H2>Anteprima sul tuo sito</H2>
      <div className="overflow-hidden rounded-2xl bg-[#f6f3ee] text-[#222]">
        <div className="px-3.5 py-2.5 font-bold text-white" style={{ background: col }}>{brand || "Il tuo brand"}</div>
        {promo && testoPromo && <div className="px-3.5 py-1.5 text-[12px] font-semibold" style={{ background: `${col}22`, color: col }}>{testoPromo}</div>}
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
      <Card className="mt-3 text-[12.5px]"><b>Come funziona</b><ul className="mt-1 list-disc pl-[18px] text-mute"><li>Licenza d'uso dell'assistente sul tuo sito, con prezzo per fasce in base a dimensione e contatti: si definisce a parte.</li><li>Risposte basate su dati veterinari e nutrizionali, senza denigrare altri prodotti.</li><li>Le promozioni che inserisci qui arrivano anche a PetVerse, che può proporle come vantaggio nel programma Reward.</li><li>Dati aggregati sulle domande dei tuoi clienti.</li></ul></Card>
      <Button variant="grad" className="mt-3" t="powered-interesse" onClick={() => interesse(a, "powered-by")}>Mi interessa il Powered by</Button>
      <Note>Prezzo da definire. Prodotto e brand di esempio.</Note>
    </>
  );
}

export function BizCampaigns() {
  const a = useApp();
  const [id, setId] = useState(CAMPAGNE[0].id);
  const c = CAMPAGNE.find((x) => x.id === id)!;
  const k = c.kpi;
  const oggi = new Date().toLocaleDateString("it-IT", { day: "numeric", month: "long" });
  const tot = k.peso[0] + k.peso[1] + k.peso[2];
  return (
    <>
      <p className="text-[12.5px] text-mute">Le campagne si definiscono nell'accordo con il team PetVerse. Qui segui i risultati in tempo reale; a fine campagna ricevi il report finale.</p>
      <Chips className="my-3">{CAMPAGNE.map((x) => <Chip key={x.id} on={id === x.id} t={`campagna:${x.id}`} onClick={() => setId(x.id)}>{x.nome}</Chip>)}</Chips>
      <Card>
        <div className="flex items-center gap-2"><b className="flex-1 font-display text-base font-semibold">{c.nome}</b><Badge className={c.stato === "In corso" ? "bg-[#0f2e1c] text-green-300" : ""}>{c.stato}</Badge></div>
        <div className="text-[12.5px] text-mute">{c.tipo} · {c.brand}</div>
        <div className="mt-2 flex items-center justify-between text-[12px]"><span className="text-mute">Giorno {c.giorni[0]} di {c.giorni[1]}</span><span className="text-mute">{c.stato === "In corso" ? `Risultati parziali al ${oggi}` : "Risultati finali"}</span></div>
        <span className="mt-1 block h-2 overflow-hidden rounded-full bg-[#24213a]"><i className="block h-full rounded-full bg-brand" style={{ width: `${(c.giorni[0] / c.giorni[1]) * 100}%` }} /></span>
      </Card>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        {([["Proprietari raggiunti", k.raggiunti], ["Adesioni", k.adesioni], ["Presenze confermate (QR)", k.presenze], ["Acquisti confermati", k.acquisti], ["Premi riscattati", k.riscatti], ["Tasso di adesione", `${Math.round((k.adesioni / k.raggiunti) * 100)}%`]] as [string, number | string][]).map(([l, v]) => (
          <Card key={l}><b className="block font-display text-[21px] font-semibold"><GradText>{typeof v === "number" ? v.toLocaleString("it-IT") : v}</GradText></b><span className="text-[12px] text-mute">{l}</span></Card>
        ))}
      </div>
      <H2>Attività registrate per peso</H2>
      <Card><Bars unit="" rows={[["Autodichiarate (1)", Math.round((k.peso[0] / tot) * 100)], ["Documentate (2)", Math.round((k.peso[1] / tot) * 100)], ["Confermate (3)", Math.round((k.peso[2] / tot) * 100)]]} /><Note>Quota sul totale delle attività della campagna ({tot.toLocaleString("it-IT")}). Più pesa la conferma, più il dato è affidabile.</Note></Card>
      <Card className="mt-3 flex items-center gap-2.5 text-[12.5px] text-mute"><Icon name="shield" className="h-5 w-5 flex-none" />Solo dati aggregati: nessun dato sanitario e nessun proprietario identificabile. La campagna non entra mai nei consigli dell'AI.</Card>
      <Button variant="grad" className="mt-3" t="campagna-nuova" onClick={() => { track("answer", "interesse", { val: "nuova-campagna" }); a.toast("Ti ricontatta il team PetVerse per progettarla insieme (simulazione)"); }}>Vorrei una nuova campagna</Button>
      <Note>Simulazione: brand, campagne e numeri sono di esempio.</Note>
    </>
  );
}

// Campagne nel programma Rewards (documento 02, Brand Partnership & Business Model).
export function BizRewards() {
  const a = useApp();
  const voci: [string, string, string][] = [
    ["trophy", "Challenge sponsorizzata", "Es. «Giochiamo insieme»: la community registra i momenti di gioco, il brand premia il traguardo collettivo"],
    ["medal", "Medaglia o accessorio dell'avatar", "Un oggetto digitale con il tuo marchio, sbloccato con un traguardo"],
    ["gift", "Premi e kit", "Prodotti o voucher come contributo in natura: costano poco al brand, valgono molto per il proprietario"],
    ["sparkles", "Workshop ed esperienze", "Eventi dedicati ai membri Avanzato, con presenza confermata via QR"],
    ["shopping-bag", "Prova prodotto", "Un'attività facoltativa nel piano settimanale, al massimo una, sempre con alternativa non commerciale"],
  ];
  return (
    <>
      <p className="text-[12.5px] text-mute">Il programma premia la costanza nella cura. Il brand finanzia benefici e acquista servizi misurabili: progettazione, visibilità, gestione e report.</p>
      <div className="mt-3">{voci.map(([ic, t, d]) => <Item key={t} icon={ic} title={t} sub={d} />)}</div>
      <H2>Cosa misuriamo</H2>
      <Card className="text-[12.5px] text-mute">Adesioni, attività per peso (autodichiarate, documentate, confermate), presenze, acquisti confermati, riscatti. Tutto aggregato.</Card>
      <H2>Due modi di partecipare</H2>
      <Card className="text-[12.5px]"><b>In natura</b><p className="text-mute">Prodotti o esperienze messi a disposizione dal brand.</p><b className="mt-2 block">Commerciale</b><p className="text-mute">Un compenso a PetVerse per progettazione, visibilità e gestione della campagna.</p></Card>
      <Button variant="grad" className="mt-3" t="rewards-interesse" onClick={() => interesse(a, "campagne-rewards")}>Mi interessa una campagna Rewards</Button>
      <Button variant="ghost" className="mt-2" t="rewards-risultati" onClick={() => a.tab("campagne")}>Guarda i risultati di una campagna di esempio</Button>
      <Note>Accordi e tariffe da definire. Nessun acquisto è mai obbligatorio per i proprietari e i consigli dell'AI restano indipendenti.</Note>
    </>
  );
}

export function BizMore() {
  const a = useApp();
  return (
    <>
      <Item icon="trending-up" title="Formule per le aziende" sub="Licenza, insight, campagne, Rewards, eventi" t="biz-altro:modello" onClick={() => a.go("modello")} />
      <Item icon="trophy" title="Campagne Rewards" sub="Challenge, premi e prove prodotto" t="biz-altro:rewards" onClick={() => a.go("rewards-brand")} />
      <Item icon="calendar-heart" title="Sponsorizza un evento" sub="Community per specie e territorio" t="biz-altro:sponsor" onClick={() => a.go("sponsor")} />
      <CommonMore />
    </>
  );
}
