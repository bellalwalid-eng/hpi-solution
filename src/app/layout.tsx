import type { Metadata } from "next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "HPI SOLUTION - Agence d'Automatisation IA Premium",
  description: "Automatisez votre business avec l'IA. Moins de travail manuel. Plus de ventes. Solutions d'IA 100% automatisées pour PME, e-commerce, et médical en Algérie.",
  keywords: "IA, Automatisation, Algérie, Mostaganem, Agence IA, E-commerce, Chatbot, Assistant virtuel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-primary-900 text-primary-100 overflow-x-hidden">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
