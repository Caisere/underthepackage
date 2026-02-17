import { Navbar } from "@/components/layouts/navbar";

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="w-full">
        <Navbar />
      </header>
      <main className="mt-24">{children}</main>
    </div>
  );
}

export default MainLayout;
