import { packagesCovered } from "@/lib/constant";
import { ArrowRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { Card } from "../layouts/card";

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
            <Card 
              key={el.name}
              name={el.name}
              ready={el.available}
              description={el.description}
              category={el.technology}
              
            />
          ))}
        </div>
      </div>
    </section>
  )
}