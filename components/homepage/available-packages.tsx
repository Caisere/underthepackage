import { packagesCovered } from "@/lib/constant";
import { ArrowRight } from "lucide-react";
import { Link } from "next-view-transitions";

export function AvailablePackages () {
  return (
    // packages covered
    <section className="border-b border-b-border-light/20 py-12">
      <div className="flex flex-col gap-6">
        <p className="text-xl text-accent4 md:text-2xl lg:text-3xl font-bold">
          {"<"}Packages Covered{"/>"}
        </p>
        <h2 className="text-text-muted dark:text-text font-semibold text-xl md:text-3xl lg:text-4xl">Familiar names. Deeper understanding.</h2>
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
                <p className="text-[0.8rem] text-text-muted ">
                  Coming Soon...
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}