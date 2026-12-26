import type { Metadata, Viewport } from "next";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";
import { faq } from "../data/faq";
import ConsentManager from "../components/ConsentManager";

const siteUrl = "https://policlinicasaojose.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Policlínica em Bayeux PB | Consultas e Exames – São José",
    template: "%s | Policlínica São José"
  },
  description: "Consultas médicas, exames laboratoriais, toxicológico, citológico e sexagem fetal em Bayeux/PB. Atendimento humanizado e exames a partir das 6h.",
  alternates: { canonical: "./" },
  applicationName: "Policlínica São José",
  keywords: [
    "Policlínica em Bayeux", "consultas médicas em Bayeux", "exames laboratoriais em Bayeux",
    "clínica médica Bayeux PB", "Pediatria Bayeux", "Ginecologia Bayeux",
    "Ortopedia Bayeux", "Psicologia Bayeux", "Psiquiatria Bayeux"
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Policlínica São José",
    title: "Policlínica São José | Saúde que acolhe. Cuidado que transforma.",
    description: "Consultas e exames em Bayeux, Paraíba. Entre em contato com nossa equipe.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Fachada da Policlínica São José em Bayeux" }]
  },
  twitter: { card: "summary_large_image", images: ["/images/og.jpg"], title: "Policlínica São José", description: "Consultas e exames em Bayeux, Paraíba." },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b4f5b"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Policlínica São José",
    description: "Policlínica com consultas médicas em diferentes especialidades e exames laboratoriais em Bayeux, Paraíba.",
    image: `${siteUrl}/images/fachada-policlinica.png`,
    url: siteUrl,
    telephone: "+55-83-2181-0721",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida Liberdade, 2157 - Sesi",
      addressLocality: "Bayeux",
      addressRegion: "PB",
      postalCode: "58111-400",
      addressCountry: "BR"
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "06:00", "closes": "17:00" }
    ],
    logo: `${siteUrl}/images/logomarca-oficial.png`,
    availableService: ["Consultas médicas", "Exames laboratoriais", "Exame toxicológico", "Exame citológico", "Sexagem fetal", "Coleta domiciliar", "Biópsias"].map(name => ({ "@type": "MedicalProcedure", name })),
    sameAs: ["https://www.instagram.com/policlinicasaojosepb/"]
  };

  const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

  return (
    <html lang="pt-BR">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
        {children}
        <ConsentManager />
      </body>
    </html>
  );
}
