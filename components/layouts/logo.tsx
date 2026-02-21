import { Link } from "next-view-transitions";

export function Logo () {
  return (
    <Link
      href="/"
      className="border-accent text-accent4 font-bold text-[16px] md:text-2xl"
    >
      {`<UnderThePackage/>`}
    </Link>
  );
}