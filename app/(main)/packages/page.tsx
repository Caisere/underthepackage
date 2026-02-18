import { CTABanner } from "@/components/layouts/cta-banner";
import { PackagesHero } from "@/components/packages/packages-hero";
import { SearchBar } from "@/components/packages/search-bar";



export default function PackagesPage() {
  return (
    <div className="min-h-screen py-16 pb-24">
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
