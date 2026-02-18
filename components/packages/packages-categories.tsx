import { CATEGORIES } from "@/lib/constant"
import { Link } from "next-view-transitions"
import { Dispatch, SetStateAction } from "react";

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
    <div className="flex flex-wrap gap-4 mb-12">
      <div className="flex gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-secondary-text text-bg font-semibold"
                  : "bg-bg-card text-text-secondary border border-[#2a2a2a] hover:border-secondary-text hover:text-secondary-teborder-secondary-text"
              }`}
            >
              {cat.label}
            </button>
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
              <div
                key={pkg.name}
                className={`bg-bg-card border border-[#2a2a2a] rounded-2xl p-6 transition-all hover:border-secondary-text hover:-translate-y-1 ${
                  !pkg.ready ? "opacity-50" : ""
                }`}
              >
                {/* Package Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="font-mono text-lg font-medium text-text-primary">
                      {pkg.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono bg-bg-elevated text-text-muted border border-border-light px-2.5 py-1 rounded-full">
                    {pkg.category}
                  </span>
                </div>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {pkg.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[#2a2a2a]">
                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded ${
                      pkg.difficulty === "beginner"
                        ? "bg-[#4ade8022] text-green border border-[#4ade8033]"
                        : "bg-[#e8a23a22] text-text-secondary border border-[#e8a23a33]"
                    }`}
                  >
                    {pkg.difficulty}
                  </span>

                  {pkg.ready ? (
                    <Link
                      href={`/packages/${pkg.name}`}
                      className="text-sm font-semibold text-secondary-text hover:tracking-wide transition-all"
                    >
                      Explore →
                    </Link>
                  ) : (
                    <span className="text-xs font-mono text-text-muted">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
    </div>
  )
}