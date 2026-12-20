// MODALITÀ DIMOSTRATIVA: elenco delle scene per la presentazione. Ogni scena carica dati di esempio
// (pet Kenzo, percorso Reward a 3 settimane valide su 4). «Ricomincia» azzera solo i dati della demo.
import { SCENE } from "@/data/sample";
import { useApp } from "@/lib/store";
import { Button, Item } from "./ui";

export function useScene() {
  const a = useApp();
  return (id: string) => {
    a.up({ demo: true, sheet: null });
    if (id === "pet") { a.setSeg("pet", "profilo"); a.setRole("owner", "pet"); }
    if (id === "reward") { a.setSeg("rw", "settimana"); a.setRole("owner", "reward"); }
    if (id === "social") { a.setSeg("social", "bacheca"); a.setRole("owner", "social"); }
    if (id === "triage") { a.newChat(); a.setRole("owner", "ai"); window.setTimeout(() => a.userSays("Si spaventa se sente abbaiare altri cani"), 50); }
    if (id === "prenota") { a.setRole("owner", "servizi"); a.go("prenota", { id: "rinaldi", mode: "video", triage: 1, day: 0, slot: "17:30" }); }
    if (id === "pro") { a.setProTipo("vet"); a.setRole("pro", "richieste"); a.go("richiesta", { id: "r1" }); }
    if (id === "campagne") a.setRole("biz", "campagne");
    if (id === "powered") a.setRole("biz", "powered");
    if (id === "insight") { a.setSeg("ins", "bisogni"); a.setRole("biz", "insight"); }
  };
}

export function DemoSheet() {
  const a = useApp();
  const scene = useScene();
  return (
    <div>
      <b className="font-display text-lg font-semibold">Percorso dimostrativo</b>
      <p className="text-[12.5px] text-mute">{SCENE.length} passaggi per presentare PetVerse. Ogni scena carica dati di esempio.</p>
      <div className="mt-3">
        {SCENE.map((sc, i) => <Item key={sc.id} icon="play" title={`${i + 1}. ${sc.titolo}`} sub={sc.det} t={`scena:${sc.id}`} onClick={() => scene(sc.id)} />)}
      </div>
      <Button variant="ghost" className="mt-3" t="demo-ricomincia" onClick={() => { a.startDemo(); a.toast("Dati della demo ripristinati"); }}>Ricomincia la demo da capo</Button>
      <Button variant="ghost" className="mt-2" t="demo-esci" onClick={() => a.up({ demo: false, sheet: null })}>Esci dalla modalità dimostrativa</Button>
    </div>
  );
}
