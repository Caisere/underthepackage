import { AvailablePackages } from "@/components/homepage/available-packages";
import { HeroSection } from "@/components/homepage/hero-section";
import { HowItWorks } from "@/components/homepage/how-it-work";
import { CTABanner } from "@/components/layouts/cta-banner";



export default function Home() {
  return (
    <div className="space-y-4">
      <HeroSection />
      <HowItWorks />
      <AvailablePackages />
      <CTABanner
        title="ready to finally understand your tools?"
        description="Start with something you've already used."
        optionalStyle='mb-16'
      />
    </div>
  );
}

