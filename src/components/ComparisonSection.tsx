"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { X, Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const rows = [
  {
    feature:   { fr: "Disponibilité",            en: "Availability",              ar: "التوفر" },
    hpi:       { fr: "24h/24 — 7j/7",            en: "24/7 — Always on",          ar: "24/7 دائماً" },
    trad:      { fr: "Horaires de bureau",        en: "Office hours only",         ar: "ساعات العمل فقط" },
  },
  {
    feature:   { fr: "Temps de réponse",          en: "Response time",             ar: "وقت الرد" },
    hpi:       { fr: "< 2 secondes",              en: "< 2 seconds",               ar: "أقل من ثانيتين" },
    trad:      { fr: "Minutes à heures",          en: "Minutes to hours",          ar: "دقائق إلى ساعات" },
  },
  {
    feature:   { fr: "Coût mensuel",              en: "Monthly cost",              ar: "التكلفة الشهرية" },
    hpi:       { fr: "Forfait fixe abordable",    en: "Affordable fixed plan",     ar: "خطة ثابتة بأسعار معقولة" },
    trad:      { fr: "Salaires + charges",        en: "Salaries + overhead",       ar: "رواتب + تكاليف إضافية" },
  },
  {
    feature:   { fr: "Erreurs humaines",          en: "Human errors",              ar: "الأخطاء البشرية" },
    hpi:       { fr: "0 erreur garantie",         en: "0 errors guaranteed",       ar: "صفر أخطاء مضمونة" },
    trad:      { fr: "Inévitables",               en: "Inevitable",                ar: "حتمية" },
  },
  {
    feature:   { fr: "Scalabilité",               en: "Scalability",               ar: "قابلية التوسع" },
    hpi:       { fr: "Illimitée, instantanée",    en: "Unlimited, instant",        ar: "غير محدودة وفورية" },
    trad:      { fr: "Recruter & former",         en: "Hire & train staff",        ar: "توظيف وتدريب موظفين" },
  },
  {
    feature:   { fr: "Suivi des leads",           en: "Lead follow-up",            ar: "متابعة العملاء" },
    hpi:       { fr: "Automatique & immédiat",    en: "Automatic & immediate",     ar: "تلقائي وفوري" },
    trad:      { fr: "Manuel, souvent oublié",    en: "Manual, often forgotten",   ar: "يدوي وكثيراً ما يُنسى" },
  },
  {
    feature:   { fr: "Rapports & analytics",      en: "Reports & analytics",       ar: "التقارير والتحليلات" },
    hpi:       { fr: "Temps réel, auto-générés",  en: "Real-time, auto-generated", ar: "فورية ومولّدة تلقائياً" },
    trad:      { fr: "Manuels, chronophages",     en: "Manual, time-consuming",    ar: "يدوية وتستهلك الوقت" },
  },
  {
    feature:   { fr: "Délai de déploiement",      en: "Deployment time",           ar: "وقت الإطلاق" },
    hpi:       { fr: "Moins de 7 jours",          en: "Less than 7 days",          ar: "أقل من 7 أيام" },
    trad:      { fr: "Semaines à mois",           en: "Weeks to months",           ar: "أسابيع إلى أشهر" },
  },
];

type Lang = "fr" | "en" | "ar";

export default function ComparisonSection() {
  const { language, dir } = useLanguage();
  const lang = language as Lang;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const labels = {
    badge: { fr: "Comparatif", en: "Comparison", ar: "مقارنة" },
    title1: { fr: "HPI Solution", en: "HPI Solution", ar: "HPI Solution" },
    title2: { fr: "vs", en: "vs", ar: "مقابل" },
    title3: { fr: "Méthodes Traditionnelles", en: "Traditional Methods", ar: "الطرق التقليدية" },
    sub: {
      fr: "Voyez pourquoi les entreprises algériennes choisissent l'IA plutôt que les méthodes classiques.",
      en: "See why Algerian businesses choose AI over traditional methods.",
      ar: "اكتشف لماذا تختار الشركات الجزائرية الذكاء الاصطناعي على الطرق التقليدية.",
    },
    feature: { fr: "Critère", en: "Criteria", ar: "المعيار" },
    hpiCol: { fr: "HPI Solution 🤖", en: "HPI Solution 🤖", ar: "🤖 HPI Solution" },
    tradCol: { fr: "Méthode classique", en: "Traditional", ar: "الطريقة التقليدية" },
  };

  return (
    <section
      ref={ref}
      className="py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #20195a 0%, #1a1648 100%)" }}
      dir={dir}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/8 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-500/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse inline-block" />
            {labels.badge[lang]}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-[#baff00] to-[#dfff00] bg-clip-text text-transparent">
              {labels.title1[lang]}
            </span>{" "}
            {labels.title2[lang]}{" "}
            <span className="text-primary-200">{labels.title3[lang]}</span>
          </h2>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">{labels.sub[lang]}</p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1px solid rgba(127,119,221,0.25)",
            boxShadow: "0 25px 80px rgba(0,0,0,0.45)",
          }}
        >
          {/* Table Header */}
          <div className="grid grid-cols-3 bg-[#1a1648]">
            <div className="p-5 text-primary-300 font-bold text-sm border-b border-r border-primary-700/40">
              {labels.feature[lang]}
            </div>
            <div className="p-5 text-center border-b border-r border-primary-700/40 bg-gradient-to-b from-[#baff00]/10 to-transparent">
              <span className="font-black text-[#baff00] text-sm tracking-wide">
                {labels.hpiCol[lang]}
              </span>
            </div>
            <div className="p-5 text-center border-b border-primary-700/40">
              <span className="font-bold text-primary-400 text-sm">
                {labels.tradCol[lang]}
              </span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: dir === "rtl" ? 20 : -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.35 + i * 0.07, duration: 0.5 }}
              className={`grid grid-cols-3 group transition-colors duration-200 ${
                i % 2 === 0
                  ? "bg-white/[0.02]"
                  : "bg-transparent"
              } hover:bg-accent/5`}
            >
              {/* Feature */}
              <div className="p-4 flex items-center border-b border-r border-primary-800/40">
                <span className="text-sm font-semibold text-white">{row.feature[lang]}</span>
              </div>

              {/* HPI — green */}
              <div className="p-4 flex items-center justify-center gap-2 border-b border-r border-primary-800/40 bg-[#baff00]/5 group-hover:bg-[#baff00]/10 transition-colors">
                <Check className="w-4 h-4 text-[#baff00] shrink-0" />
                <span className="text-sm text-[#baff00] font-medium text-center">{row.hpi[lang]}</span>
              </div>

              {/* Traditional — red */}
              <div className="p-4 flex items-center justify-center gap-2 border-b border-primary-800/40">
                <X className="w-4 h-4 text-red-400/70 shrink-0" />
                <span className="text-sm text-primary-400 text-center">{row.trad[lang]}</span>
              </div>
            </motion.div>
          ))}

          {/* Bottom CTA row */}
          <div className="grid grid-cols-3 bg-[#1a1648]/80">
            <div className="p-5" />
            <div className="p-5 flex justify-center border-r border-primary-700/40">
              <a
                href="https://wa.me/213562198007"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl font-bold text-sm text-[#1a1648] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(186,255,0,0.5)]"
                style={{ background: "linear-gradient(135deg, #baff00, #dfff00)" }}
              >
                {lang === "fr"
                  ? "Démarrer maintenant →"
                  : lang === "en"
                  ? "Get started now →"
                  : "ابدأ الآن →"}
              </a>
            </div>
            <div className="p-5 flex items-center justify-center">
              <span className="text-xs text-primary-500 italic">
                {lang === "fr"
                  ? "Méthode dépassée"
                  : lang === "en"
                  ? "Outdated approach"
                  : "أسلوب قديم"}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
