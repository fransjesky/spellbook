import { Suspense } from "react";
import { LibraryBrowser } from "@/components/learn/library-browser";
import { LibraryLoading } from "@/components/learn/library-loading";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function LearnPage() {
  return (
    <div className="min-h-svh bg-background">
      <Navbar sticky />
      <main className="container max-w-7xl relative w-full pt-5 pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-136 bg-linear-to-b from-primary/7 via-primary/3 to-transparent"
        />
        <Suspense fallback={<LibraryLoading />}>
          <LibraryBrowser />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
