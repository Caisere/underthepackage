import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const howItWorks = [
  {
    icon: "🔍",
    title: "Under the Hood",
    description:
      " We open up each package and show you exactly what's happening — step by step, in plain English. No mystery, no hand-waving.",
  },
  {
    icon: "🧠",
    title: "Real Life Analogies",
    description:
      "Every concept is connected to something you already understand before the code ever appears. Because 'aha moments' shouldn't require a PhD.",
  },
  {
    icon: "👨‍💻",
    title: "Code Walkthroughs",
    description:
      " Clean, annotated examples that trace exactly what's happening line by line. See the package from the inside out.",
  },
];

const packagesCovered = [
  {
    name: "Bcrypt",
    technology: "security",
    available: true,
    route: "/bcrypt",
  },
  {
    name: "dotenv",
    technology: "config",
    available: false,
    route: "",
  },
  {
    name: "axios",
    technology: "http",
    available: false,
    route: "",
  },
  {
    name: "cors",
    technology: "middleware",
    available: false,
    route: "",
  },
  {
    name: "jsonwebtoken",
    technology: "auth",
    available: false,
    route: "",
  },
];


export default function Home() {
  return (
    <div className="space-y-4">
      <section className="w-full border-b border-b-border-light/20 py-12">
        <div className=""></div>
        <div className="flex flex-col gap-4">
          <Badge variant="outline" className="py-1 px-6 inline-flex gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent3 opacity/75" />
              <span className="relative h-2 w-2 bg-accent3 inline-flex rounded-full" />
            </span>
            <p className="text-sm font-light">npm install understanding</p>
          </Badge>
          <h1 className="max-w-[820px] w-full tracking-widest font-extrabold -leading-7 text-6xl flex flex-col">
            <span className="">Every package has a story.</span>
            <span className="text-accent4">Most developers never read it.</span>
          </h1>
          <p className="max-w-[600px] leading-7 mt-4 font-syne text-[16px] tracking-wider">
            You&apos;ve typed{" "}
            <code className="border border-border p-1 rounded-sm">
              npm install
            </code>{" "}
            a hundred times. bcrypt, axios, dotenv, jsonwebtoken — they work,
            and you move on. But the moment something breaks, or someone asks
            you to explain it, you realize you only ever knew the surface.
          </p>
          <p className="mt-2 text-[16px] max-w-[580px] text-text-secondary dark:text-text-primary">
            <strong>underthepackage.dev</strong> is where you go beneath it.
          </p>
          <div className="flex gap-4 mt-6">
            <Link
              href="/bcrypt"
              className="inline-block bg-accent4 text-bg font-bold text-sm px-7 py-3.5 rounded-sm transition-all duration-200 hover:scale-[0.99] active:scale-[0.97] cursor-pointer hover:bg-accent-hover hover:-translate-y-0.5"
            >
              Start with bcrypt →
            </Link>
            <Link
              href="/packages"
              className="inline-block bg-accent text-bg font-bold text-sm px-7 py-3.5 rounded-sm transition-all duration-200 hover:scale-[0.99] active:scale-[0.97] cursor-pointer hover:text-text-primary hover:border-border hover:bg-accent-hover hover:-translate-y-0.5"
            >
              Browse all packages
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-b-border-light/20 py-12">
        <div className="flex flex-col gap-6">
          <p className="text-xl text-accent4 md:text-2xl lg:text-3xl font-bold">
            {"<"}How it Works{"/>"}
          </p>
          <h2>Three layers. One goal: understanding.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {howItWorks.map((el) => (
              <div
                key={el.title}
                className="rounded-sm border border-border rounded-radius-lg p-8 transition-colors duration-200 hover:border-accent hover:-translate-y-[3px]"
              >
                <span className="text-[1.8rem] block mb-4">{el.icon}</span>
                <h1 className="text-[1.1rem] font-bold mb-[10px] tracking-[-0.02em]">
                  {el.title}
                </h1>
                <p className="text-[0.9rem] text-[var(--text-secondary)] leading-[1.7]">
                  {el.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* packages covered */}
      <section className="border-b border-b-border-light/20 py-12">
        <div className="flex flex-col gap-6">
          <p className="text-xl text-accent4 md:text-2xl lg:text-3xl font-bold">
            {"<"}Packages Covered{"/>"}
          </p>
          <h2>Familiar names. Deeper understanding.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {packagesCovered.map((el) => (
              <div
                key={el.name}
                className="bg-card border border-border rounded-lg p-6 flex flex-col gap-[14px] transition-colors duration-200 hover:border-accent hover:-translate-y-[3px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-medium">{el.name}</span>
                  <span className="text-[0.7rem] bg-bg-elevated text-muted border border-border-light px-2 py-[2px] rounded-full dark:text-text">
                    {el.technology}
                  </span>
                </div>
                {el.available ? (
                  <Link
                    href={el.route}
                    className="text-[0.85rem] text-accent4 font-semibold cursor-pointer hover:underline flex items-center gap-2"
                  >
                    <span>Explore</span>
                    <ArrowRight size={14} />
                  </Link>
                ) : (
                  <p className="text-[0.8rem] text-text-muted dark:text-text">
                    Coming Soon...
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="bg-card border border--border-light rounded-lg px-12 py-14 flex flex-col items-start gap-5 relative overflow-hidden">
          <div
            className="flex flex-col gap-4"
            aria-hidden="true"
          >
            <p className="text-[0.85rem] text-accent4">
              ready to finally understand your tools?
            </p>
            <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-[-0.025em] max-w-[480px] leading-[1.2]">
              Start with something you&apos;ve already used.
            </h2>
            <Link href='/bcrypt' className="inline-block bg-accent4 text-bg font-bold text-[0.95rem] px-[26px] py-[13px] rounded transition-all duration-200 hover:scale-[0.98] active:scale-[0.95] cursor-pointer mt-2">
              Open bcrypt →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

