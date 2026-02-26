import { Link } from "next-view-transitions";
import { ThemeToggle } from "./theme-toggle";
import { Logo } from "./logo";
import {MobileHamburger} from "@/components/layouts/mobile-hamburger";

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

export function Navbar() {
  return (
    <section className="max-w-7xl w-full mx-auto">
      <div className="flex flex-row justify-between md:items-center">
        <Logo />
        <nav
          className="hidden md:flex gap-4 items-center"
          aria-label="Main navigation"
        >
          {navbarData.map((nav) => (
            <Link
              href={nav.route}
              key={nav.label}
              className="font-syne text-lg hover:text-accent-hover transition-colors duration-300"
            >
              {"<"}
              {nav.label}
              {"/>"}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
        {/*<MobileHamburger />*/}
      </div>
    </section>
  );
}
