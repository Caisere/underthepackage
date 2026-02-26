import { AboutHeroSection } from "@/components/about/about-hero-section";
import { ForWho } from "@/components/about/for-who";
import { OurApproach } from "@/components/about/our-approach";
import { OurMission } from "@/components/about/our-mission";
import {Metadata} from "next";


export const metadata: Metadata = {
  title: "UnderThePackage || About",
  description:
    "About page of UnderThePackage website. Talked about our mission, vision and every necessary things you need to know about the website.",
};


function Page() {
  return (
    <main className="flex flex-col gap-4 md:gap-8">
      <AboutHeroSection />
      <OurMission />
      <OurApproach />
      <ForWho/>
    </main>
  );
}

export default Page;
