import { Navbar } from "@/components/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Navbar sticky />
      <main className="container max-w-7xl relative w-full pt-5 pb-10">
        {children}
      </main>
    </div>
  );
}
