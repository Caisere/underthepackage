import { Badge } from "@/components/ui/badge";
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
      "Every concept is connected to something you already understand before the code ever appears. Because aha moments shouldn't require a PhD.",
  },
  {
    icon: "👨‍💻",
    title: "Code Walkthroughs",
    description:
      " Clean, annotated examples that trace exactly what's happening line by line. See the package from the inside out.",
  },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="w-full mt-6">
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

      <section className="">
        <div className="flex flex-col gap-4">
          <p className="section-label">how it works</p>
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
      <section>
        <div className="container">
          <div className="banner-inner">
            <p className="banner-mono">
              ready to finally understand your tools?
            </p>
            <h2 className="">Start with something you&apos;ve already used.</h2>
            <a className="btn-primary">Open bcrypt →</a>
          </div>
        </div>
      </section>
    </div>
  );
}


