import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Link } from "next-view-transitions";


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
    <Sidebar
      className="bg-bg"
    >
      <SidebarHeader />
      <SidebarContent className="px-2">
        <SidebarGroup />
          {packages.map(pack => (
            <Link href={pack.route} key={pack.packageName} className="flex flex-col" >
              <span>{pack.packageName}</span>
              <span className="text-[12px]">{!pack.available && 'Coming Soon...'}</span>
            </Link>
          ))}
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
