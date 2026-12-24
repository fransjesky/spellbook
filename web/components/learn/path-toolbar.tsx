import { Bookmark, BookOpen, ChevronDown, Search, X } from "lucide-react";

import { sortOptions, type SortOrder } from "./library-data";

interface PathToolbarProps {
  showSavedOnly: boolean;
  savedCount: number;
  totalCount: number;
  visibleCount: number;
  sortOrder: SortOrder;
  search: string;
  onShowSavedOnly: (value: boolean) => void;
  onSortOrderChange: (value: SortOrder) => void;
  onSearchChange: (value: string) => void;
  onClearFilters: () => void;
}

export function PathToolbar({
  showSavedOnly,
  savedCount,
  totalCount,
  visibleCount,
  sortOrder,
  search,
  onShowSavedOnly,
  onSortOrderChange,
  onSearchChange,
  onClearFilters,
}: PathToolbarProps) {
  return (
    <>
      <div className="flex flex-col gap-4 border-b pb-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Your next chapter starts here
          </p>
          <h2 className="mt-1 font-heading text-2xl font-semibold tracking-tight">
            Learning paths
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Learning path view"
            className="inline-flex h-11 items-center rounded-lg border bg-muted/40 p-1"
          >
            <button
              type="button"
              aria-pressed={!showSavedOnly}
              onClick={() => onShowSavedOnly(false)}
              className={`inline-flex h-full items-center gap-2 rounded-md px-3 text-xs font-medium transition-colors ${!showSavedOnly ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              <BookOpen className="size-3.5" aria-hidden="true" />
              All paths
              <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {totalCount}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={showSavedOnly}
              onClick={() => onShowSavedOnly(true)}
              className={`inline-flex h-full items-center gap-2 rounded-md px-3 text-xs font-medium transition-colors ${showSavedOnly ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Bookmark className="size-3.5" aria-hidden="true" />
              Saved
              <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {savedCount}
              </span>
            </button>
          </div>
          <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            <span>Sort by</span>
            <span className="relative inline-flex items-center">
              <select
                value={sortOrder}
                onChange={(event) =>
                  onSortOrderChange(event.target.value as SortOrder)
                }
                className="h-9 max-w-48 appearance-none border bg-card py-0 pl-2.5 pr-9 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {sortOptions.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </span>
          </label>
        </div>
      </div>

      <label htmlFor="path-search" className="sr-only">
        Search lessons and learning paths
      </label>
      <div className="mt-4 flex h-12 items-center gap-3 border bg-card px-4 transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
        <Search
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="path-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search a lesson, topic, or language..."
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="grid size-8 place-items-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Clear search"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing <span className="font-medium text-foreground">{visibleCount}</span>{" "}
          {visibleCount === 1 ? "path" : "paths"}
        </p>
        {search && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            <X className="size-3.5" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

    </>
  );
}
