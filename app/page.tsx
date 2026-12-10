import { AboutSection } from "@/components/AboutSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { BookingSection } from "@/components/BookingSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { QuoteSelectionProvider } from "@/components/QuoteSelectionContext";
import { RecentWorkSection } from "@/components/RecentWorkSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TrustedTestimonialsSection } from "@/components/TrustedTestimonialsSection";
import { VehiclesSection } from "@/components/VehiclesSection";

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
            <VehiclesSection />
            <ProcessSection />
            <BeforeAfterSection />
            <RecentWorkSection />
            <ComparisonSection />
            <ReviewsSection />
            <FaqSection />
            <BookingSection />
          </main>
          <FinalCtaFooter />
        </div>
      </QuoteSelectionProvider>
    </SmoothScrollProvider>
  );
}
