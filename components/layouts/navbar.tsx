import Link from "next/link";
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
    <section className="max-w-7xl w-full mx-auto ">
      <div className="flex md:flex-row md:justify-between md:items-center">
        <Link
          href="/"
          className="border-accent text-accent4 font-bold text-2xl"
        >
          {`<UnderThePackage/>`}
        </Link>
        <nav className="flex gap-4 items-center">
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
          {/* <Link
            href="/bcrypt"
            className="font-syne text-text font-bold text-lg bg-secondary-text p-3 rounded-full"
          >
            Start Learning
          </Link> */}
          <ThemeToggle />
        </nav>
      </div>
    </section>
  );
}