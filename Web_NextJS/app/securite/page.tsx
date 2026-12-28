"use client";

import React, { useState } from "react";
import AncrageLocal from "@/components/sections/AncrageLocal";
import { ModernSection, ServiceCard } from "@/components/ui";
import { ModernButton } from "@/components/ui/modernButton";
import PageHero from "@/components/sections/PageHero";
import LiensVoisins from "@/components/ui/LiensVoisins";
import {
  Shield,
  Lock,
  Eye,
  Bug,
  Mail,
  ShieldCheck,
  Server,
  CheckCircle,
  ArrowRight,
  Phone
} from "lucide-react";

const securityServices = [
  {
    id: "infrastructure",
    title: "Sécurité de l'Infrastructure",
    description: "Pare-feu, antivirus et supervision pour protéger vos serveurs, vos postes et votre accès à internet.",
    image: "/assets/securite.webp",
    features: [
      "Pare-feu fourni, installé et maintenu",
      "Antivirus des serveurs et des postes",
      "Supervision des serveurs et des postes",
      "Mises à jour des systèmes et des logiciels",
      "Audit de sécurité sur demande"
    ],
    benefits: [
      "Pare-feu maintenu",
      "Postes protégés",
      "Alertes suivies"
    ]
  },
  {
    id: "reseau",
    title: "Sécurité du Réseau",
    description: "Sécurisation de vos réseaux : segmentation, filtrage, liaisons VPN et Wi-Fi d'entreprise.",
    image: "/assets/securite_info.webp",
    features: [
      "Segmentation du réseau",
      "VPN sécurisés site à site",
      "Filtrage web et contrôle d'accès",
      "WiFi d'entreprise sécurisé",
      "Maintenance du pare-feu sous contrat"
    ],
    benefits: [
      "Réseaux séparés",
      "Accès contrôlé",
      "Liaisons chiffrées"
    ]
  },
  {
    id: "donnees",
    title: "Sécurité des Données",
    description: "Sauvegarde de vos données, dans vos locaux et à l'extérieur, et gestion des droits d'accès à vos dossiers.",
    image: "/assets/cloud.webp",
    features: [
      "Sauvegarde dans vos locaux",
      "Sauvegarde externalisée",
      "Suivi des sauvegardes sous contrat",
      "Restauration de fichiers",
      "Gestion des droits d'accès aux dossiers"
    ],
    benefits: [
      "Données sauvegardées",
      "Sauvegardes suivies",
      "Droits d'accès"
    ]
  }
];

const securitySolutions = [
  {
    icon: <Shield />,
    title: "Pare-feu",
    description: "Fourniture, installation et maintenance sous contrat du pare-feu de votre réseau"
  },
  {
    icon: <Eye />,
    title: "Supervision",
    description: "Alertes sur les postes et serveurs suivis : disque presque plein, sauvegarde arrêtée, appareil hors ligne"
  },
  {
    icon: <Lock />,
    title: "VPN",
    description: "Accès à distance et liaisons chiffrées entre vos sites"
  },
  {
    icon: <Bug />,
    title: "Antivirus",
    description: "Antivirus installé et renouvelé sur vos postes et vos serveurs"
  },
  {
    icon: <Mail />,
    title: "Antispam",
    description: "Filtrage des courriels indésirables et des tentatives d'hameçonnage"
  },
  {
    icon: <Server />,
    title: "Sauvegarde",
    description: "Sauvegardes dans vos locaux et externalisées, suivies sous contrat"
  }
];

const threatTypes = [
  {
    name: "Ransomware",
    description: "Protection contre le chiffrement malveillant",
    risk: "Critique"
  },
  {
    name: "Phishing",
    description: "Détection des tentatives d'hameçonnage",
    risk: "Élevé"
  },
  {
    name: "Malware",
    description: "Blocage des logiciels malveillants",
    risk: "Élevé"
  },
  {
    name: "Intrusion",
    description: "Prévention des accès non autorisés",
    risk: "Critique"
  }
];

export default function Securite() {
  const [activeService, setActiveService] = useState(0);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <PageHero
        badge={{
          icon: <Shield className="w-4 h-4" />,
          text: "Solutions de cybersécurité"
        }}
        title="Solutions de"
        titleHighlight="sécurité"
        description="Protégez votre entreprise contre les cybermenaces avec nos solutions de sécurité avancées. Infrastructure, réseaux et données sécurisés."
        backgroundImage="/assets/securite.webp"
      />

      {/* Threats Section */}
      <ModernSection background="gray" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Menaces courantes
          </h2>
          <p className="text-slate-600">
            Les risques que nos solutions aident à réduire
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {threatTypes.map((threat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
              <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium mb-3 ${
                threat.risk === 'Critique' 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {threat.risk}
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{threat.name}</h3>
              <p className="text-slate-600 text-sm">{threat.description}</p>
            </div>
          ))}
        </div>
      </ModernSection>

      {/* Solutions Grid */}
      <ModernSection background="white" padding="2xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Nos solutions de sécurité
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Plusieurs protections qui se complètent
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {securitySolutions.map((solution, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-4">
                <div className="text-primary-600">
                  {solution.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{solution.title}</h3>
              <p className="text-slate-600 leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>

        {/* Detailed Services */}
        <div className="grid lg:grid-cols-3 gap-6">
          {securityServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              features={service.features}
              variant={activeService === index ? "featured" : "default"}
              className="cursor-pointer"
              onClick={() => setActiveService(index)}
            />
          ))}
        </div>
      </ModernSection>

      {/* Detailed Service View */}
      <ModernSection background="gray" padding="2xl">
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <Shield className="w-4 h-4 mr-2" />
                Service en détail
              </div>
              
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                {securityServices[activeService].title}
              </h3>
              
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {securityServices[activeService].description}
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {securityServices[activeService].benefits.map((benefit, index) => (
                  <div key={index} className="text-center p-4 bg-primary-50 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                    <span className="text-sm font-medium text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <ModernButton 
                href="/contact"
                variant="accent"
                size="lg"
              >
                Demander un devis
              </ModernButton>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-semibold text-slate-900 mb-4">
                Fonctionnalités incluses
              </h4>
              {securityServices[activeService].features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors duration-200">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ModernSection>

      <AncrageLocal chemin="/securite" />

      {/* CTA Section */}
      <ModernSection background="dark" padding="2xl">
        <div className="text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Sécurisez votre entreprise
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Parlez-nous de votre pare-feu, de votre antivirus et de vos sauvegardes : 
            nous vous dirons ce qui mérite d'être renforcé, et dans quel ordre.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch">
            <ModernButton 
              href="/contact"
              variant="accent" 
              size="lg"
              icon={<ArrowRight />}
              iconPosition="right"
              className="min-w-[200px] h-12"
            >
              Nous contacter
            </ModernButton>
            <ModernButton
              href="/audit-cybersecurite"
              variant="secondary"
              size="lg"
              icon={<ShieldCheck />}
              iconPosition="left"
              className="min-w-[200px] h-12"
            >
              Audit et test d&apos;intrusion
            </ModernButton>
            <ModernButton
              href="tel:0450640233"
              variant="secondary" 
              size="lg"
              icon={<Phone />}
              iconPosition="left"
              className="min-w-[200px] h-12"
            >
              04 50 64 02 33
            </ModernButton>
          </div>
          <LiensVoisins fond="sombre" chemins={["/informatique", "/telecom", "/telemaintenance", "/nosServices", "/conseils/cybersecurite-pme-mesures-de-base", "/conseils/sauvegardes-pme-regle-3-2-1"]} />
        </div>
      </ModernSection>
    </div>
  );
}