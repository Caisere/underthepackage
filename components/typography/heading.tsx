import React from "react";

export function Heading ({children, label}:{children: React.ReactNode, label?: string}) {
  return (
    <h3 className="text-accent-hover font-semibold text-lg md:text-xl lg:text-2xl font-syne">
      {label ? label : "</>"} <span className="space-x-1">{children}</span>
    </h3>
  );
}