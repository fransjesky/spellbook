import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Library,
  RotateCcw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const values: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: BookOpen,
    title: "Collect",
    body: "Bring explanations and study material into a more coherent library.",
  },
  {
    icon: Compass,
    title: "Navigate",
    body: "Use topics and learning paths to decide what to explore next.",
  },
  {
    icon: RotateCcw,
    title: "Return",
    body: "Revisit fundamentals and continue learning from where you left off.",
  },
];

export default function AboutSpellbookPage() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-7xl py-10">
      <article className="max-w-7xl">
        <Link
          href="/docs"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" /> Documentation
          overview
        </Link>
        <p className="text-sm font-medium text-primary">Getting started</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          About Spellbook
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Spellbook is a learning library built to bring useful material into
          one place and make it easier to study with continuity. It is both a
          platform for sharing organized learning resources and a personal
          project shaped by the process of learning them.
        </p>

        <section className="mt-12 border-t pt-9" aria-labelledby="why-title">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Compass className="size-4" aria-hidden="true" /> The reason it
            began
          </div>
          <h2
            id="why-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            One place to follow an idea
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Learning something new often means moving between articles, videos,
            tutorials, documentation, and personal notes. That variety can be
            helpful, but it can also make it hard to remember where an
            explanation came from, what to study next, or how one concept
            connects to another.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            I wanted a more centralized place to gather and organize what I
            study. Spellbook is my attempt to make that: a growing collection
            where I can return to topics, build a clearer path through them, and
            share the material in a form that is easier to navigate.
          </p>
        </section>

        <section
          className="mt-12 border-t pt-9"
          aria-labelledby="purpose-title"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Library className="size-4" aria-hidden="true" /> The purpose
          </div>
          <h2
            id="purpose-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            A library that supports steady learning
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Spellbook is intended to help learners find a subject, follow
            material in a useful order, and revisit earlier lessons without
            having to rebuild their study trail each time. Topics are grouped
            into learning paths so that related ideas can live together as the
            collection grows.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-xl border bg-card p-4">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="mt-12 border-t pt-9"
          aria-labelledby="ongoing-title"
        >
          <h2
            id="ongoing-title"
            className="font-heading text-2xl font-semibold tracking-tight"
          >
            An evolving project
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Spellbook is not presented as a finished curriculum. The library
            will change as I study, learn from mistakes, and find better ways to
            explain a topic. Some areas will be more complete than others, and
            new material will be added over time. That ongoing nature is part of
            the project: the site is a practical tool for learning as well as a
            place to share it.
          </p>
        </section>

        <div className="mt-10 border-t pt-5">
          <Link
            href="/docs/how-to-use"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Next: How to use the library{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </main>
  );
}
