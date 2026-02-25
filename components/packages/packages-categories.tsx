import { CATEGORIES } from "@/lib/constant";
import { Button } from "../ui/button";
import { Card } from "../layouts/card";
import type { PackagesCategoriesProps } from "@/app/types";
import { PackageRequestForm } from "./package-request-form";
import { EmptyDemo } from "../layouts/empty";

export function PackagesCategories({
  activeCategory,
  setActiveCategory,
  filteredPackages,
}: PackagesCategoriesProps) {
  return (
    <div className="flex flex-col gap-6 mb-12">
      <div className="flex flex-col gap-4 md:flex-row items-center justify-between w-full">
        <div className="grid grid-cols-2 md:flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-bg-card ${
                activeCategory === cat.id
                  ? "bg-secondary-text text-text font-semibold"
                  : "bg-bg-card text-text-secondary border hover:border-secondary-text hover:text-text border-secondary-text"
              }`}
            >
              {cat.label}
            </Button>
          ))}
        </div>
        <div>
          <PackageRequestForm />
        </div>
      </div>

      {filteredPackages.length === 0 ? (
        <div className="text-center flex flex-col gap-4">
          <EmptyDemo />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPackages.map((pkg) => (
            <Card
              key={pkg.name}
              name={pkg.name}
              ready={pkg.ready}
              category={pkg.category}
              description={pkg.description}
              difficulty={pkg.difficulty}
              route={pkg.route}
            />
          ))}
        </div>
      )}
    </div>
  );
}
