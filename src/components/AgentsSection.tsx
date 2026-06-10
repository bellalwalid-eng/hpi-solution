"use client";

import { useRef } from "react";
import type { Variants } from "framer-motion";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const agents = [
  {
    id: "medical",
    name: "Assistant Médical IA",
    role: "Gestion des rendez-vous & pré-triage",
    emoji: "🏥",
    color: "#5DCAA5",
    glowColor: "rgba(93,202,165,0.4)",
    benefits: [
      "Prise de RDV 24h/24",
      "Pré-triage intelligent",
      "Rappels automatiques",
      "Zéro appel manqué",
    ],
    pulse: 3.2,
    avatar: {
      bg: "linear-gradient(135deg, #085041 0%, #1D9E75 100%)",
      ring: "#5DCAA5",
    },
  },
  {
    id: "commercial",
    name: "Agent Commercial IA",
    role: "Ventes, relances & support client",
    emoji: "💼",
    color: "#baff00",
    glowColor: "rgba(186,255,0,0.4)",
    benefits: [
      "Répond en < 2 secondes",
      "Upsell & cross-sell auto",
      "Relance paniers abandonnés",
      "Fermeture de ventes 24/7",
    ],
    pulse: 2.8,
    avatar: {
      bg: "linear-gradient(135deg, #7B8A00 0%, #baff00 100%)",
      ring: "#baff00",
    },
  },
  {
    id: "cosmetique",
    name: "Conseiller Cosmétique IA",
    role: "Recommandations & fidélisation",
    emoji: "✨",
    color: "#7F77DD",
    glowColor: "rgba(127,119,221,0.4)",
    benefits: [
      "Conseils personnalisés",
      "Routine beauté sur-mesure",
      "Gestion fidélité clients",
      "Catalogue interactif",
    ],
    pulse: 3.5,
    avatar: {
      bg: "linear-gradient(135deg, #26215C 0%, #7F77DD 100%)",
      ring: "#7F77DD",
    },
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function AgentsSection() {
  const { dir } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="agents" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#26215C] to-[#1a1648]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(127,119,221,0.1)_0%,transparent_60%)]" />

      {/* Animated background particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            left: `${5 + i * 8}%`,
            top: `${10 + (i % 4) * 22}%`,
            background: agents[i % 3].color,
            opacity: 0.3,
          }}
          animate={{ y: [0, -25, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium mb-6">
            <motion.span
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >🤖</motion.span>
            <span>Intelligence Artificielle Spécialisée</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Vos assistants IA{" "}
            <span className="bg-gradient-to-r from-primary-300 to-accent bg-clip-text text-transparent">
              spécialisés
            </span>
          </h2>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            Des agents intelligents formés spécifiquement pour votre secteur, disponibles 24h/24.
          </p>
        </motion.div>

        {/* Agent Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              variants={cardVariant}
              whileHover={{ y: -12, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${agent.glowColor} 0%, transparent 60%)`,
                  filter: "blur(20px)",
                  transform: "translateY(-10px)",
                }}
              />

              {/* Card */}
              <div
                className="relative rounded-3xl p-8 h-full flex flex-col"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                  backdropFilter: "blur(16px)",
                  border: `1px solid ${agent.color}22`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                }}
              >
                {/* Animated border on hover */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${agent.color}44 0%, transparent 50%, ${agent.color}22 100%)`,
                    padding: "1px",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                  }}
                />

                {/* Avatar */}
                <div className="relative mx-auto mb-8">
                  {/* Outer glow ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: agent.pulse, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      background: `radial-gradient(circle, ${agent.color}44 0%, transparent 70%)`,
                      width: "120px",
                      height: "120px",
                      margin: "-10px",
                    }}
                  />

                  {/* Avatar circle */}
                  <div
                    className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl"
                    style={{
                      background: agent.avatar.bg,
                      boxShadow: `0 0 30px ${agent.color}44, 0 0 60px ${agent.color}22`,
                      border: `2px solid ${agent.avatar.ring}55`,
                    }}
                  >
                    {/* Holographic scan effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full opacity-30"
                      style={{
                        background: `linear-gradient(180deg, transparent 0%, ${agent.color}66 50%, transparent 100%)`,
                      }}
                      animate={{ y: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: i * 0.7 }}
                    />

                    <span className="text-4xl relative z-10">{agent.emoji}</span>

                    {/* Status dot */}
                    <div
                      className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-[#1a1648]"
                      style={{ background: agent.color }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{ background: agent.color }}
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-1">{agent.name}</h3>
                  <p className="text-sm mb-6" style={{ color: agent.color }}>{agent.role}</p>

                  {/* Benefits */}
                  <ul className="space-y-3 text-start flex-1">
                    {agent.benefits.map((benefit, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: i * 0.15 + j * 0.08 + 0.5 }}
                        className="flex items-center gap-3 text-sm text-primary-200"
                      >
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                          style={{ background: `${agent.color}22`, color: agent.color }}
                        >✓</span>
                        {benefit}
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.a
                    href="https://wa.me/213562198007"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-8 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
                    style={{
                      background: `${agent.color}18`,
                      color: agent.color,
                      border: `1px solid ${agent.color}33`,
                    }}
                  >
                    Activer cet agent
                    <span>→</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-center mt-16"
        >
          <p className="text-primary-300 mb-6">
            Vous avez un besoin spécifique ? Nous créons des agents sur-mesure pour votre métier.
          </p>
          <a
            href="https://wa.me/213562198007"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-primary-900 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(186,255,0,0.5)]"
            style={{ background: "linear-gradient(135deg, #baff00, #dfff00)" }}
          >
            Demander un agent personnalisé →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
