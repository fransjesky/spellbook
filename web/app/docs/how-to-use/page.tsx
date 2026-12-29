import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  PlayingCardsFan,
  BookOpen,
  CircleHelp,
  RefreshCcwDot,
  Bell,
  Music2,
  NotebookPen,
  Timer,
  Waves,
} from "lucide-react";
import { Footer } from "@/components/footer";

const steps = [
  {
    number: "01",
    title: "Choose a starting point",
    text: "Open the library and pick a subject that matches a question you have today. Programming Languages, Computer Science, Networking, Systems, Cloud, Cybersecurity, AI & Machine Learning, Databases, and the Internet of Things are broad entry points; you can narrow your focus once you see what interests you.",
    cue: "Start with curiosity, not a perfect plan.",
  },
  {
    number: "02",
    title: "Follow the path at your pace",
    text: "When a topic has an intended order, begin with its foundations and move forward from there. If something is familiar, skim it; if an idea is new, slow down and revisit it. A suggested sequence is there to orient you, not to set a deadline.",
    cue: "Skip ahead when ready; return when needed.",
  },
  {
    number: "03",
    title: "Read with a question in mind",
    text: "Before moving on, try to explain the main idea in your own words. Notice unfamiliar terms, ask what problem an example solves, and connect the new concept to something you already understand.",
    cue: "Understanding is more useful than finishing quickly.",
  },
  {
    number: "04",
    title: "Put the idea to work",
    text: "For code or technical examples, predict what will happen before you run or change anything. Try a small variation and compare the result with your expectation. If a lesson is conceptual, make up a concrete example or explain the idea to someone else.",
    cue: "Small experiments make gaps easier to spot.",
  },
  {
    number: "05",
    title: "Review and choose a next step",
    text: "Return to earlier material after learning something related. Write down what clicked and what remains unclear, then choose one manageable next action: revisit a prerequisite, try another example, or continue along the path.",
    cue: "A short review helps learning carry forward.",
  },
];

export default function HowToUsePage() {
  return (
    <>
      <main className="relative z-10 mx-auto w-full max-w-7xl py-8 sm:pb-10">
        <article>
          <header className="grid gap-8 border-b pb-9 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-12">
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <BookOpen className="size-4 text-primary" aria-hidden="true" />
                Study guide
              </div>
              <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                How to use the <span className="text-primary">library</span>
              </h1>
              <p className="mt-5 text-muted-foreground">
                Spellbook gives you a place to find and follow learning
                material. Use this guide to turn a topic into a steady study
                routine—one question, one lesson, and one useful next step at a
                time.
              </p>
            </div>
          </header>

          <section
            aria-labelledby="begin-title"
            className="grid gap-5 border-b py-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center bg-primary text-primary-foreground">
                <PlayingCardsFan className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium">First stop</p>
                <h2
                  id="begin-title"
                  className="mt-1 font-heading text-xl font-semibold tracking-tight"
                >
                  Find a subject in the library
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Browse the learning categories and featured path on the home
                  page. Pick the topic that best fits what you want to
                  understand, then start with its first useful idea.
                </p>
              </div>
            </div>
            <Link
              href="/#library"
              className="inline-flex min-h-10 items-center justify-center gap-2 border px-4 text-sm font-medium transition-colors hover:bg-muted sm:ml-14"
            >
              Explore the library
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>

          <section className="py-9" aria-labelledby="workflow-title">
            <div className="flex items-center gap-2 text-sm font-medium">
              <RefreshCcwDot
                className="size-4 text-primary"
                aria-hidden="true"
              />
              A repeatable study loop
            </div>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="workflow-title"
                className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Make each lesson work for you
              </h2>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                There is no required pace. Use these steps as prompts and adapt
                them to the subject you are learning.
              </p>
            </div>

            <ol className="mt-6 divide-y border bg-card">
              {steps.map(({ number, title, text, cue }) => (
                <li
                  key={number}
                  className="grid gap-x-5 gap-y-2 px-4 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:px-6 sm:py-6"
                >
                  <span className="row-span-3 font-heading text-2xl font-semibold tracking-tight text-primary/70 sm:text-3xl">
                    {number}
                  </span>
                  <h3 className="font-heading text-base font-semibold tracking-tight sm:text-lg">
                    {title}
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {text}
                  </p>
                  <p className="text-xs font-medium text-foreground/75">
                    {cue}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="focus-title"
            className="grid gap-5 border-t py-9 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center"
          >
            <div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <Timer className="size-4 text-primary" aria-hidden="true" />
                Focus in intervals
              </div>

              <h2
                id="focus-title"
                className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Study with the Pomodoro technique
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                Pomodoro is a time-management method that breaks focused work
                into short sessions, with brief rests between them. Choose one
                lesson or question, focus on it for a set interval, then step
                away for a short break. After a few rounds, take a longer rest.
                Spellbook will include a built-in Pomodoro timer so you can keep
                a study session moving without needing a separate timer.
              </p>
            </div>
            <div
              className="border bg-card p-5"
              aria-label="Example Pomodoro cycle"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                A flexible rhythm
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid size-11 place-items-center border font-mono text-sm font-semibold">
                  25
                </span>
                <div className="text-sm">
                  <p className="font-medium">Focus</p>
                  <p className="text-xs text-muted-foreground">minutes</p>
                </div>
                <span className="text-muted-foreground" aria-hidden="true">
                  →
                </span>
                <span className="grid size-11 place-items-center border bg-muted/40 font-mono text-sm font-semibold">
                  5
                </span>
                <div className="text-sm">
                  <p className="font-medium">Rest</p>
                  <p className="text-xs text-muted-foreground">minutes</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                A common starting point; adjust the intervals to suit your
                focus.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="ambience-title"
            className="grid gap-5 border-t py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10"
          >
            <div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <Waves className="size-4 text-primary" aria-hidden="true" />
                Set the atmosphere
              </div>

              <h2
                id="ambience-title"
                className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Sound for a quieter study space
              </h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-muted-foreground">
                Some people focus better with a steady background sound; others
                prefer music. Spellbook will offer a built-in audio player with
                ambience such as rain, waterfalls, and flowing rivers, alongside
                lo-fi music for a more melodic backdrop. Use it when it helps
                you settle in, or keep it off when silence works better.
              </p>
              <div
                className="mt-4 flex flex-wrap gap-2"
                aria-label="Planned audio options"
              >
                {[
                  { icon: Bell, label: "Pomodoro Bell" },
                  { icon: Waves, label: "Soundscapes" },
                  { icon: Music2, label: "Lo-fi Music" },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 border bg-card px-3 py-2 text-xs font-medium"
                  >
                    <Icon
                      className="size-3.5 text-primary"
                      aria-hidden="true"
                    />{" "}
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="study-title"
            className="grid lg:grid-cols-2 gap-4 border-t pt-10"
          >
            <div className="border bg-muted/20 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center bg-primary text-primary-foreground">
                  <NotebookPen className="size-4" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-lg font-semibold">
                  Keep a small study note
                </h2>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Spellbook does not currently save lesson progress or notes. If
                it helps, keep your own notes wherever you prefer: capture the
                main idea, an example that made it clearer, an open question,
                and what you want to try next.
              </p>
            </div>
            <div className="border bg-muted/20 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center bg-primary text-primary-foreground">
                  <CircleHelp className="size-4" aria-hidden="true" />
                </span>
                <h2 className="font-heading text-lg font-semibold">
                  When you feel stuck
                </h2>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Find the exact sentence, term, or step that stopped making
                sense. Break it into a smaller question, revisit a prerequisite,
                and try a different example. It is also fine to use other
                references; treat Spellbook as a helpful route through your
                learning, not your only source.
              </p>
            </div>
          </section>

          <section className="mt-5 w-full flex justify-between items-center text-sm font-medium">
            <Link
              href="/docs/about-the-author"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <ArrowLeft className="size-4 text-primary" aria-hidden="true" />
              About the author
            </Link>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
