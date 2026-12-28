"use client";

import React, { useState } from "react";
import AncrageLocal from "@/components/sections/AncrageLocal";
import { ModernSection, ServiceCard } from "@/components/ui";
import { ModernButton } from "@/components/ui/modernButton";
import PageHero from "@/components/sections/PageHero";
import LiensVoisins from "@/components/ui/LiensVoisins";
import {
  Phone,
  Smartphone,
  Wifi,
  Router,
  Network,
  Signal,
  Headphones,
  ArrowRight,
  CheckCircle,
  Building2
} from "lucide-react";

const telecomServices = [
  {
    id: "telephonie",
    title: "Téléphonie d'entreprise",
    description: "Solutions complètes de téléphonie moderne pour optimiser vos communications d'entreprise avec la technologie IP.",
    image: "/assets/telephonie.webp",
    features: [
      "Téléphonie IP moderne et évolutive",
      "Trunks SIP",
      "Softphone sur ordinateur et sur mobile",
      "Maintenance de la téléphonie sous contrat",
      "Solutions multi-sites intégrées"
    ],
    benefits: [
      "Postes fixes",
      "Application mobile",
      "Support à Annecy"
    ]
  },
  {
    id: "connectivite",
    title: "Connectivité et réseaux",
    description: "Accès internet, Wi-Fi et liaisons entre vos sites, installés et maintenus.",
    image: "/assets/connectivité.webp",
    features: [
      "Interconnexion de sites sécurisée",
      "Accès internet par fibre",
      "Réseaux WiFi professionnels",
      "Accès internet 4G, en principal ou en secours",
      "Matériel réseau installé et maintenu"
    ],
    benefits: [
      "Fibre ou 4G",
      "Sécurité renforcée",
      "Évolutivité"
    ]
  }
];

/* Operateurs des liens factures a des clients depuis fin 2024 */
const operateurs = [
  { name: "Orange", description: "Fibre et 4G" },
  { name: "Bouygues", description: "Fibre" },
  { name: "SFR", description: "Fibre" },
  { name: "Covage", description: "Fibre" }
];

const statsData = [
  { value: "8h30-17h30", label: "Support technique", icon: <Headphones /> },
  { value: "1990", label: "Création de l'entreprise", icon: <Building2 /> }
];

const telecomSolutions = [
  {
    icon: <Phone />,
    title: "Téléphonie IP",
    description: "Système téléphonique moderne basé sur IP avec fonctionnalités avancées"
  },
  {
    icon: <Router />,
    title: "Trunk SIP",
    description: "Vos lignes téléphoniques par internet, avec vos numéros"
  },
  {
    icon: <Smartphone />,
    title: "Softphone",
    description: "Téléphoner avec le numéro de l'entreprise depuis un ordinateur ou un mobile"
  },
  {
    icon: <Signal />,
    title: "Accès 4G",
    description: "Accès internet par le réseau mobile, en principal ou en secours"
  },
  {
    icon: <Network />,
    title: "Interconnexion",
    description: "Liaison sécurisée entre vos différents sites d'entreprise"
  },
  {
    icon: <Wifi />,
    title: "WiFi Pro",
    description: "Bornes Wi-Fi professionnelles, installées et maintenues"
  }
];

export default function Telecom() {
  const [activeService, setActiveService] = useState(0);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <PageHero
        badge={{
          icon: <Signal className="w-4 h-4" />,
          text: "Solutions télécom professionnelles"
        }}
        title="Solutions"
        titleHighlight="télécom"
        description="Optimisez vos communications d'entreprise avec nos solutions télécom modernes. Téléphonie IP, connectivité haut débit et réseaux sécurisés."
        backgroundImage="/assets/telecom.webp"
      />

      {/* Stats Section */}
      <ModernSection background="white" padding="md">
        <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
          {statsData.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                <div className="text-primary-600 group-hover:text-white transition-colors duration-300">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </ModernSection>

      {/* Solutions Grid */}
      <ModernSection background="gray" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Nos solutions télécom
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Des technologies modernes pour optimiser vos communications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {telecomSolutions.map((solution, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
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
        <div className="grid lg:grid-cols-2 gap-6">
          {telecomServices.map((service, index) => (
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
      <ModernSection background="white" padding="lg">
        <div className="bg-gradient-to-r from-primary-50 to-slate-50 rounded-3xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <Signal className="w-4 h-4 mr-2" />
                Service en détail
              </div>
              
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                {telecomServices[activeService].title}
              </h3>
              
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {telecomServices[activeService].description}
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {telecomServices[activeService].benefits.map((benefit, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-xl shadow-sm">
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
              {telecomServices[activeService].features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white transition-colors duration-200">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ModernSection>

      {/* Operateurs */}
      <ModernSection background="gray" padding="md">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Les opérateurs de vos accès internet
          </h3>
          <p className="text-slate-600">
            Le lien dépend de votre adresse : nous l'installons sur l'un de ces réseaux
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {operateurs.map((operateur, index) => (
            <div key={index} className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                {operateur.name}
              </div>
              <p className="text-slate-600 text-sm">{operateur.description}</p>
            </div>
          ))}
        </div>
      </ModernSection>

      <AncrageLocal chemin="/telecom" />

      {/* CTA Section */}
      <ModernSection background="dark" padding="lg">
        <div className="text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Optimisez vos communications
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour faire le point sur vos lignes, vos numéros 
            et vos accès internet.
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
          <LiensVoisins fond="sombre" chemins={["/informatique", "/securite", "/telemaintenance", "/nosServices", "/conseils/plus-internet-wifi-dossiers-partages"]} />
        </div>
      </ModernSection>
    </div>
  );
}
