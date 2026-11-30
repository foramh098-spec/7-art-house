import type { Metadata, Viewport } from "next";
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { BRAND, FAQS } from "@/data/siteData";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#FDF4EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "7 Art House | DIY Plaster Painting Kits & Birthday Return Gifts",
    template: "%s | 7 Art House",
  },
  description:
    "Shop handcrafted DIY plaster painting kits, custom 3D name canvas boards, and memorable birthday return gifts from 7 Art House (@7art.house). Call +91 8200 3699 44.",
  applicationName: "7 Art House",
  authors: [{ name: "7 Art House" }],
  creator: "7 Art House",
  publisher: "7 Art House",
  category: "Arts & Crafts",
  keywords: [
    "7 Art House",
    "7art.house",
    "DIY plaster painting kit",
    "DIY craft kit",
    "birthday return gifts",
    "personalised return gifts for kids",
    "custom 3D name canvas kit",
    "plaster figurines painting kit",
    "kids art and craft party kit",
    "screen-free creative activity",
    "Create Style Inspire",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "7 Art House — Create. Style. Inspire. | DIY Painting Kits & Return Gifts",
    description:
      "Handcrafted plaster figurines, custom 3D name canvas kits, and creative birthday return gifts. Follow @7art.house or WhatsApp +91 8200 3699 44.",
    siteName: "7 Art House",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/painting-sea-creatures.jpg",
        width: 448,
        height: 544,
        alt: "Child painting colourful plaster sea creature figurines with 7 Art House DIY kit",
      },
      {
        url: "/images/custom-name-kit.jpg",
        width: 1023,
        height: 927,
        alt: "7 Art House custom 3D name canvas painting kit with figurines and paint pots",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "7 Art House | DIY Plaster Painting Kits & Birthday Return Gifts",
    description:
      "Custom 3D name boards, sea animals, dinosaurs, vehicles & creative birthday return gifts by 7 Art House (@7art.house).",
    images: ["/images/painting-sea-creatures.jpg"],
  },
  formatDetection: {
    telephone: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      name: BRAND.name,
      slogan: BRAND.tagline,
      description:
        "Handcrafted DIY plaster painting kits, personalised 3D name canvas boards, and birthday return gifts.",
      telephone: "+91-8200-3699-44",
      sameAs: [BRAND.instagramUrl],
      image: [
        "/images/painting-sea-creatures.jpg",
        "/images/custom-name-kit.jpg",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-cream text-ink font-sans antialiased selection:bg-pastel-pink selection:text-ink overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
