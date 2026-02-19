import { Link } from "next-view-transitions";

export function Logo () {
  return (
    <Link
      href="/"
      className="border-accent text-accent4 font-bold text-lg md:text-2xl"
    >
      {`<UnderThePackage/>`}
    </Link>
  );
}