import { categories } from "@/components/home/data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
      <div className="mt-4 hidden lg:flex flex-col gap-2 lg:gap-1">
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
      <div className="mt-4 flex lg:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" />}
            className="w-full"
          >
            View Subjects
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {["All subjects", ...categories.map(({ title }) => title)].map(
              (category) => {
                const active = selectedCategory === category;

                return (
                  <DropdownMenuItem
                    nativeButton
                    key={category}
                    render={
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelect(category)}
                        className={`w-full inline-flex min-w-0 shrink-0 items-center gap-2.5 whitespace-nowrap px-3 py-2.5 text-left text-sm transition-colors lg:w-full lg:border-transparent ${active ? "border-primary/25 bg-primary/8 font-medium text-foreground lg:border-primary/20" : "border-border bg-card text-muted-foreground hover:bg-muted/50 hover:text-foreground lg:bg-transparent"}`}
                      >
                        <span
                          className={`size-1.5 shrink-0 ${active ? "bg-primary" : "bg-border"}`}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 truncate">{category}</span>
                      </button>
                    }
                  ></DropdownMenuItem>
                );
              },
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}
