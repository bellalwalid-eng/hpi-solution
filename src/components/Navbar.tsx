"use client";

import { useState, useEffect, useRef } from "react";
import { Globe, Menu, X, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Language } from "@/i18n/translations";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  
  const { t, language, setLanguage, dir } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  const languages: { code: Language; label: string }[] = [
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-primary-900/90 backdrop-blur-md border-b border-primary-700/50 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity">
          <div className="w-11 h-11 bg-[#D4FF00] rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(212,255,0,0.3)]">
            <span className="font-black text-black text-xl tracking-tighter" style={{ fontFamily: 'Arial, sans-serif' }}>HPI</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-white hidden sm:block" dir="ltr">
            HPI <span className="text-primary-300">SOLUTION</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#services" className="text-primary-100 hover:text-white transition-colors">{t("nav.services")}</a>
          <a href="#how-it-works" className="text-primary-100 hover:text-white transition-colors">{t("nav.process")}</a>
          <a href="#use-cases" className="text-primary-100 hover:text-white transition-colors">{t("nav.useCases")}</a>
          <a href="#demo" className="text-primary-100 hover:text-white transition-colors">{t("nav.demo")}</a>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Language Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button 
              className="flex items-center gap-1.5 text-primary-300 hover:text-white transition-colors px-2 py-2 rounded-lg hover:bg-primary-800/50"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-bold uppercase">{language}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Dropdown Menu */}
            {isLangMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-32 glass-panel-dark border border-primary-500/30 rounded-xl shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${language === lang.code ? 'bg-primary-500/20 text-accent-light font-bold' : 'text-primary-100 hover:bg-primary-700/50 hover:text-white'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="https://wa.me/213562198007"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-accent hover:bg-accent-light text-primary-900 font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,159,39,0.4)]"
          >
            {t("nav.contact")}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-primary-900 border-b border-primary-700/50 p-6 flex flex-col gap-4 md:hidden glass-panel">
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">{t("nav.services")}</a>
          <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">{t("nav.process")}</a>
          <a href="#use-cases" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">{t("nav.useCases")}</a>
          <a href="#demo" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-white">{t("nav.demo")}</a>
          <hr className="border-primary-700/50 my-2" />
          
          <div className="flex flex-col gap-2">
            <span className="text-primary-400 text-sm">{t("nav.lang")}</span>
            <div className="flex gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${language === lang.code ? 'bg-primary-500/30 text-accent-light border border-primary-500/50' : 'bg-primary-800/50 text-primary-300 border border-transparent'}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <a
            href="https://wa.me/213562198007"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-5 py-3 bg-accent text-primary-900 text-center font-bold rounded-lg"
          >
            {t("nav.contact")}
          </a>
        </div>
      )}
    </nav>
  );
}
