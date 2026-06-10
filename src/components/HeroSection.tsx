"use client";

import Image from "next/image";
import { ArrowRight, Bot, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useEffect } from "react";
import ParticleBackground from "./ParticleBackground";

export default function HeroSection() {
  const { t, dir } = useLanguage();

  // Trigger scroll reveal for elements in this section
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) el.classList.add("visible");
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Deep gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#120f3a] via-[#26215C] to-[#1a1645]" />

      {/* Animated mesh gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary-700/25 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary-600/20 rounded-full blur-[120px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-primary-500/8 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-secondary-400/8 rounded-full" />
        {/* Scanline effect */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.03)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />
      </div>

      {/* Particle canvas */}
      <ParticleBackground />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text Content */}
        <div className={`${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
          <div className="reveal reveal-left inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-700/30 border border-primary-500/40 text-primary-100 text-sm font-medium mb-6 animate-border-glow">
            <Sparkles className="w-4 h-4 text-accent-light animate-pulse" />
            <span>{t("hero.badge")}</span>
          </div>

          <h1 className="reveal reveal-left reveal-delay-1 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white">
            {t("hero.title1")}{" "}
            <span className="gradient-text">{t("hero.title2")}</span>
          </h1>

          <p className="reveal reveal-left reveal-delay-2 text-xl text-primary-100/90 mb-10 max-w-2xl leading-relaxed">
            {t("hero.desc")}
          </p>

          <div className="reveal reveal-left reveal-delay-3 flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/213562198007"
              className="btn-glow group flex items-center justify-center gap-2 px-8 py-4 bg-accent text-primary-900 font-bold rounded-xl transition-all duration-300 animate-glow-accent hover:-translate-y-1"
            >
              {t("hero.cta1")}
              <ArrowRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </a>
            <a
              href="#demo"
              className="btn-glow flex items-center justify-center gap-2 px-8 py-4 glass-panel border-primary-500/40 text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary-300/60"
            >
              <Bot className="w-5 h-5 text-secondary-400" />
              {t("hero.cta2")}
            </a>
          </div>

          <div className="reveal reveal-left reveal-delay-4 mt-12 flex items-center gap-8 text-sm text-primary-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary-400" style={{ boxShadow: '0 0 6px #5DCAA5', animation: 'pulse 2s ease-in-out infinite' }} />
              {t("hero.availability")}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-light" style={{ boxShadow: '0 0 6px #dfff00', animation: 'pulse 2s ease-in-out 0.5s infinite' }} />
              {t("hero.deployment")}
            </div>
          </div>
        </div>

        {/* Hero Image + Floating UI cards */}
        <div className="reveal reveal-right relative hidden lg:flex items-center justify-center">
          {/* Main dashboard image */}
          <div className="relative w-full max-w-lg">
            <div className="relative rounded-2xl overflow-hidden img-glow border border-primary-500/30 animate-float">
              <Image
                src="/hero_dashboard.png"
                alt="AI Automation Dashboard"
                width={700}
                height={440}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Overlay gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat card – top left */}
            <div className={`absolute -top-6 -${dir === 'rtl' ? 'right' : 'left'}-6 glass-panel px-4 py-3 rounded-xl shadow-xl animate-float border border-primary-500/30 z-10`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary-600/80 flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-black">+200%</span>
                </div>
                <div>
                  <div className="text-[10px] text-primary-300 uppercase tracking-wide">{t("hero.sales")}</div>
                  <div className="text-sm font-bold text-white">{t("hero.generated")}</div>
                </div>
              </div>
            </div>

            {/* Floating stat card – bottom right */}
            <div className={`absolute -bottom-5 -${dir === 'rtl' ? 'left' : 'right'}-4 glass-panel px-4 py-3 rounded-xl shadow-xl animate-float-delayed border border-accent/30 z-10`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-accent/80 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-primary-900" />
                </div>
                <div>
                  <div className="text-[10px] text-primary-300 uppercase tracking-wide">{t("hero.responseTime")}</div>
                  <div className="text-sm font-bold text-white">{t("hero.underSecond")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-900 to-transparent pointer-events-none" />
    </section>
  );
}
