'use client'

import { cn } from "@/lib/utils";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";

const packages = [
  {
    packageName: "Bcrypt",
    route: "/bcrypt",
    available: true,
  },
];

export function SidebarContents() {
  
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-2">
      {packages.map((pack) => (
        <Link
          href={pack.route}
          key={pack.packageName}
          className={cn("flex flex-col py-1 px-2 rounded-sm text-sm text-text-muted font-syne font-semibold", pathname === pack.route ? "bg-text-muted/10" : "")}
        >
          <span>{pack.packageName}</span>
          <span className="text-[12px]">
            {!pack.available && "Coming Soon..."}
          </span>
        </Link>
      ))}
    </nav>
  );
}
