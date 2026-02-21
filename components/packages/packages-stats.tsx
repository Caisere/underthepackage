import type { PackagesStatsProps } from "@/app/types";
import { Button } from "../ui/button";


export function PackagesStats({
  readyCount,
  comingSoonCount,
  filteredPackages,
  showReadyOnly,
  setShowReadyOnly,
}: PackagesStatsProps) {
  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-0 items-center justify-between mt-2 mb-8 pb-6 border-b border-[#2a2a2a]">
      <div className="flex items-center gap-1 md:gap-2 text-sm md:text-lg">
        <p className="flex gap-2 items-center text-text-secondary">
          <strong className="text-secondary-text font-semibold">
            {readyCount}
          </strong>{" "}
          <span>ready</span>
        </p>
        <span className="text-text-muted">·</span>
        <p className="flex gap-2 items-center text-text-secondary">
          <strong className="text-accent2 dark:text-text-muted font-semibold">
            {comingSoonCount}
          </strong>{" "}
          <span>coming soon</span>
        </p>
        <span className="text-text-muted">·</span>
        <p className="flex gap-2 items-center text-text-secondary">
          <strong className="text-accent-hover dark:text-text-primary font-semibold">
            {filteredPackages.length}
          </strong>{" "}
          <span>showing</span>
        </p>
      </div>

      <Button
        onClick={() => setShowReadyOnly(!showReadyOnly)}
        className={`text-sm px-4 py-2 rounded-lg border transition-all duration-300 font-bold cursor-pointer hover:bg-accent-hover hover:text-text ${
          showReadyOnly
            ? "bg-secondary-text text-bg border-secondary-texbg-secondary-text font-semibold"
            : "bg-transparent text-text-secondary border-border-light hover:border-secondary-text hover:text-secondary-texbg-secondary-text"
        }`}
      >
        {showReadyOnly ? "✓ Ready only" : "Show all"}
      </Button>
    </div>
  );
}
