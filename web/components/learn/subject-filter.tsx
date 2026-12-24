import { categories } from "@/components/home/data";

interface SubjectFilterProps {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

export function SubjectFilter({
  selectedCategory,
  onSelect,
}: SubjectFilterProps) {
  return (
    <aside className="lg:border-r lg:pr-7">
      <div>
        <h2 className="font-heading text-lg font-semibold">Browse subjects</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Follow what interests you.
        </p>
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        {["All subjects", ...categories.map(({ title }) => title)].map(
          (category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(category)}
                className={`inline-flex min-w-0 shrink-0 items-center gap-2.5 whitespace-nowrap border px-3 py-2.5 text-left text-sm transition-colors lg:w-full lg:border-transparent ${active ? "border-primary/25 bg-primary/8 font-medium text-foreground lg:border-primary/20" : "border-border bg-card text-muted-foreground hover:bg-muted/50 hover:text-foreground lg:bg-transparent"}`}
              >
                <span
                  className={`size-1.5 shrink-0 ${active ? "bg-primary" : "bg-border"}`}
                  aria-hidden="true"
                />
                <span className="min-w-0 truncate">{category}</span>
              </button>
            );
          },
        )}
      </div>
    </aside>
  );
}
