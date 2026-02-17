import { AppSidebar } from "@/components/layouts/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <SidebarProvider
        defaultOpen={false}
        style={
          {
            "--sidebar-width": "180px",
            "--sidebar-width-mobile": "280px",
            "--sidebar-width-icon": "60px",
          } as React.CSSProperties
        }
      >
        <AppSidebar />
        <main className="w-full">
          <SidebarTrigger />
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}

export default MainLayout;
