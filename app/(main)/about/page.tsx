import { AboutHeroSection } from "@/components/about/about-hero-section";
import { ForWho } from "@/components/about/for-who";
import { OurApproach } from "@/components/about/our-approach";
import { OurMission } from "@/components/about/our-mission";
import { ourApproach } from "@/lib/constant";

function Page() {
  return (
    <main className="flex flex-col gap-8">
      <AboutHeroSection />
      <OurMission />
      <OurApproach />
      <ForWho/>
    </main>
  );
}

export default Page;
