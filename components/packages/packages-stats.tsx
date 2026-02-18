import { Dispatch, SetStateAction } from "react";

type FilteredPackages = {
  name: string;
  category: string;
  description: string;
  difficulty: string;
  ready: boolean;
};

type PackagesStatsProps = {
  readyCount: number;
  comingSoonCount: number;
  showReadyOnly: boolean;
  setShowReadyOnly: Dispatch<SetStateAction<boolean>>;
  filteredPackages: FilteredPackages[];
};

export function PackagesStats({
  readyCount,
  comingSoonCount,
  filteredPackages,
  showReadyOnly,
  setShowReadyOnly,
}: PackagesStatsProps) {
  return (
    <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#2a2a2a]">
      <div className="flex items-center gap-6 text-sm">
        <span className="text-text-secondary">
          <strong className="text-secondary-text font-semibold">
            {readyCount}
          </strong>{" "}
          ready
        </span>
        <span className="text-text-muted">·</span>
        <span className="text-text-secondary">
          <strong className="text-text-muted font-semibold">
            {comingSoonCount}
          </strong>{" "}
          coming soon
        </span>
        <span className="text-text-muted">·</span>
        <span className="text-text-secondary">
          <strong className="text-text-primary font-semibold">
            {filteredPackages.length}
          </strong>{" "}
          showing
        </span>
      </div>

      <button
        onClick={() => setShowReadyOnly(!showReadyOnly)}
        className={`text-sm px-4 py-2 rounded-lg border transition-all ${
          showReadyOnly
            ? "bg-secondary-text text-bg border-secondary-texbg-secondary-text font-semibold"
            : "bg-transparent text-text-secondary border-border-light hover:border-secondary-texbg-secondary-text hover:text-secondary-texbg-secondary-text"
        }`}
      >
        {showReadyOnly ? "✓ Ready only" : "Show all"}
      </button>
    </div>
  );
}
