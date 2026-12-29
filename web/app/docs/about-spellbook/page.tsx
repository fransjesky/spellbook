import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  PersonEllipse,
  Check,
  CircleChevronsRight,
  Compass,
  UsersRoundCollaboration,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  Goal,
  Sprout,
  Orbit,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Footer } from "@/components/footer";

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
    <>
      <main className="relative z-10 mx-auto w-full max-w-7xl pt-5 pb-10">
        <article className="max-w-7xl">
          <header>
            <div className="mb-5 flex items-center gap-2 text-sm font-medium">
              <CircleChevronsRight
                className="size-4 text-primary"
                aria-hidden="true"
              />
              The story behind the project
            </div>

            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              About <span className="text-primary">Spellbook</span>
            </h1>
            <p className="mt-5 text-muted-foreground">
              Spellbook is a learning library built to bring useful material
              into one place and make it easier to study with continuity. It is
              both a platform for sharing organized learning resources and a
              personal project shaped by the process of learning them.
            </p>
          </header>

          <section
            aria-labelledby="philosophy-title"
            className="mt-10 grid overflow-hidden border md:grid-cols-[minmax(0,1fr)_18rem]"
          >
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <PersonEllipse
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                Philosophy
              </div>
              <h2
                id="philosophy-title"
                className="mt-4 max-w-2xl font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Education should be open to everyone.
              </h2>
              <p className="mt-4 text-muted-foreground">
                I believe everyone deserves the opportunity and the right to
                learn. Education is an important part of life, and access to
                useful learning material should not depend on someone being able
                to pay for it. That is why I made Spellbook free to use and open
                source.
              </p>
              <p className="mt-3 text-muted-foreground">
                I hope this project can help people explore subjects, build
                knowledge, and keep learning at their own pace. Sharing what we
                learn can make learning more accessible to others.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-8 border-t bg-primary p-6 text-primary-foreground md:border-l md:border-t-0 sm:p-8">
              <BookOpen className="size-7" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
                  The belief behind it
                </p>
                <p className="mt-3 font-heading text-xl font-semibold leading-snug">
                  Learning should be something we can share.
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="privacy-title"
            className="mt-5 grid border md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]"
          >
            <div className="border-b p-6 md:border-b-0 md:border-r sm:p-8">
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <ShieldCheck
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                Privacy by design
              </div>
              <h2
                id="privacy-title"
                className="mt-2 font-heading text-2xl font-semibold tracking-tight"
              >
                Learn without an account.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Respecting people’s privacy is part of how I want Spellbook to
                work.
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-muted-foreground">
                Spellbook does not require an account or login. The current
                platform has no account system, analytics, or learning-progress
                tracking, and it does not ask you to submit personal information
                to use the library. Your study is not tied to a cloud profile.
              </p>
              <p className="mt-4 text-muted-foreground">
                The browser does remember a small number of interface
                preferences, such as the selected theme and whether the sidebar
                is collapsed. These are stored in browser site data. Clearing
                that data resets those preferences. Spellbook does not currently
                save lesson progress; if local progress tracking is added later,
                the intention is to keep it in your browser rather than require
                an account.
              </p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2 border bg-card px-3 py-2.5 text-sm">
                  <LockKeyhole
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  No account or login
                </div>
                <div className="flex items-center gap-2 border bg-card px-3 py-2.5 text-sm">
                  <Check
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  Preferences stay in your browser
                </div>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="why-title"
            className="mt-14 grid gap-6 border-t py-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <UsersRoundCollaboration
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                Who it is for
              </div>
              <h2
                id="why-title"
                className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                For curious learners at every stage
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Spellbook is for anyone who wants a clearer way to explore
                technical subjects: someone starting with the fundamentals, a
                student connecting ideas across a course, or a developer
                returning to familiar topics and learning beyond their current
                specialty. You do not need to arrive with a complete plan or
                advanced experience.
              </p>
              <p>
                The library is intended to support self-directed study at
                different stages. Start with a question, follow a useful path
                when one is available, and revisit ideas as your understanding
                develops. Spellbook will keep growing with the people and
                subjects it serves.
              </p>
            </div>
          </section>

          <section aria-labelledby="purpose-title" className="border-t py-10">
            <div className="mb-5 flex items-center gap-2 text-sm font-medium">
              <Goal className="size-4 text-primary" aria-hidden="true" />
              The purpose
            </div>
            <h2
              id="purpose-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              A library that supports steady learning
            </h2>
            <p className="mt-3 text-muted-foreground">
              Find a subject, follow a useful order, and return to earlier ideas
              as your understanding grows.
            </p>

            <div className="mt-6 grid lg:grid-cols-3 gap-2 lg:gap-4">
              {values.map(({ icon: Icon, title, body }) => (
                <section
                  key={title}
                  className="grid border gap-4 p-4 grid-cols-[2.25rem_1fr] sm:gap-4 sm:p-5"
                >
                  <span className="grid size-10 place-items-center bg-primary text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-heading text-base font-semibold">
                      {title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="ongoing-title"
            className="grid gap-5 border p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:p-8"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <Sprout className="size-4 text-primary" aria-hidden="true" />A
                work in progress
              </div>

              <h2
                id="ongoing-title"
                className="mt-2 font-heading text-2xl font-semibold tracking-tight"
              >
                An evolving project
              </h2>
              <p className="mt-3 text-muted-foreground">
                Spellbook is not a finished curriculum. It will change as I
                study, learn from mistakes, and find better ways to explain a
                topic. Some areas will be more complete than others, and new
                material will be added over time. The site is a practical tool
                for learning as well as a place to share it.
              </p>
            </div>
            <span className="grid size-10 place-items-center border bg-primary text-white">
              <Orbit className="size-5" aria-hidden="true" />
            </span>
          </section>

          <section className="mt-5 w-full flex justify-between items-center text-sm font-medium">
            <Link
              href="/docs/platform"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <ArrowLeft className="size-4 text-primary" aria-hidden="true" />
              Platform guide
            </Link>

            <Link
              href="/docs/about-the-author"
              className="inline-flex items-center gap-1.5 text-right hover:underline"
            >
              About the author
              <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
