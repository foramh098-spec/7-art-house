import { BulkOrdersSection } from "@/components/BulkOrdersSection";
import { DiscoverSection } from "@/components/DiscoverSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { InsideKitSection } from "@/components/InsideKitSection";
import { Navbar } from "@/components/Navbar";
import { OccasionsSection } from "@/components/OccasionsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DiscoverSection />
        <InsideKitSection />
        <OccasionsSection />
        <HowItWorksSection />
        <GallerySection />
        <WhyChooseSection />
        <FaqSection />
        <BulkOrdersSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
