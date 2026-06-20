"use client";

import { useEffect } from "react";
import { MessageCircle, PhoneCall, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function CtaSection() {
  const { t, dir } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".cta-section .reveal")
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cta-section py-20 sm:py-32 relative overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#26215C] to-[#150f38]" />

      {/* Large glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/12 rounded-full blur-[140px] pointer-events-none animate-float" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-500/15 rounded-full blur-[80px] pointer-events-none animate-float-delayed" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5"
        style={{ backgroundImage: 'linear-gradient(rgba(127,119,221,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(127,119,221,0.5) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-semibold mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse inline-block" />
          Consultation gratuite disponible
        </div>

        {/* Headline */}
        <h2 className="reveal text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
          {t("cta.title1")}{" "}
          <span className="gradient-text">{t("cta.title2")}</span>
        </h2>

        <p className="reveal text-xl text-primary-100/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          {t("cta.desc")}
        </p>

        {/* CTA Buttons */}
        <div className="reveal flex flex-col sm:flex-row gap-5 justify-center items-center mb-10">
          <a
            href="https://wa.me/213562198007"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow group w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-accent text-primary-900 font-black text-lg rounded-2xl transition-all duration-300 animate-glow-accent hover:-translate-y-2 hover:scale-105 shadow-[0_0_40px_rgba(239,159,39,0.3)]"
          >
            <MessageCircle className="w-6 h-6" />
            {t("cta.btn1")}
            <ArrowRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </a>

          <a
            href="tel:+213562198007"
            className="btn-glow group w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 glass-panel-dark border border-primary-500/40 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-primary-300/60 animate-glow"
          >
            <PhoneCall className="w-6 h-6 text-secondary-400 group-hover:rotate-12 transition-transform" />
            {t("cta.btn2")}
          </a>
        </div>

        {/* Trust note */}
        <p className="reveal text-sm text-primary-400 flex items-center justify-center gap-2">
          <span className="w-4 h-px bg-primary-600 inline-block" />
          {t("cta.note")}
          <span className="w-4 h-px bg-primary-600 inline-block" />
        </p>
      </div>
    </section>
  );
}
