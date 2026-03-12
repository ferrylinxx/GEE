import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "GEE – Gabinet d'Estudis Econòmics | Consultoría Económica y Estratégica",
  description:
    "Más de 25 años ofreciendo análisis económicos rigurosos, informes sectoriales y consultoría estratégica para empresas e instituciones que buscan crecer con certeza.",
  keywords: "consultoría económica, análisis de mercados, informes sectoriales, economía, Barcelona",
  openGraph: {
    title: "GEE – Gabinet d'Estudis Econòmics",
    description: "Consultoría económica y estratégica de referencia desde 1998.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
