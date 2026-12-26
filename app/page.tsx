import type { Metadata } from "next";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Workflow from "@/components/Workflow";
import Services from "@/components/services";
import HowItWorks from "@/components/how-it-works";
import RevenueMath from "@/components/revenue-math";
import Testimonials from "@/components/testimonials";
import WhyUs from "@/components/why-us";
import FounderNote from "@/components/founder-note";
import FAQ from "@/components/faq";
import { buildMetadata } from "@/lib/metadata";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FloatingQuickLinks from "@/components/FloatingQuickLinks";
import VideoPopup from "@/components/VideoPopup";
import { HOMEPAGE_FAQS } from "@/lib/homepage-faqs";

export const metadata: Metadata = buildMetadata('/', {
  title: {
    absolute: "Build Beyond Studio — White-Label Dev Partner for Agencies",
  },
  description:
    "White-label development partner for agencies in India and the UK. Custom builds, headless stores and tracking under your brand. NDA first, full IP handover.",
  openGraph: {
    title: "Build Beyond Studio — White-Label Dev Partner for Agencies",
    description:
      "White-label development partner for agencies in India and the UK. Custom builds, headless stores and tracking under your brand. NDA first, full IP handover.",
    type: "website",
    siteName: "Build Beyond Studio",
    images: [
      {
        url: "https://buildbeyondstudio.com/og-home.png",
        width: 1200,
        height: 630,
        alt: "Build Beyond Studio — White-Label Dev Partner for Agencies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Build Beyond Studio — White-Label Dev Partner for Agencies",
    description:
      "White-label development partner for agencies in India and the UK. Custom builds, headless stores and tracking under your brand. NDA first, full IP handover.",
    images: ["https://buildbeyondstudio.com/og-home.png"],
  },
});

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://buildbeyondstudio.com/#website",
  "name": "Build Beyond Studio",
  "url": "https://buildbeyondstudio.com/",
  "publisher": {
    "@id": "https://buildbeyondstudio.com/#organization",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": HOMEPAGE_FAQS.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F2EC] text-black">
      {/* Structured Data: WebSite and FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <FloatingWhatsApp />
      <FloatingQuickLinks />
      <VideoPopup />
      <Header />
      <Hero />
      <Testimonials />
      <Workflow />
      <Services />
      <HowItWorks />
      <RevenueMath />
      <WhyUs />
      <FounderNote />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
