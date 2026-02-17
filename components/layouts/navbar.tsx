import Link from "next/link";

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
    <section className="max-w-7xl p-2 w-full mx-auto fixed left-0 top-0 right-0 border-b border-b-border-light">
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
              {"//"}
              {nav.label}
            </Link>
          ))}
          <Link
            href="/bcrypt"
            className="font-syne text-text font-bold text-lg bg-secondary-text p-3 rounded-full"
          >
            Start Learning
          </Link>
        </nav>
      </div>
    </section>
  );
}