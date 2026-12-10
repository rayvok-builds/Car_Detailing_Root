import { AboutSection } from "@/components/AboutSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { BookingSection } from "@/components/BookingSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { Hero } from "@/components/Hero";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Navbar } from "@/components/Navbar";
import { ProblemCostSection } from "@/components/ProblemCostSection";
import { ProcessSection } from "@/components/ProcessSection";
import { QuoteSelectionProvider } from "@/components/QuoteSelectionContext";
import { RecentWorkSection } from "@/components/RecentWorkSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TrustedTestimonialsSection } from "@/components/TrustedTestimonialsSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <QuoteSelectionProvider>
        <div className="relative min-h-screen bg-[#010101] text-white">
          <Navbar />
          <main>
            <Hero />
            <TrustedTestimonialsSection />
            <AboutSection />
            <ServicesSection />
            <ProcessSection />
            <ProblemCostSection />
            <BeforeAfterSection />
            <RecentWorkSection />
            <ComparisonSection />
            <FaqSection />
            <BookingSection />
          </main>
          <FinalCtaFooter />
          <MobileStickyBar />
        </div>
      </QuoteSelectionProvider>
    </SmoothScrollProvider>
  );
}
