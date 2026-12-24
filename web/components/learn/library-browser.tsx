"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { categories } from "@/components/home/data";
import { LibraryHeader } from "./library-header";
import { LearningPathCard } from "./learning-path-card";
import { learningPaths } from "./library-data";
import { PathToolbar } from "./path-toolbar";
import { SubjectFilter } from "./subject-filter";
import {
  EMPTY_SAVED,
  getSavedSnapshot,
  subscribeToSaved,
} from "./saved-path-store";
import type { SortOrder } from "./library-data";

export function LibraryBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const selectedCategory = categories.some(
    ({ title }) => title === requestedCategory,
  )
    ? requestedCategory!
    : "All subjects";

  const [search, setSearch] = useState("");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>("easy");
  const savedPaths = useSyncExternalStore(
    subscribeToSaved,
    getSavedSnapshot,
    () => EMPTY_SAVED,
  );
  const normalizedSearch = search.trim().toLowerCase();

  const visiblePaths = learningPaths
    .filter((path) => {
      const matchesCategory =
        selectedCategory === "All subjects" ||
        path.category === selectedCategory;
      const matchesSaved = !showSavedOnly || savedPaths.includes(path.id);
      const searchableText = [
        path.title,
        path.category,
        path.description,
        ...(path.searchTerms ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        matchesSaved &&
        searchableText.includes(normalizedSearch)
      );
    })
    .sort((a, b) => {
      if (sortOrder === "az") return a.title.localeCompare(b.title);
      if (sortOrder === "za") return b.title.localeCompare(a.title);
      if (sortOrder === "hard") return b.difficulty - a.difficulty;
      return a.difficulty - b.difficulty;
    });

  const clearFilters = () => {
    setSearch("");
    setShowSavedOnly(false);
  };

  const selectCategory = (category: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (category === "All subjects") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }

    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div>
      <LibraryHeader />
      <section aria-label="Learning paths" className="pt-7 sm:pt-9">
        <div className="grid gap-7 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-9">
          <SubjectFilter
            selectedCategory={selectedCategory}
            onSelect={selectCategory}
          />

          <div className="min-w-0">
            <PathToolbar
              showSavedOnly={showSavedOnly}
              savedCount={savedPaths.length}
              totalCount={learningPaths.length}
              visibleCount={visiblePaths.length}
              sortOrder={sortOrder}
              search={search}
              onShowSavedOnly={setShowSavedOnly}
              onSortOrderChange={setSortOrder}
              onSearchChange={setSearch}
              onClearFilters={clearFilters}
            />

            {visiblePaths.length > 0 ? (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {visiblePaths.map((path) => (
                  <LearningPathCard
                    key={path.id}
                    path={path}
                    isSaved={savedPaths.includes(path.id)}
                  />
                ))}
              </ul>
            ) : (
              <div className="mt-3 border bg-card px-5 py-10 text-center sm:py-14">
                <h3 className="font-heading text-lg font-semibold">
                  {showSavedOnly && savedPaths.length === 0
                    ? "Nothing saved yet"
                    : normalizedSearch
                      ? "No matching paths found"
                      : "This shelf is still growing"}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  {showSavedOnly && savedPaths.length === 0
                    ? "Use the bookmark on a path to keep it close for your next study session. Saved paths stay in this browser."
                    : normalizedSearch
                      ? `We couldn’t find a path for “${search.trim()}”. Try a different search or clear the filters.`
                      : "There are no paths in this view yet. Browse all subjects or check back as the library grows."}
                </p>
                {normalizedSearch && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                  >
                    Show all paths
                  </button>
                )}
              </div>
            )}

            <div className="mt-5 border-t pt-5">
              <p className="text-xs text-muted-foreground">
                Saved paths are stored locally in this browser. The library is a
                work in progress; planned paths will become available as lessons
                are written and published.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
