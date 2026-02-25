import { Link } from "next-view-transitions";

type CardProps = {
  name: string;
  category: string;
  description: string;
  difficulty?: string;
  ready: boolean;
  route: string
};

export function Card({
  name,
  category,
  description,
  difficulty,
  ready, route,
}: CardProps) {
  return (
    <div
      key={name}
      className={`bg-bg-card border border-[#2a2a2a] rounded-2xl p-6 transition-all hover:border-secondary-text hover:-translate-y-1 ${
        !ready ? "opacity-85" : ""
      }`}
    >
      {/* Package Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3 className="font-mono text-lg font-medium text-text-primary">
            {name}
          </h3>
        </div>
        <span className="text-[10px] font-mono bg-bg-elevated text-text-muted border border-border-light px-2.5 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-4">
        {description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[#2a2a2a]">
        {difficulty && (
          <span
            className={`text-xs font-mono px-2.5 py-1 rounded ${
              difficulty === "beginner"
                ? "bg-[#4ade8022] text-green border border-[#4ade8033]"
                : "bg-[#e8a23a22] text-text-secondary border border-[#e8a23a33]"
            }`}
          >
            {difficulty}
          </span>
        )}

        {ready ? (
          <Link
            href={`${route}`}
            className="text-sm font-semibold text-secondary-text hover:tracking-wide transition-all"
          >
            Explore →
          </Link>
        ) : (
          <span className="text-xs font-mono text-text-muted">Coming soon</span>
        )}
      </div>
    </div>
  );
}
