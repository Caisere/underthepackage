import { Logo } from "./logo";
import {MobileHamburger} from "@/components/layouts/mobile-hamburger";
import {DesktopNavigation} from "@/components/layouts/desktop-navigation";



export function Navbar() {
  return (
    <section className="max-w-7xl w-full mx-auto">
      <div className="flex flex-row justify-between md:items-center">
        <Logo />
        <DesktopNavigation />
        <MobileHamburger />
      </div>
    </section>
  );
}
