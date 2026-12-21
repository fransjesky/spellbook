import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  GraduationCap,
  Heart,
} from "lucide-react";

export default function AboutTheAuthorPage() {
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
          About the author
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Spellbook is made by a frontend developer and computer science student
          who wants to keep learning, revisit the fundamentals, and make that
          process easier to follow.
        </p>

        <section
          className="mt-12 border-t pt-9"
          aria-labelledby="background-title"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Code2 className="size-4" aria-hidden="true" /> My background
          </div>
          <h2
            id="background-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            Frontend development and computer science
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            I have five years of professional experience working as a frontend
            developer. That work has given me practice building interfaces,
            thinking through how people use software, and turning requirements
            into working products. I still enjoy the craft of frontend
            development, but I am also interested in the deeper ideas and
            systems that software is built on top of.
          </p>
          <div className="mt-6 rounded-xl border bg-card p-5 sm:flex sm:items-center sm:gap-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div className="mt-4 sm:mt-0">
              <p className="text-sm font-semibold">Computer science student</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                I am currently studying computer science and have a 3.96 GPA out
                of 4.00. I am drawn to the field because it combines clear
                reasoning, creative problem solving, and ideas that can be
                tested by building things.
              </p>
            </div>
          </div>
        </section>

        <section
          className="mt-12 border-t pt-9"
          aria-labelledby="interests-title"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Heart className="size-4" aria-hidden="true" /> What keeps me
            curious
          </div>
          <h2
            id="interests-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            A continuing interest in computing
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            I am interested in computer science and technology broadly: how
            programming languages shape the way we express ideas, how systems
            work underneath the interfaces we use, and how people can turn an
            understanding of those systems into useful tools. I like learning
            across areas rather than treating each subject as an isolated
            island.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            That curiosity is one reason the Spellbook library spans different
            topics. The goal is not to claim expertise in everything it covers;
            it is to make room for structured study and to keep a record of the
            ideas I am working to understand.
          </p>
        </section>

        <section className="mt-12 border-t pt-9" aria-labelledby="built-title">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <BookOpen className="size-4" aria-hidden="true" /> Why I built
            Spellbook
          </div>
          <h2
            id="built-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            A place to learn from the beginning again
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            When I wanted to learn something new, I often had to gather pieces
            from different sources. I could find useful explanations, but they
            were spread across many places, and it was hard to keep a clear
            study path or bring the ideas together. I wanted to centralize that
            material so I could focus more on understanding and less on keeping
            track of it.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            I also know that I am rusty in some areas. Starting Spellbook gives
            me a practical way to begin again from fresh foundations: choose a
            topic, study it deliberately, and organize what I learn as I go. The
            project itself is part of that reset. It lets me apply my
            development experience while revisiting fundamentals and learning
            new technologies.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            I hope the result can help other people who want a clearer place to
            start or return to a subject. I am building it first as a tool I
            need myself, then sharing that tool and its growing library with
            others.
          </p>
        </section>

        <div className="mt-10 border-t pt-5">
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Back to documentation overview{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </main>
  );
}
