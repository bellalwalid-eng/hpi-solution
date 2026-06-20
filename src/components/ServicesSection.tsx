"use client";

import { useEffect } from "react";
import { 
  MessageSquare, ShoppingCart, BarChart3, Calendar, 
  Sparkles, Share2, Stethoscope, HeartPulse, 
  HelpCircle, Utensils, Truck, Home, 
  BookOpen, Briefcase, Zap
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ServicesSection() {
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll("#services .reveal")
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: ShoppingCart, title: t("services.s1_title"), desc: t("services.s1_desc"), gain: t("services.s1_gain"), color: "text-secondary-400", bg: "bg-secondary-900/40" },
    { icon: MessageSquare, title: t("services.s2_title"), desc: t("services.s2_desc"), gain: t("services.s2_gain"), color: "text-primary-300", bg: "bg-primary-800/40" },
    { icon: HeartPulse, title: t("services.s3_title"), desc: t("services.s3_desc"), gain: t("services.s3_gain"), color: "text-accent", bg: "bg-accent/10", highlight: true },
    { icon: Stethoscope, title: t("services.s4_title"), desc: t("services.s4_desc"), gain: t("services.s4_gain"), color: "text-secondary-400", bg: "bg-secondary-900/40" },
    { icon: Calendar, title: t("services.s5_title"), desc: t("services.s5_desc"), gain: t("services.s5_gain"), color: "text-primary-300", bg: "bg-primary-800/40" },
    { icon: BarChart3, title: t("services.s6_title"), desc: t("services.s6_desc"), gain: t("services.s6_gain"), color: "text-secondary-400", bg: "bg-secondary-900/40" },
    { icon: Sparkles, title: "Conseiller Cosmétique IA", desc: "Recommandations produits sur mesure.", gain: "Gain: Panier moyen +25%.", color: "text-accent-light", bg: "bg-accent/10" },
    { icon: Share2, title: "Générateur de Contenu Social", desc: "Posts & visuels créés par l'IA.", gain: "Gain: Présence en ligne constante.", color: "text-primary-300", bg: "bg-primary-800/40" },
    { icon: HelpCircle, title: "FAQ Médicale Intelligente", desc: "Réponses instantanées aux patients.", gain: "Gain: -50% d'appels entrants.", color: "text-secondary-400", bg: "bg-secondary-900/40" },
    { icon: Utensils, title: "Bot de Commande Restaurant", desc: "Menu interactif et paiement simplifié.", gain: "Gain: Service accéléré, 0 erreur.", color: "text-primary-300", bg: "bg-primary-800/40" },
    { icon: Truck, title: "Gestion des Livraisons", desc: "Suivi et notifications clients auto.", gain: "Gain: Transparence totale.", color: "text-secondary-400", bg: "bg-secondary-900/40" },
    { icon: Home, title: "Agent Immobilier IA", desc: "Visites virtuelles & qualification leads.", gain: "Gain: Leads qualifiés 24/7.", color: "text-primary-300", bg: "bg-primary-800/40" },
    { icon: BookOpen, title: "Assistant Étudiant", desc: "Support aux devoirs et révisions.", gain: "Gain: Apprentissage personnalisé.", color: "text-secondary-400", bg: "bg-secondary-900/40" },
    { icon: Zap, title: "Publication Auto de Produits", desc: "Génération de descriptions par l'IA.", gain: "Gain: Catalogue toujours à jour.", color: "text-accent-light", bg: "bg-accent/10" },
    { icon: Briefcase, title: "Assistant PME Universel", desc: "Automatisation des tâches courantes.", gain: "Gain: +2h économisées/jour.", color: "text-primary-300", bg: "bg-primary-800/40" },
  ];

  return (
    <section id="services" className="py-16 sm:py-28 relative" style={{ background: 'linear-gradient(180deg, #26215C 0%, #1e1950 100%)' }}>
      <div className="absolute top-0 inset-x-0 section-divider" />

      {/* Background orbs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-500/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-secondary-600/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-1 rounded-full bg-secondary-600/15 border border-secondary-400/30 text-secondary-400 text-sm font-semibold mb-4">
            15 solutions spécialisées
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t("services.title1")}{" "}
            <span className="gradient-text-green">{t("services.title2")}</span>
          </h2>
          <p className="text-lg text-primary-100/80 max-w-2xl mx-auto">{t("services.desc")}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((service, index) => (
            <div
              key={index}
              className={`reveal card-3d relative rounded-2xl p-6 border overflow-hidden group cursor-default ${
                service.highlight
                  ? "glass-panel-dark border-accent/40 shadow-[0_0_30px_rgba(239,159,39,0.08)]"
                  : "glass-panel border-primary-500/15"
              }`}
              style={{ transitionDelay: `${(index % 3) * 80}ms` }}
            >
              {/* Priority badge */}
              {service.highlight && (
                <div className="absolute top-0 ltr:right-0 rtl:left-0 px-3 py-1 bg-accent text-primary-900 text-[10px] font-black tracking-wider rounded-bl-xl">
                  {t("services.priority")}
                </div>
              )}

              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl ${service.bg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                <service.icon className={`w-5 h-5 ${service.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-base font-bold text-white mb-2 group-hover:text-accent-light transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-primary-100/70 text-sm mb-5 leading-relaxed">{service.desc}</p>

              {/* Gain */}
              <div className="pt-4 border-t border-primary-700/40">
                <span className={`text-xs font-bold ${service.highlight ? "text-accent-light" : service.color}`}>
                  {service.gain}
                </span>
              </div>

              {/* Hover glow overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(127,119,221,0.06) 0%, transparent 70%)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
