import { CTABanner } from "@/components/layouts/cta-banner";
import { PackagesHero } from "@/components/packages/packages-hero";
import { SearchBar } from "@/components/packages/search-bar";
import {Metadata} from "next";

export const metadata:Metadata = {
  title: "UnderThePackage || Package",
  description: "This page list all available packages, incoming packages and ability to request for unavailable packages",
};


export default function PackagesPage() {
  return (
    <div className="min-h-screen py-10 md:py-12">
      <div className="container mx-auto px-6 max-w-[7xl]">
        <PackagesHero />
        <SearchBar />
        <CTABanner
          title="ready to start learning? "
          description="Pick a package you've used but never understood. "
        />
      </div>
    </div>
  );
}
