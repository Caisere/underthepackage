import { Dispatch, SetStateAction } from "react";

export type FilteredPackages = {
  name: string;
  category: string;
  description: string;
  difficulty: string;
  ready: boolean;
};

export type PackagesCategoriesProps = {
  activeCategory: string;
  setActiveCategory: Dispatch<SetStateAction<string>>;
  filteredPackages: FilteredPackages[];
};

export type PackagesStatsProps = {
  readyCount: number;
  comingSoonCount: number;
  showReadyOnly: boolean;
  setShowReadyOnly: Dispatch<SetStateAction<boolean>>;
  filteredPackages: FilteredPackages[];
};