import React from "react";
import Image from "next/image";

/* Marques installees.

   Remplace deux sections : les temoignages, signes « Marie Dupont »,
   « Jean-Luc Bernard » et « Sophie Laurent » — des noms fictifs en
   production — et le second bloc partenaires, qui faisait doublon.

   Aucun avis client reel n'etant disponible, mieux vaut rien qu'un faux.
   Ces marques-ci sont vendues et maintenues (factures d'achat et de vente
   relues le 28/12/2026) ; aucun contrat de partenariat n'etant prouve, le
   mot « partenaire » n'est plus employe. Le logo de certification des
   organismes de formation est retire le 29/10/2026 : SLI n'apparait pas
   dans les registres publics des organismes certifies. */

const MARQUES = [
  { src: "/assets/dell.webp", alt: "Dell", legende: "Postes et serveurs" },
  { src: "/assets/lenovo.webp", alt: "Lenovo", legende: "Postes de travail" },
  { src: "/assets/3cx.webp", alt: "3CX", legende: "Téléphonie sur IP" },
  { src: "/assets/kyocera.webp", alt: "Kyocera", legende: "Impression" },
  { src: "/assets/ebp.webp", alt: "EBP", legende: "Logiciels de gestion" },
];

function Preuves() {
  return (
    <section className="border-t border-sand-200 bg-sand-0 py-section">
      <div className="mx-auto max-w-container px-gutter">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 font-display text-h2 font-bold text-sand-900">
            Marques que nous installons
          </h2>
          <p className="text-lg text-sand-600">
            Du matériel et des logiciels que nous vendons, installons et maintenons.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {MARQUES.map((p) => (
            <li
              key={p.alt}
              className="flex flex-col items-center gap-3 rounded-2xl border border-sand-200 bg-sand-0 p-6 text-center"
            >
              <div className="flex h-14 items-center justify-center">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={120}
                  height={56}
                  className="h-auto max-h-14 w-auto object-contain"
                />
              </div>
              <span className="text-sm text-sand-500">{p.legende}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Preuves;
