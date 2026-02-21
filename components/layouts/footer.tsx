import { Link } from "next-view-transitions";
import { CurrentYear } from "./current-year";
import { LogoImage } from "./logo-image";

export function Footer() {
  return (
    <footer className="bg-bg py-8 px-4">
      <div className="max-w-7xl p-2 w-full mx-auto flex justify-center flex-col gap-4">
        <div className="flex flex-col gap-4 md:flex-row md:gap-0 justify-between items-start">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="border-accent text-accent4 font-bold text-lg"
            >
              <LogoImage />
            </Link>
            <p className="text-sm text-text max-w-[300px] w-full">
              You deserve to understand the tools you build with.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-2 items-start md:items-center text-text">
            <Link
              href="/packages"
              className="hover:text-accent4 hover:underline transition-colors duration-300"
            >
              {"<"}Packages{"/>"}
            </Link>
            <Link
              href="/about"
              className="hover:text-accent4 hover:underline transition-colors duration-300"
            >
              {"<"}About{"/>"}
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center md:flex-row gap-3 md:gap-0 justify-between mt-20 text-text-muted">
          <span>Built for curious developers</span>
          <span className="flex items-center gap-1">
            <CurrentYear /><span>.</span> <span className="text-accent4">underthepackage.dev</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
