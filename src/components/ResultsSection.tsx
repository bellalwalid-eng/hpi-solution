"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ResultsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const el = document.getElementById("results-stats");
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  const stats = [
    { value: t("results.stat1"), label: t("results.stat1_text"), color: "gradient-text-purple", delay: "0ms" },
    { value: t("results.stat2"), label: t("results.stat2_text"), color: "gradient-text", delay: "200ms" },
    { value: t("results.stat3"), label: t("results.stat3_text"), color: "gradient-text-green", delay: "400ms" },
  ];

  return (
    <section className="py-0 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image src="/results_visual.png" alt="" fill className="object-cover object-center opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900 via-primary-900/70 to-primary-900" />
      </div>

      <div className="relative z-10 py-24 border-y border-primary-700/40">
        <div className="max-w-7xl mx-auto px-6">
          {/* Title */}
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Des résultats <span className="gradient-text">mesurables</span>
            </h2>
            <p className="text-primary-100/70">Ce que nos clients observent dès le premier mois</p>
          </div>

          {/* Stats */}
          <div id="results-stats" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center justify-center text-center p-8 glass-panel-dark rounded-2xl border border-primary-500/20 card-3d transition-all duration-700`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
                  transitionDelay: stat.delay,
                }}
              >
                <div className={`text-6xl md:text-7xl font-black mb-4 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-lg text-primary-100 font-medium">{stat.label}</div>
                <div className="mt-4 w-12 h-1 rounded-full bg-gradient-to-r from-primary-500 to-accent mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
