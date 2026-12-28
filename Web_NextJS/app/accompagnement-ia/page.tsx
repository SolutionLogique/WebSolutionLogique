import React from "react";
import AncrageLocal from "@/components/sections/AncrageLocal";
import Image from "next/image";
import {
  Sparkles,
  Search,
  GraduationCap,
  Rocket,
  ArrowRight,
  ShieldCheck,
  Users,
  FileSearch,
  Database,
  PhoneCall,
  TrendingUp,
  MessageCircle,
  Activity,
  Bot,
} from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import Button from "@/components/ui/Button";
import LiensVoisins from "@/components/ui/LiensVoisins";

const ETAPES = [
  {
    icon: Search,
    titre: "Audit des cas d'usage",
    texte:
      "Nous regardons comment vos équipes travaillent réellement et nous identifions les tâches où l'IA fait gagner du temps — ainsi que celles où elle n'apporte rien.",
    points: [
      { icon: FileSearch, texte: "Analyse des tâches répétitives" },
      { icon: ShieldCheck, texte: "Cadrage des données mobilisables" },
      { icon: Search, texte: "Priorisation par gain réel" },
    ],
  },
  {
    icon: GraduationCap,
    titre: "Formation des équipes",
    texte:
      "Un outil que personne ne sait utiliser ne sert à rien. Nous formons vos collaborateurs sur leurs propres cas, avec leurs propres documents.",
    points: [
      { icon: Users, texte: "Sessions sur vos cas concrets" },
      { icon: ShieldCheck, texte: "Bonnes pratiques et limites à connaître" },
      { icon: GraduationCap, texte: "Montée en autonomie progressive" },
    ],
  },
  {
    icon: Rocket,
    titre: "Déploiement d'assistants",
    texte:
      "Des assistants connectés à vos données métier — documentation, historique commercial, procédures — plutôt qu'un outil générique déconnecté de votre activité.",
    points: [
      { icon: Rocket, texte: "Assistants connectés à vos données" },
      { icon: ShieldCheck, texte: "Maîtrise de ce qui sort de l'entreprise" },
      { icon: Users, texte: "Suivi de l'usage après mise en service" },
    ],
  },
];

/* Exemples tires de projets reellement menes, decrits sans nommer les
   clients : un nom ne s'affiche sur le site qu'avec leur accord. */
const EXEMPLES = [
  {
    icon: Database,
    titre: "Un assistant qui interroge votre gestion",
    texte:
      "Vous posez la question en français, par exemple « quels clients n'ont rien réglé depuis 60 jours ? », et l'assistant va chercher la réponse dans votre base EBP.",
    garde: "Accès en lecture seule : il consulte, il ne modifie rien.",
  },
  {
    icon: PhoneCall,
    titre: "Des appels transcrits et rattachés au client",
    texte:
      "Les appels téléphoniques sont transcrits, résumés et rangés sur la fiche du client. Plus besoin de reprendre ses notes pour savoir ce qui a été dit.",
    garde: "La transcription se fait sur nos serveurs ; le résumé est écrit par un modèle d'IA en ligne.",
  },
  {
    icon: TrendingUp,
    titre: "Des anomalies repérées dans la facturation",
    texte:
      "Un modèle apprend à quoi ressemble une facture ou une affaire normale chez vous, puis signale celles qui s'en écartent : remise inhabituelle, montant incohérent, oubli.",
    garde: "Il signale, un humain décide.",
  },
  {
    icon: MessageCircle,
    titre: "Une assistante de réservation par messagerie",
    texte:
      "Pour un institut de soins : consulter le planning, bloquer un créneau, être prévenu d'un paiement ou d'une annulation, le tout depuis une messagerie.",
    garde: "Les modifications du site passent par une validation humaine.",
  },
  {
    icon: Activity,
    titre: "Une surveillance qui travaille la nuit",
    texte:
      "Des agents vérifient chaque nuit que les services, les sauvegardes et les certificats sont en bon état, et préviennent avant que l'incident ne se voie.",
    garde: "Chaque alerte renvoie vers la mesure qui l'a déclenchée.",
  },
];

const CAPTURES = [
  {
    src: "/assets/realisations/web-journal-appels.webp",
    alt: "Journal d'appels : correspondant, technicien, client reconnu, durée et suite à donner",
    legende: "Le journal d'appels : chaque appel est rattaché au client et au technicien, puis résumé.",
  },
  {
    src: "/assets/realisations/web-anomalies.webp",
    alt: "Écran des anomalies commerciales : factures dupliquées, écarts de prix, délais de règlement",
    legende: "Les anomalies repérées dans la facturation, avec la règle qui les a déclenchées.",
  },
];

export default function AccompagnementIAPage() {
  return (
    <>
      <PageHero
        badge={{ icon: <Sparkles />, text: "Accompagnement IA" }}
        title="L'IA dans votre PME,"
        titleHighlight="sans esbroufe"
        description="Identifier ce qui sert vraiment, former vos équipes, déployer ce qui tient dans la durée. Le reste, nous vous le déconseillerons."
      />

      <section className="bg-sand-0 py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-h2 font-bold text-sand-900">Trois étapes, dans cet ordre</h2>
            <p className="text-lg text-sand-600">
              La plupart des projets d'IA échouent parce qu'ils commencent par l'outil.
              Nous commençons par l'usage.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {ETAPES.map((etape, i) => (
              <article key={etape.titre} className="rounded-2xl border border-sand-200 bg-sand-0 p-7 shadow-card">
                <div className="mb-5 flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600">
                    <etape.icon className="h-5 w-5 text-sand-0" aria-hidden="true" />
                  </span>
                  <span className="font-display text-2xl font-bold text-accent-600">0{i + 1}</span>
                </div>
                <h3 className="mb-3 font-display text-h3 font-semibold text-sand-900">{etape.titre}</h3>
                <p className="mb-5 text-sm leading-relaxed text-sand-600">{etape.texte}</p>
                <ul className="space-y-2.5 border-t border-sand-200 pt-5">
                  {etape.points.map((p) => (
                    <li key={p.texte} className="flex items-start gap-3 text-sm text-sand-700">
                      <p.icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-600" aria-hidden="true" />
                      {p.texte}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-sand-200 bg-sand-50 py-section">
        <div className="mx-auto max-w-container px-gutter">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-accent-700">
              <Bot className="h-4 w-4" aria-hidden="true" />
              Modules et agents
            </span>
            <h2 className="mb-4 font-display text-h2 font-bold text-sand-900">Ce que nous avons déjà construit</h2>
            <p className="text-lg text-sand-600">
              Des modules branchés sur des données réelles, en service aujourd'hui. Chacun peut
              servir de point de départ pour votre propre cas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXEMPLES.map((ex) => (
              <article key={ex.titre} className="flex flex-col rounded-2xl border border-sand-200 bg-sand-0 p-7 shadow-card">
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600">
                  <ex.icon className="h-5 w-5 text-sand-0" aria-hidden="true" />
                </span>
                <h3 className="mb-3 font-display text-lg font-semibold text-sand-900">{ex.titre}</h3>
                <p className="mb-5 text-sm leading-relaxed text-sand-600">{ex.texte}</p>
                <p className="mt-auto flex items-start gap-3 border-t border-sand-200 pt-5 text-sm text-sand-700">
                  <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-600" aria-hidden="true" />
                  {ex.garde}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {CAPTURES.map((c) => (
              <figure key={c.src}>
                <div className="overflow-hidden rounded-xl border border-sand-200 bg-sand-900 shadow-card">
                  <div className="flex items-center gap-1.5 px-4 py-2.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-sand-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sand-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sand-600" />
                  </div>
                  <Image src={c.src} alt={c.alt} width={1440} height={900} className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-sm text-sand-600">{c.legende}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-sand-500">
            Captures de nos outils en production. Noms, sociétés et numéros affichés sont fictifs.
          </p>
        </div>
      </section>

      <section className="border-y border-sand-200 bg-sand-0 py-section">
        <div className="mx-auto max-w-3xl px-gutter">
          <h2 className="mb-6 text-center font-display text-h2 font-bold text-sand-900">
            Ce que nous ne ferons pas
          </h2>
          <ul className="space-y-4">
            {[
              "Vous vendre un outil dont vous n'avez pas l'usage.",
              "Promettre des gains que nous ne savons pas mesurer.",
              "Envoyer vos données sensibles n'importe où sans vous le dire.",
              "Vous laisser seul une fois l'outil installé.",
            ].map((ligne) => (
              <li key={ligne} className="flex items-start gap-3 rounded-xl border border-sand-200 bg-sand-0 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-600" aria-hidden="true" />
                <span className="text-sand-700">{ligne}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AncrageLocal chemin="/accompagnement-ia" />

      <section className="bg-sand-0 py-section">
        <div className="mx-auto max-w-2xl px-gutter text-center">
          <h2 className="mb-4 font-display text-h2 font-bold text-sand-900">
            Par où commencer ?
          </h2>
          <p className="mb-8 text-lg text-sand-600">
            Un échange suffit souvent à distinguer ce qui vaut le coup de ce qui n'est
            qu'un effet de mode.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg" icon={<ArrowRight />} iconPosition="right">
              Demander un échange
            </Button>
            <Button href="tel:0450640233" variant="secondary" size="lg">
              04 50 64 02 33
            </Button>
          </div>
          <LiensVoisins chemins={["/data-mask", "/developpement-sur-mesure", "/applications-mobile-web", "/sur-mesure"]} />
        </div>
      </section>
    </>
  );
}
