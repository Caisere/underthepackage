import { Link } from "next-view-transitions";
import { ThemeToggle } from "./theme-toggle";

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
      <div className="flex md:flex-row md:justify-between md:items-center">
        <Link
          href="/"
          className="border-accent text-accent4 font-bold text-lg md:text-2xl"
        >
          {`<UnderThePackage/>`}
        </Link>
        <nav className="hidden md:flex gap-4 items-center">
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
      </div>
    </section>
  );
}
