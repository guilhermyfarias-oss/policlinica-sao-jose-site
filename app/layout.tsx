import type { Metadata, Viewport } from "next";
import "./globals.css";
import ConsentManager from "../components/ConsentManager";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.seudominio.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Policlínica em Bayeux PB | Consultas e Exames – São José",
    template: "%s | Policlínica São José"
  },
  description: "Consultas médicas em diferentes especialidades e exames laboratoriais em Bayeux, Paraíba. Conheça a Policlínica São José e fale com nossa equipe pelo WhatsApp.",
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
    images: [{ url: "/images/fachada-policlinica.png", width: 1086, height: 1448, alt: "Fachada da Policlínica São José em Bayeux" }]
  },
  twitter: { card: "summary_large_image", title: "Policlínica São José", description: "Consultas e exames em Bayeux, Paraíba." },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#079b8e"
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
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "06:00", "closes": "17:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "06:00", "closes": "12:00" }
    ],
    sameAs: ["https://www.instagram.com/policlinicasaojosepb/"]
  };

  return (
    <html lang="pt-BR">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        {children}
        <ConsentManager />
      </body>
    </html>
  );
}
