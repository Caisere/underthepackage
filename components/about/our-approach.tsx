import { ourApproach } from "@/lib/constant";

export function OurApproach () {
  return (
    <section className="flex flex-col gap-4 border-b border-b-border-light/20 py-12">
      <h3 className="text-accent-hover font-semibold text-lg md:text-xl lg:text-2xl font-syne">
        {"</>"} <span className="space-x-1">Our Approach</span>
      </h3>
      <p className="text-text-muted dark:text-text font-semibold text-xl md:text-3xl lg:text-4xl">
        What we believe about learning
      </p>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {ourApproach.map((approach) => (
          <div
            key={approach.id}
            className="bg-card border border-border rounded-lg p-6 flex gap-[14px] transition-colors duration-200 hover:border-accent4 hover:-translate-y-[3px] font-syne"
          >
            <span className="text-accent-hover text-lg md:text-xl lg:text-2xl">
              0{approach.id}
            </span>
            <div className="w-[80%]">
              <p className="text-lg md:text-xl lg:text-2xl font-semibold">
                {approach.title}.
              </p>
              <span className="text-text-muted">{approach.description}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}