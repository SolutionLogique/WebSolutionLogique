"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { demarrer } from "./demonstration";

/* Le contenu est ecrit par le serveur (page.tsx) et lisible sans JavaScript ;
   ce composant ne fait que lancer la demonstration dessus. */
export default function Demonstration({ className, children }: { className: string; children: ReactNode }) {
  const racine = useRef<HTMLDivElement>(null);
  useEffect(() => demarrer(racine.current), []);
  return (
    <div ref={racine} className={className}>
      {children}
    </div>
  );
}
