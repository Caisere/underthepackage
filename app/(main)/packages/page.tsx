"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

const PACKAGES = [
  {
    name: "bcrypt",
    category: "security",
    description: "Hash passwords securely with salt rounds",
    difficulty: "beginner",
    ready: true,
  },
  {
    name: "jsonwebtoken",
    category: "security",
    description: "Sign and verify JSON Web Tokens for auth",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "axios",
    category: "http",
    description: "Promise-based HTTP client for browser and Node",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "dotenv",
    category: "config",
    description: "Load environment variables from .env files",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "cors",
    category: "middleware",
    description: "Enable Cross-Origin Resource Sharing in Express",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "mongoose",
    category: "database",
    description: "MongoDB object modeling for Node.js",
    difficulty: "intermediate",
    ready: false,
  },
  {
    name: "helmet",
    category: "middleware",
    description: "Secure Express apps with HTTP headers",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "multer",
    category: "files",
    description: "Handle multipart/form-data file uploads",
    difficulty: "intermediate",
    ready: false,
  },
  {
    name: "express-validator",
    category: "middleware",
    description: "Validate and sanitize request data",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "node-fetch",
    category: "http",
    description: "Fetch API for Node.js",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "passport",
    category: "security",
    description: "Authentication middleware with 500+ strategies",
    difficulty: "intermediate",
    ready: false,
  },
  {
    name: "winston",
    category: "logging",
    description: "Versatile logging library for Node.js",
    difficulty: "intermediate",
    ready: false,
  },
];

const CATEGORIES = [
  { id: "all", label: "All Packages" },
  { id: "security", label: "Security" },
  { id: "http", label: "HTTP" },
  { id: "database", label: "Database" },
  { id: "middleware", label: "Middleware" },
  { id: "config", label: "Config" },
  { id: "files", label: "Files" },
  { id: "logging", label: "Logging" },
];

export default function PackagesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [showReadyOnly, setShowReadyOnly] = useState(false);

  const filteredPackages = useMemo(() => {
    return PACKAGES.filter((pkg) => {
      const matchesSearch =
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === "all" || pkg.category === activeCategory;
      const matchesReady = !showReadyOnly || pkg.ready;

      return matchesSearch && matchesCategory && matchesReady;
    });
  }, [searchQuery, activeCategory, showReadyOnly]);

  const readyCount = PACKAGES.filter((p) => p.ready).length;
  const comingSoonCount = PACKAGES.length - readyCount;

  return (
    <div className="min-h-screen py-16 pb-24">
      <div className="container mx-auto px-6 max-w-[1100px]">
        {/* ── HERO ── */}
        <div className="mb-16">
          <p className="font-mono text-xs text-secondary-text mb-4 tracking-wide">
            package explorer
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
            Every package, <span className="text-[#e8a23a]">explained.</span>
          </h1>
          <p className="text-secondary-text text-lg max-w-[580px] leading-relaxed mb-8">
            Search, explore, and finally understand the npm packages you use
            every day. Visual breakdowns, real analogies, code walkthroughs.
          </p>

          {/* Search Bar */}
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
            <input
              type="text"
              placeholder="Search packages... (bcrypt, axios, dotenv)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bg-card border border-border-light rounded-xl pl-12 pr-4 py-3.5 text-text-primary placeholder:text-muted focus:outline-none focus:border-secondary-text transition-colors font-mono text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-secondary-text transition-colors"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* ── STATS BAR ── */}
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

        {/* ── CATEGORY FILTERS ── */}
        <div className="flex flex-wrap gap-2 mb-12">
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

        {/* ── PACKAGE GRID ── */}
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

        {/* ── CTA BANNER ── */}
        <div className="mt-20 bg-bg-card border border-border-light rounded-2xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-text opacity-5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <p className="font-mono text-xs text-secondary-text mb-4">
              ready to start learning?
            </p>
            <h2 className="text-3xl font-bold mb-6 max-w-[480px]">
              Pick a package you&apos;ve used but never understood.
            </h2>
            <Link
              href="/packages/bcrypt"
              className="inline-block bg-secondary-text text-bg font-bold text-sm px-7 py-3.5 rounded-lg hover:bg-accent-hover hover:-translate-y-0.5 transition-all"
            >
              Start with bcrypt →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
