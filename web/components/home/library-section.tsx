import Link from "next/link";
import { ArrowRight, LibraryBig } from "lucide-react";

import { categories } from "./data";
import { CategoryCard } from "./category-card";

export const LibrarySection = () => (
  <section
    id="library"
    aria-labelledby="library-title"
    className="min-w-0 scroll-mt-24"
  >
    <div className="mb-6 flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2
          id="library-title"
          className="font-heading text-2xl font-semibold tracking-tight"
        >
          Explore the library
        </h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Find a subject and follow your curiosity.
        </p>
      </div>
      <span className="library-cta-shell w-full sm:w-auto">
        <Link
          href="/learn"
          className="group relative z-10 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-[calc(var(--radius)+0.6875rem)] border border-foreground/20 bg-background px-5 text-sm font-semibold text-foreground  backdrop-blur-md transition-[background-color,box-shadow] hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto ease-in-out duration-300"
        >
          <span className="grid size-7 place-items-center rounded-md bg-background/15">
            <LibraryBig className="size-4" aria-hidden="true" />
          </span>
          Browse all learning paths
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </span>
    </div>

    <div className="mb-3 flex items-center justify-between">
      <h3 className="font-heading text-base font-semibold">
        Browse by category
      </h3>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {categories
        .filter(({ showOnHome }) => showOnHome !== false)
        .map((category) => (
          <CategoryCard key={category.title} category={category} />
        ))}
    </div>
  </section>
);
