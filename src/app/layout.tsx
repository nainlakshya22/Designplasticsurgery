import type { Metadata } from "next";
import "./globals.css";
import { PublicChrome } from "@/components/layout/PublicChrome";
import { CLINIC_INFO } from "@/data/verification";

export const metadata: Metadata = {
  title: {
    default: "Design Plastic Surgery | Miami, FL — Dr. Fernando J. Lora, MD",
    template: "%s | Design Plastic Surgery Miami",
  },
  description:
    "Design Plastic Surgery in Miami, FL (5733 NW 7th St). Explore aesthetic and reconstructive procedures with Dr. Fernando J. Lora, MD (FL License #ME45837).",
  keywords: [
    "Design Plastic Surgery",
    "Miami Plastic Surgery",
    "Dr. Fernando J. Lora",
    "Brazilian Butt Lift Miami",
    "Tummy Tuck Miami",
    "Mommy Makeover Miami",
    "Breast Augmentation Miami",
  ],
  openGraph: {
    title: "Design Plastic Surgery — The Art of Refined Beauty",
    description:
      "Advanced Aesthetic Care. Thoughtful Precision. Personalized Results. 5733 NW 7th St, Miami, FL 33126.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data strictly limited to independently verified facts
  const verifiedJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC_INFO.businessName,
    url: CLINIC_INFO.officialWebsite,
    email: CLINIC_INFO.email,
    telephone: "+1-305-593-0056",
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.address.street,
      addressLocality: CLINIC_INFO.address.city,
      addressRegion: CLINIC_INFO.address.state,
      postalCode: CLINIC_INFO.address.zip,
      addressCountry: "US",
    },
    medicalSpecialty: "PlasticSurgery",
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/brand/dps-favicon.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#05070b] text-[#f4f6f9] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#9ad1e6] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#05070b]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(verifiedJsonLd) }}
        />
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
