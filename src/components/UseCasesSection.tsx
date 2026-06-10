"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { ShoppingBag, Stethoscope, Utensils, Home, BookOpen, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function UseCasesSection() {
  const { t, dir } = useLanguage();
  const [activeTab, setActiveTab] = useState("ecommerce");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll("#use-cases .reveal, #use-cases .reveal-left, #use-cases .reveal-right")
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const useCases = [
    {
      id: "ecommerce",
      title: t("usecases.uc1_title"),
      icon: ShoppingBag,
      image: "/uc_ecommerce.png",
      problem: t("usecases.uc1_prob"),
      solution: t("usecases.uc1_sol"),
      result: t("usecases.uc1_res"),
    },
    {
      id: "medical",
      title: t("usecases.uc2_title"),
      icon: Stethoscope,
      image: "/uc_medical.png",
      problem: t("usecases.uc2_prob"),
      solution: t("usecases.uc2_sol"),
      result: t("usecases.uc2_res"),
    },
    {
      id: "restaurants",
      title: t("usecases.uc3_title"),
      icon: Utensils,
      image: "/uc_restaurant.png",
      problem: t("usecases.uc3_prob"),
      solution: t("usecases.uc3_sol"),
      result: t("usecases.uc3_res"),
    },
    {
      id: "realestate",
      title: t("usecases.uc4_title"),
      icon: Home,
      image: "/uc_realestate.png",
      problem: t("usecases.uc4_prob"),
      solution: t("usecases.uc4_sol"),
      result: t("usecases.uc4_res"),
    },
    {
      id: "education",
      title: t("usecases.uc5_title"),
      icon: BookOpen,
      image: "/uc_education.png",
      problem: t("usecases.uc5_prob"),
      solution: t("usecases.uc5_sol"),
      result: t("usecases.uc5_res"),
    },
  ];

  const activeCase = useCases.find(c => c.id === activeTab) || useCases[0];

  return (
    <section id="use-cases" className="py-28 relative" style={{ background: 'linear-gradient(180deg, #26215C 0%, #20195a 100%)' }}>
      <div className="absolute top-0 inset-x-0 section-divider" />
      <div className="absolute bottom-0 inset-x-0 section-divider" />

      {/* bg orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-700/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-1 rounded-full bg-secondary-600/15 border border-secondary-400/30 text-secondary-400 text-sm font-semibold mb-4">
            Adapté à chaque secteur
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t("usecases.title1")} <span className="gradient-text-green">{t("usecases.title2")}</span>
          </h2>
          <p className="text-lg text-primary-100/80 max-w-2xl mx-auto">{t("usecases.desc")}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Tabs */}
          <div className="w-full lg:w-1/3 flex flex-col gap-3 reveal reveal-left">
            {useCases.map((uc) => (
              <button
                key={uc.id}
                onClick={() => setActiveTab(uc.id)}
                className={`flex items-center gap-4 w-full ${dir === 'rtl' ? 'text-right' : 'text-left'} px-6 py-5 rounded-xl transition-all duration-300 font-semibold group ${
                  activeTab === uc.id
                    ? "bg-gradient-to-r from-primary-800 to-primary-700 text-white shadow-xl border border-primary-500/40 animate-border-glow"
                    : "glass-panel text-primary-300 hover:text-white hover:border-primary-500/30"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${activeTab === uc.id ? 'bg-accent text-primary-900' : 'bg-primary-700/40 text-primary-400 group-hover:bg-primary-600/40'}`}>
                  <uc.icon className="w-5 h-5" />
                </div>
                <span className="flex-1">{uc.title}</span>
                {activeTab === uc.id && (dir === 'rtl' ? <ArrowLeft className="w-4 h-4 text-accent-light shrink-0" /> : <ArrowRight className="w-4 h-4 text-accent-light shrink-0" />)}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="w-full lg:w-2/3 reveal reveal-right">
            <div className="glass-panel-dark rounded-2xl border border-primary-500/20 overflow-hidden">
              {/* Case image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  key={activeCase.id}
                  src={activeCase.image}
                  alt={activeCase.title}
                  fill
                  className="object-cover object-center transition-all duration-700 mix-blend-luminosity opacity-80 group-hover:scale-105"
                  style={{ animation: 'fadeIn 0.5s ease-out forwards' }}
                  unoptimized // Add this if using external Unsplash links to prevent build errors
                />
                {/* AI Tech Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#26215C]/40 via-[#26215C]/60 to-[#2a2166]" />
                <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
                
                {/* Icon overlay */}
                <div className="absolute bottom-6 left-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-900/90 backdrop-blur-md border border-primary-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(127,119,221,0.3)]">
                    <activeCase.icon className="w-6 h-6 text-accent-light" />
                  </div>
                  <h3 className="text-3xl font-bold text-white drop-shadow-xl">{activeCase.title}</h3>
                </div>
              </div>

              {/* Content body */}
              <div key={activeCase.id} className="p-8 space-y-6" style={{ animation: 'fadeIn 0.4s ease-out forwards' }}>
                <div className="p-4 rounded-xl bg-primary-900/40 border border-primary-700/40">
                  <h4 className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-2">{t("usecases.problem")}</h4>
                  <p className="text-primary-100/90">{activeCase.problem}</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary-900/30 border border-secondary-800/40">
                  <h4 className="text-xs font-bold text-secondary-400 uppercase tracking-widest mb-2">{t("usecases.solution")}</h4>
                  <p className="text-white font-medium">{activeCase.solution}</p>
                </div>
                <div className="p-4 rounded-xl bg-accent/10 border border-accent/25">
                  <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-2">{t("usecases.result")}</h4>
                  <p className="text-accent-light font-bold text-lg">{activeCase.result}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
