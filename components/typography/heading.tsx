import React from "react";

export function Heading ({children}:{children: React.ReactNode}) {
  return (
    <h3 className="text-accent-hover font-semibold text-lg md:text-xl lg:text-2xl font-syne">
      {"</>"} <span className="space-x-1">{children}</span>
    </h3>
  );
}