import { Suspense } from "react";
import { LibraryBrowser } from "@/components/learn/library-browser";
import { LibraryLoading } from "@/components/learn/library-loading";
import { HomeHeader } from "@/components/home/home-header";

export default function LearnPage() {
  return (
    <div className="min-h-svh bg-background">
      <HomeHeader sticky />
      <main className="container relative w-full max-w-7xl pb-20 pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-136 bg-linear-to-b from-primary/7 via-primary/3 to-transparent"
        />
        <Suspense fallback={<LibraryLoading />}>
          <LibraryBrowser />
        </Suspense>
      </main>
    </div>
  );
}
