"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageContext";
import { useEffect } from "react";
import { Plug, Zap, TrendingUp, ArrowRight } from "lucide-react";

export default function HowItWorksSection() {
  const { t, dir } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll("#how-it-works .reveal, #how-it-works .reveal-left, #how-it-works .reveal-right")
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const steps = [
    { number: "01", icon: Plug, title: t("process.step1_title"), desc: t("process.step1_desc"), color: "from-primary-700 to-primary-800" },
    { number: "02", icon: Zap, title: t("process.step2_title"), desc: t("process.step2_desc"), color: "from-secondary-800 to-secondary-900" },
    { number: "03", icon: TrendingUp, title: t("process.step3_title"), desc: t("process.step3_desc"), color: "from-accent/80 to-accent" },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-28 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #26215C 0%, #1a1645 50%, #26215C 100%)' }}>
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0 opacity-20">
        <Image src="/automation_visual.png" alt="" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900 via-primary-900/60 to-primary-900" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-secondary-600/10 rounded-full blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-20 reveal">
          <div className="inline-block px-4 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-semibold mb-4">
            Simple • Rapide • Efficace
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t("process.title1")} <span className="gradient-text">{t("process.title2")}</span>
          </h2>
          <p className="text-lg text-primary-100/80 max-w-2xl mx-auto">{t("process.desc")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting dotted line */}
          <div className="hidden md:block absolute top-16 left-[16.5%] right-[16.5%] h-0.5 z-0">
            <div className="w-full h-full border-t-2 border-dashed border-primary-500/30" />
          </div>

          {steps.map((step, index) => (
            <div
              key={index}
              className={`reveal reveal-delay-${index + 1} relative z-10 card-3d glass-panel-dark rounded-2xl p-6 sm:p-8 border border-primary-500/20 group`}
            >
              {/* Step number badge */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 relative shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <step.icon className="w-7 h-7 text-white" />
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-primary-900 border-2 border-accent flex items-center justify-center">
                  <span className="text-accent text-[10px] font-black">{step.number}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                {step.title}
              </h3>
              <p className="text-primary-100/80 text-sm leading-relaxed mb-6">{step.desc}</p>

              {index < steps.length - 1 && (
                <ArrowRight className={`absolute top-16 hidden md:block text-primary-500/40 w-5 h-5 ${dir === 'rtl' ? '-left-3 rotate-180' : '-right-3'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
