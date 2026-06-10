"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ShoppingBag, Stethoscope, Utensils, Home, BookOpen, ArrowRight, MessageCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

function calcResults(sector: string, ordersPerDay: number, employees: number) {
  const base = ordersPerDay * employees;
  const hoursSaved = Math.round(base * 0.7 * 4);
  const automation = Math.min(95, 60 + Math.round(ordersPerDay / 2));
  const conversionBoost = Math.min(80, 20 + Math.round(employees * 5));
  return { hoursSaved, automation, conversionBoost };
}

const stepVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0, transition: { duration: 0.25 } }),
};

const PLATFORM_COLORS: Record<string, string> = {
  whatsapp: "#25D366",
  messenger: "#0082FB",
  instagram: "#ea4b71",
  facebook: "#1877F2",
  website: "#7F77DD",
};

export default function WizardSection() {
  const { t, dir } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [sector, setSector] = useState("");
  const [orders, setOrders] = useState(20);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [employees, setEmployees] = useState(2);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [results, setResults] = useState({ hoursSaved: 0, automation: 0, conversionBoost: 0 });

  const totalSteps = 4;

  // Dynamic sector list using translations
  const sectors = [
    { id: "ecommerce",   label: t("wizard.sector_ecommerce"),   icon: ShoppingBag, color: "#baff00" },
    { id: "medical",     label: t("wizard.sector_medical"),     icon: Stethoscope, color: "#5DCAA5" },
    { id: "restaurant",  label: t("wizard.sector_restaurant"),  icon: Utensils,    color: "#ea4b71" },
    { id: "realestate",  label: t("wizard.sector_realestate"),  icon: Home,        color: "#4285F4" },
    { id: "education",   label: t("wizard.sector_education"),   icon: BookOpen,    color: "#7F77DD" },
    { id: "other",       label: t("wizard.sector_other"),       icon: ArrowRight,  color: "#AFA9EC" },
  ];

  const platforms = [
    { id: "whatsapp",  label: "WhatsApp",  color: PLATFORM_COLORS.whatsapp },
    { id: "messenger", label: "Messenger", color: PLATFORM_COLORS.messenger },
    { id: "instagram", label: "Instagram", color: PLATFORM_COLORS.instagram },
    { id: "facebook",  label: "Facebook",  color: PLATFORM_COLORS.facebook },
    { id: "website",   label: "Website",   color: PLATFORM_COLORS.website },
  ];

  const next = () => {
    if (step === totalSteps - 1) {
      setLoading(true);
      setTimeout(() => {
        setResults(calcResults(sector, orders, employees));
        setLoading(false);
        setDone(true);
      }, 2200);
      return;
    }
    setDirection(1);
    setStep(s => s + 1);
  };

  const back = () => {
    setDirection(-1);
    setStep(s => s - 1);
  };

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const reset = () => {
    setStep(0); setSector(""); setOrders(20);
    setSelectedPlatforms([]); setEmployees(2);
    setDone(false); setLoading(false);
  };

  const canNext = () => {
    if (step === 0) return !!sector;
    if (step === 2) return selectedPlatforms.length > 0;
    return true;
  };

  const stepTitles = [
    t("wizard.step1_title"),
    t("wizard.step2_title"),
    t("wizard.step3_title"),
    t("wizard.step4_title"),
  ];

  return (
    <section id="wizard" className="py-24 relative overflow-hidden" ref={ref} dir={dir}>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1648] via-[#26215C] to-[#1e1a52]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(127,119,221,0.15),transparent)]" />

      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary-500/40"
          style={{ left: `${10 + i * 12}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-6">
            <span>🤖</span>
            <span>{t("wizard.badge")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t("wizard.title").split(" ").slice(0, 3).join(" ")}{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              {t("wizard.title").split(" ").slice(3).join(" ")}
            </span>
          </h2>
          <p className="text-primary-200 text-lg">{t("wizard.subtitle")}</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(127,119,221,0.2)",
            boxShadow: "0 25px 80px rgba(0,0,0,0.4)",
          }}
        >
          {/* Progress bar */}
          {!done && !loading && (
            <div className="h-1 bg-primary-800/50">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 to-accent"
                animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}

          <div className="p-8 md:p-12 min-h-[420px] flex flex-col justify-between">

            {/* Loading */}
            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center gap-6 py-8">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}>
                  <Loader2 className="w-12 h-12 text-accent" />
                </motion.div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary-200 text-lg text-center">
                  {t("wizard.loading")}
                </motion.p>
                <div className="flex gap-2">
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} className="w-2 h-2 rounded-full bg-accent"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Results */}
            {done && !loading && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
                className="flex-1 flex flex-col gap-6"
              >
                <div className="text-center">
                  <span className="text-4xl">🎯</span>
                  <h3 className="text-2xl font-bold text-white mt-3">
                    {t("wizard.result_title")}{" "}
                    <span className="text-accent">~{results.hoursSaved}h/mois</span>{" "}
                    {t("wizard.result_suffix")}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: t("wizard.result_stat1"), value: `~${results.hoursSaved}h`, color: "#baff00", icon: "⏱️" },
                    { label: t("wizard.result_stat2"), value: `${results.automation}%`, color: "#5DCAA5", icon: "🤖" },
                    { label: t("wizard.result_stat3"), value: `+${results.conversionBoost}%`, color: "#7F77DD", icon: "📈" },
                  ].map((stat, i) => (
                    <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 + 0.2 }}
                      className="rounded-2xl p-5 text-center"
                      style={{ background: `${stat.color}12`, border: `1px solid ${stat.color}33` }}
                    >
                      <div className="text-2xl mb-2">{stat.icon}</div>
                      <div className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
                      <div className="text-primary-300 text-xs mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <a href="https://wa.me/213562198007" target="_blank" rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-white text-lg transition-all duration-300 hover:scale-105"
                    style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 0 30px rgba(37,211,102,0.4)" }}
                  >
                    <MessageCircle className="w-6 h-6" />
                    {t("wizard.result_cta")}
                  </a>
                  <button onClick={reset}
                    className="px-6 py-4 rounded-xl border border-primary-700 text-primary-300 hover:text-white hover:border-primary-500 transition-all"
                  >
                    {t("wizard.restart")}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Steps */}
            {!loading && !done && (
              <div className="flex-1 flex flex-col justify-between">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div key={step} custom={direction} variants={stepVariants}
                    initial="enter" animate="center" exit="exit" className="flex-1"
                  >
                    <p className="text-primary-400 text-sm font-medium mb-2">
                      {t("wizard.step")} {step + 1} {t("wizard.of")} {totalSteps}
                    </p>
                    <h3 className="text-2xl font-bold text-white mb-6">{stepTitles[step]}</h3>

                    {/* Step 0 – Sector */}
                    {step === 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {sectors.map(s => (
                          <motion.button key={s.id} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            onClick={() => setSector(s.id)}
                            className="flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200"
                            style={{
                              background: sector === s.id ? `${s.color}20` : "rgba(255,255,255,0.03)",
                              borderColor: sector === s.id ? s.color : "rgba(127,119,221,0.2)",
                              boxShadow: sector === s.id ? `0 0 20px ${s.color}30` : "none",
                            }}
                          >
                            <s.icon className="w-6 h-6" style={{ color: s.color }} />
                            <span className="text-sm font-medium text-white">{s.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    )}

                    {/* Step 1 – Orders */}
                    {step === 1 && (
                      <div>
                        {/* Big animated number */}
                        <div className="text-center mb-10">
                          <motion.span
                            key={orders}
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="text-7xl font-black"
                            style={{ color: "#baff00", textShadow: "0 0 30px rgba(186,255,0,0.5)" }}
                          >{orders}</motion.span>
                          <span className="text-primary-300 ml-3 text-2xl font-light">{t("wizard.perDay")}</span>
                        </div>

                        {/* Custom styled slider */}
                        <div className="relative px-2">
                          {/* Track background */}
                          <div className="relative h-3 rounded-full mb-2"
                            style={{ background: "rgba(127,119,221,0.2)", border: "1px solid rgba(127,119,221,0.3)" }}
                          >
                            {/* Filled portion */}
                            <div
                              className="absolute top-0 left-0 h-full rounded-full transition-all duration-150"
                              style={{
                                width: `${((orders - 1) / 199) * 100}%`,
                                background: "linear-gradient(90deg, #7F77DD, #baff00)",
                                boxShadow: "0 0 12px rgba(186,255,0,0.4)",
                              }}
                            />
                            {/* Thumb indicator dot */}
                            <div
                              className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-white transition-all duration-150"
                              style={{
                                left: `calc(${((orders - 1) / 199) * 100}% - 10px)`,
                                background: "#baff00",
                                boxShadow: "0 0 16px rgba(186,255,0,0.7), 0 0 4px rgba(0,0,0,0.5)",
                              }}
                            />
                          </div>

                          {/* Invisible native input on top */}
                          <input
                            type="range" min={1} max={200} value={orders}
                            onChange={e => setOrders(Number(e.target.value))}
                            className="absolute inset-0 w-full opacity-0 cursor-pointer h-3"
                            style={{ top: 0 }}
                          />
                        </div>

                        {/* Tick labels */}
                        <div className="flex justify-between text-xs mt-3 px-1">
                          {[1, 50, 100, 150, "200+"].map((val, i) => (
                            <div key={i} className="flex flex-col items-center gap-1">
                              <div className="w-px h-2 bg-primary-600" />
                              <span
                                className="font-medium transition-colors duration-200"
                                style={{
                                  color: orders >= Number(String(val).replace("+","")) && (i === 4 ? orders >= 150 : true)
                                    ? "#baff00"
                                    : "rgba(175,169,236,0.5)",
                                }}
                              >{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 2 – Platforms */}
                    {step === 2 && (
                      <div className="flex flex-wrap gap-3">
                        {platforms.map(p => (
                          <motion.button key={p.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            onClick={() => togglePlatform(p.id)}
                            className="flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200"
                            style={{
                              background: selectedPlatforms.includes(p.id) ? `${p.color}20` : "rgba(255,255,255,0.03)",
                              borderColor: selectedPlatforms.includes(p.id) ? p.color : "rgba(127,119,221,0.2)",
                              color: selectedPlatforms.includes(p.id) ? p.color : "#AFA9EC",
                              boxShadow: selectedPlatforms.includes(p.id) ? `0 0 15px ${p.color}30` : "none",
                            }}
                          >
                            {selectedPlatforms.includes(p.id) && <span>✓</span>}
                            {p.label}
                          </motion.button>
                        ))}
                      </div>
                    )}

                    {/* Step 3 – Employees */}
                    {step === 3 && (
                      <div>
                        <div className="flex items-center justify-center gap-6">
                          <motion.button whileTap={{ scale: 0.9 }}
                            onClick={() => setEmployees(e => Math.max(1, e - 1))}
                            className="w-14 h-14 rounded-full border border-primary-600 text-white text-2xl hover:border-accent hover:text-accent transition-colors"
                          >−</motion.button>
                          <motion.span key={employees} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                            className="text-6xl font-black text-accent w-24 text-center"
                          >{employees}</motion.span>
                          <motion.button whileTap={{ scale: 0.9 }}
                            onClick={() => setEmployees(e => Math.min(50, e + 1))}
                            className="w-14 h-14 rounded-full border border-primary-600 text-white text-2xl hover:border-accent hover:text-accent transition-colors"
                          >+</motion.button>
                        </div>
                        <p className="text-center text-primary-400 mt-4">{t("wizard.employees")}</p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Nav buttons */}
                <div className="flex items-center justify-between mt-8">
                  <button onClick={back} disabled={step === 0}
                    className="px-6 py-3 rounded-xl border border-primary-700 text-primary-300 hover:text-white hover:border-primary-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    {t("wizard.back")}
                  </button>
                  <motion.button
                    whileHover={canNext() ? { scale: 1.04 } : {}}
                    whileTap={canNext() ? { scale: 0.97 } : {}}
                    onClick={next}
                    disabled={!canNext()}
                    className="px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                      background: canNext() ? "linear-gradient(135deg, #baff00, #dfff00)" : "rgba(127,119,221,0.2)",
                      color: canNext() ? "#26215C" : "#AFA9EC",
                      boxShadow: canNext() ? "0 0 20px rgba(186, 255, 0, 0.3)" : "none",
                    }}
                  >
                    {step === totalSteps - 1 ? t("wizard.submit") : t("wizard.next")}
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
