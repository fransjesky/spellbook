import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export const HeroSection = () => (
  <section className="mb-9 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
    <div className="max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full py-1 text-sm font-medium">
        <Sparkles className="size-4 text-primary" aria-hidden="true" /> A
        study library for curious minds
      </div>
      <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Learn. Practice. <span className="text-primary">Build.</span>
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
        Build lasting technical knowledge, one clear lesson at a time. Explore
        programming, computer science, and the systems that shape our world.
      </p>
    </div>
    <Link
      href="#library"
      className="inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      Explore library <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  </section>
);
