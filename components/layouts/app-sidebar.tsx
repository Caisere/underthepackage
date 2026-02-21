import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { ThemeToggle } from "./theme-toggle";
import { SidebarContents } from "./sidebar-contents";
import { LogoImage } from "./logo-image";
import { Link } from "next-view-transitions";

export function AppSidebar() {
  return (
    <Sidebar className="bg-bg">
      <SidebarHeader className="flex justify-center items-center border-b ">
        <Link href="/">
          <LogoImage width={30} height={30} />
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup />
        <SidebarContents />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className="mx-auto">
        <ThemeToggle />
      </SidebarFooter>
    </Sidebar>
  );
}
