import { Dispatch, SetStateAction } from "react";

export type FilteredPackages = {
  name: string;
  category: string;
  description: string;
  difficulty: string;
  ready: boolean;
  route: string;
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

export type HowItWork = {
  icon: string;
  title: string;
  description: string;
};

export type PackagesCovered = {
  name: string;
  technology: string;
  description: string;
  available: boolean;
  route: string;
};

export type OurApproach = {
  id: number;
  title: string;
  description: string;
};