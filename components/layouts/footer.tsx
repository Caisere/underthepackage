import { Link } from "next-view-transitions";

export function Footer() {
  return (
    <footer className="bg-bg py-8">
      <div className="max-w-7xl p-2 w-full mx-auto flex justify-center flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="border-accent text-accent4 font-bold text-lg"
            >
              {`<UnderThePackage/>`}
            </Link>
            <p className="text-sm text-text max-w-[300px] w-full">
              You deserve to understand the tools you build with.
            </p>
          </div>
          <div className="flex gap-2 items-center text-text">
            <Link href='/packages' className="hover:text-accent4 hover:underline transition-colors duration-300">Packages</Link>
            <Link href='/about' className="hover:text-accent4 hover:underline transition-colors duration-300">About</Link>
          </div>
        </div>
        <div className="flex justify-between mt-20 text-text-muted">
          <span>built for curious developers</span>
          <span>2026 · underthepackage.dev</span>
        </div>
      </div>
    </footer>
  );
}
