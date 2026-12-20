import { Search } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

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

    <label htmlFor="library-search" className="sr-only">
      Search library categories
    </label>
    <InputGroup className="mb-6 h-11 rounded-xl bg-card shadow-sm focus-within:ring-2 focus-within:ring-ring/50">
      <InputGroupAddon align="inline-start">
        <Search className="size-4 text-muted-foreground" aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        id="library-search"
        type="search"
        placeholder="Search lessons..."
        autoComplete="off"
      />
    </InputGroup>

    <div className="mb-3 flex items-center justify-between">
      <h3 className="font-heading text-base font-semibold">
        Browse by category
      </h3>
      <span className="text-xs text-muted-foreground">
        {categories.length} subjects
      </span>
    </div>

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {categories.map((category) => (
        <CategoryCard key={category.title} category={category} />
      ))}
    </div>
  </section>
);
