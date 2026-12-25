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
   app/data-mask/catalogue.json (metiers, documents, noms des etiquettes). */

/* Script Node lance a la main (CommonJS, comme llms-full.js) */
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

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
fs.writeFileSync(
  path.join(__dirname, "..", "app", "data-mask", "catalogue.json"),
  `${JSON.stringify(catalogue, null, 2)}\n`
);

const enTrop = fs.readdirSync(cible).filter((f) => !fichiers.includes(f));
console.log(`${fichiers.length} fichiers et ${documents.length} documents recopiés.`);
if (enTrop.length) console.log(`Plus utilisés, à retirer à la main : ${enTrop.join(", ")}`);
