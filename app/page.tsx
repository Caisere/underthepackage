import { Navbar } from "@/components/layouts/navbar";

export default function Home() {
  return (
    <div className="">
      <header>
        <Navbar />
      </header>
      <main className="mt-24">
        <p className="font-syne">home of packages</p>
      </main>
    </div>
  );
}
