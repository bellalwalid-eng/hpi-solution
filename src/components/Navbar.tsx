"use client";

import { useState, useEffect, useRef } from "react";
import { Globe, Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Language } from "@/i18n/translations";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const { t, language, setLanguage, dir } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close lang dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: "#services",     label: t("nav.services") },
    { href: "#how-it-works", label: t("nav.process") },
    { href: "#use-cases",    label: t("nav.useCases") },
    { href: "#demo",         label: t("nav.demo") },
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "en", label: "English",  flag: "🇬🇧" },
    { code: "ar", label: "العربية",  flag: "🇩🇿" },
  ];

  return (
    <>
      {/* ── Top Navbar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#1a1645]/95 backdrop-blur-md border-b border-primary-700/50 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-opacity">
            <div className="w-10 h-10 bg-[#D4FF00] rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(212,255,0,0.3)] shrink-0">
              <span className="font-black text-black text-lg tracking-tighter" style={{ fontFamily: "Arial, sans-serif" }}>
                HPI
              </span>
            </div>
            <span className="font-bold text-lg tracking-tight text-white hidden sm:block" dir="ltr">
              HPI <span className="text-primary-300">SOLUTION</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-primary-100 hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <button
                className="flex items-center gap-1.5 text-primary-300 hover:text-white transition-colors px-2 py-2 rounded-lg hover:bg-primary-800/50"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-bold uppercase">{language}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isLangMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-36 glass-panel-dark border border-primary-500/30 rounded-xl shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 transition-colors ${
                        language === lang.code
                          ? "bg-primary-500/20 text-accent-light font-bold"
                          : "text-primary-100 hover:bg-primary-700/50 hover:text-white"
                      }`}
                    >
                      <span>{lang.flag}</span> {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="https://wa.me/213562198007"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-accent hover:bg-accent-light text-primary-900 font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(186,255,0,0.4)]"
            >
              {t("nav.contact")}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-primary-800/60 border border-primary-700/40 text-white transition-all duration-200 hover:bg-primary-700/60 active:scale-95"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* ── Mobile Backdrop ── */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* ── Mobile Slide-in Drawer ── */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[70] w-[82vw] max-w-[320px] md:hidden
          bg-[#12103a] border-l border-primary-700/50 shadow-2xl
          flex flex-col
          transition-transform duration-300 ease-out
          ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        dir={dir}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-primary-700/40 shrink-0">
          <span className="font-bold text-white" dir="ltr">
            HPI <span className="text-primary-300">SOLUTION</span>
          </span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary-800/60 text-primary-300 hover:text-white hover:bg-primary-700/60 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3.5 rounded-xl text-white font-medium
                         bg-primary-800/30 border border-primary-700/30
                         hover:bg-primary-700/50 hover:border-primary-500/40
                         active:scale-[0.98] transition-all duration-150"
              style={{ transitionDelay: isMobileMenuOpen ? `${i * 40}ms` : "0ms" }}
            >
              <span>{link.label}</span>
              <ArrowRight className={`w-4 h-4 text-primary-400 ${dir === "rtl" ? "rotate-180" : ""}`} />
            </a>
          ))}

          {/* Divider */}
          <div className="my-3 border-t border-primary-700/40" />

          {/* Language Switcher */}
          <p className="text-xs uppercase tracking-widest text-primary-400 font-semibold px-1 mb-3">
            {t("nav.lang")}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsMobileMenuOpen(false);
                }}
                className={`py-3 rounded-xl text-sm font-bold flex flex-col items-center gap-1 transition-all duration-200 border ${
                  language === lang.code
                    ? "bg-accent/15 border-accent/40 text-accent-light"
                    : "bg-primary-800/40 border-primary-700/30 text-primary-300 hover:bg-primary-700/50 hover:text-white"
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="text-[11px]">{lang.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Drawer Footer — CTA */}
        <div className="px-4 py-5 border-t border-primary-700/40 shrink-0">
          <a
            href="https://wa.me/213562198007"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl
                       bg-accent text-primary-900 font-black text-base
                       hover:bg-accent-light transition-all duration-200
                       shadow-[0_0_20px_rgba(186,255,0,0.3)] active:scale-[0.98]"
          >
            {t("nav.contact")}
            <ArrowRight className={`w-4 h-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
          </a>
          <p className="text-center text-xs text-primary-500 mt-3">
            {language === "fr"
              ? "Disponible 24h/24 · 7j/7"
              : language === "en"
              ? "Available 24/7"
              : "متوفر 24/7"}
          </p>
        </div>
      </div>
    </>
  );

  function handleLanguageChange(lang: Language) {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  }
}
