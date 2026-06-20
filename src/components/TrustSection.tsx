"use client";

import { useRef } from "react";
import type { Variants } from "framer-motion";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const technologies = [
  {
    name: "OpenAI",
    icon: (
      <svg viewBox="0 0 41 41" fill="currentColor" className="w-8 h-8">
        <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-7.505-3.336 10.079 10.079 0 0 0-9.612 6.977 9.967 9.967 0 0 0-6.664 4.834 10.08 10.08 0 0 0 1.24 11.817 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 7.504 3.336 10.079 10.079 0 0 0 9.617-6.981 9.967 9.967 0 0 0 6.663-4.834 10.079 10.079 0 0 0-1.243-11.814zM22.498 37.886a7.474 7.474 0 0 1-4.799-1.735c.061-.033.168-.091.237-.134l7.964-4.6a1.294 1.294 0 0 0 .655-1.134V19.054l3.366 1.944a.12.12 0 0 1 .066.092v9.299a7.505 7.505 0 0 1-7.49 7.496zM6.392 31.006a7.471 7.471 0 0 1-.894-5.023c.06.036.162.099.237.141l7.964 4.6a1.297 1.297 0 0 0 1.308 0l9.724-5.614v3.888a.12.12 0 0 1-.048.103l-8.051 4.649a7.504 7.504 0 0 1-10.24-2.744zM4.297 13.62A7.469 7.469 0 0 1 8.2 10.333c0 .068-.004.19-.004.274v9.201a1.294 1.294 0 0 0 .654 1.132l9.723 5.614-3.366 1.944a.12.12 0 0 1-.114.012L7.044 23.86a7.504 7.504 0 0 1-2.747-10.24zm27.658 6.437l-9.724-5.615 3.367-1.943a.121.121 0 0 1 .114-.012l8.048 4.648a7.498 7.498 0 0 1-1.158 13.528v-9.476a1.293 1.293 0 0 0-.647-1.13zm3.35-5.043c-.059-.037-.162-.099-.236-.141l-7.965-4.6a1.298 1.298 0 0 0-1.308 0l-9.723 5.614v-3.888a.12.12 0 0 1 .048-.103l8.05-4.645a7.497 7.497 0 0 1 11.135 7.763zm-21.063 6.929l-3.367-1.944a.12.12 0 0 1-.065-.092v-9.299a7.497 7.497 0 0 1 12.293-5.756 6.94 6.94 0 0 0-.236.134l-7.965 4.6a1.294 1.294 0 0 0-.654 1.132l-.006 11.225zm1.829-3.943l4.33-2.501 4.332 2.497v4.996l-4.331 2.5-4.331-2.5V18z" />
      </svg>
    ),
    color: "#10a37f",
    description: "GPT-4 & Assistants API",
  },
  {
    name: "n8n",
    icon: (
      <svg viewBox="0 0 100 100" fill="currentColor" className="w-8 h-8">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8"/>
        <text x="50" y="62" textAnchor="middle" fontSize="32" fontWeight="bold" fill="currentColor">n8n</text>
      </svg>
    ),
    color: "#ea4b71",
    description: "Workflow Automation",
  },
  {
    name: "WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    ),
    color: "#25D366",
    description: "Business API",
  },
  {
    name: "Google Cloud",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0-3.875 2.551-3.922 8.11-.247 10.941l.006-.007-.007.03a6.827 6.827 0 0 0 4.077 1.356h5.173l.03.03h5.192c6.687-.942 8.334-9.828 2.457-13.184l.043-.257A9.34 9.34 0 0 0 12.19 2.38zm0 3.147a6.188 6.188 0 0 1 6.007 4.627l.24 1.084 1.084-.029a3.574 3.574 0 0 1 3.545 3.545 3.574 3.574 0 0 1-3.545 3.545H6.867a3.573 3.573 0 0 1-3.545-3.545 3.573 3.573 0 0 1 3.525-3.543l1.084.03.24-1.084A6.188 6.188 0 0 1 12.19 5.527z"/>
      </svg>
    ),
    color: "#4285F4",
    description: "AI & Machine Learning",
  },
  {
    name: "Meta",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a4.897 4.897 0 0 0 1.191-1.9 8.368 8.368 0 0 0 .44-2.745C24 11.52 23.36 8.85 21.99 7c-1.404-1.878-3.049-2.97-4.953-2.97-1.02 0-2.013.328-2.928.953a9.926 9.926 0 0 0-1.292 1.138 10.033 10.033 0 0 0-.489.607 10.033 10.033 0 0 0-.487-.605 9.924 9.924 0 0 0-1.294-1.14C9.453 4.358 8.368 4.03 6.915 4.03zm0 2.011c.96 0 1.69.294 2.358.77a8.027 8.027 0 0 1 1.026.908c.383.407.683.824.969 1.243l-1.52 2.665-1.558 2.738c-1.419 2.489-2.023 3.228-2.638 3.736-.663.547-1.228.742-1.99.742-.983 0-1.575-.354-2.033-1.13a3.616 3.616 0 0 1-.27-.62 5.744 5.744 0 0 1-.18-1.394c0-2.224.586-4.548 1.687-6.098.865-1.23 1.902-1.56 2.149-1.56zm10.124 0c1.254 0 2.439.81 3.3 1.986 1.153 1.542 1.661 3.914 1.661 6.025 0 1.107-.188 1.96-.43 2.406-.157.292-.373.498-.753.498-.473 0-.852-.15-1.44-.704-.62-.585-1.503-1.85-2.187-2.997l-2.174-3.63-.03-.046c.278-.404.574-.806.9-1.18a7.909 7.909 0 0 1 1.029-.912c.668-.476 1.264-.446 2.124-.446z"/>
      </svg>
    ),
    color: "#0082FB",
    description: "Messenger & Instagram",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function TrustSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="trust" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1e1a52] to-[#26215C]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(127,119,221,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {/* Algeria Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary-400/30 bg-secondary-900/30 text-secondary-400 text-sm font-medium mb-6"
          >
            <span>🇩🇿</span>
            <span>Disponible en Algérie</span>
            <span className="w-2 h-2 rounded-full bg-secondary-400 animate-pulse" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Propulsé par les{" "}
            <span className="bg-gradient-to-r from-primary-300 via-secondary-400 to-accent bg-clip-text text-transparent">
              meilleures technologies IA
            </span>
          </h2>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            Nous intégrons les outils d'IA et d'automatisation les plus puissants du monde dans votre entreprise.
          </p>
        </motion.div>

        {/* Tech Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group relative"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                style={{ background: `radial-gradient(circle, ${tech.color}33 0%, transparent 70%)` }}
              />

              {/* Card */}
              <div
                className="relative rounded-2xl p-6 flex flex-col items-center gap-4 text-center cursor-default"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                  backdropFilter: "blur(12px)",
                  border: `1px solid ${tech.color}22`,
                  boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
                }}
              >
                {/* Gradient border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${tech.color}44, transparent)`,
                    padding: "1px",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                  }}
                />

                {/* Icon */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${tech.color}18`,
                    color: tech.color,
                    boxShadow: `0 0 20px ${tech.color}22`,
                  }}
                >
                  {tech.icon}
                </motion.div>

                <div>
                  <p className="font-bold text-white text-sm">{tech.name}</p>
                  <p className="text-primary-400 text-xs mt-1">{tech.description}</p>
                </div>

                {/* Active dot */}
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: tech.color }} />
                  <span className="text-xs" style={{ color: tech.color }}>Active</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom bar - logos shimmer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 pt-8 border-t border-primary-800/50 flex flex-wrap items-center justify-center gap-6 text-primary-500 text-sm"
        >
          <span>✓ Certifié production-ready</span>
          <span className="hidden sm:block text-primary-700">•</span>
          <span>✓ Données sécurisées (ISO 27001)</span>
          <span className="hidden sm:block text-primary-700">•</span>
          <span>✓ Disponible 24h/24 – 7j/7</span>
          <span className="hidden sm:block text-primary-700">•</span>
          <span>✓ Déploiement en moins de 7 jours</span>
        </motion.div>
      </div>
    </section>
  );
}
