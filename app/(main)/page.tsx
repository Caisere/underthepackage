import { AvailablePackages } from "@/components/homepage/available-packages";
import { GetttingStarted } from "@/components/homepage/getting-started";
import { HeroSection } from "@/components/homepage/hero-section";
import { HowItWorks } from "@/components/homepage/how-it-work";



export default function Home() {
  return (
    <div className="space-y-4">
      <HeroSection />
      <HowItWorks />
      <AvailablePackages />
      <GetttingStarted />
    </div>
  );
}

