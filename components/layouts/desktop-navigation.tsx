'use client'

import {Link} from "next-view-transitions";
import { ThemeToggle } from "./theme-toggle";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";



const navbarData = [
    {
        label: "About",
        route: "/about",
    },
    {
        label: "Packages",
        route: "/packages",
    },
];
export function DesktopNavigation() {
    const pathname = usePathname();

    return (
        <nav
            className="hidden md:flex gap-4 items-center"
            aria-label="Main navigation"
        >
            {navbarData.map((nav) => (
                <Link
                    href={nav.route}
                    key={nav.label}
                    className={cn(`font-syne text-lg hover:text-accent-hover transition-colors duration-300, ${pathname === nav.route ? 'underline text-accent-hover' : ''}`)}
                >
                    {"<"}
                    {nav.label}
                    {"/>"}
                </Link>
            ))}
            <ThemeToggle />
        </nav>
    )
}