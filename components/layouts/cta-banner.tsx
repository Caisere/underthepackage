import { Link } from "next-view-transitions";

export function CTABanner () {
  return (
    <div className="mt-20 bg-bg-card border border-border-light rounded-2xl p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-text opacity-5 rounded-full blur-3xl" />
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
  );
}