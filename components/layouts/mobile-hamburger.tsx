'use client'

import { Menu, X} from "lucide-react";
import {useState} from "react";
import {cn} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {Link} from "next-view-transitions";
import {ThemeToggle} from "@/components/layouts/theme-toggle";
import {usePathname} from "next/navigation";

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

export function MobileHamburger () {
    const [isMobileMenuOpen, setIsMobileMenuOpen ] = useState<boolean>(false);
    const pathname = usePathname();

    return (
        <div className='inline-flex sm:hidden'>
            <Button variant='outline' className='cursor-pointer' onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <Menu size='sm'/>
            </Button>
            <div className={cn(`sm:hidden fixed w-full gap-4 rounded-t-sm bottom-0 right-0 left-0 flex items-center shadow-lg p-4 transition-transform duration-300 bg-gray-50 z-50 dark:bg-bg-card border-t border-accent-hover justify-between, ${isMobileMenuOpen ? 'translate-y-0' : 'translate-y-full'}`)}>
                <Button variant='outline' className='cursor-pointer' onClick={() => setIsMobileMenuOpen(false)}>
                    <X size='sm'/>
                </Button>
                <nav
                    className="flex justify-between w-full sm:hidden gap-4 items-center"
                    aria-label="Main navigation"
                >
                    <div className="flex items-center gap-4 justify-between">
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
                    </div>
                    <ThemeToggle />
                </nav>
            </div>
        </div>
    )
}