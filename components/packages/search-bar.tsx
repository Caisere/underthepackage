"use client";

import { PACKAGES } from "@/lib/constant";
import { useEffect, useRef, useState } from "react";
import { PackagesStats } from "./packages-stats";
import { PackagesCategories } from "./packages-categories";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { Input } from "../ui/input";

export function SearchBar() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showReadyOnly, setShowReadyOnly] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const filteredPackages = PACKAGES.filter((pkg) => {
    const matchesSearch =
      pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "all" || pkg.category === activeCategory;

    const matchesReady = !showReadyOnly || pkg.ready;

    return matchesSearch && matchesCategory && matchesReady;
  });

  const readyCount = PACKAGES.filter((p) => p.ready).length;
  const comingSoonCount = PACKAGES.length - readyCount;

  return (
    <section className="flex flex-col gap-5">
      <div className="relative max-w-[500px]">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <Input
          type="text"
          placeholder="Search packages... (bcrypt, axios, dotenv)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          ref={inputRef}
          className="w-full bg-transparent border border-border-light rounded-sm pl-12 pr-4 py-4 text-text-muted placeholder:text-text-muted focus:outline-none focus:border-secondary-text transition-colors font-mono text-sm"
        />
        {searchQuery && (
          <Button
            onClick={() => setSearchQuery("")}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-muted hover:text-secondary-text transition-colors duration-300 cursor-pointer"
          >
            <X />
          </Button>
        )}
      </div>
      <PackagesStats
        readyCount={readyCount}
        comingSoonCount={comingSoonCount}
        setShowReadyOnly={setShowReadyOnly}
        showReadyOnly={showReadyOnly}
        filteredPackages={filteredPackages}
      />
      <PackagesCategories
        setActiveCategory={setActiveCategory}
        activeCategory={activeCategory}
        filteredPackages={filteredPackages}
      />
    </section>
  );
}
