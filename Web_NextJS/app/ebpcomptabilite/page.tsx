import { EBPTemplate } from '@/components/ui';
import React from 'react';

export default function EBPComptabilite() {
  return (
    <EBPTemplate
      title="EBP Comptabilité"
      description="Bien que la comptabilité soit une discipline universelle, chaque activité détient ses propres spécificités : bilan et compte de résultat (CSE, associations, etc.), gestion des dons fiscaux, dossiers de gestion, etc. Pour répondre au mieux aux exigences de votre métier/secteur, choisissez le logiciel de comptabilité qui facilite la tenue de votre trésorerie."
      category="Comptabilité"
      softwares={[
        {
          title: "EBP Comptabilité ACTIV",
          subtitle: "Solution essentielle pour débuter",
          level: "Essentiel",
          features: [
            "Saisie simplifiée, guidée ou par journal",
            "Traitement automatisé des factures",
            "Tableau de bord",
            "Journaux, grand livre, balance",
            "Déclaration de TVA"
          ],
          pdfLink: "ebp-gamme-comptabilite-2026-11.pdf"
        },
        {
          title: "EBP Comptabilité PRO",
          subtitle: "La solution professionnelle complète",
          level: "Professionnel",
          popular: true,
          features: [
            "Toutes fonctionnalités ACTIV incluses",
            "Comptabilité analytique (3 plans)",
            "Affectation bancaire automatique",
            "Prévision de trésorerie",
            "Gestion des impayés et des relances",
            "Échéancier interactif"
          ],
          pdfLink: "ebp-gamme-comptabilite-2026-11.pdf"
        },
        {
          title: "EBP Comptabilité ELITE",
          subtitle: "L'excellence pour les experts",
          level: "Expert",
          features: [
            "Toutes fonctionnalités PRO incluses",
            "Comptabilité analytique sans limite de plans",
            "Prévision de trésorerie multibanque",
            "Écritures de régularisation",
            "Déclaration des honoraires (DAS2)",
            "Champs personnalisés",
            "Nombre d'utilisateurs non limité"
          ],
          pdfLink: "ebp-gamme-comptabilite-2026-11.pdf"
        }
      ]}
      formation={{
        titre: "Formation EBP Comptabilité",
        description:
          "De la création du dossier à l'édition des états comptables, la formation vous apprend à tenir votre comptabilité au quotidien dans EBP.",
        duree: "2 jours",
        niveau: "Initial",
        prix: "Sur devis",
        pdfUrl: "/assets/Programme_Comptabilite_NivInitial.pdf",
        objectifs: [
          "Paramétrer le logiciel et l'adapter à vos besoins",
          "Saisir et lettrer les écritures au quotidien",
          "Suivre échéancier, relances et règlements",
          "Suivre votre trésorerie",
          "Éditer un état comptable",
        ],
        programme: [
          "Création et paramétrage du dossier",
          "Ergonomie et prise en main",
          "Journaux, plan comptable et banques",
          "Saisie des écritures, guides et abonnements",
          "Lettrage et rapprochement bancaire",
          "Trésorerie et échéanciers",
          "Grand livre, journal, balance, bilan préparatoire",
          "Sauvegarde des données",
        ],
        prerequis: [
          "Notions de comptabilité : comptes, journaux, balances",
          "Être à l'aise avec un ordinateur",
          "Parler et écrire le français",
        ],
      }}
    />
  );
}
