import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import VisitorAnalyticsTracker from "@/components/analytics/VisitorAnalyticsTracker";
import AnalyticsConsent from "@/components/analytics/AnalyticsConsent";
import AnalyticsRoot from "@/components/analytics/AnalyticsRoot";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0066ff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://buildbeyondstudio.com"),

  title: {
    default: "Build Beyond Studio",
    template: "%s | Build Beyond Studio",
  },

  description:
    "White-label development partner for agencies in India and the UK. Custom builds, headless stores and tracking under your brand. NDA first, full IP handover.",

  authors: [{ name: "Build Beyond Studio" }],
  creator: "Build Beyond Studio",
  publisher: "Build Beyond Studio",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: "https://buildbeyondstudio.com",
    title: "Build Beyond Studio — White-Label Dev Partner for Agencies",
    description:
      "White-label development partner for agencies in India and the UK. Custom builds, headless stores and tracking under your brand. NDA first, full IP handover.",
    siteName: "Build Beyond Studio",
    images: [
      {
        url: "https://buildbeyondstudio.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Build Beyond Studio — White-Label Dev Partner for Agencies",
        type: "image/png",
      },
    ],
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    site: "@buildbeyondstudio",
    creator: "@buildbeyondstudio",
    title: "Build Beyond Studio — White-Label Dev Partner for Agencies",
    description:
      "White-label development partner for agencies in India and the UK. Custom builds, headless stores and tracking under your brand. NDA first, full IP handover.",
    images: {
      url: "https://buildbeyondstudio.com/logo.png",
      alt: "Build Beyond Studio Logo",
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

// Single clean JSON-LD — no duplicates
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://buildbeyondstudio.com/#organization",
      name: "Build Beyond Studio",
      alternateName: "BBS",
      url: "https://buildbeyondstudio.com",
      image: "https://buildbeyondstudio.com/og-home.png",
      logo: {
        "@type": "ImageObject",
        url: "https://buildbeyondstudio.com/logo.png",
        width: 512,
        height: 512,
        caption: "Build Beyond Studio Logo",
      },
      description:
        "White-label web development partner for marketing agencies in India and the UK.",
      telephone: "+917697339962",
      email: "admin@buildbeyondstudio.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Khaspara Baniayapar Nawanagar",
        addressLocality: "Ambikapur",
        addressRegion: "Chhattisgarh",
        postalCode: "497001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "23.1175",
        longitude: "83.1961",
      },
      areaServed: ["India", "United Kingdom"],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "11:00",
        closes: "19:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+917697339962",
        contactType: "Sales",
        areaServed: ["IN", "GB"],
        availableLanguage: ["en", "hi"],
      },
      knowsAbout: [
        "White-label web development",
        "Next.js development",
        "MERN stack development",
        "Headless e-commerce",
        "Conversion tracking (GA4, GTM, Meta Pixel)",
        "Website and app maintenance",
      ],
      sameAs: [
        "https://www.linkedin.com/company/buildbeyondstudio/",
        "https://www.goodfirms.co/company/build-beyond-studio",
        "https://clutch.co/profile/build-beyond-studio",
        "https://dev.to/buildbeyondstudio",
        "https://maps.app.goo.gl/YkMpwStctPzsLB7w7",
        "https://github.com/buildbeyondstudio",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://buildbeyondstudio.com/#website",
      name: "Build Beyond Studio",
      url: "https://buildbeyondstudio.com",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://buildbeyondstudio.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        {/* JSON-LD — plain script tag so Google reads it server-side */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <AnalyticsConsent />
        <AnalyticsRoot />
        <Suspense fallback={null}>
          <VisitorAnalyticsTracker />
        </Suspense>
        {children}
        <Analytics />
      </body>
    </html>
  );
}