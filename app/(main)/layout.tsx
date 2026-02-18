import { Footer } from "@/components/layouts/footer";
import { Navbar } from "@/components/layouts/navbar";

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full relative">
      <header className="fixed left-0 top-0 right-0 border-b border-b-border-light/20 w-full bg-white p-4 dark:bg-bg-card z-50">
        <Navbar />
      </header>
      <main className="max-w-7xl px-4 w-full mx-auto mt-24">{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;
