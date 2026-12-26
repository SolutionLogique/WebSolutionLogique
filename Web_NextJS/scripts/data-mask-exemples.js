/* Recopie dans le site les exemples de la page /data-mask/.

     node scripts/data-mask-exemples.js <dossier de la page de la plateforme>

   La source est la page de https://automatisations.solution-logique.fr (son
   dossier contient app.js et exemples/). Le site SLI n'appelle jamais la
   plateforme : il sert sa propre copie, qui marche meme si elle est eteinte.

   A relancer quand un exemple, un document ou la video change la-bas, puis
   reconstruire et republier le site. Si le premier exemple de `vitrine` ou le
   bloc `suisse` de demos.json a change, recopier aussi leurs valeurs dans
   app/data-mask/page.tsx : l'essai app/data-mask/__tests__ le signale.

   Ecrit : public/assets/data-mask/ (demos.json, documents inventes, video) et
   app/data-mask/catalogue.json (metiers, documents, noms des etiquettes).
   Demande pdftotext et unzip (les textes d'origine, voir rangsCourts). */

/* Script Node lance a la main (CommonJS, comme llms-full.js) */
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const source = process.argv[2] && path.resolve(process.argv[2]);
if (!source || !fs.existsSync(path.join(source, "app.js"))) {
  console.error("Usage : node scripts/data-mask-exemples.js <dossier qui contient app.js et exemples/>");
  process.exit(1);
}

const { EXEMPLES, METIERS, FAMILLES, SECRETS, NOMS } = require(path.join(source, "app.js"));

const familleDe = (type) =>
  SECRETS.includes(type) ? "secret" : (FAMILLES.find((f) => f.types.includes(type))?.id ?? "info");

const catalogue = {
  metiers: METIERS.map((m) => ({
    id: m.id,
    nom: m.nom,
    docs: [...EXEMPLES.filter((e) => e.metier === m.id), ...m.docs].map(({ titre, original, envoi }) => ({
      titre: titre.replace(/'/g, "’"),
      cle: original || titre,
      ...(original && { original }),
      ...(envoi && { envoi }),
    })),
  })),
  types: Object.fromEntries(Object.entries(NOMS).map(([type, [nom]]) => [type, { famille: familleDe(type), nom }])),
};

/* Le masque ne dit plus si le document ecrivait « M. Dupont » ou « M. Jean
   Dupont » : on le relit. Images scannees : pas de texte, le nom entier reste. */
function texteDe({ texte, original }) {
  if (!original) return texte; // avec un fichier, `texte` n'est qu'une legende
  const f = path.join(source, "exemples", original);
  const lire = (commande, args) => execFileSync(commande, args, { encoding: "utf8" });
  if (/\.pdf$/.test(f)) return lire("pdftotext", ["-layout", f, "-"]);
  if (/\.docx$/.test(f)) return lire("unzip", ["-p", f, "word/document.xml"]).replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, "");
  if (/\.(eml|txt)$/.test(f)) return fs.readFileSync(f.replace(/\.eml$/, "_texte.txt"), "utf8");
  return "";
}

/* Meme regle que CIVILITE dans app/data-mask/demonstration.js */
const CIVILITE = /(?:\bm\.|\bmr\.?|\bmme\.?|\bmlle\.?|\bmonsieur|\bmadame|\bmademoiselle|\bdr\.?|\bdocteur|\bma[iî]tre)\s*$/i;

/* Rangs des « civilite + personne » ou le document ecrit le nom de famille seul,
   cherches dans l'ordre du document */
function rangsCourts(document, { masque, correspondance }) {
  const original = texteDe(document).replace(/\s+/g, " ");
  const table = new Map(correspondance.map((e) => [e.etiquette, e]));
  const courts = [];
  let rang = 0;
  let curseur = 0;
  for (const m of masque.matchAll(/\[(PERSONNE_\d+)\]/g)) {
    const civilite = masque.slice(0, m.index).match(CIVILITE)?.[0].trim();
    const e = table.get(m[1]);
    if (!civilite || !e?.nom) continue;
    const [entier, seul] = [e.valeur, e.nom].map((n) => {
      const i = original.indexOf(`${civilite} ${n}`, curseur);
      return i < 0 ? Infinity : i;
    });
    if (seul < entier) courts.push(rang);
    if (Math.min(seul, entier) < Infinity) curseur = Math.min(seul, entier) + 1;
    rang++;
  }
  return courts;
}

const documents = catalogue.metiers.flatMap((m) => m.docs.flatMap((d) => d.original ?? []));
const fichiers = [
  "demos.json",
  "demo-anonymisation.mp4",
  "demo-anonymisation.jpg",
  "demo-anonymisation.vtt",
  "logo-data-mask.webp",
  ...documents,
];

const cible = path.join(__dirname, "..", "public", "assets", "data-mask");
fs.mkdirSync(cible, { recursive: true });
for (const f of fichiers) fs.copyFileSync(path.join(source, "exemples", f), path.join(cible, f));

const demos = JSON.parse(fs.readFileSync(path.join(cible, "demos.json"), "utf8"));
for (const m of METIERS) {
  for (const document of [...EXEMPLES.filter((e) => e.metier === m.id), ...m.docs]) {
    const demo = demos.demos[document.original || document.titre];
    const courts = rangsCourts(document, demo);
    if (courts.length) demo.courts = courts;
  }
}
fs.writeFileSync(path.join(cible, "demos.json"), JSON.stringify(demos));
fs.writeFileSync(
  path.join(__dirname, "..", "app", "data-mask", "catalogue.json"),
  `${JSON.stringify(catalogue, null, 2)}\n`
);

const enTrop = fs.readdirSync(cible).filter((f) => !fichiers.includes(f));
console.log(`${fichiers.length} fichiers et ${documents.length} documents recopiés.`);
if (enTrop.length) console.log(`Plus utilisés, à retirer à la main : ${enTrop.join(", ")}`);
