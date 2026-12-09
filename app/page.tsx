import { ActionCtaBand } from "@/components/ActionCtaBand";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { Hero } from "@/components/Hero";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Navbar } from "@/components/Navbar";
import { ProblemSection } from "@/components/ProblemSection";
import { ProcessSection } from "@/components/ProcessSection";
import { QuoteSelectionProvider } from "@/components/QuoteSelectionContext";
import { ReviewsAndAreasSection } from "@/components/ReviewsAndAreasSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SolutionSection } from "@/components/SolutionSection";
import { TopProofsSection } from "@/components/TopProofsSection";

export default function HomePage() {
  return (
    <QuoteSelectionProvider>
      <div className="min-h-screen bg-white text-[#0F172A]">
        <Navbar />
        <main>
          <Hero />
          <TopProofsSection />
          <ProblemSection />
          <SolutionSection />
          <ServicesSection />
          <ProcessSection />
          <ReviewsAndAreasSection />
          <FaqSection />
          <ActionCtaBand />
        </main>
        <FinalCtaFooter />
        <MobileStickyBar />
      </div>
    </QuoteSelectionProvider>
  );
}
