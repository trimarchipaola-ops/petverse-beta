// SOCIAL INTERNO DELLA COMMUNITY — gratuito per tutti (call del 20/12/2026).
// Profilo del pet, bacheca con progressi ed eventi, pet vicini e amici a passeggio.
// Niente è visibile senza consenso: la posizione a passeggio è spenta finché non la attivi, e mostra solo la zona.
import { useState } from "react";
import { EVENTI, POST, VICINI } from "@/data/sample";
import { avatarMantello, avatarOf } from "@/lib/avatars";
import { dtl } from "@/lib/format";
import { CONFIG, prossimaMilestone } from "@/lib/rewards";
import { useApp } from "@/lib/store";
import { track } from "@/lib/tracking";
import { avatarSay } from "@/components/Avatar";
import { Badge, Button, Card, H2, Icon, Item, Note, PetAvatar, Seg, Toggle, inputCls } from "@/components/ui";

export default function Social() {
  const a = useApp();
  const p = a.pet;
  const so = a.s.social;
  const seg = a.s.seg.social ?? "bacheca";
  const [q, setQ] = useState("");
  const handle = `@${p.nome.toLowerCase().replace(/\s+/g, "")}.${p.razza.split(" ")[0].toLowerCase()}`;
  const pre = EVENTI.filter((e) => a.s.preiscritto.includes(e.id));
  const pm = prossimaMilestone(a.rw.settimaneValide);

  const condividi = () => {
    const testo = a.rw.obiettivo
      ? `${p.nome} è a ${a.rw.settimaneValide} settimane valide nel percorso «${a.obiettivoNome()}»${pm ? `: mancano ${pm - a.rw.settimaneValide} settimane al prossimo traguardo` : ""}.`
      : `${p.nome} è entrato nella community di PetVerse.`;
    a.setSocial({ miei: [{ id: "m" + Date.now(), testo, quando: "ora" }, ...so.miei] });
    track("answer", "social-condividi", { val: "progresso" });
    avatarSay("festa", "Condiviso!");
  };
  const like = (id: string) => a.setSocial({ like: so.like.includes(id) ? so.like.filter((x) => x !== id) : [...so.like, id] });
  const amico = (id: string) => { const on = so.amici.includes(id); a.setSocial({ amici: on ? so.amici.filter((x) => x !== id) : [...so.amici, id] }); if (!on) a.toast("Richiesta di amicizia inviata (simulazione)"); };

  return (
    <>
      <Card className="flex items-center gap-3">
        <PetAvatar av={avatarOf(p)} size={58} ring />
        <div className="min-w-0 flex-1">
          <b className="block truncate">{handle}</b>
          <div className="text-[12px] text-mute">{so.profilo ? "Profilo visibile nella community" : "Profilo privato"} · {so.amici.length} amici · {pre.length} eventi</div>
        </div>
        <button type="button" data-t="social-impostazioni" aria-label="Visibilità" onClick={() => a.setSeg("social", "privacy")} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card"><Icon name="shield" /></button>
      </Card>

      <Seg value={seg} t="social-seg" onChange={(v) => a.setSeg("social", v)} options={[["bacheca", "Bacheca"], ["vicini", "Vicino a te"], ["eventi", "Eventi"], ["privacy", "Privacy"]]} />

      {seg === "bacheca" && (
        <>
          <Button variant="grad" t="social-condividi" onClick={condividi}><Icon name="share-2" /> Condividi i progressi di {p.nome}</Button>
          <div className="mt-3 space-y-2.5">
            {so.miei.map((m) => (
              <Card key={m.id}>
                <div className="flex items-center gap-2.5"><PetAvatar av={avatarOf(p)} size={38} /><span className="flex-1"><b className="block text-[13.5px]">{p.nome}</b><span className="text-[11px] text-dim">tu · {m.quando}</span></span><Badge>Progresso</Badge></div>
                <p className="mt-2 text-[13px]">{m.testo}</p>
              </Card>
            ))}
            {POST.map((po) => (
              <Card key={po.id}>
                <div className="flex items-center gap-2.5"><PetAvatar av={avatarMantello(po.specie, po.mantello)} size={38} /><span className="flex-1"><b className="block text-[13.5px]">{po.pet}</b><span className="text-[11px] text-dim">di {po.autore} · {po.quando}</span></span><Badge>{po.tipo === "progresso" ? "Progresso" : po.tipo === "evento" ? "Evento" : "Foto"}</Badge></div>
                <p className="mt-2 text-[13px]">{po.testo}</p>
                <button type="button" data-t="social-like" onClick={() => like(po.id)} className={`mt-2 inline-flex items-center gap-1.5 text-[12.5px] ${so.like.includes(po.id) ? "text-pink-400" : "text-mute"}`}>
                  <Icon name="heart" className={`h-4 w-4 ${so.like.includes(po.id) ? "fill-current" : ""}`} />{po.like + (so.like.includes(po.id) ? 1 : 0)}
                </button>
              </Card>
            ))}
          </div>
          <Note>Post e persone di esempio. Nella versione reale si condivide solo ciò che scegli, con la community o solo con gli amici.</Note>
        </>
      )}

      {seg === "vicini" && (
        <>
          <div className="relative"><Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dim" /><input className={`${inputCls} pl-9`} placeholder="Cerca un pet o una razza" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <H2>Amici a passeggio ora</H2>
          {VICINI.filter((v) => v.aPasseggio && so.amici.includes(v.id)).map((v) => (
            <Item key={v.id} leading={<PetAvatar av={avatarMantello(v.specie, v.mantello)} size={44} />} title={`${v.pet} è ${v.aPasseggio}`} sub={`${v.razza} · a ${v.distanza} · ha scelto di mostrarlo agli amici`}
              t="social-raggiungi" onClick={() => { track("answer", "social-raggiungi", { val: v.id }); a.toast(`Hai fatto sapere a ${v.pet} che state arrivando (simulazione)`); }} right={<Badge>Raggiungi</Badge>} />
          ))}
          {!so.posizione && <Card className="mt-2 text-[12.5px] text-mute">Anche tu puoi far sapere agli amici quando sei a passeggio: attivalo in Privacy. Si vede solo la zona, mai l'indirizzo.</Card>}
          <H2>Pet vicino a te</H2>
          {VICINI.filter((v) => !q || `${v.pet} ${v.razza}`.toLowerCase().includes(q.toLowerCase())).map((v) => (
            <Item key={v.id} leading={<PetAvatar av={avatarMantello(v.specie, v.mantello)} size={44} />} title={v.pet} sub={`${v.razza} · ${v.distanza}`}
              right={<Button small variant={so.amici.includes(v.id) ? "ghost" : "primary"} t={`social-amico:${v.id}`} onClick={() => amico(v.id)}>{so.amici.includes(v.id) ? "Amici" : <><Icon name="user-plus" className="h-4 w-4" /> Saluta</>}</Button>} />
          ))}
          <Note>Distanze approssimate per zona. Persone e posizioni di esempio.</Note>
        </>
      )}

      {seg === "eventi" && (
        <>
          {pre.length ? pre.map((e) => <Item key={e.id} icon={e.icon} title={e.titolo} sub={`${dtl(e.data)} · ${e.luogo}`} right={<Badge>Preiscritto</Badge>} />)
            : <p className="text-[12.5px] text-mute">Nessuna preiscrizione per ora.</p>}
          <Button variant="ghost" className="mt-3" t="social-eventi" onClick={() => { a.setSeg("serv", "eventi"); a.tab("servizi"); }}><Icon name="calendar-heart" /> Tutti gli eventi</Button>
          <Item icon="trophy" title="Challenge della community" sub="Giochiamo insieme, Active Together e le altre" t="social-challenge" onClick={() => { a.setSeg("rw", "challenge"); a.tab("reward"); }} />
          <Note>All'evento la presenza si conferma con un QR monouso: vale come attività di peso 3 nel percorso Reward (fino a {CONFIG.creditiMinimi} crediti a settimana servono anche altre attività).</Note>
        </>
      )}

      {seg === "privacy" && (
        <>
          <Toggle t="social-privacy:profilo" on={so.profilo} onChange={(v) => a.setSocial({ profilo: v })} label="Profilo visibile nella community" sub="Altrimenti ti vedono solo gli amici" />
          <Toggle t="social-privacy:zona" on={so.zona} onChange={(v) => a.setSocial({ zona: v })} label="Mostra la zona" sub="Il quartiere, mai l'indirizzo" />
          <Toggle t="social-privacy:posizione" on={so.posizione} onChange={(v) => { a.setSocial({ posizione: v }); track("answer", "social-posizione", { val: v ? "on" : "off" }); }} label="Fai sapere agli amici quando sei a passeggio" sub="Solo durante una passeggiata registrata, poi si spegne" />
          <Note>In questa beta il GPS è simulato e nessuna posizione viene registrata o inviata.</Note>
        </>
      )}
    </>
  );
}
