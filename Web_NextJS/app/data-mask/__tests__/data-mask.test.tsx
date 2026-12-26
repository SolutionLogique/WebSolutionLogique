import fs from "fs";
import path from "path";
import { render } from "@testing-library/react";
import DataMask from "../page";
import catalogue from "../catalogue.json";
import { decouper, note, remettre } from "../demonstration";

const DOSSIER = path.join(process.cwd(), "public/assets/data-mask");
const demos = JSON.parse(fs.readFileSync(path.join(DOSSIER, "demos.json"), "utf8"));

type Fiche = { etiquette: string; valeur: string; nom?: string };
type Demo = { masque: string; reponse: string; correspondance: Fiche[]; s: number };

jest.mock("next/font/google", () => ({ Plus_Jakarta_Sans: () => ({ variable: "police" }) }));

const tableDe = (d: Demo) => new Map(d.correspondance.map((e) => [e.etiquette, e]));

describe("page /data-mask/", () => {
  test("chaque document du catalogue a son exemple et son fichier", () => {
    const docs = catalogue.metiers.flatMap((m) => m.docs) as { cle: string; original?: string }[];
    expect(docs.map((d) => d.cle).sort()).toEqual(Object.keys(demos.demos).sort());
    for (const d of docs) if (d.original) expect(fs.existsSync(path.join(DOSSIER, d.original))).toBe(true);
  });

  test("toutes les etiquettes d'une reponse redeviennent de vrais noms", () => {
    for (const d of [...Object.values(demos.demos), ...demos.vitrine] as Demo[]) {
      const etiquettes = remettre(d.reponse, tableDe(d)).filter((m) => m.etiquette);
      expect(etiquettes.length).toBeGreaterThan(0);
      expect(etiquettes.every((m) => m.valeur)).toBe(true);
    }
  });

  test("civilite, etiquette sans numero, mot entre crochets", () => {
    const table = new Map([["PERSONNE_1", { etiquette: "PERSONNE_1", valeur: "Jean Dupont", nom: "Dupont" }]]);
    const lire = (t: string) => remettre(t, table).map((m) => m.valeur ?? m.texte).join("");
    expect(lire("M. [PERSONNE_1], [PERSONNE_1]")).toBe("M. Dupont, Jean Dupont");
    expect(decouper("[NOTE] [PERSONNE]")).toEqual([{ texte: "[NOTE] " }, { texte: "[PERSONNE]", etiquette: "PERSONNE", type: "PERSONNE" }]);
    expect(note({ masque: "[TEL_1] et [TEL_1]", s: 0.25 }).compte).toBe("1 donnée masquée");
  });

  test("le texte d'origine ecrit les noms et les sites comme le document", () => {
    const lu = (cle: string) => {
      const d = demos.demos[cle] as Demo & { courts?: number[] };
      return remettre(d.masque, tableDe(d), d.courts ?? []).map((m) => m.valeur ?? m.texte).join("");
    };
    expect(lu("Courrier d'avocat")).toContain("Maître Margot Bousquet");
    expect(lu("01_Mandat_de_vente_exclusif.pdf")).toContain("(M. Roguet)");
    expect(lu("01_Mandat_de_vente_exclusif.pdf")).toContain("www.solandre-immobilier.fr");
    expect(lu("01_Devis_renovation.pdf")).toContain("www.bouvarel-renovation.fr");
  });

  /* Echec apres scripts/data-mask-exemples.js : recopier les nouvelles valeurs dans page.tsx */
  test("l'exemple et les ecritures suisses de la page sont ceux de demos.json, sans l'outil", () => {
    global.fetch = jest.fn(() => new Promise(() => {})) as unknown as typeof fetch;
    global.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
    const { container } = render(<DataMask />);
    const texte = (s: string) => container.querySelector(s)?.textContent;
    const lu = (t: string, d: Demo) => remettre(t, tableDe(d)).map((m) => m.valeur ?? m.texte).join("");
    const [premier] = demos.vitrine as Demo[];
    expect(texte("#v-avant")).toBe(lu(premier.masque, premier));
    expect(texte("#v-apres")).toBe(premier.masque);
    expect(texte("#v-lu")).toBe(lu(premier.reponse, premier));
    for (const e of (demos.suisse as Demo).correspondance.filter((x) => demos.suisse.masque.includes(`[${x.etiquette}]`))) {
      expect(texte("#suisse dl")).toContain(e.valeur);
      expect(texte("#suisse dl")).toContain(`[${e.etiquette}]`);
    }
    expect(container.querySelector("form, textarea, input[type=file], input[type=password]")).toBeNull();
  });
});
