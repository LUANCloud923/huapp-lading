import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HUapp — Ecossistema Inteligente de Serviços Automotivos",
  description:
    "HUapp conecta clientes e prestadores com IA de ranking, score de performance e dados em tempo real. O futuro dos serviços automotivos é inteligente.",
  keywords: ["serviços automotivos", "agendamento", "lavagem", "detailing", "SaaS", "marketplace"],
  openGraph: {
    title: "HUapp — O ecossistema automotivo inteligente",
    description: "Não é só marketplace. É IA + Score + Dados em tempo real.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.variable} bg-background font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
