"use client";

import Image from "next/image";
import { useEffect } from "react";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function TestimonialsSection() {
  const { t, dir } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".testimonials-section .reveal, .testimonials-section .reveal-left, .testimonials-section .reveal-right")
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: "Dr. Amine B.",
      business: "Clinique Dentaire",
      avatar: "AB",
      avatarColor: "from-secondary-600 to-secondary-800",
      text: "Depuis l'assistant HPI, plus de trous dans mon agenda. L'IA rappelle les patients et reprogramme automatiquement. Mon assistante respire enfin.",
      result: "-85% d'absentéisme",
      resultColor: "text-secondary-400",
      resultBg: "bg-secondary-600/15 border-secondary-400/30",
      delay: "0ms",
    },
    {
      name: "Sarah K.",
      business: "Boutique Prêt-à-porter",
      avatar: "SK",
      avatarColor: "from-accent to-accent-light",
      text: "Je passais mes soirées à répondre 'prix svp'. L'agent IA gère maintenant 100% de la prise de commande. Mes ventes ont doublé le premier mois.",
      result: "Ventes ×2 en 30 jours",
      resultColor: "text-accent-light",
      resultBg: "bg-accent/10 border-accent/30",
      delay: "200ms",
    },
    {
      name: "Karim M.",
      business: "Agence Immobilière",
      avatar: "KM",
      avatarColor: "from-primary-500 to-primary-700",
      text: "L'assistant qualifie les prospects avant même que mon équipe intervienne. On ne perd plus de temps avec les curieux, seulement des acheteurs sérieux.",
      result: "Prospection ÷3",
      resultColor: "text-primary-300",
      resultBg: "bg-primary-500/10 border-primary-500/30",
      delay: "400ms",
    },
  ];

  return (
    <section className="testimonials-section py-16 sm:py-28 relative" style={{ background: 'linear-gradient(180deg, #20195a 0%, #26215C 100%)' }}>
      {/* Background AI visual */}
      <div className="absolute inset-0 z-0 opacity-10">
        <Image src="/ai_network_bg.png" alt="" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#20195a] via-transparent to-[#26215C]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-1 rounded-full bg-primary-700/30 border border-primary-500/30 text-primary-300 text-sm font-semibold mb-4">
            Témoignages
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t("testimonials.title1")}{" "}
            <span className="gradient-text">{t("testimonials.title2")}</span>{" "}
            {t("testimonials.title3")}
          </h2>
          <p className="text-lg text-primary-100/80 max-w-2xl mx-auto">{t("testimonials.desc")}</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((test, i) => (
            <div
              key={i}
              className="reveal card-3d glass-panel-dark rounded-2xl p-6 sm:p-8 border border-primary-500/20 relative overflow-hidden group"
              style={{ transitionDelay: test.delay }}
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-700/0 to-primary-500/0 group-hover:from-primary-700/10 group-hover:to-primary-500/5 transition-all duration-500 rounded-2xl" />

              <Quote className={`absolute top-5 ${dir === 'rtl' ? 'left-5 scale-x-[-1]' : 'right-5'} w-10 h-10 text-primary-700/40 group-hover:text-primary-500/30 transition-colors`} />

              {/* Avatar + name */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${test.avatarColor} flex items-center justify-center text-white font-black text-sm shrink-0 shadow-lg`}>
                  {test.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{test.name}</div>
                  <div className="text-xs text-primary-300">{test.business}</div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-primary-100/85 text-sm leading-relaxed mb-6 italic">"{test.text}"</p>

              <div className={`inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-bold ${test.resultBg} ${test.resultColor}`}>
                {test.result}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
