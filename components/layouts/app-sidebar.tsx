import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Link } from "next-view-transitions";
import { ThemeToggle } from "./theme-toggle";
import { Logo } from "./logo";
import { SidebarContents } from "./sidebar-contents";




export function AppSidebar() {
  return (
    <Sidebar className="bg-bg">
      <SidebarHeader>
        {/* <Logo /> */}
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
