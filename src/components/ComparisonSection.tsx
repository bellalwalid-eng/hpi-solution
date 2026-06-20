"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { X, Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const rows = [
  {
    feature: { fr: "Taux de réponse", en: "Response rate", ar: "معدل الرد" },
    trad: { fr: "Répond à 60% des messages", en: "Replies to 60% of messages", ar: "الرد على 60% من الرسائل" },
    hpi: { fr: "Répond à 100% des messages", en: "Replies to 100% of messages", ar: "الرد على 100% من الرسائل" },
  },
  {
    feature: { fr: "Vitesse de réponse", en: "Response speed", ar: "سرعة الرد" },
    trad: { fr: "Réponses lentes ou différées", en: "Slow or delayed responses", ar: "ردود بطيئة أو متأخرة" },
    hpi: { fr: "Réponses en moins de 2 secondes", en: "Responses in under 2 seconds", ar: "ردود في أقل من ثانيتين" },
  },
  {
    feature: { fr: "Disponibilité", en: "Availability", ar: "التوفر" },
    trad: { fr: "Perte de clients en dehors des horaires", en: "Lost clients outside working hours", ar: "فقدان العملاء خارج أوقات العمل" },
    hpi: { fr: "Disponibles 24/7 sans interruption", en: "Available 24/7 without interruption", ar: "متوفر 24/7 بدون انقطاع" },
  },
  {
    feature: { fr: "Support Client", en: "Customer support", ar: "دعم العملاء" },
    trad: { fr: "Support humain saturé et coûteux", en: "Overwhelmed & costly human support", ar: "دعم بشري مشبع ومكلف" },
    hpi: { fr: "Support automatisé et scalable", en: "Automated and scalable support", ar: "دعم آلي وقابل للتوسع" },
  },
  {
    feature: { fr: "Suivi des Leads", en: "Lead follow-up", ar: "متابعة العملاء" },
    trad: { fr: "Suivi manuel et incomplet", en: "Manual and incomplete follow-up", ar: "متابعة يدوية وغير مكتملة" },
    hpi: { fr: "Qualification & suivi en temps réel", en: "Real-time qualification & follow-up", ar: "تأهيل ومتابعة في الوقت الفعلي" },
  },
  {
    feature: { fr: "Relances", en: "Follow-ups", ar: "المتابعة التجارية" },
    trad: { fr: "Peu de relance commerciale", en: "Few commercial follow-ups", ar: "متابعة تجارية قليلة" },
    hpi: { fr: "Relances, upsell et cross-sell auto.", en: "Auto follow-ups, upsell & cross-sell", ar: "متابعة، بيع إضافي ومتقاطع آلياً" },
  },
  {
    feature: { fr: "Expérience Client", en: "Customer experience", ar: "تجربة العملاء" },
    trad: { fr: "Variable selon l'équipe", en: "Variable depending on staff", ar: "متغيرة حسب الفريق" },
    hpi: { fr: "Fluide, cohérente et constante", en: "Smooth, coherent & consistent", ar: "سلسة ومتماسكة ومستمرة" },
  },
  {
    feature: { fr: "Efficacité", en: "Efficiency", ar: "الكفاءة" },
    trad: { fr: "Temps perdu sur des tâches répétitives", en: "Time lost on repetitive tasks", ar: "وقت ضائع في مهام متكررة" },
    hpi: { fr: "Automatisation des ventes & support", en: "Automation of sales & support", ar: "أتمتة المبيعات والدعم" },
  },
  {
    feature: { fr: "Conversions", en: "Conversions", ar: "التحويلات" },
    trad: { fr: "Limitées aux heures de présence", en: "Limited to working hours", ar: "تقتصر على ساعات العمل" },
    hpi: { fr: "Optimisation des conversions en continu", en: "Continuous conversion optimization", ar: "تحسين مستمر للتحويلات" },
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse inline-block" />
            {labels.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-[#baff00] to-[#dfff00] bg-clip-text text-transparent">
              {labels.title1[lang]}
            </span>{" "}
            {labels.title2[lang]}{" "}
            <span className="text-primary-200">{labels.title3[lang]}</span>
          </h2>
          <p className="text-primary-200 text-base sm:text-lg max-w-2xl mx-auto">{labels.sub[lang]}</p>
        </motion.div>

        {/* ── Mobile: stacked cards ── */}
        <div className="sm:hidden flex flex-col gap-4 mb-8">
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
              className="rounded-xl overflow-hidden"
              style={{ border: "1px solid rgba(127,119,221,0.2)" }}
            >
              <div className="bg-[#1a1648] px-4 py-2">
                <span className="text-xs font-bold text-primary-300 uppercase tracking-wide">{row.feature[lang]}</span>
              </div>
              <div className="grid grid-cols-2">
                <div className="p-3 flex flex-col gap-1 bg-[#baff00]/5 border-r border-primary-800/40">
                  <span className="text-[10px] font-black text-[#baff00] uppercase tracking-wide">HPI 🤖</span>
                  <div className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#baff00] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#baff00] font-medium leading-snug">{row.hpi[lang]}</span>
                  </div>
                </div>
                <div className="p-3 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-primary-400 uppercase tracking-wide">{labels.tradCol[lang]}</span>
                  <div className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-red-400/70 shrink-0 mt-0.5" />
                    <span className="text-xs text-primary-400 leading-snug">{row.trad[lang]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <a
            href="https://wa.me/213562198007"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center px-6 py-4 rounded-xl font-bold text-sm text-[#1a1648] transition-all duration-300 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #baff00, #dfff00)" }}
          >
            {lang === "fr" ? "Démarrer maintenant →" : lang === "en" ? "Get started now →" : "ابدأ الآن →"}
          </a>
        </div>

        {/* ── Desktop: table ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="hidden sm:block rounded-2xl overflow-hidden"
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
                i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"
              } hover:bg-accent/5`}
            >
              <div className="p-4 flex items-center border-b border-r border-primary-800/40">
                <span className="text-sm font-semibold text-white">{row.feature[lang]}</span>
              </div>
              <div className="p-4 flex items-center justify-center gap-2 border-b border-r border-primary-800/40 bg-[#baff00]/5 group-hover:bg-[#baff00]/10 transition-colors">
                <Check className="w-4 h-4 text-[#baff00] shrink-0" />
                <span className="text-sm text-[#baff00] font-medium text-center">{row.hpi[lang]}</span>
              </div>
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
                {lang === "fr" ? "Démarrer maintenant →" : lang === "en" ? "Get started now →" : "ابدأ الآن →"}
              </a>
            </div>
            <div className="p-5 flex items-center justify-center">
              <span className="text-xs text-primary-500 italic">
                {lang === "fr" ? "Méthode dépassée" : lang === "en" ? "Outdated approach" : "أسلوب قديم"}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
