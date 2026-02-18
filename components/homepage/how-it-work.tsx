import { howItWorks } from "@/lib/constant";

export function HowItWorks() {
  return (
    <section className="border-b border-b-border-light/20 py-12">
      <div className="flex flex-col gap-6">
        <p className="text-xl text-accent4 md:text-2xl lg:text-3xl font-bold">
          {"<"}How it Works{"/>"}
        </p>
        <h2 className="text-text-muted dark:text-text font-semibold text-xl md:text-3xl lg:text-4xl">
          Three layers. One goal: understanding.
        </h2>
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
              <p className="text-[0.9rem] text-text-secondary leading-[1.7]">
                {el.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}