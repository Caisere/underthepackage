export function AboutHeroSection () {
  return (
    <section className="flex flex-col gap-4 border-b border-b-border-light/20 py-12">
      <h2 className="text-accent-hover font-semibold">
        {"</>"} <span className="space-x-1">About this project</span>
      </h2>
      <div className="flex flex-col gap-2 max-w-[400px] md:max-w-[500px] lg:max-w-[730px] w-full font-bold font-syne">
        <span className="text-secondary-foreground text-3xl md:text-4xl lg:text-7xl">
          You&apos;ve been using packages.
        </span>
        <span className="text-accent4 text-3xl md:text-4xl lg:text-7xl">
          It&apos;s time to understand them.
        </span>
      </div>
    </section>
  );
}