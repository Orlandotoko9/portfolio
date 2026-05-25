import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orlando Toko — IT · Data · Cloud · IA",
  description:
    "Orlando Toko — Étudiant Master Systèmes d'Information & Cloud. Alternance IT / Data / Cloud / IA Générative disponible Septembre 2026.",
  keywords: [
    "Orlando Toko",
    "alternance",
    "IT",
    "Cloud",
    "Azure",
    "Data Analyst",
    "Power BI",
    "IA Générative",
    "EPSI",
    "Chef de Projet",
  ],
  authors: [{ name: "Orlando Toko" }],
  openGraph: {
    title: "Orlando Toko — Portfolio Alternance IT 2026",
    description:
      "Chef de Projet IT junior · Data · Cloud Azure · IA Générative · Disponible Septembre 2026",
    type: "website",
    locale: "fr_FR",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230a0e1a'/%3E%3Ctext x='50' y='66' text-anchor='middle' font-family='Georgia,serif' font-weight='700' font-size='52' fill='%2300d9ff'%3EO%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrains.variable}`}
    >
      <body>
        <div className="ambient" aria-hidden="true">
          <div className="ambient__mesh" />
          <div className="ambient__grain" />
          <div className="ambient__grid" />
        </div>
        {children}
      </body>
    </html>
  );
}
