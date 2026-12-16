// MODALITÀ DIMOSTRATIVA: elenco delle scene per la presentazione.
import { SCENE } from "@/data/sample";
import { useApp } from "@/lib/store";
import { Button, Item } from "./ui";

export function useScene() {
  const a = useApp();
  return (id: string) => {
    a.up({ demo: true, sheet: null });
    if (id === "pet") { a.setSeg("pet", "profilo"); a.setRole("owner", "pet"); }
    if (id === "triage") { a.loadDemoTriage(); a.setRole("owner", "ai"); }
    if (id === "prenota") { a.setRole("owner", "servizi"); a.go("prenota", { id: "rinaldi", mode: "video", triage: 1, day: 0, slot: "17:30" }); }
    if (id === "pro") { a.setRole("pro", "richieste"); a.go("richiesta", { id: "r1" }); }
    if (id === "insight") { a.setSeg("ins", "bisogni"); a.setRole("biz", "insight"); }
    if (id === "powered") a.setRole("biz", "powered");
    if (id === "eventi") { a.setSeg("serv", "eventi"); a.setRole("owner", "servizi"); }
  };
}

export function DemoSheet() {
  const a = useApp();
  const scene = useScene();
  return (
    <div>
      <b className="font-display text-lg font-semibold">Percorso dimostrativo</b>
      <p className="text-[12.5px] text-mute">Sette passaggi per presentare PetVerse. Ogni scena carica dati di esempio.</p>
      <div className="mt-3">
        {SCENE.map((sc, i) => <Item key={sc.id} icon="play" title={`${i + 1}. ${sc.titolo}`} sub={sc.det} t={`scena:${sc.id}`} onClick={() => scene(sc.id)} />)}
      </div>
      <Button variant="ghost" className="mt-3" t="demo-esci" onClick={() => a.up({ demo: false, sheet: null })}>Esci dalla modalità dimostrativa</Button>
    </div>
  );
}
