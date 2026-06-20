import type { Metadata } from "next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "HPI SOLUTION - Agence d'Automatisation IA Premium",
  description: "Nos agents IA répondent à vos prospects, qualifient les demandes et assurent le suivi automatiquement, 24h/24 en Algérie. Moins de travail manuel, plus de ventes.",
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
