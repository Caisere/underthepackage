import { CATEGORIES } from "@/lib/constant"
import { Link } from "next-view-transitions"
import { Dispatch, SetStateAction } from "react";
import { Button } from "../ui/button";
import { Card } from "../layouts/card";

type FilteredPackages = {
  name: string;
  category: string;
  description: string;
  difficulty: string;
  ready: boolean;
}

type PackagesStatsProps = {
  activeCategory: string;
  setActiveCategory: Dispatch<SetStateAction<string>>,
  filteredPackages: FilteredPackages[];
};

export function PackagesCategories ({
  activeCategory,
  setActiveCategory,
  filteredPackages,
}: PackagesStatsProps) {
  return (
    <div className="flex flex-col gap-6 mb-12">
      <div className="grid grid-cols-2 md:flex mx-auto gap-2">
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

      {filteredPackages.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-text-muted text-lg mb-2">No packages found</p>
          <p className="text-text-secondary text-sm">
            Try a different search or category
          </p>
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
            />
          ))}
        </div>
      )}
    </div>
  );
}