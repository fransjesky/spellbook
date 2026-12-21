import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CircleHelp,
  PencilLine,
  Route,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose a subject that matters to you",
    text: "Begin with a question, skill, or topic you want to understand. Browse the learning paths from the home page and choose the closest match. You do not need to know the whole path before you start.",
  },
  {
    number: "02",
    title: "Follow the lesson sequence when there is one",
    text: "Lessons are easier to follow when foundational ideas come first. If a topic has a suggested order, use it as a guide. If you already know some material, skim it and spend more time on the parts that are new.",
  },
  {
    number: "03",
    title: "Read actively and try the examples",
    text: "Pause when a term is unfamiliar. Predict what code will do before running it, change an example, and compare the result with your expectation. Active practice helps reveal gaps that passive reading can hide.",
  },
  {
    number: "04",
    title: "Keep your own notes",
    text: "Write a brief explanation in your own words, record questions, and note links between topics. Your notes do not need to be polished; they should help your future self remember what made sense and what needs another look.",
  },
  {
    number: "05",
    title: "Review, connect, and build",
    text: "Return to earlier lessons after learning a related idea. Small projects, exercises, and explanations to another person are good ways to test whether you can use what you have studied.",
  },
];

export default function HowToUsePage() {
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
          How to use the library
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Spellbook is meant to support your learning, not prescribe one perfect
          pace. Use the library to find a direction, work through material with
          intention, and create your own feedback loop through notes, practice,
          and review.
        </p>

        <section
          className="mt-12 border-t pt-9"
          aria-labelledby="workflow-title"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Route className="size-4" aria-hidden="true" /> A repeatable study
            loop
          </div>
          <h2
            id="workflow-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            From choosing a topic to making it stick
          </h2>
          <ol className="mt-6 divide-y rounded-xl border bg-card">
            {steps.map(({ number, title, text }) => (
              <li key={number} className="flex gap-4 p-5 sm:gap-6 sm:p-6">
                <span className="pt-1 font-mono text-xs text-primary">
                  {number}
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 border-t pt-9" aria-labelledby="stuck-title">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <CircleHelp className="size-4" aria-hidden="true" /> When a lesson
            feels difficult
          </div>
          <h2
            id="stuck-title"
            className="mt-3 font-heading text-2xl font-semibold tracking-tight"
          >
            Make the next step smaller
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Getting stuck is part of learning, especially when a new idea
            depends on several earlier ones. Identify the exact point where the
            explanation stops making sense, look for the prerequisite concept,
            and return to the example with a smaller question in mind. It is
            fine to move between Spellbook and other references; use this
            library as your organizing path, not as a restriction on where you
            can learn.
          </p>
        </section>

        <section
          className="mt-12 rounded-xl border bg-muted/30 p-5 sm:p-6"
          aria-labelledby="notes-title"
        >
          <div className="flex gap-3">
            <PencilLine
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <h2
                id="notes-title"
                className="font-heading text-lg font-semibold"
              >
                A simple lesson note
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                After studying, try writing down: what was the main idea, what
                example helped it click, what is still unclear, and what small
                thing could you try next? This turns a lesson into a useful
                checkpoint.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 border-t pt-5">
          <Link
            href="/docs/about-the-author"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Next: About the author{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </main>
  );
}
