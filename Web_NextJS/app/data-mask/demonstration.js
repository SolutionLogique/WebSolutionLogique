/* Demonstration de la page /data-mask/ : l'exemple anime du premier ecran, les
   documents par metier et les liens du bloc « En Suisse ».

   Repris de la page de la plateforme (automatisations.solution-logique.fr),
   sans l'outil : rien n'est detecte ni envoye ici. Tout vient de demos.json,
   calcule une fois par le vrai service sur des documents inventes et recopie
   par scripts/data-mask-exemples.js.

   Les textes entrent dans la page par textContent, jamais par innerHTML. */

import catalogue from "./catalogue.json";

const FICHIERS = "/assets/data-mask";
const { metiers: METIERS, types: TYPES } = catalogue;

const typeDe = (etiquette) => etiquette.replace(/_\d+$/, "");
const famille = (type) => TYPES[type]?.famille ?? "info";
const attendreMs = (ms) => new Promise((fini) => { setTimeout(fini, ms); });
const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* « M. [PERSONNE_1] » devient « M. Dupont », pas « M. Jean Dupont » */
const CIVILITE = /(?:\bm\.|\bmr\.?|\bmme\.?|\bmlle\.?|\bmonsieur|\bmadame|\bmademoiselle|\bdr\.?|\bdocteur|\bma[iî]tre)\s*$/i;

/* Decoupe un texte masque : { texte, etiquette?, type? }. Une etiquette sans
   numero (« [PERSONNE] ») compte si son type est connu, « [NOTE] » non. */
/** @returns {{ texte: string, etiquette?: string, type?: string }[]} */
export function decouper(texte) {
  const morceaux = [];
  let curseur = 0;
  for (const m of texte.matchAll(/\[([A-Z_]+?)(_\d+)?\]/g)) {
    if (!m[2] && !TYPES[m[1]]) continue;
    if (m.index > curseur) morceaux.push({ texte: texte.slice(curseur, m.index) });
    morceaux.push({ texte: m[0], etiquette: m[0].slice(1, -1), type: m[1] });
    curseur = m.index + m[0].length;
  }
  if (curseur < texte.length) morceaux.push({ texte: texte.slice(curseur) });
  return morceaux;
}

/* « www.[SOCIETE_1].fr » : le document ecrit le domaine, pas la raison sociale */
const domaine = (v) => v.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

/* « 1 970,00 € » ne se coupe pas en fin de ligne (meme nombre de signes) */
const insecable = (t) => t.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/ (?=[€%])/g, "\u00a0");

/* Le meme texte avec les vrais noms : `valeur` sur chaque etiquette connue.
   Sans `courts` (la reponse de l'IA), le nom seul suit toujours une civilite.
   Avec `courts` (le texte d'origine), seulement aux rangs ou le document
   l'ecrit ainsi : voir scripts/data-mask-exemples.js. */
/** @returns {{ texte: string, etiquette?: string, type?: string, valeur?: string }[]} */
export function remettre(texte, table, courts) {
  let avant = "";
  let rang = 0; // des civilites suivies d'une personne
  return decouper(texte).map((m) => {
    const e = m.etiquette && table.get(m.etiquette);
    let rendu = m;
    if (e) {
      let { valeur } = e;
      if (/www\.$/i.test(avant)) valeur = domaine(valeur);
      else if (e.nom && m.type === "PERSONNE" && CIVILITE.test(avant) && (courts?.includes(rang++) ?? true)) valeur = e.nom;
      rendu = { ...m, valeur };
    }
    avant = m.texte;
    return rendu;
  });
}

const tableDe = (d) => new Map(d.correspondance.map((e) => [e.etiquette, e]));

function marque(classe, texte, etiquette) {
  const mark = document.createElement("mark");
  mark.className = classe;
  mark.textContent = texte;
  mark.dataset.etiquette = etiquette;
  return mark;
}

/* Ce que l'IA recoit : les etiquettes */
function rendreMasque(texte, cible) {
  cible.replaceChildren(
    ...decouper(texte).map((m) => (m.etiquette ? marque(`e f-${famille(m.type)}`, m.texte, m.etiquette) : insecable(m.texte)))
  );
}

/* Ce que vous lisez : les vrais noms, colores par famille */
function rendreRemis(texte, table, cible, courts) {
  cible.replaceChildren(
    ...remettre(texte, table, courts).map((m) => {
      if (!m.valeur) return insecable(m.texte);
      const mark = marque(`remis f-${famille(m.type)}`, m.valeur, m.etiquette);
      mark.title = m.texte;
      return mark;
    })
  );
}

const nomClair = (type, valeur) => {
  if (type === "NIR" && valeur.startsWith("756")) return "numéro AVS";
  if (type === "TVA" && valeur.startsWith("CHE")) return "numéro IDE";
  return TYPES[type]?.nom ?? type.toLowerCase();
};

/* Les premiers d'une liste, puis un bouton qui montre le reste et s'efface ;
   le clavier reprend au premier element paru */
function deplier(bouton, elements, vus) {
  elements.forEach((e, i) => { e.hidden = i >= vus; });
  bouton.hidden = elements.length <= vus;
  bouton.onclick = () => {
    for (const e of elements) e.hidden = false;
    bouton.hidden = true;
    if (elements[vus].tabIndex < 0) elements[vus].tabIndex = -1;
    elements[vus].focus();
  };
}

/* Le tiroir : une fiche par etiquette visible dans le texte masque */
function remplirTiroir(ul, table, masque) {
  const vues = [...new Set(decouper(masque).map((m) => m.etiquette))].filter((e) => table.has(e));
  ul.replaceChildren(
    ...vues.map((e) => {
      const li = document.createElement("li");
      li.className = `fiche f-${famille(typeDe(e))}`;
      li.dataset.etiquette = e;
      const { valeur } = table.get(e);
      for (const [balise, texte] of [["span", e], ["strong", valeur], ["small", nomClair(typeDe(e), valeur)]]) {
        li.append(Object.assign(document.createElement(balise), { textContent: texte }));
      }
      return li;
    })
  );
  return [...ul.children];
}

function tableau(lignes, rendre) {
  const table = document.createElement("table");
  lignes.forEach((ligne, n) => {
    const tr = document.createElement("tr");
    for (const c of ligne) {
      const case_ = document.createElement(n ? "td" : "th");
      if (!n) case_.scope = "col";
      rendre(c, case_);
      tr.append(case_);
    }
    table.append(tr);
  });
  return table;
}

/* Note sous l'exemple : combien d'etiquettes, en combien de temps */
export function note(d) {
  const n = new Set(decouper(d.masque).flatMap((m) => m.etiquette ?? [])).size;
  const compte = n ? `${n} donnée${n > 1 ? "s" : ""} masquée${n > 1 ? "s" : ""}` : "Aucune donnée masquée";
  let taille = "";
  if (d.pages) taille = ` (${d.pages} page${d.pages > 1 ? "s" : ""})`;
  else if (d.tableau) {
    const { feuille, apercu, lignes } = d.tableau;
    const vues = apercu.length < lignes ? `les ${apercu.length} premières lignes sur ${lignes}` : `les ${lignes} lignes`;
    taille = `. Feuille « ${feuille} » : ${vues}, titres compris`;
  }
  return {
    compte,
    phrase: `${compte} en ${d.s.toFixed(1).replace(".", ",")} s par le service de Solution Logique${taille}. Document et personnes inventés.`,
  };
}

/* Lance la page. `racine` = l'element .data-mask ; toutes les recherches y
   restent : une animation encore en cours quand le visiteur change de page
   finit sur un contenu detache, sans erreur. */
export function demarrer(racine) {
  const $ = (id) => racine.querySelector(`#${id}`);
  const fin = new AbortController();
  const defilement = () => (calme() ? "auto" : "smooth");
  let demos = null; // contenu de demos.json (null : pas encore lu ou illisible)
  let choisi = null; // document montre

  const annoncer = (texte) => {
    $("annonce").textContent = "";
    setTimeout(() => { $("annonce").textContent = texte; }, 50);
  };

  /* ---------- exemples par metier ---------- */

  function montrerDemo(item, parClic = false) {
    choisi = item;
    for (const b of $("demo-docs").children) b.setAttribute("aria-pressed", String(b.dataset.cle === item.cle));
    const d = demos?.demos[item.cle];
    $("demo-resultat").hidden = !d;
    $("demo-absent").hidden = !!d;
    $("demo-original").hidden = !item.original;
    if (item.original) {
      $("demo-original").href = `${FICHIERS}/${item.original}`;
      $("demo-original").download = item.original;
    }
    if (!d) {
      $("demo-note").textContent = "";
      $("demo-absent").textContent = "L’exemple n’a pas pu être chargé : rechargez la page.";
      return;
    }
    const table = tableDe(d);
    $("demo-t-avant").textContent = item.envoi ? "Le texte lu dans le document" : "Le texte d’origine";
    if (d.tableau) {
      $("demo-avant").replaceChildren(tableau(d.tableau.apercu, (c, td) => rendreRemis(c, table, td, [])));
      $("demo-apres").replaceChildren(tableau(d.tableau.apercu, rendreMasque));
    } else {
      rendreRemis(d.masque, table, $("demo-avant"), d.courts ?? []);
      rendreMasque(d.masque, $("demo-apres"));
    }
    $("demo-avant").classList.toggle("tableur", !!d.tableau);
    $("demo-apres").classList.toggle("tableur", !!d.tableau);
    // un nouveau document s'ouvre en haut, pas la ou le precedent avait ete lu
    for (const x of [$("demo-avant"), $("demo-apres")]) x.scrollTo(0, 0);
    const fiches = remplirTiroir($("demo-legende"), table, d.masque);
    const reste = fiches.length - 4;
    $("demo-plus").textContent = reste > 1 ? `Voir les ${reste} autres étiquettes` : "Voir l’autre étiquette";
    deplier($("demo-plus"), fiches, 4);
    rendreMasque(d.reponse, $("demo-ia"));
    rendreRemis(d.reponse, table, $("demo-lu"));
    const { compte, phrase } = note(d);
    $("demo-note").textContent = phrase;
    if (!parClic) return;
    annoncer(`${item.titre} : ${compte}, avant et après ci-dessous`);
    // telephone : l'avant / apres est sous la liste des documents
    if ($("demo-resultat").getBoundingClientRect().top > innerHeight - 120) {
      $("demo-resultat").scrollIntoView({ block: "start", behavior: defilement() });
    }
  }

  function choisirMetier(m, item = m.docs[0]) {
    $("demo-docs").replaceChildren(
      ...m.docs.map((doc) => {
        const b = Object.assign(document.createElement("button"), { type: "button", textContent: doc.titre });
        b.dataset.cle = doc.cle;
        b.addEventListener("click", () => montrerDemo(doc, true));
        return b;
      })
    );
    deplier($("demo-autres"), [...$("demo-docs").children], 3);
    if (demos) return montrerDemo(item);
    choisi = item; // montre des que demos.json est lu
  }

  function construireDemo() {
    $("demo-metiers").replaceChildren(
      ...METIERS.flatMap((m, i) => {
        const input = Object.assign(document.createElement("input"), {
          type: "radio", name: "metier", id: `metier-${m.id}`, value: m.id, checked: !i,
        });
        input.addEventListener("change", () => choisirMetier(m));
        return [input, Object.assign(document.createElement("label"), { htmlFor: input.id, textContent: m.nom })];
      })
    );
    for (const [voir, cacher] of [["lu", "ia"], ["ia", "lu"]]) {
      $(`demo-voir-${voir}`).addEventListener("click", () => {
        for (const x of [voir, cacher]) {
          $(`demo-${x}`).hidden = x !== voir;
          $(`demo-voir-${x}`).setAttribute("aria-pressed", String(x === voir));
        }
      }, { signal: fin.signal });
    }
    // un tableau plus large que sa boite : bord droit fondu et une phrase, jusqu'au bout du defilement ;
    // un texte plus haut : bas fondu, sinon rien ne dit (au telephone surtout) que la boite defile
    const boites = [$("demo-avant"), $("demo-apres")];
    const suite = $("demo-suite");
    const voir = () => {
      const coupees = boites.map((b) => !!b.querySelector("table") && b.scrollWidth - b.clientWidth - b.scrollLeft > 4);
      boites.forEach((b, i) => {
        b.classList.toggle("a-suivre", coupees[i]);
        b.classList.toggle("a-descendre", !coupees[i] && b.scrollHeight - b.clientHeight - b.scrollTop > 4);
      });
      suite.hidden = !coupees.includes(true);
    };
    const tailles = new ResizeObserver(voir);
    const contenus = new MutationObserver(voir);
    for (const b of boites) {
      tailles.observe(b);
      contenus.observe(b, { childList: true });
      b.addEventListener("scroll", voir, { passive: true, signal: fin.signal });
    }
    fin.signal.addEventListener("abort", () => { tailles.disconnect(); contenus.disconnect(); });
    choisirMetier(METIERS[0]);
  }

  /* Lien vers un exemple precis (bloc « En Suisse ») ; sans JavaScript, il
     ouvre le document d'origine */
  function ouvrirExemple(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // nouvel onglet demande : le document
    e.preventDefault();
    const { exemple } = e.currentTarget.dataset;
    const m = METIERS.find((x) => x.docs.some((d) => d.cle === exemple));
    $(`metier-${m.id}`).checked = true;
    choisirMetier(m, m.docs.find((d) => d.cle === exemple));
    $("demo").scrollIntoView({ block: "start", behavior: defilement() });
    $(`metier-${m.id}`).focus({ preventScroll: true });
  }

  /* ---------- demonstration du premier ecran ---------- */

  let tour = 0; // chaque depart, chaque clic : la lecture precedente s'arrete
  fin.signal.addEventListener("abort", () => { tour++; });

  function construireVitrine() {
    const prets = (demos?.vitrine ?? []).map((v) => ({ ...v, table: tableDe(v) }));
    $("vitrine").classList.remove("attend");
    if (!prets.length) return; // l'exemple ecrit dans la page reste, dans son etat final
    const immobile = calme();
    let ici = prets[0];

    const coupe = (texte, n) => {
      if (n >= texte.length) return [texte];
      const reste = Object.assign(document.createElement("span"), { className: "a-venir", textContent: texte.slice(Math.max(0, n)) });
      return n > 0 ? [texte.slice(0, n), reste] : [reste];
    };
    // `n` signes du texte ecrits : le reste garde sa place, invisible ; une
    // etiquette parait quand son nom est ecrit en entier
    const peindre = (n) => {
      let debut = 0;
      for (const [morceau, gauche, droite] of ici.morceaux) {
        const bout = debut + morceau.length;
        const { etiquette } = gauche.dataset;
        if (etiquette) {
          const vue = n >= bout;
          droite.classList.toggle("a-venir", !vue);
          gauche.classList.toggle("remis", vue);
          gauche.replaceChildren(...coupe(morceau, n - debut));
          const f = $("v-tiroir").querySelector(`[data-etiquette="${etiquette}"]`);
          if (f && vue && f.classList.contains("a-venir")) f.classList.replace("a-venir", "neuve");
        } else for (const x of [gauche, droite]) x.replaceChildren(...coupe(morceau, n - debut));
        debut = bout;
      }
    };
    // `k` etiquettes de la reponse redevenues de vrais noms ; null : pas encore de reponse
    const repondre = (k) => {
      const place = document.createElement("p"); // l'etat final, invisible, tient la hauteur
      rendreRemis(ici.reponse, ici.table, place);
      if (k === Infinity) return $("v-lu").replaceChildren(place);
      place.className = "a-venir";
      const dit = document.createElement("p");
      if (k === null) {
        dit.className = "promesse";
        dit.textContent = "Elle arrivera avec des étiquettes. Votre tiroir y remettra les vrais noms.";
      } else {
        rendreMasque(ici.reponse, dit);
        [...dit.children].slice(0, k).forEach((m) => {
          m.className = m.className.replace(/^e /, "remis ");
          m.textContent = ici.table.get(m.dataset.etiquette).valeur;
        });
      }
      $("v-lu").replaceChildren(place, dit);
      return [...dit.children][k - 1];
    };
    const finir = () => {
      tour++;
      peindre(Infinity);
      repondre(Infinity);
      for (const f of $("v-tiroir").children) f.classList.remove("sort");
    };
    const envoyer = async (parClic) => {
      const moi = ++tour;
      peindre(Infinity);
      repondre(0);
      await attendreMs(1100);
      const total = decouper(ici.reponse).filter((m) => m.etiquette).length;
      for (let k = 1; !immobile && moi === tour && k <= total; k++) {
        const e = repondre(k).dataset.etiquette;
        for (const f of $("v-tiroir").children) f.classList.toggle("sort", f.dataset.etiquette === e);
        await attendreMs(520);
      }
      if (moi !== tour) return;
      finir();
      if (parClic) annoncer("Réponse affichée avec les vrais noms");
    };
    // au clic, la reponse et le tiroir viennent a l'ecran s'ils n'y sont pas
    const amener = () => {
      const barre = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const haut = $("v-suite").getBoundingClientRect().top - barre - 12;
      const bas = $("vitrine").getBoundingClientRect().bottom - innerHeight;
      if (haut < 0 || bas > 0) scrollBy({ top: Math.min(haut, bas), behavior: defilement() });
    };
    const montrer = async (v, joue) => {
      ici = v;
      const moi = ++tour;
      for (const b of $("v-choix").children) b.setAttribute("aria-pressed", String(b.textContent === v.nom));
      v.morceaux = decouper(v.masque).map((m) => {
        const e = v.table.get(m.etiquette);
        if (!e) return [insecable(m.texte), document.createElement("span"), document.createElement("span")];
        const f = `f-${famille(m.type)}`;
        return [e.valeur, marque(f, "", m.etiquette), marque(`e ${f}`, m.texte, m.etiquette)];
      });
      $("v-avant").replaceChildren(...v.morceaux.map((m) => m[1]));
      $("v-apres").replaceChildren(...v.morceaux.map((m) => m[2]));
      const fiches = remplirTiroir($("v-tiroir"), v.table, v.masque);
      if (!joue || immobile) return finir();
      for (const f of fiches) f.classList.add("a-venir");
      repondre(null);
      const total = v.morceaux.reduce((s, m) => s + m[0].length, 0);
      const t0 = performance.now();
      for (let n = 0; n < total && moi === tour;) {
        n = Math.min(total, Math.round((performance.now() - t0) / 26)); // 26 ms par lettre, meme si le navigateur ralentit
        peindre(n);
        await attendreMs(26);
      }
      await attendreMs(700);
      if (moi === tour) envoyer();
    };
    $("v-choix").replaceChildren(
      ...prets.map((v) => {
        const b = Object.assign(document.createElement("button"), { type: "button", textContent: v.nom });
        b.addEventListener("click", () => montrer(v, true));
        return b;
      })
    );
    $("v-envoi").addEventListener("click", () => { envoyer(true); amener(); }, { signal: fin.signal });
    $("v-avant").addEventListener("click", finir, { signal: fin.signal });
    montrer(ici, true);
  }

  /* ---------- depart ---------- */

  construireDemo();
  for (const a of racine.querySelectorAll("a[data-exemple]")) a.addEventListener("click", ouvrirExemple, { signal: fin.signal });
  // survol d'une etiquette, d'une valeur ou d'une fiche : ses pendants s'allument
  for (const zone of racine.querySelectorAll(".lies")) {
    zone.addEventListener("pointerover", (e) => {
      const vise = e.target.closest("[data-etiquette]")?.dataset.etiquette;
      for (const x of zone.querySelectorAll("[data-etiquette]")) x.classList.toggle("lie", x.dataset.etiquette === vise);
    }, { signal: fin.signal });
    zone.addEventListener("pointerleave", () => {
      for (const x of zone.querySelectorAll(".lie")) x.classList.remove("lie");
    }, { signal: fin.signal });
  }
  // no-cache : les fichiers de /assets/ restent 7 jours chez le visiteur, les exemples doivent suivre la page
  fetch(`${FICHIERS}/demos.json`, { cache: "no-cache", signal: fin.signal })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null)
    .then((d) => {
      if (fin.signal.aborted) return;
      demos = d?.demos ? d : null;
      montrerDemo(choisi);
      construireVitrine();
    });

  return () => fin.abort();
}
