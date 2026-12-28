import React from "react";
import { MapPin, History, BadgeCheck, PhoneCall } from "lucide-react";

/* Section « Pourquoi nous ».
   Concue pour tenir sans photo : ni portraits d'equipe, ni vues des locaux
   ne sont disponibles. Rien ici sans preuve (factures, registre). */

const RAISONS = [
  {
    icon: MapPin,
    titre: "Une équipe sur place",
    texte:
      "Basés à Annecy, nous intervenons en Haute-Savoie et dans le bassin annécien. Une même équipe suit vos postes, votre réseau et votre téléphonie.",
  },
  {
    icon: History,
    titre: "Trente ans de continuité",
    texte:
      "Certains clients travaillent avec nous depuis plus de dix ans. Cette durée nous a appris ce qui tient dans le temps, et ce qui ne tient pas.",
  },
  {
    icon: BadgeCheck,
    titre: "Des solutions que nous pratiquons",
    texte:
      "Matériel Dell et Lenovo, Microsoft 365, téléphonie 3CX, logiciels EBP : nous vendons, installons et maintenons ces solutions.",
  },
  {
    icon: PhoneCall,
    titre: "Un support qui répond",
    texte:
      "Du lundi au vendredi, 8h30-12h00 et 14h00-17h30. Un technicien prend la main à distance, avec votre accord, ou se déplace dans vos locaux.",
  },
];

function PourquoiNous() {
  return (
    <section className="bg-sand-0 py-section">
      <div className="mx-auto max-w-container px-gutter">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 font-display text-h2 font-bold text-sand-900">
            Pourquoi les PME de la région nous font confiance
          </h2>
          <p className="text-lg text-sand-600">
            Une équipe à Annecy, joignable au téléphone, à distance et sur place.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {RAISONS.map((r) => (
            <div key={r.titre} className="flex gap-5 rounded-2xl border border-sand-200 p-6">
              <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50">
                <r.icon className="h-5 w-5 text-primary-600" aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-2 font-display text-lg font-semibold text-sand-900">{r.titre}</h3>
                <p className="text-sm leading-relaxed text-sand-600">{r.texte}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PourquoiNous;
