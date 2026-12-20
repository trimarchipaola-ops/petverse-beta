// PERCORSO REWARD (Loyalty & Rewards) — documento 02 di Olimpia e call del 20/12/2026.
// Obiettivo personale → 7 attività a settimana → crediti per peso (1 autodichiarata, 2 documentata, 3 confermata)
// → settimana valida con almeno 10 crediti e una conferma → milestone a 4/12/24/36/52 settimane → premi a scelta.
// Le regole sono in src/lib/rewards.ts (CONFIG). Foto, GPS, QR e acquisti sono SIMULATI nella beta.
import { useEffect, useRef, useState } from "react";
import { ATTIVITA, CHALLENGE, CONFIG, METODI, OBIETTIVI, PREMI, QUIZ, VANTAGGI, conferme, crediti, milestoneRaggiunte, obiettiviPer, prossimaMilestone, scadenza, settimanaValida, type Metodo } from "@/lib/rewards";
import { avatarOf } from "@/lib/avatars";
const dty = (d: Date | string) => new Date(d).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { avatarSay } from "@/components/Avatar";
import { Badge, Button, Card, H2, Icon, Item, Note, PetAvatar, Progress, Seg } from "@/components/ui";

const GIORNI = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
const BADGE: Record<number, string> = { 4: "Primo traguardo", 12: "Costanza", 24: "Sei mesi insieme", 36: "Inseparabili", 52: "Un anno di cura" };
const PESO_CLS = ["", "bg-[#24213a] text-mute", "bg-[#1d2a4a] text-sky-300", "bg-[#3a1d4a] text-[#f0abfc]"];
const PesoBadge = ({ p }: { p: number }) => <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold ${PESO_CLS[p]}`}>peso {p}</span>;

// --- registrazione di un'attività: un metodo, un'evidenza, una sola volta ---
function GpsSim({ onDone }: { onDone: (d: string) => void }) {
  const [t, setT] = useState(0);
  useEffect(() => { const i = window.setInterval(() => setT((x) => x + 1), 120); return () => window.clearInterval(i); }, []);
  const min = Math.min(31, Math.round(t * 0.9)), kmv = (min * 0.058).toFixed(1).replace(".", ",");
  return (
    <div className="text-center">
      <Icon name="navigation" className="mx-auto h-8 w-8 text-vio2" />
      <b className="mt-2 block font-display text-2xl font-semibold">{kmv} km · {min} min</b>
      <p className="text-[12.5px] text-mute">Passeggiata in corso (simulazione accelerata). Il GPS misura il telefono, non il cane: è un'evidenza parziale.</p>
      <Button variant="grad" className="mt-3" t="reward-gps-fine" disabled={min < 8} onClick={() => onDone(`${kmv} km · ${min} min`)}>Termina la passeggiata</Button>
    </div>
  );
}

function Quiz({ id, onEnd }: { id: string; onEnd: (ok: boolean, score: number) => void }) {
  const qs = QUIZ[id];
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const q = qs[i];
  return (
    <div>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-mute">Domanda {i + 1} di {qs.length}</span>
      <b className="mt-1 block">{q.q}</b>
      <div className="mt-3 space-y-2">
        {q.opts.map((o, k) => (
          <Button key={o} variant="ghost" t={`reward-quiz:${id}:${i}`} onClick={() => {
            const sc = score + (k === q.ok ? 1 : 0);
            if (i + 1 < qs.length) { setScore(sc); setI(i + 1); } else onEnd(sc >= 2, sc);
          }}>{o}</Button>
        ))}
      </div>
    </div>
  );
}

function RegistraSheet({ i }: { i: number }) {
  const a = useApp();
  const slot = a.rw.settimana[i];
  const att = ATTIVITA[slot.attivita];
  const [fase, setFase] = useState<"scelta" | "foto" | "gps" | "quiz" | "esito">("scelta");
  const [esito, setEsito] = useState("");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const fatto = (m: Metodo, det?: string) => {
    a.rwRegistra(i, m, det);
    const pm = METODI[m];
    if (m === "qr" || m === "acquisto") {
      a.closeSheet();
      a.toast(m === "qr" ? "QR inviato: in attesa della convalida dell'organizzatore" : "In attesa della conferma del partner");
      window.setTimeout(() => { a.rwConvalida(i); avatarSay("festa", "+3 crediti"); a.toast(m === "qr" ? "Presenza convalidata (simulazione): +3 crediti" : "Acquisto confermato dal partner (simulazione): +3 crediti"); }, 2200);
      return;
    }
    a.closeSheet();
    avatarSay("festa", `+${pm.peso} ${pm.peso === 1 ? "credito" : "crediti"}`);
    a.toast(`${att.nome}: +${pm.peso} ${pm.peso === 1 ? "credito" : "crediti"}`);
  };
  const scegli = (m: Metodo) => {
    if (m === "auto") return fatto("auto");
    if (m === "foto" || m === "scontrino") { setFase("foto"); timer.current = window.setTimeout(() => fatto(m, "foto scattata in app"), 1600); return; }
    if (m === "gps") return setFase("gps");
    if (m === "quiz") return setFase("quiz");
    fatto(m);
  };
  return (
    <div>
      <b className="font-display text-lg font-semibold">{att.nome}</b>
      {att.sponsor && <p className="text-[12px] text-mute">Attività sponsorizzata e facoltativa: puoi sostituirla con un'alternativa non commerciale. Nessun acquisto è obbligatorio per avanzare.</p>}
      {fase === "scelta" && (
        <>
          <p className="text-[12.5px] text-mute">Come vuoi registrarla? Il peso dipende da quanto l'attività si può verificare.</p>
          <div className="mt-3 space-y-2">
            {att.metodi.map((m) => (
              <button key={m} type="button" data-t={`reward-metodo:${m}`} onClick={() => scegli(m)} className="flex w-full items-center gap-3 rounded-2xl border border-line bg-card px-3.5 py-3 text-left">
                <span className="flex-1"><b className="block text-sm">{METODI[m].nome}</b><span className="text-[12px] text-mute">{METODI[m].come}{METODI[m].simulato ? " · simulazione" : ""}</span></span>
                <PesoBadge p={METODI[m].peso} />
              </button>
            ))}
          </div>
        </>
      )}
      {fase === "foto" && <div className="py-6 text-center"><Icon name="camera" className="mx-auto h-9 w-9 animate-pulse text-vio2" /><p className="mt-2 text-[12.5px] text-mute">Fotocamera dell'app (simulazione): niente galleria, la foto ha data e ora.</p></div>}
      {fase === "gps" && <div className="py-3"><GpsSim onDone={(d) => fatto("gps", d)} /></div>}
      {fase === "quiz" && att.quiz && <div className="py-3"><Quiz id={att.quiz} onEnd={(ok, sc) => {
        track("answer", "reward-quiz", { val: `${att.quiz}/${sc}su3` });
        if (ok) { a.rwQuizOk(); fatto("quiz", `${sc} su 3`); } else { setEsito(`${sc} risposte giuste su 3: ne servono almeno 2. Puoi riprovare.`); setFase("esito"); }
      }} /></div>}
      {fase === "esito" && <div className="py-3 text-center"><p className="text-[13px]">{esito}</p><Button className="mt-3" t="reward-quiz-riprova" onClick={() => setFase("quiz")}>Riprova il quiz</Button></div>}
    </div>
  );
}

function SostituisciSheet({ i }: { i: number }) {
  const a = useApp();
  const ob = OBIETTIVI.find((o) => o.id === a.rw.obiettivo) ?? OBIETTIVI[0];
  const usati = a.rw.settimana.map((x) => x.attivita);
  const sponsorUsato = a.rw.settimana.some((x) => ATTIVITA[x.attivita].sponsor);
  const alt = Array.from(new Set([...ob.alternative, "gioco-insieme", "spazzolatura", "unghie", "pesata"]))
    .filter((id) => (!ATTIVITA[id].specie || ATTIVITA[id].specie!.includes(a.pet.specie)) && !usati.includes(id) && !(ATTIVITA[id].sponsor && sponsorUsato))
    .filter((id) => id !== "workshop" || a.premium);
  return (
    <div>
      <b className="font-display text-lg font-semibold">Sostituisci l'attività</b>
      <p className="text-[12.5px] text-mute">Puoi sostituire fino a {CONFIG.sostituzioniMax} attività a settimana. Ne restano {CONFIG.sostituzioniMax - a.rw.sostituzioni}.</p>
      <div className="mt-3">
        {alt.map((id) => (
          <Item key={id} icon={ATTIVITA[id].icon} title={ATTIVITA[id].nome} sub={<span className="flex gap-1">{Array.from(new Set(ATTIVITA[id].metodi.map((m) => METODI[m].peso))).map((p) => <PesoBadge key={p} p={p} />)}{ATTIVITA[id].sponsor && <Badge>Sponsor · facoltativa</Badge>}</span>}
            t={`reward-sostituisci:${id}`} onClick={() => { a.rwSostituisci(i, id); a.closeSheet(); }} />
        ))}
      </div>
    </div>
  );
}

function RegoleSheet() {
  return (
    <div className="text-[13px]">
      <b className="font-display text-lg font-semibold">Come funziona</b>
      <ul className="mt-2 list-disc space-y-1.5 pl-[18px] text-mute">
        <li>Scegli un obiettivo: PetVerse propone {CONFIG.attivitaPerSettimana} attività a settimana, adatte a specie, razza ed età. Puoi sostituirne {CONFIG.sostituzioniMax}.</li>
        <li>Ogni attività vale crediti secondo l'evidenza: <b className="text-ink">1</b> se la registri tu, <b className="text-ink">2</b> se è documentata (foto scattata ora, GPS), <b className="text-ink">3</b> se è confermata (quiz, QR all'evento, acquisto verificato dal partner).</li>
        <li>La settimana è valida con almeno {CONFIG.creditiMinimi} crediti e almeno una attività di peso 3.</li>
        <li>Le settimane valide si sommano, anche non consecutive: traguardi a {CONFIG.milestone.join(", ")} settimane, con un premio a scelta.</li>
        <li>Il percorso dura {CONFIG.durataMesi} mesi. Puoi mettere in pausa fino a {CONFIG.freezeMax} settimane senza perdere nulla; se una settimana non è valida, i traguardi raggiunti restano.</li>
        <li>I crediti misurano il progresso: non si spendono e non si comprano. Il piano Avanzato aggiunge premi ed esperienze, non scorciatoie.</li>
      </ul>
      <p className="mt-3 text-[11.5px] text-dim">Parametri di prova, da validare. Premi e challenge saranno verificati con il legale (manifestazioni a premio, privacy di foto, GPS e QR).</p>
    </div>
  );
}

export default function Reward() {
  const a = useApp();
  const rw = a.rw;
  const p = a.pet;
  const seg = a.s.seg.rw ?? "settimana";
  const cr = crediti(rw.settimana), c3 = conferme(rw.settimana), valida = settimanaValida(rw.settimana);
  const pm = prossimaMilestone(rw.settimaneValide);
  const raggiunte = milestoneRaggiunte(rw.settimaneValide);
  const prev = [...CONFIG.milestone].reverse().find((m) => m <= rw.settimaneValide) ?? 0;

  if (!rw.obiettivo) {
    return (
      <>
        <Card className="text-[12.5px] text-mute"><b className="text-ink">Scegli un obiettivo per {p.nome}.</b> Ti proponiamo {CONFIG.attivitaPerSettimana} attività a settimana: ogni attività fatta vale crediti, le settimane valide portano a traguardi e premi.</Card>
        <H2>Obiettivi per {p.specie === "altro" ? "il tuo animale" : `un ${p.specie}`}</H2>
        {obiettiviPer(p.specie).map((o) => <Item key={o.id} icon={o.icon} title={o.nome} sub={o.det} t={`reward-obiettivo:${o.id}`} onClick={() => { a.rwObiettivo(o.id, p.specie); track("answer", "reward-obiettivo", { val: o.id }); avatarSay("festa", "Si parte!"); }} />)}
        <Button variant="ghost" className="mt-3" t="reward-regole" onClick={() => a.openSheet(<RegoleSheet />)}><Icon name="info" /> Come funziona</Button>
        <Note>Partecipare è facoltativo: tutte le funzioni di cura restano disponibili anche senza percorso.</Note>
      </>
    );
  }

  const chiudi = () => {
    const e = a.rwChiudi(p.specie);
    if (!e) return;
    if (e.valida) {
      avatarSay(e.milestone ? "traguardo" : "festa", e.milestone ? "Traguardo!" : "Settimana valida!");
      if (e.milestone) {
        a.openSheet(
          <div className="text-center">
            <Icon name="trophy" className="mx-auto h-12 w-12 text-yellow-400" />
            <b className="mt-2 block font-display text-xl font-semibold">Traguardo delle {e.milestone} settimane</b>
            <p className="text-[12.5px] text-mute">Badge «{BADGE[e.milestone]}» ottenuto. Ora puoi scegliere un premio tra quelli disponibili.</p>
            <Button variant="grad" className="mt-3" t="reward-vai-premi" onClick={() => { a.closeSheet(); a.setSeg("rw", "premi"); }}>Scegli il premio</Button>
          </div>,
        );
      } else a.toast(`Settimana valida: ${e.crediti} crediti e ${e.conferme} ${e.conferme === 1 ? "conferma" : "conferme"}. Nuovo piano pronto.`);
    } else {
      a.openSheet(
        <div>
          <b className="font-display text-lg font-semibold">Questa settimana non avanza</b>
          <p className="mt-1 text-[12.5px] text-mute">Avevi {e.crediti} crediti e {e.conferme} {e.conferme === 1 ? "attività confermata" : "attività confermate"}: servono almeno {CONFIG.creditiMinimi} crediti e una conferma di peso 3. Nessuna penalità: le settimane valide e i traguardi raggiunti restano. Riparti con un nuovo piano.</p>
          <Button className="mt-3" t="reward-riparti" onClick={a.closeSheet}>Riparti</Button>
        </div>,
      );
    }
  };

  return (
    <>
      <Card className="flex items-center gap-3">
        <PetAvatar av={avatarOf(p)} size={54} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5"><b className="truncate">{a.obiettivoNome()}</b><Badge>{a.premium ? "Premium" : "Free"}</Badge></div>
          <div className="text-[12px] text-mute">{rw.settimaneValide} settimane valide{pm ? ` · traguardo a ${pm}` : " · tutti i traguardi raggiunti"}</div>
          {pm && <Progress value={rw.settimaneValide - prev} max={pm - prev} className="mt-1.5" />}
        </div>
      </Card>

      <Seg value={seg} t="reward-seg" onChange={(v) => a.setSeg("rw", v)} options={[["settimana", "Settimana"], ["traguardi", "Traguardi"], ["premi", "Premi"], ["challenge", "Challenge"]]} />

      {seg === "settimana" && (
        <>
          <Card>
            <div className="flex items-center justify-between text-[13px]"><b>Crediti della settimana</b><b className="font-display text-lg">{cr} <span className="text-[12px] text-mute">/ {CONFIG.creditiMinimi}</span></b></div>
            <Progress value={cr} max={CONFIG.creditiMinimi} className="mt-1.5" />
            <div className="mt-2 flex items-center gap-1.5 text-[12.5px]">
              <Icon name={c3 >= CONFIG.confermePeso3Minime ? "circle-check" : "circle-dashed"} className={`h-4 w-4 ${c3 ? "text-green-400" : "text-dim"}`} />
              <span className={c3 ? "text-green-400" : "text-mute"}>{c3 ? `${c3} ${c3 === 1 ? "attività confermata" : "attività confermate"} (peso 3)` : "Serve almeno un'attività confermata (peso 3)"}</span>
            </div>
            {valida && <p className="mt-1.5 text-[12.5px] font-semibold text-green-400">Settimana valida: a fine settimana avanzi di uno.</p>}
            {rw.freeze && <p className="mt-1.5 text-[12.5px] text-[#d8c4ff]"><Icon name="snowflake" className="mr-1 inline h-4 w-4" />Percorso in pausa: crediti e settimane sono al sicuro.</p>}
          </Card>

          <div className="mt-3 space-y-2">
            {rw.settimana.map((sl, i) => {
              const att = ATTIVITA[sl.attivita];
              const pesi = Array.from(new Set(att.metodi.map((m) => METODI[m].peso)));
              return (
                <div key={i} className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 ${sl.reg ? "border-[#2f5d3a] bg-[#0f1f16]" : "border-line bg-card"}`}>
                  <span className="w-8 flex-none text-center text-[11px] font-semibold text-mute">{GIORNI[i]}</span>
                  <span className="min-w-0 flex-1">
                    <b className="block truncate text-[13.5px]">{att.nome}</b>
                    <span className="mt-0.5 flex flex-wrap items-center gap-1">
                      {sl.reg
                        ? <><PesoBadge p={sl.reg.peso} /><span className="text-[11px] text-mute">{METODI[sl.reg.metodo].nome}{sl.reg.dettaglio ? ` · ${sl.reg.dettaglio}` : ""} · {sl.reg.stato === "in-attesa" ? "in attesa di convalida" : sl.reg.stato === "simulata" ? "simulata" : "registrata"}</span></>
                        : <>{pesi.map((x) => <PesoBadge key={x} p={x} />)}{att.sponsor && <Badge>Sponsor · facoltativa</Badge>}</>}
                    </span>
                  </span>
                  {sl.reg ? <Icon name={sl.reg.stato === "in-attesa" ? "hourglass" : "circle-check"} className={`h-5 w-5 ${sl.reg.stato === "in-attesa" ? "text-yellow-400" : "text-green-400"}`} /> : (
                    <span className="flex gap-1.5">
                      {rw.sostituzioni < CONFIG.sostituzioniMax && <button type="button" data-t="reward-sostituisci" aria-label="Sostituisci l'attività" onClick={() => a.openSheet(<SostituisciSheet i={i} />)} className="grid h-9 w-9 place-items-center rounded-xl border border-line"><Icon name="refresh-cw" className="h-4 w-4" /></button>}
                      <Button small disabled={rw.freeze} t={`reward-registra:${sl.attivita}`} onClick={() => a.openSheet(<RegistraSheet i={i} />)}>Registra</Button>
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-[11.5px] text-dim">Sostituzioni usate: {rw.sostituzioni} di {CONFIG.sostituzioniMax}. Le interazioni con l'avatar non danno crediti.</p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {rw.freeze
              ? <Button variant="ghost" t="reward-riprendi" onClick={() => { a.rwRiprendi(); a.toast("Bentornati! Si riparte da dove eravate."); avatarSay("saluto"); }}><Icon name="play" /> Riprendi</Button>
              : <Button variant="ghost" t="reward-pausa" disabled={rw.freezeUsati >= CONFIG.freezeMax} onClick={() => { a.rwFreeze(); a.toast("Percorso in pausa: niente si perde."); }}><Icon name="snowflake" /> Pausa ({CONFIG.freezeMax - rw.freezeUsati})</Button>}
            <Button variant="ghost" t="reward-regole" onClick={() => a.openSheet(<RegoleSheet />)}><Icon name="info" /> Regole</Button>
          </div>
          <Button variant="grad" className="mt-2" t="reward-chiudi-settimana" disabled={rw.freeze} onClick={chiudi}><Icon name="calendar-clock" /> Chiudi la settimana (simulazione)</Button>
          <Note>Nella versione reale la settimana si chiude da sola la domenica sera. Foto, GPS, QR e acquisti sono simulati.</Note>
        </>
      )}

      {seg === "traguardi" && (
        <>
          <Card>
            <div className="relative flex items-center justify-between px-1 py-2">
              <span className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded bg-[#24213a]" />
              {CONFIG.milestone.map((m) => {
                const ok = rw.settimaneValide >= m;
                return (
                  <span key={m} className="relative z-[1] flex flex-col items-center">
                    <span className={`grid h-11 w-11 place-items-center rounded-full border-2 font-display text-sm font-semibold ${ok ? "border-transparent bg-brand text-white" : m === pm ? "border-vio2 bg-bg text-ink" : "border-line bg-bg text-dim"}`}>{m}</span>
                  </span>
                );
              })}
            </div>
            <p className="mt-1 text-center text-[12.5px] text-mute">{rw.settimaneValide} settimane valide{pm ? `: ne mancano ${pm - rw.settimaneValide} al prossimo traguardo` : ""}</p>
          </Card>
          <H2>Badge</H2>
          {raggiunte.length ? raggiunte.map((m) => <Item key={m} icon="medal" title={BADGE[m]} sub={`Traguardo delle ${m} settimane`} right={<Icon name="circle-check" className="h-5 w-5 text-green-400" />} />)
            : <p className="text-[12.5px] text-mute">Il primo badge arriva con {CONFIG.milestone[0]} settimane valide.</p>}
          <H2>Periodo del percorso</H2>
          <Card className="space-y-1.5 text-[12.5px]">
            <div className="flex justify-between"><span className="text-mute">Iniziato</span><b>{dty(rw.inizio)}</b></div>
            <div className="flex justify-between"><span className="text-mute">Scade</span><b>{dty(scadenza(rw.inizio))}</b></div>
            <div className="flex justify-between"><span className="text-mute">Settimane di pausa usate</span><b>{rw.freezeUsati} di {CONFIG.freezeMax}</b></div>
            <p className="pt-1 text-[11.5px] text-dim">La scadenza dà un ritmo al percorso: le settimane valide si maturano entro {CONFIG.durataMesi} mesi.</p>
          </Card>
          <H2>Ultime settimane</H2>
          {[...rw.storico].reverse().slice(0, 6).map((w, k) => (
            <Item key={k} icon={w.valida ? "circle-check" : "circle-dashed"} title={w.valida ? "Settimana valida" : "Non valida"} sub={`${w.crediti} crediti · ${w.peso3} ${w.peso3 === 1 ? "conferma" : "conferme"}`} />
          ))}
          <Button variant="ghost" className="mt-3" t="reward-cambia-obiettivo" onClick={() => { a.rwRicomincia(); }}>Cambia obiettivo e ricomincia</Button>
        </>
      )}

      {seg === "premi" && (
        <>
          <H2>I tuoi vantaggi</H2>
          {VANTAGGI.filter((v) => !v.premium || a.premium).map((v) => <Item key={v.nome} icon={v.icon} title={v.nome} sub={v.det} right={<Badge>{v.premium ? "Premium" : "Attivo"}</Badge>} />)}
          {!a.premium && <Card className="mt-2 text-[12.5px] text-mute">Con l'Avanzato: -20% toelettatura, -15% sui teleconsulti, workshop ed eventi riservati. <button type="button" data-t="reward-prova-avanzato" className="font-semibold text-vio2" onClick={() => a.go("piani")}>Vedi i piani</button></Card>}

          <H2>Premi dei traguardi</H2>
          {!raggiunte.length && <p className="mb-2 text-[12.5px] text-mute">Al primo traguardo ({CONFIG.milestone[0]} settimane valide) scegli uno di questi premi.</p>}
          {(raggiunte.length ? raggiunte : [CONFIG.milestone[0]]).map((m) => {
            const scelto = rw.premi.find((x) => x.milestone === m);
            const sbloccata = rw.settimaneValide >= m;
            if (scelto) {
              const pr = PREMI.find((x) => x.id === scelto.premio)!;
              return (
                <Card key={m} className="mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-mute">Traguardo {m} settimane</span>
                  <div className="mt-1 flex items-center gap-2"><Icon name={pr.icon} className="h-5 w-5 text-vio2" /><b className="flex-1">{pr.nome}</b><Badge>{scelto.stato === "riscattato" ? "Riscattato" : "Scelto"}</Badge></div>
                  {scelto.stato === "scelto" && pr.tipo !== "digitale" && <Button small className="mt-2.5 w-full" t="reward-riscatta" onClick={() => { a.rwRiscatta(m); a.toast("Il partner ha confermato il riscatto (simulazione)"); }}>Riscatta (simulazione)</Button>}
                  {pr.accessorio && <p className="mt-1.5 text-[12px] text-mute">Accessorio sbloccato: lo trovi nell'editor dell'avatar.</p>}
                </Card>
              );
            }
            return (
              <div key={m} className="mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-mute">Traguardo {m} settimane · {sbloccata ? "scegli un premio" : "anteprima"}</span>
                <div className="mt-1.5 space-y-2">
                  {PREMI.filter((x) => x.minMilestone <= m).map((pr) => {
                    const lockPremium = pr.premium && !a.premium;
                    const lockReq = pr.tipo === "valore" && pr.requisito && !rw.peso3Tipi.includes(pr.requisito);
                    const ok = sbloccata && !lockPremium && !lockReq;
                    return (
                      <div key={pr.id} className={`flex items-center gap-3 rounded-2xl border border-line bg-card px-3.5 py-2.5 ${ok ? "" : "opacity-60"}`}>
                        <Icon name={pr.icon} className="h-5 w-5 flex-none text-vio2" />
                        <span className="min-w-0 flex-1">
                          <b className="block text-[13.5px]">{pr.nome} {pr.premium && <Badge>Premium</Badge>}</b>
                          <span className="text-[11.5px] text-mute">{lockPremium ? "Con il piano Avanzato" : lockReq ? `Serve una conferma pertinente: ${METODI[pr.requisito!].nome.toLowerCase()}` : pr.det}</span>
                        </span>
                        <Button small disabled={!ok} t={`reward-premio:${pr.id}`} onClick={() => { a.rwScegliPremio(m, pr.id); avatarSay("traguardo", "Che bello!"); a.toast(pr.accessorio ? "Accessorio sbloccato per l'avatar" : "Premio scelto: riscattalo quando vuoi"); }}>Scegli</Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <Note>Brand partner e premi di esempio. Per i premi di valore serve un'attività confermata pertinente; per quelli Premium, l'Avanzato attivo. Un solo premio per traguardo.</Note>
        </>
      )}

      {seg === "challenge" && (
        <>
          <p className="mb-2 text-[12.5px] text-mute">Partecipare è volontario e non serve per usare le funzioni di cura.</p>
          {CHALLENGE.map((c) => {
            const on = rw.challenge.includes(c.id);
            const val = c.attuale + (on ? 1 : 0);
            return (
              <Card key={c.id} className="mb-2">
                <div className="flex items-center gap-2"><b className="flex-1">{c.nome}</b>{c.sponsor && <Badge>Sponsor di esempio</Badge>}</div>
                <p className="text-[12.5px] text-mute">{c.det}{"perSpecie" in c && c.perSpecie ? ` · per ${p.nome}: ${c.perSpecie[p.specie].toLowerCase()}` : ""}</p>
                <div className="mt-2 flex items-center justify-between text-[12px]"><span className="text-mute">Progresso della community</span><b>{val.toLocaleString("it-IT")} / {c.obiettivo.toLocaleString("it-IT")}</b></div>
                <Progress value={val} max={c.obiettivo} className="mt-1" />
                <Button small variant={on ? "ghost" : "primary"} className="mt-2.5 w-full" t={`reward-challenge:${c.id}`} onClick={() => { if (!on) { a.rwChallenge(c.id); track("answer", "challenge", { val: c.id }); avatarSay("gioco", "Ci sto!"); } }}>{on ? <><Icon name="check" /> Partecipi</> : "Partecipa"}</Button>
              </Card>
            );
          })}
          <H2>Best Pet Owners</H2>
          <Card className="text-[12.5px]">
            <p className="text-mute">Ogni mese tre storie scelte dalla redazione: conta la costanza e il miglioramento, non la popolarità. Solo con candidatura volontaria.</p>
            {[["Giulia e Milo", "Dodici settimane di gioco e arricchimento"], ["Andrea e Brina", "Dal tirare al guinzaglio alle passeggiate tranquille"], ["Sara e Fiocco", "Un coniglio esploratore e un tunnel nuovo"]].map(([n, d]) => (
              <div key={n} className="mt-2 flex items-center gap-2"><Icon name="award" className="h-5 w-5 text-yellow-400" /><span className="flex-1"><b className="block">{n}</b><span className="text-mute">{d}</span></span></div>
            ))}
            <Button small variant={rw.candidatura ? "ghost" : "primary"} className="mt-3 w-full" t="reward-candidatura" onClick={() => { if (!rw.candidatura) { a.rwCandidatura(); a.toast("Candidatura inviata: la storia resta privata finché non la approvi tu."); } }}>{rw.candidatura ? "Candidatura inviata" : "Candida la storia di " + p.nome}</Button>
          </Card>
          <Note>Classifiche e premi delle challenge vanno verificati con il legale prima del lancio.</Note>
        </>
      )}
    </>
  );
}
