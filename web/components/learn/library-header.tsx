import { Landmark, Sprout } from "lucide-react";

import { categories } from "@/components/home/data";
import { learningPaths } from "./library-data";

export function LibraryHeader() {
  return (
    <header className="relative overflow-hidden border-b pb-8 sm:pb-11">
      <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
        <Landmark className="size-4 text-primary" aria-hidden="true" />
        The Spellbook library
      </div>

      <div className="relative mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end">
        <div>
          <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Find your next
            <br className="hidden sm:block" />
            <span className="text-primary"> thing to learn.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A growing collection of technical learning paths. Search for a
            topic, browse by subject, and save paths you want to return to.
          </p>
        </div>

        <aside className="relative border bg-card/80 p-4 backdrop-blur-sm sm:p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
            <Sprout className="size-4 text-primary" aria-hidden="true" />
            Growing one path at a time
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            New subjects and lessons arrive as each path takes shape.
          </p>
          <dl className="mt-4 grid grid-cols-3 divide-x border-t pt-3 text-center">
            <div className="px-2">
              <dt className="text-[11px] text-muted-foreground">Paths</dt>
              <dd className="mt-1 font-heading text-xl font-semibold">
                {learningPaths.length.toString().padStart(2, "0")}
              </dd>
            </div>
            <div className="px-2">
              <dt className="text-[11px] text-muted-foreground">Levels</dt>
              <dd className="mt-1 font-heading text-xl font-semibold">05</dd>
            </div>
            <div className="px-2">
              <dt className="text-[11px] text-muted-foreground">Subjects</dt>
              <dd className="mt-1 font-heading text-xl font-semibold">
                {categories.length.toString().padStart(2, "0")}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </header>
  );
}
