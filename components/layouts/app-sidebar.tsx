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
      <SidebarHeader className="flex justify-center items-start border-b ">
        <Link href="/" className='flex items-center gap-2 text-sm text-text-muted font-syne font-semibold'>
          <LogoImage width={30} height={30} />
            <span className='hover:text-accent-hover transition-colors duration-300'>Home</span>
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
