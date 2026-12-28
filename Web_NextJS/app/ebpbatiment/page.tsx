import React from 'react';
import { EBPTemplate } from '@/components/ui';

export default function EBPBatiment() {
  return (
    <EBPTemplate
      title="EBP Bâtiment"
      description="Solutions spécialisées pour les professionnels du BTP. Gérez vos devis, chantiers, métrés et facturation avec des outils conçus spécifiquement pour le secteur du bâtiment. De l'artisan à l'entreprise générale, trouvez la solution adaptée à votre activité."
      category="Bâtiment"
      softwares={[
        {
          title: "EBP Bâtiment ACTIV",
          subtitle: "Du devis à la facture de situation",
          level: "Essentiel",
          features: [
            "Devis, factures et acomptes",
            "Calcul de métrés",
            "Bibliothèque de fournitures et d'ouvrages",
            "Situations de travaux",
            "Décompte général et définitif",
            "Primes énergie affichées sur les devis"
          ],
          pdfLink: "ebp-gamme-batiment-2026-11.pdf"
        },
        {
          title: "EBP Bâtiment PRO",
          subtitle: "Pour suivre ses chantiers et leur rentabilité",
          level: "Professionnel",
          popular: true,
          features: [
            "Toutes fonctionnalités ACTIV incluses",
            "Planning des chantiers",
            "Suivi financier : prévu, engagé, réalisé",
            "Saisie des heures par salarié",
            "Gestion des avenants",
            "Sous-traitance avec paiement direct",
            "Stocks sur 3 dépôts"
          ],
          pdfLink: "ebp-gamme-batiment-2026-11.pdf"
        },
        {
          title: "EBP Bâtiment ELITE",
          subtitle: "L'excellence pour les professionnels du BTP",
          level: "Expert",
          features: [
            "Toutes fonctionnalités PRO incluses",
            "Devis d'exécution",
            "Diagramme de Gantt",
            "Nombre de dépôts non limité",
            "Statistiques paramétrables",
            "Nombre d'utilisateurs non limité"
          ],
          pdfLink: "ebp-gamme-batiment-2026-11.pdf"
        }
      ]}
      formation={{
        titre: "Formation EBP Bâtiment",
        description:
          "Du chiffrage du devis au décompte général et définitif, la formation vous apprend à gérer vos ventes, vos achats, vos règlements et vos stocks dans EBP Bâtiment.",
        duree: "2 jours",
        niveau: "Initial",
        prix: "Sur devis",
        pdfUrl: "/assets/Programme_GestionBatiment_NivInitial.pdf",
        objectifs: [
          "Paramétrer le logiciel et l'adapter à vos besoins",
          "Chiffrer un devis de bâtiment",
          "Créer et modifier vos documents d'achat et de vente",
          "Gérer les stocks, le suivi des chantiers et des affaires",
          "Gérer les règlements et les relances",
        ],
        programme: [
          "Ergonomie, prise en main et paramètres",
          "Mise en place du dossier : clients, fournitures, ouvrages",
          "Devis : tranches, métrés, prix de revient et marge",
          "Avenants, compte prorata et retenue de garantie",
          "Situations de travaux et décompte général et définitif",
          "Règlements, relances et transfert en comptabilité",
          "Stocks et achats",
          "Statistiques et sauvegarde",
        ],
        prerequis: [
          "Notions de gestion et termes des métiers du bâtiment",
          "Être à l'aise avec un ordinateur",
          "Parler et écrire le français",
        ],
      }}
    />
  );
}
