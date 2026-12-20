import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import { NotebookTabs } from "lucide-react";

export const HomeHeader = () => (
  <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-xl">
    <div className="container flex h-16 max-w-7xl items-center justify-between">
      <Link
        href="/"
        className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Spellbook home"
      >
        <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
          <NotebookTabs className="size-5" aria-hidden="true" />
        </span>
        <span className="font-heading text-lg font-semibold tracking-tight">
          Spellbook
        </span>
      </Link>
      <ModeToggle />
    </div>
  </header>
);
