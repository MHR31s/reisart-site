export default function JsonLd() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Reisart Agência de Marketing Digital",
    url: "https://www.reisartmkd.com.br",
    inLanguage: "pt-BR",
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Reisart Agência de Marketing Digital",
    slogan: "Transformamos ideias em resultados reais.",
    description:
      "Agência de marketing digital em Piracicaba/SP especializada em gerar clientes para negócios locais: tráfego pago, gestão de redes sociais, criação de sites, otimização do Perfil da Empresa no Google, automações de atendimento no WhatsApp e identidade visual.",
    url: "https://www.reisartmkd.com.br",
    telephone: "+55 19 99139-2850",
    email: "reisart.logo@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Martim Afonso de Souza, 33 - Castelinho",
      addressLocality: "Piracicaba",
      addressRegion: "SP",
      postalCode: "13403-045",
      addressCountry: "BR",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    openingHours: "Mo-Fr 08:00-18:00",
    sameAs: [
      "https://www.instagram.com/reisartmkd/",
      "https://www.facebook.com/reisart.ads",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema),
        }}
      />
    </>
  );
}
