import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import BusinessSection from "@/components/landing/BusinessSection";
import RevenueCalculator from "@/components/landing/RevenueCalculator";
import FaqSection from "@/components/landing/FaqSection";
import ContactSection from "@/components/landing/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <FeaturesSection />
      <BusinessSection />
      <RevenueCalculator />
      <FaqSection />
      <ContactSection />
    </>
  );
}
