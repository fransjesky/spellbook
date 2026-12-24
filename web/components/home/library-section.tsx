import { categories } from "./data";
import { CategoryCard } from "./category-card";

export const LibrarySection = () => (
  <section
    id="library"
    aria-labelledby="library-title"
    className="min-w-0 scroll-mt-24"
  >
    <div className="mb-5 flex flex-col gap-1">
      <h2
        id="library-title"
        className="font-heading text-2xl font-semibold tracking-tight"
      >
        Explore the library
      </h2>
      <p className="text-sm leading-6 text-muted-foreground">
        Find a subject and follow your curiosity.
      </p>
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
