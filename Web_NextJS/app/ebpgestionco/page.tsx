import { EBPTemplate } from '@/components/ui';
import React from 'react';

export default function EBPGestionCo() {
  return (
    <EBPTemplate
      title="EBP Gestion Commerciale"
      description="Optimisez votre gestion commerciale avec les solutions EBP dédiées aux ventes, achats, stocks et relation client. Des outils puissants pour développer votre chiffre d'affaires et fidéliser votre clientèle avec une gestion commerciale professionnelle et intuitive."
      category="Gestion Commerciale"
      softwares={[
        {
          title: "EBP Gestion Commerciale ACTIV",
          subtitle: "L'essentiel pour débuter en gestion commerciale",
          level: "Essentiel",
          features: [
            "Gestion clients et fournisseurs",
            "Catalogue articles et tarifs",
            "Devis, factures, avoirs et acomptes",
            "Mouvements de stock et inventaire",
            "Statistiques commerciales"
          ],
          pdfLink: "ebp-gamme-gestion-commerciale-2026-11.pdf"
        },
        {
          title: "EBP Gestion Commerciale PRO",
          subtitle: "La solution complète pour professionnels",
          level: "Professionnel",
          features: [
            "Toutes fonctionnalités ACTIV incluses",
            "Facturation périodique",
            "Stocks sur plusieurs dépôts",
            "Règlements à échéances multiples",
            "Gestion des impayés",
            "Réapprovisionnement"
          ],
          pdfLink: "ebp-gamme-gestion-commerciale-2026-11.pdf"
        },
        {
          title: "EBP Gestion Commerciale ELITE",
          subtitle: "L'excellence pour les experts du commerce",
          level: "Expert",
          features: [
            "Toutes fonctionnalités PRO incluses",
            "Multidépôt et multiemplacement",
            "Réapprovisionnement automatique",
            "Gestion analytique",
            "Gestion en flux tendu (contremarque)",
            "Nomenclatures multiniveaux",
            "Nombre d'utilisateurs non limité"
          ],
          pdfLink: "ebp-gamme-gestion-commerciale-2026-11.pdf"
        }
      ]}
      formation={{
        titre: "Formation EBP Gestion Commerciale",
        description:
          "Du paramétrage du dossier aux statistiques, la formation vous apprend à gérer vos ventes, vos achats, vos règlements et vos stocks dans EBP Gestion Commerciale.",
        duree: "2 jours",
        niveau: "Initial",
        prix: "Sur devis",
        pdfUrl: "/assets/Programme_GestionCommerciale_NivInitial.pdf",
        objectifs: [
          "Paramétrer le logiciel et l'adapter à vos besoins",
          "Créer et enrichir vos bases clients et articles",
          "Émettre devis, commandes, bons de livraison et factures",
          "Gérer les règlements et les relances",
          "Suivre les achats et les stocks",
        ],
        programme: [
          "Ergonomie et prise en main",
          "Paramètres de la société",
          "Mise en place du dossier : clients, fournisseurs, articles",
          "Chaîne de vente : devis, commandes, livraisons, factures",
          "Transfert vers la comptabilité",
          "Règlements, relances et remises en banque",
          "Stocks et achats",
          "Statistiques et sauvegarde",
        ],
        prerequis: [
          "Notions de gestion : chaîne de vente, stocks, TVA",
          "Être à l'aise avec un ordinateur",
          "Parler et écrire le français",
        ],
      }}
    />
  );
}
