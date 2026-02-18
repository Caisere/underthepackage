import { Link } from "next-view-transitions";

export function GetttingStarted () {
  return (
    <section className="py-12">
      <div className="bg-card border border--border-light rounded-lg px-12 py-14 flex flex-col items-start gap-5 relative overflow-hidden">
        <div className="flex flex-col gap-4" aria-hidden="true">
          <p className="text-[0.85rem] text-accent4">
            ready to finally understand your tools?
          </p>
          <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-[-0.025em] max-w-[480px] leading-[1.2]">
            Start with something you&apos;ve already used.
          </h2>
          <Link
            href="/bcrypt"
            className="inline-block bg-accent4 text-bg font-bold text-[0.95rem] px-[26px] py-[13px] rounded transition-all duration-200 hover:scale-[0.98] active:scale-[0.95] cursor-pointer mt-2 md:max-w-[50%] w-full"
          >
            Open bcrypt →
          </Link>
        </div>
      </div>
    </section>
  );
}