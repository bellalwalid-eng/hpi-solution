"use client";

import Image from "next/image";
import { ArrowRight, Bot, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";
import { useEffect } from "react";
import ParticleBackground from "./ParticleBackground";

const SECTOR_COLORS = [
  { border: "border-rose-400/40",    glow: "#f43f5e", bg: "bg-rose-500/10",    iconBg: "bg-rose-500/20"    },
  { border: "border-violet-400/40",  glow: "#8b5cf6", bg: "bg-violet-500/10",  iconBg: "bg-violet-500/20"  },
  { border: "border-fuchsia-400/40", glow: "#d946ef", bg: "bg-fuchsia-500/10", iconBg: "bg-fuchsia-500/20" },
  { border: "border-amber-400/40",   glow: "#f59e0b", bg: "bg-amber-500/10",   iconBg: "bg-amber-500/20"   },
  { border: "border-orange-400/40",  glow: "#f97316", bg: "bg-orange-500/10",  iconBg: "bg-orange-500/20"  },
  { border: "border-cyan-400/40",    glow: "#06b6d4", bg: "bg-cyan-500/10",    iconBg: "bg-cyan-500/20"    },
  { border: "border-slate-400/40",   glow: "#94a3b8", bg: "bg-slate-500/10",   iconBg: "bg-slate-500/20"   },
  { border: "border-emerald-400/40", glow: "#10b981", bg: "bg-emerald-500/10", iconBg: "bg-emerald-500/20" },
];

export default function HeroSection() {
  const { t, dir, language } = useLanguage();
  const sectors: string[] = (translations[language].hero as any).sectors;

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
    <section className="relative min-h-screen flex items-center pt-20 pb-10 sm:pt-24 sm:pb-12 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#120f3a] via-[#26215C] to-[#1a1645]" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary-700/25 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary-600/20 rounded-full blur-[120px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-primary-500/8 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-secondary-400/8 rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.03)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />
      </div>
      <ParticleBackground />

      {/* 2-column grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

        {/* ── LEFT COLUMN — min-w-0 prevents grid child overflow ── */}
        <div className={`flex flex-col min-w-0 ${dir === "rtl" ? "text-right" : "text-left"}`}>

          {/* Badge — max-w-full + flex-wrap prevents mobile overflow */}
          <div className="reveal reveal-left flex items-center gap-2 px-3 py-2 rounded-full bg-primary-700/30 border border-primary-500/40 text-primary-100 text-xs sm:text-sm font-medium mb-5 animate-border-glow self-start max-w-full">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-light animate-pulse shrink-0" />
            <span className="truncate">{t("hero.badge")}</span>
          </div>

          {/* Title */}
          <h1 className="reveal reveal-left reveal-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-white">
            {t("hero.title1")}{" "}
            <span className="gradient-text">{t("hero.title2")}</span>
          </h1>

          {/* Description */}
          <p className="reveal reveal-left reveal-delay-2 text-sm sm:text-base text-primary-100/80 max-w-xl leading-relaxed mb-6">
            {t("hero.desc")}
          </p>

          {/* ── Auto-scrolling sector marquee ── */}
          <div className="reveal reveal-left reveal-delay-2 mb-6">
            <p className="text-[10px] uppercase tracking-widest text-primary-300/50 font-semibold mb-2">
              {t("hero.forWho")}
            </p>
            {/* overflow-hidden + mask = only left column visible, clean edges */}
            <div
              className="overflow-hidden w-full"
              style={{
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                maskImage:        "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            >
              {/* .animate-marquee = display:flex + width:max-content + keyframe animation */}
              <div className="animate-marquee">
                {[...sectors, ...sectors].map((sector: string, i: number) => {
                  const c     = SECTOR_COLORS[i % 8];
                  const emoji = sector.match(/^\S+/)?.[0] ?? "";
                  const label = sector.replace(/^\S+\s*/, "");
                  return (
                    <div
                      key={`s-${i}`}
                      className={`inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 mx-1.5 rounded-full border ${c.border} ${c.bg} backdrop-blur-sm cursor-default select-none transition-all duration-300 hover:scale-105`}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 14px 2px ${c.glow}55`; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
                    >
                      <span className={`w-6 h-6 flex items-center justify-center rounded-full text-sm shrink-0 ${c.iconBg}`}>{emoji}</span>
                      <span className="text-xs font-semibold text-primary-100 whitespace-nowrap">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CTA buttons — row on mobile too, with flex-1 so they share space */}
          <div className="reveal reveal-left reveal-delay-3 flex flex-row gap-3 mb-8">
            <a
              href="https://wa.me/213562198007"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow group flex flex-1 items-center justify-center gap-2 px-4 sm:px-8 py-3 sm:py-4 bg-accent text-primary-900 font-bold rounded-xl transition-all duration-300 animate-glow-accent hover:-translate-y-1 text-sm sm:text-base whitespace-nowrap"
            >
              {t("hero.cta1")}
              <ArrowRight className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 shrink-0 ${dir === "rtl" ? "rotate-180" : ""}`} />
            </a>
            <a
              href="#demo"
              className="btn-glow flex flex-1 items-center justify-center gap-2 px-4 sm:px-8 py-3 sm:py-4 glass-panel border-primary-500/40 text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary-300/60 text-sm sm:text-base whitespace-nowrap"
            >
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400 shrink-0" />
              {t("hero.cta2")}
            </a>
          </div>

          {/* Availability indicators */}
          <div className="reveal reveal-left reveal-delay-3 flex items-center gap-8 text-sm text-primary-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary-400" style={{ boxShadow: "0 0 6px #5DCAA5", animation: "pulse 2s ease-in-out infinite" }} />
              {t("hero.availability")}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-light" style={{ boxShadow: "0 0 6px #dfff00", animation: "pulse 2s ease-in-out 0.5s infinite" }} />
              {t("hero.deployment")}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN — image ── */}
        <div className="reveal reveal-right relative hidden lg:flex items-center justify-center">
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
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat — top left */}
            <div className={`absolute -top-6 -${dir === "rtl" ? "right" : "left"}-6 glass-panel px-4 py-3 rounded-xl shadow-xl animate-float border border-primary-500/30 z-10`}>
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

            {/* Floating stat — bottom right */}
            <div className={`absolute -bottom-5 -${dir === "rtl" ? "left" : "right"}-4 glass-panel px-4 py-3 rounded-xl shadow-xl animate-float-delayed border border-accent/30 z-10`}>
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

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-900 to-transparent pointer-events-none" />
    </section>
  );
}
