/* Data-Mask : la presentation du service (24/12/2026).

   Elle etait sur https://automatisations.solution-logique.fr, qui n'est plus
   que la plateforme (l'outil, avec une cle). Ici, rien n'est masque pour de
   vrai et rien n'appelle la plateforme : la page marche meme si elle est
   eteinte. Exemples recopies par scripts/data-mask-exemples.js.

   Le premier exemple et les ecritures suisses sont ecrits dans leur etat final,
   lisibles sans JavaScript ; demonstration.js les rejoue. */

import React from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import Demonstration from "./Demonstration";
import "./data-mask.css";

const PLATEFORME = "https://automatisations.solution-logique.fr";
const FICHIERS = "/assets/data-mask";

/* La police du site n'est chargee qu'en 600, 700 et 800 : cette page l'emploie
   aussi pour le texte courant. */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--police-data-mask", display: "swap" });

export default function DataMask() {
  return (
    <Demonstration className={`data-mask ${jakarta.variable}`}>
      <div className="tete cadre">
        <img className="logo-dm" src={`${FICHIERS}/logo-data-mask.webp`} alt="Data-Mask par Solution Logique, l’IA en toute confidentialité" width={1016} height={240} />
        <nav className="liens" aria-label="Dans cette page">
          <a href="#navigateur">Extension</a>
          <a href="#securite">Sécurité</a>
          <a href={`${PLATEFORME}/`}>J’ai déjà ma clé</a>
        </nav>
        <div className="acces">
          <Link className="bouton principal" href="/contact/">Demander un accès</Link>
          <p>Sur clé et sur devis, <a href="tel:+33450640233">04 50 64 02 33</a></p>
        </div>
      </div>

      <div className="intro cadre">
        <h1>Faites travailler l’IA sur vos dossiers sans lui donner les noms</h1>
        <p className="pour">Pour les avocats, les experts-comptables, les fiduciaires et les PME.</p>
        <p>Notre serveur d’Annecy remplace les noms, téléphones et IBAN par des étiquettes avant l’envoi à ChatGPT, Claude ou Copilot. <span className="plus">Il ne garde ni votre texte, ni la liste des étiquettes.</span></p>
        <p className="tel-tete">Sur clé et sur devis, <a href="tel:+33450640233">04 50 64 02 33</a>. <a href={`${PLATEFORME}/`}>J’ai déjà ma clé</a></p>
      </div>

      <section id="vitrine" className="lies attend" aria-label="Démonstration">
        <div className="essai">
          <div className="cadre duo">
            <div className="colonne">
              <h2>Votre texte</h2>
              <div id="v-feuille" className="feuille">
                <p id="v-avant" className="avant">Facture impayée de 4 383,00 €. Client : <mark className="remis f-societes" data-etiquette="SOCIETE_1">Ceyssat Agencement</mark>, <mark className="remis f-personnes" data-etiquette="PERSONNE_1">Étienne Cohendet</mark>, <mark className="remis f-tel" data-etiquette="TEL_1">04 65 71 87 29</mark>. Virement attendu sur <mark className="remis f-banque" data-etiquette="IBAN_1">FR76 3000 4008 3100 0412 7986 519</mark>.</p>
                <div className="geste">
                  <p>Démonstration : rien n’est envoyé d’ici.</p>
                  <button id="v-envoi" type="button" className="principal">Rejouer</button>
                </div>
              </div>
              <div className="onglets"><span id="v-choix" role="group" aria-label="Choisir un exemple"></span><a href={`${PLATEFORME}/#outil`}>Le vôtre<span className="vc"> (sur la plateforme, avec votre clé)</span></a></div>
            </div>
            <div className="colonne">
              <h2>Ce que l’IA reçoit</h2>
              <p id="v-apres" className="recu">Facture impayée de 4 383,00 €. Client : <mark className="e f-societes" data-etiquette="SOCIETE_1">[SOCIETE_1]</mark>, <mark className="e f-personnes" data-etiquette="PERSONNE_1">[PERSONNE_1]</mark>, <mark className="e f-tel" data-etiquette="TEL_1">[TEL_1]</mark>. Virement attendu sur <mark className="e f-banque" data-etiquette="IBAN_1">[IBAN_1]</mark>.</p>
              <p className="aide relire">Relisez avant d’envoyer : un nom peut échapper à la détection.</p>
              <h2 id="v-suite" className="suite">Sa réponse, sur votre écran</h2>
              <div id="v-lu" className="recu">
                <p>Bonjour <mark className="remis f-personnes" data-etiquette="PERSONNE_1">Étienne Cohendet</mark>, la facture de 4 383,00 € adressée à <mark className="remis f-societes" data-etiquette="SOCIETE_1">Ceyssat Agencement</mark> reste impayée. Merci de virer cette somme sur <mark className="remis f-banque" data-etiquette="IBAN_1">FR76 3000 4008 3100 0412 7986 519</mark>. Sans nouvelles, je vous appelle au <mark className="remis f-tel" data-etiquette="TEL_1">04 65 71 87 29</mark>.</p>
              </div>
              <p className="aide">Réponse inventée pour l’exemple.</p>
            </div>
          </div>
        </div>
        <div className="tiroir">
          <div className="cadre">
            <div className="tiroir-tete">
              <h2>Votre tiroir</h2>
              <p>Seul votre ordinateur garde cette liste.</p>
            </div>
            <ul id="v-tiroir" className="fiches">
              <li className="fiche f-societes" data-etiquette="SOCIETE_1"><span>SOCIETE_1</span><strong>Ceyssat Agencement</strong><small>société</small></li>
              <li className="fiche f-personnes" data-etiquette="PERSONNE_1"><span>PERSONNE_1</span><strong>Étienne Cohendet</strong><small>personne</small></li>
              <li className="fiche f-tel" data-etiquette="TEL_1"><span>TEL_1</span><strong>04 65 71 87 29</strong><small>téléphone</small></li>
              <li className="fiche f-banque" data-etiquette="IBAN_1"><span>IBAN_1</span><strong>FR76 3000 4008 3100 0412 7986 519</strong><small>IBAN</small></li>
            </ul>
          </div>
        </div>
      </section>

      <div id="garanties" className="garanties cadre">
        <div>
          <h2>Aucun message ne part sans vous</h2>
          <p>Vous pouvez relire chaque message avant l’envoi. Sur un site protégé, si notre serveur ne répond pas, l’envoi est bloqué.</p>
        </div>
        <div>
          <h2>Votre texte n’est pas gardé</h2>
          <p>Le serveur est dans nos locaux, à Annecy. Il oublie votre texte dès que la réponse est partie. <a href="#securite">Ce qui est gardé, et où</a></p>
        </div>
        <div>
          <h2>On vient l’installer</h2>
          <p>Sur Chrome, Edge et Firefox, avec une prise en main dans vos bureaux.</p>
        </div>
      </div>

      <section id="demo" className="demo lies" aria-labelledby="t-demo">
        <div className="cadre entete">
          <h2 id="t-demo">Exemples par métier</h2>
          <p>Quarante-deux documents inventés, masqués par notre serveur. Ils se lisent sans clé.</p>
          <fieldset className="choix-metier">
            <legend className="vc">Métier</legend>
            <div id="demo-metiers" className="segments" />
          </fieldset>
          <div className="onglets docs">
            <span id="demo-docs" role="group" aria-label="Document" />
            <button id="demo-autres" type="button" className="lien" hidden>Voir les autres exemples</button>
          </div>
          <p id="demo-absent" className="aide" hidden>Chargement de l’exemple…</p>
        </div>
        <div id="demo-resultat">
          <div className="essai">
            <div className="cadre duo">
              <div className="colonne">
                <h3 id="demo-t-avant">Le texte d’origine</h3>
                <div className="feuille">
                  <div id="demo-avant" className="avant" tabIndex={0} role="region" aria-labelledby="demo-t-avant">Chargement de l’exemple…</div>
                </div>
              </div>
              <div className="colonne">
                <h3 id="demo-t-apres">Ce que l’IA reçoit</h3>
                <div id="demo-apres" className="recu defile" tabIndex={0} role="region" aria-labelledby="demo-t-apres" />
                <p id="demo-suite" className="aide" hidden>Le tableau continue à droite : faites-le défiler.</p>
                <div className="suite tete-reponse">
                  <h3 id="demo-t-ia">Sa réponse</h3>
                  <div className="bascule" role="group" aria-labelledby="demo-t-ia">
                    <button id="demo-voir-lu" type="button" aria-pressed="true">Sur votre écran</button>
                    <button id="demo-voir-ia" type="button" aria-pressed="false">Telle que l’IA l’écrit</button>
                  </div>
                </div>
                <div id="demo-lu" className="recu" />
                <div id="demo-ia" className="recu" hidden />
                <p className="aide">Réponse inventée pour l’exemple. Les vrais noms sont remis par cette page, sur votre ordinateur, sans rien envoyer.</p>
              </div>
            </div>
          </div>
          <div className="tiroir">
            <div className="cadre">
              <div className="tiroir-tete">
                <h3>Le tiroir de ce document</h3>
                <p>Une même écriture garde la même étiquette dans tout le texte. Deux personnes du même nom de famille peuvent partager la même : relisez ces passages.</p>
              </div>
              <ul id="demo-legende" className="fiches" />
              <button id="demo-plus" type="button" className="lien" hidden />
            </div>
          </div>
        </div>
        <p className="pied-demo cadre"><span id="demo-note" className="aide"></span> <a id="demo-original" className="bouton" href="#demo" hidden rel="nofollow">Télécharger le document d’origine</a> <a className="bouton" href={`${PLATEFORME}/#demo`}>Refaire en direct avec ma clé</a></p>
      </section>

      <section id="suisse" className="suisse cadre" aria-labelledby="t-suisse">
        <div className="duo">
          <div className="colonne">
            <h2 id="t-suisse">En Suisse</h2>
            <p>Data-Mask reconnaît aussi ces écritures suisses. Voyez-les masquées dans deux documents inventés : <a href={`${FICHIERS}/09_Certificat_de_salaire_suisse.pdf`} data-exemple="09_Certificat_de_salaire_suisse.pdf" rel="nofollow">un certificat de salaire</a> et <a href={`${FICHIERS}/09_Lettre_avocate_suisse.pdf`} data-exemple="09_Lettre_avocate_suisse.pdf" rel="nofollow">une lettre d’avocate</a>. Un numéro peut lui échapper : relisez.</p>
            <p>Le serveur est à Annecy, en France. Data-Mask réduit ce que vous transmettez à l’IA ; la loi suisse (nLPD) et votre secret professionnel restent à votre charge.</p>
            <p>Pour nous appeler : <a href="tel:+33450640233">+33 4 50 64 02 33</a></p>
          </div>
          <dl className="ecritures colonne">
            <div>
              <dt>N° AVS</dt>
              <dd><mark className="remis f-personnes">756.4817.3059.23</mark> <span><mark className="e f-personnes">[NIR_1]</mark> <small>numéro AVS</small></span></dd>
            </div>
            <div>
              <dt>IBAN CH</dt>
              <dd><mark className="remis f-banque">CH96 0099 9000 4173 8265 0</mark> <mark className="e f-banque">[IBAN_1]</mark></dd>
            </div>
            <div>
              <dt>Permis de séjour</dt>
              <dd><mark className="remis f-info">041 738 265</mark> <mark className="e f-info">[REFERENCE_1]</mark></dd>
            </div>
            <div>
              <dt>Plaque</dt>
              <dd><mark className="remis f-personnes">VD 412 907</mark> <mark className="e f-personnes">[IMMATRICULATION_1]</mark></dd>
            </div>
            <div>
              <dt>Case postale</dt>
              <dd><mark className="remis f-adresses">case postale 412, 1001 Lausanne</mark> <mark className="e f-adresses">[ADRESSE_1]</mark></dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd><mark className="remis f-tel">021 555 04 18</mark> <mark className="e f-tel">[TEL_1]</mark></dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="navigateur" className="navigateur cadre" aria-labelledby="t-navigateur">
        <div className="duo">
          <div className="colonne">
            <h2 id="t-navigateur">L’extension, directement dans ChatGPT, Claude ou Copilot</h2>
            <p>Elle masque vos données dans la page du site d’IA. Collez votre message entier, comme d’habitude.</p>
            <p>Avant l’envoi, chaque donnée reconnue devient une étiquette. Un clic sur « Vrais noms » remet les vrais noms dans la réponse, sur votre ordinateur.</p>
            <p>Sur ordinateur, avec Chrome, Edge ou Firefox. Au téléphone, utilisez <a href={`${PLATEFORME}/`}>la plateforme</a>, avec votre clé.</p>
            <p className="aide">Ce que l’extension envoie et garde : <a href={`${PLATEFORME}/extension/chromium/confidentialite.html`}>politique de confidentialité</a>.</p>
          </div>
          <figure id="video" className="video-demo colonne">
            <video controls preload="none" playsInline poster={`${FICHIERS}/demo-anonymisation.jpg`} width={1920} height={1080} aria-label="Démonstration de l'extension Data-Mask, 35 secondes, sous-titrée">
              <source src={`${FICHIERS}/demo-anonymisation.mp4`} type="video/mp4" />
              <track kind="captions" srcLang="fr" label="Français" src={`${FICHIERS}/demo-anonymisation.vtt`} />
            </video>
            <figcaption>
              <span>35 secondes, sous-titrées. Données inventées.</span>
              <details>
                <summary>Lire le texte de la vidéo</summary>
                <p>Vous voulez l’aide de l’IA, sans lui donner les noms de vos clients ? Collez votre texte, comme d’habitude. Avant l’envoi, Data-Mask repère le nom, la société, l’IBAN, le téléphone et le mail. Vous voyez ce qui va partir : chaque donnée reconnue est remplacée par une étiquette. Relisez avant l’envoi : un nom peut échapper à la détection. L’IA rédige sa réponse avec les étiquettes. Un clic sur « Vrais noms », et les vrais noms reviennent, sur votre ordinateur. Data-Mask, par Solution Logique, à Annecy.</p>
                <p>Le message envoyé au site d’IA est masqué. Aucun outil ne reconnaît tout : relisez avant d’envoyer.</p>
              </details>
            </figcaption>
          </figure>
        </div>
        <p id="extension" className="installer"><span>Vous avez une clé ?</span> <a className="bouton" href={`${PLATEFORME}/#extension`}>Installer l’extension</a></p>
      </section>

      <section id="securite" className="securite cadre" aria-labelledby="t-securite">
        <h2 id="t-securite">Sécurité : où vont vos données</h2>
        <div className="essentiel">
          <details className="point">
            <summary><h3>Où va votre texte</h3> <span>Chiffré jusqu’à notre serveur d’Annecy, qui remplace les noms. Vous relisez, puis vous envoyez le texte masqué à l’IA.</span></summary>
            <div className="detail">
              <ol className="trajet">
                <li>
                  <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
                    <path d="M6 32V10h32v22zM2 38h40M13 17h18M13 24h11" />
                  </svg>
                  <h3>Vous écrivez</h3>
                  <p className="ou">Dans votre bureau</p>
                  <p>Votre texte part, chiffré, vers le serveur de Solution Logique. Il passe par un relais en France qui transmet la connexion chiffrée sans pouvoir la lire.</p>
                </li>
                <li>
                  <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
                    <path d="M7 7h30v12H7zM7 25h30v12H7zM13 13h.1M13 31h.1M20 13h11M20 31h11" />
                  </svg>
                  <h3>Les noms sont masqués</h3>
                  <p className="ou">Sur notre serveur, à Annecy</p>
                  <p>Noms, sociétés, téléphones, adresses mail, IBAN… deviennent des étiquettes comme [PERSONNE_1]. Le serveur vous renvoie le texte masqué et la liste des étiquettes.</p>
                </li>
                <li>
                  <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
                    <path d="M3 22s7-12 19-12 19 12 19 12-7 12-19 12S3 22 3 22zM22 16a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" />
                  </svg>
                  <h3>Vous relisez et envoyez</h3>
                  <p className="ou">Dans votre bureau</p>
                  <p>Un nom peut échapper au serveur : relisez. Vous copiez le texte masqué dans ChatGPT, Claude ou Copilot, ou l’extension l’insère à votre place.</p>
                </li>
                <li>
                  <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
                    <path d="M13 35a9 9 0 0 1-1-18 11 11 0 0 1 21-2 10 10 0 0 1-1 20zM17 26h.1M22.500 26h.1M28 26h.1" />
                  </svg>
                  <h3>L’IA répond</h3>
                  <p className="ou">Sur le site d’IA</p>
                  <p>Le message qu’elle reçoit est masqué. Elle répond avec les étiquettes.</p>
                </li>
                <li>
                  <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
                    <path d="M5 20h34v17H5zM5 20l5-12h24l5 12M17 27h10" />
                  </svg>
                  <h3>Les vrais noms reviennent</h3>
                  <p className="ou">Dans votre bureau</p>
                  <p>Les noms remplacés par une étiquette reviennent sur votre ordinateur, par la plateforme ou par l’extension.</p>
                </li>
              </ol>
              <h4>Ce que l’extension envoie</h4>
              <p id="securite-extension">Le texte que vous collez ou tapez dans un site d’IA couvert, les documents que vous y déposez et, avec « Dicter masqué », votre voix partent vers le serveur de Solution Logique pour être masqués ; seul le texte masqué part ensuite vers le site d’IA, jamais votre voix. L’extension envoie aussi au même serveur des signaux techniques sans aucun texte (pour chaque site d’IA : zone de saisie et bouton d’envoi reconnus ou non, nombre d’envois masqués), au plus une fois par quart d’heure, et tout de suite si un envoi est parti sans masquage, pour savoir vite quand un site change sa page. Une correction faite pour un seul message (« Cette fois ») y est notée par sa catégorie et la forme de la valeur (lettres remplacées par A ou a, chiffres par 9), jamais le mot. Partent aussi vers ce serveur les mots que vous classez « Toujours », le texte copié par le clic droit, et, pour « Joindre le fichier masqué », le document avec la liste des valeurs masquées. Une fois par jour au plus, une extension installée à la main demande le numéro de la dernière version. Rien n’est envoyé à un tiers : ni publicité, ni mesure d’audience.</p>
            </div>
          </details>
          <details className="point">
            <summary><h3>Ce qui est gardé</h3> <span>Sur notre serveur, ni texte ni document. Il garde un journal technique, la fiche de votre clé et vos listes de mots.</span></summary>
            <div className="detail">
              <ul>
                <li>Sur le serveur, ni votre texte, ni vos documents, ni la liste des étiquettes ne sont écrits sur le disque : ils sont oubliés dès que la réponse est partie.</li>
                <li>Le serveur garde un journal technique sans texte (quelle clé, à quelle heure, quelle adresse du serveur, quelle taille, combien de temps), la fiche de votre clé et, si vous les utilisez, vos listes « Toujours masquer » et « Toujours en clair » (les mots y sont écrits en clair). Des corrections que vous faites, il garde la catégorie et la forme de la valeur (lettres remplacées par A ou a, chiffres par 9), jamais le mot. Les signaux techniques de l’extension sont gardés 14 jours, avec le nom lié à votre clé.</li>
                <li>Sur votre ordinateur, la plateforme garde la liste des étiquettes et votre clé le temps de l’onglet, puis les oublie. L’extension garde la liste des étiquettes 30 jours après son dernier usage ; le bouton « Effacer les étiquettes » de son panneau la vide tout de suite.</li>
              </ul>
              <p>Les étiquettes peuvent redevenir les vrais noms, sur votre ordinateur : au sens du RGPD, c’est de la pseudonymisation, pas une anonymisation définitive.</p>
            </div>
          </details>
          <details className="point">
            <summary><h3>Qui y a accès</h3> <span>Solution Logique administre le serveur. Vos textes n’y sont pas écrits : il n’y a rien à relire après coup.</span></summary>
            <div className="detail">
              <p>Le serveur appartient à Solution Logique, qui l’administre. Vos textes et documents n’y sont pas écrits : il n’y a rien à relire après coup. Vos listes de mots, elles, sont lisibles par l’administrateur. Le relais en France ne voit qu’une connexion chiffrée, et le message envoyé au site d’IA est masqué. Ce que vous tapez au clavier, sa page peut le lire avant : voir « La limite à connaître ».</p>
              <h4>Votre clé d’accès</h4>
              <p>Elle est personnelle et prouve au serveur que la demande vient de vous : sans clé valable, il ne masque rien (les exemples de cette page restent visibles sans clé). Chaque clé a une limite d’usage par minute et par jour.</p>
              <p>Pour la couper, demandez-le à Solution Logique : elle est refusée dès la demande suivante. Vous pouvez aussi l’effacer du panneau de l’extension ; sur la plateforme, elle est oubliée à la fermeture de l’onglet.</p>
            </div>
          </details>
          <details className="point">
            <summary><h3>La limite à connaître</h3> <span>Aucun outil ne reconnaît tout : relisez. Et pour un texte sensible, collez-le au lieu de le taper.</span></summary>
            <div className="detail">
              <p>Un site web voit ce que vous tapez au clavier, lettre par lettre, avant même l’envoi. L’extension masque le texte avant qu’il parte, mais elle ne peut pas empêcher la page de lire votre frappe. Pour un texte sensible, <strong>collez-le</strong> (Ctrl+V) : un collage est masqué avant que la page le voie. Vous pouvez aussi passer par le panneau de l’extension, ou par la plateforme.</p>
              <p className="aide">Tout le détail : <a href={`${PLATEFORME}/extension/chromium/confidentialite.html`}>politique de confidentialité de l’extension</a>.</p>
            </div>
          </details>
        </div>
      </section>

      <section id="faq" className="faq cadre" aria-labelledby="t-faq">
        <h2 id="t-faq">Questions fréquentes</h2>
        <div>
          <details>
            <summary>Comment installer l’extension ?</summary>
            <p>Sur un ordinateur, dans Firefox, Chrome ou Edge : <a href={`${PLATEFORME}/#extension`}>ouvrez les étapes d’installation</a> (environ 2 minutes, une seule fois), puis collez votre clé dans son panneau. Sur un ordinateur géré par Solution Logique, elle est déjà installée et réglée. Il n’y a pas d’extension pour téléphone : sur un téléphone, utilisez la plateforme.</p>
          </details>
          <details>
            <summary>À quoi sert la clé d’accès ?</summary>
            <p>Elle vous identifie auprès du serveur de Solution Logique : sans elle, rien n’est masqué. Vous la collez une fois dans le panneau de l’extension, ou sur la plateforme à chaque visite. Gardez-la pour vous ; si elle a été partagée par erreur, demandez à Solution Logique de la couper et de vous en donner une autre.</p>
          </details>
          <details>
            <summary>Sur quels sites d’IA l’extension fonctionne-t-elle ?</summary>
            <p>Claude, ChatGPT, Gemini, Copilot (y compris celui de Microsoft 365), Le Chat de Mistral, Perplexity, DeepSeek, Grok et Google AI Studio. Pour un autre site, le bouton « Protéger ce site » du panneau l’ajoute.</p>
          </details>
          <details>
            <summary>Est-ce que ça ralentit ?</summary>
            <p>Très peu : un texte court est masqué en moins d’une seconde, un document de quelques pages en une à quelques secondes. Si le serveur tarde, l’extension l’indique (« Masquage avant l’envoi… »). Sur un site protégé, s’il ne répond pas, l’envoi est bloqué. Ce n’est plus vrai si vous coupez la protection, ou si une pastille signale que la page n’est pas reconnue.</p>
          </details>
          <details>
            <summary>Que voit Solution Logique ?</summary>
            <p>Son serveur lit votre texte le temps de le masquer, puis l’oublie : ni votre texte ni la liste des étiquettes ne sont écrits sur son disque. Solution Logique garde ensuite le journal technique (quelle clé, quand, quelle taille, combien de temps), la fiche de votre clé, vos listes de mots si vous en avez enregistré, la forme de vos corrections et, pendant 14 jours, les signaux techniques de l’extension. Les vrais noms remis dans les réponses de l’IA restent sur votre ordinateur.</p>
          </details>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="t-contact">
        <div className="cadre">
          <h2 id="t-contact">Voir Data-Mask sur vos propres documents</h2>
          <p>Appelez-nous au <a href="tel:+33450640233">04 50 64 02 33</a> ou écrivez-nous. L’accès se fait sur clé et sur devis.</p>
          <Link className="bouton principal" href="/contact/">Demander un accès</Link>
        </div>
      </section>

      <p className="mention cadre">Les exemples de cette page sont inventés.</p>
      <p id="annonce" className="vc" aria-live="polite" />
    </Demonstration>
  );
}
