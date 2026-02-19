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


const packages = [
  {
    packageName: "Bcrypt",
    route: "/bcrypt",
    available: true,
  },
  {
    packageName: "Cors",
    route: "/cors",
    available: false,
  },
  {
    packageName: "jsonWebToken",
    route: "/jwt",
    available: false,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="bg-bg">
      <SidebarHeader>
        {/* <Logo /> */}
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup />
        {packages.map((pack) => (
          <Link
            href={pack.route}
            key={pack.packageName}
            className="flex flex-col"
          >
            <span>{pack.packageName}</span>
            <span className="text-[12px]">
              {!pack.available && "Coming Soon..."}
            </span>
          </Link>
        ))}
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className="mx-auto">
        <ThemeToggle />
      </SidebarFooter>
    </Sidebar>
  );
}
