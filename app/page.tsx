import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutMaycon from "@/components/AboutMaycon";
import Ticker from "@/components/Ticker";
import LogoStrip from "@/components/LogoStrip";
import ProblemaSolucao from "@/components/ProblemaSolucao";
import ObjetivosServicos from "@/components/ObjetivosServicos";
import EncontradoIA from "@/components/EncontradoIA";
import Planos from "@/components/Planos";
import ProvaSocialResultados from "@/components/ProvaSocialResultados";
import FaixaNumeros from "@/components/FaixaNumeros";
import Metodo from "@/components/Metodo";
import FAQ, { faqJsonLd } from "@/components/FAQ";
import Diagnostico from "@/components/Diagnostico";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BarraContato from "@/components/BarraContato";

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Reisart Agência de Marketing Digital",
  url: "https://www.reisartmkd.com.br",
  logo: "https://www.reisartmkd.com.br/logo.png",
  image: "https://www.reisartmkd.com.br/og-image.jpg",
  description:
    "A Reisart ajuda empresas locais a gerar mais visibilidade, autoridade e oportunidades comerciais através de marketing digital, tráfego pago, sites, Google Meu Negócio e automações.",
  telephone: "+55 19 99139-2850",
  founder: {
    "@type": "Person",
    name: "Maycon Reis",
  },
  areaServed: [
    "Piracicaba",
    "Rio das Pedras",
    "São Pedro",
    "Charqueada",
    "Limeira",
    "Americana",
    "Santa Bárbara d'Oeste",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Piracicaba",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [
    "https://www.instagram.com/reisartmkd/",
    "https://www.facebook.com/reisart.ads",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55 19 99139-2850",
    contactType: "customer service",
    areaServed: "BR",
    availableLanguage: "pt-BR",
  },
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Meta Ads para empresas locais",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Google Ads para empresas locais",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Google Meu Negócio",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Criação de sites profissionais",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Automações para WhatsApp",
      },
    },
  ],
};

const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Reisart Marketing Digital — do invisível ao inevitável",
  description:
    "Vídeo de apresentação da Reisart, agência de marketing digital em Piracicaba: estratégia, performance e crescimento para negócios locais.",
  thumbnailUrl: [
    "https://www.reisartmkd.com.br/video/reisart-apresentacao-16x9.jpg",
    "https://www.reisartmkd.com.br/video/reisart-apresentacao-9x16.jpg",
  ],
  uploadDate: "2026-10-23T00:00:00-03:00",
  duration: "PT21S",
  contentUrl: "https://www.reisartmkd.com.br/video/reisart-apresentacao-16x9.mp4",
  inLanguage: "pt-BR",
  publisher: {
    "@type": "Organization",
    name: "Reisart Agência de Marketing Digital",
    logo: {
      "@type": "ImageObject",
      url: "https://www.reisartmkd.com.br/logo.png",
    },
  },
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([businessJsonLd, videoJsonLd, faqJsonLd]),
        }}
      />

      <Header />

      <main className="overflow-x-hidden bg-[#05070D]">
        <Hero />

        <Ticker />

        <ProblemaSolucao />

        <ProvaSocialResultados />

        <LogoStrip />

        <ObjetivosServicos />

        <EncontradoIA />

        <AboutMaycon />

        <FaixaNumeros />

        <Metodo />

        <Planos />

        <FAQ />

        <Diagnostico />
      </main>

      <Footer />

      <WhatsAppButton />

      <BarraContato />

      {/* Espaço para a barra de contato fixa no mobile não cobrir o rodapé */}
      <div aria-hidden="true" className="h-16 bg-[#05070D] md:hidden" />
    </>
  );
}
