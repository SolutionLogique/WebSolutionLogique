"use client";

import React from 'react';
import AncrageLocal from "@/components/sections/AncrageLocal";
import { useState } from "react";
import Image from 'next/image';
import { ModernSection, ServiceCard } from "@/components/ui";
import { ModernButton } from "@/components/ui/modernButton";
import PageHero from "@/components/sections/PageHero";
import LiensVoisins from "@/components/ui/LiensVoisins";
import {
  Server,
  Monitor,
  Shield,
  Cloud,
  Users,
  ArrowRight,
  CheckCircle,
  Star,
  Phone
} from "lucide-react";

const servicesData = [
  {
    id: "infrastructure",
    title: "Infrastructure IT",
    description: "Serveurs, stockage, réseau et liaisons entre sites : votre infrastructure fournie, installée et maintenue.",
    icon: <Server />,
    features: [
      "Matériel informatique fourni et installé",
      "Serveurs et stockage en réseau (NAS)", 
      "Interconnexion de sites multiples",
      "Virtualisation de serveurs",
      "Supervision des serveurs et des postes"
    ],
    benefits: [
      "Performance optimisée",
      "Évolutivité",
      "Sécurité renforcée"
    ]
  },
  {
    id: "environnement",
    title: "Environnement Utilisateur",
    description: "Un environnement de travail optimisé et sécurisé pour vos équipes avec des outils collaboratifs modernes.",
    icon: <Monitor />,
    features: [
      "Configuration et optimisation des postes de travail",
      "Protection antivirus des postes",
      "Gestion centralisée des accès et authentification",
      "Microsoft 365 et Teams",
      "Support et maintenance sous contrat"
    ],
    benefits: [
      "Postes maintenus",
      "Sécurité renforcée", 
      "Collaboration fluide"
    ]
  },
  {
    id: "hebergement",
    title: "Hébergement & Cloud",
    description: "Sauvegarde externalisée, hébergement de sites web et messagerie professionnelle.",
    icon: <Cloud />,
    features: [
      "Sauvegarde externalisée",
      "Sauvegarde dans vos locaux",
      "Hébergement et maintenance de sites web",
      "Messagerie professionnelle",
      "Stockage en ligne avec Microsoft 365"
    ],
    benefits: [
      "Données sauvegardées",
      "Accès à distance",
      "Messagerie suivie"
    ]
  }
];

const statsData = [
  { value: "30+", label: "Années d'expérience", icon: <Star /> },
  { value: "500+", label: "Entreprises accompagnées", icon: <Users /> },
  { value: "8h30-17h30", label: "Support technique", icon: <Shield /> }
];

/* Marques lues dans les factures d'achat et de vente : rien ici qui ne soit vendu */
const marques = [
  { name: "Dell", logo: "/assets/dell.webp" },
  { name: "Lenovo", logo: "/assets/lenovo.webp" },
  { name: "Kyocera", logo: "/assets/kyocera.webp" },
  { name: "3CX", logo: "/assets/3cx.webp" }
];

export default function Informatique() {
  const [activeService, setActiveService] = useState(0);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <PageHero
        badge={{
          icon: <Monitor className="w-4 h-4" />,
          text: "Solutions informatiques professionnelles"
        }}
        title="Solutions"
        titleHighlight="informatiques"
        description="Postes, serveurs et réseau fournis, installés et maintenus sous contrat, avec des sauvegardes suivies et un dépannage à distance par télémaintenance."
        backgroundImage="/assets/infrastructure.webp"
      />

      {/* Stats Section */}
      <ModernSection background="white" padding="lg">
        <div className="grid sm:grid-cols-3 gap-8">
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

      {/* Services Section */}
      <ModernSection background="gray" padding="2xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Nos expertises
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Des solutions complètes pour accompagner votre transformation digitale
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
              features={service.features}
              variant={activeService === index ? "featured" : "default"}
              className="cursor-pointer"
              onClick={() => setActiveService(index)}
            />
          ))}
        </div>

        {/* Detailed Service View */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                {servicesData[activeService].icon}
                <span className="ml-2">Service en détail</span>
              </div>
              
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                {servicesData[activeService].title}
              </h3>
              
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {servicesData[activeService].description}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {servicesData[activeService].benefits.map((benefit, index) => (
                  <div key={index} className="text-center p-4 bg-primary-50 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                    <span className="text-sm font-medium text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>

             
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-slate-900 mb-4">
                Fonctionnalités incluses
              </h4>
              {servicesData[activeService].features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors duration-200">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ModernSection>

      {/* Marques */}
      <ModernSection background="white" padding="lg">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Marques que nous installons
          </h3>
          <p className="text-slate-600">
            Postes, serveurs, impression et téléphonie
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center">
          {marques.map((marque, index) => (
            <div key={index} className="flex items-center justify-center p-8 bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300 group min-h-[120px]">
              <Image 
                src={marque.logo} 
                alt={marque.name}
                width={140}
                height={64}
                className="h-16 w-auto max-w-[140px] object-contain transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
                style={{
                  minWidth: "100px"
                }}
              />
            </div>
          ))}
        </div>
      </ModernSection>

      <AncrageLocal chemin="/informatique" />

      {/* CTA Section */}
      <ModernSection background="dark" padding="2xl">
        <div className="text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Prêt à transformer votre IT ?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Parlez-nous de vos postes, de vos serveurs et de votre réseau : nous vous dirons ce qui mérite d'être fait, et dans quel ordre.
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
          <LiensVoisins fond="sombre" chemins={["/telecom", "/securite", "/telemaintenance", "/nosServices", "/conseils/ordinateur-lent-se-fige-ne-demarre-plus", "/conseils/outlook-ne-recoit-plus-boite-pleine", "/conseils/imprimante-scanner-copieur-ne-marche-plus"]} />
        </div>
      </ModernSection>
    </div>
  );
}