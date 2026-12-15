import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhySection } from "@/components/WhySection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ApproachSection } from "@/components/ApproachSection";
import { CorporateSection } from "@/components/CorporateSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BrochureSection } from "@/components/BrochureSection";
import { EnquiryWizard } from "@/components/EnquiryWizard";
import { ContactSection } from "@/components/ContactSection";
import { Footer, FloatingActions } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site-config";

const verifiedBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "EventPlanner",
  name: SITE_CONFIG.brand.fullName,
  description:
    "Event planning and management partner in Kannankurichi, Salem, Tamil Nadu.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kannankurichi, Salem",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Salem",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(verifiedBusinessSchema),
        }}
      />

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhySection />
        <PortfolioSection />
        <ApproachSection />
        <CorporateSection />
        <TestimonialsSection />
        <BrochureSection />
        <EnquiryWizard />
        <ContactSection />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
