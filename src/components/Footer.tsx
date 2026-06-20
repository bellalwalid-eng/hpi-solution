"use client";

import { MapPin, Mail, Phone, Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Footer() {
  const { t, setLanguage, language, dir } = useLanguage();

  return (
    <footer className="bg-[#151236] border-t border-primary-800 pt-12 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6 cursor-pointer hover:opacity-90 transition-opacity inline-flex" dir="ltr">
              <div className="w-11 h-11 bg-[#D4FF00] rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(212,255,0,0.3)]">
                <span className="font-black text-black text-xl tracking-tighter" style={{ fontFamily: 'Arial, sans-serif' }}>HPI</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                HPI <span className="text-primary-300">SOLUTION</span>
              </span>
            </a>
            <p className="text-primary-100 text-sm mb-6 leading-relaxed">
              {t("footer.desc")}
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61588291213776" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-primary-300 hover:bg-accent hover:text-primary-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://www.instagram.com/hpi.solution?igsh=a2txcmp1bTVuZnI4" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-primary-300 hover:bg-accent hover:text-primary-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/hpi-solution/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center text-primary-300 hover:bg-accent hover:text-primary-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">{t("footer.sol_title")}</h4>
            <ul className="space-y-4 text-sm text-primary-300">
              <li><a href="#" className="hover:text-accent transition-colors">{t("footer.sol1")}</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">{t("footer.sol2")}</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">{t("footer.sol3")}</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">{t("footer.sol4")}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">{t("footer.contact_title")}</h4>
            <ul className="space-y-4 text-sm text-primary-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>{t("footer.address")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span dir="ltr">+213 562 19 80 07</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>contact@hpisolution.dz</span>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h4 className="text-white font-bold mb-6">{t("footer.lang_title")}</h4>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setLanguage('fr')}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left text-sm transition-colors ${language === 'fr' ? 'bg-primary-800 border border-primary-500/30 text-white' : 'bg-transparent border border-primary-800 text-primary-300 hover:bg-primary-800 hover:text-white'}`}
              >
                <Globe className="w-4 h-4" /> Français
              </button>
              <button 
                onClick={() => setLanguage('ar')}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left text-sm transition-colors ${language === 'ar' ? 'bg-primary-800 border border-primary-500/30 text-white' : 'bg-transparent border border-primary-800 text-primary-300 hover:bg-primary-800 hover:text-white'}`}
              >
                <Globe className="w-4 h-4" /> العربية
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left text-sm transition-colors ${language === 'en' ? 'bg-primary-800 border border-primary-500/30 text-white' : 'bg-transparent border border-primary-800 text-primary-300 hover:bg-primary-800 hover:text-white'}`}
              >
                <Globe className="w-4 h-4" /> English
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-500 text-sm" dir="ltr">
            © {new Date().getFullYear()} {t("footer.copyright")}
          </p>
          <div className="flex gap-6 text-sm text-primary-500">
            <a href="#" className="hover:text-primary-300 transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-primary-300 transition-colors">{t("footer.legal")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
