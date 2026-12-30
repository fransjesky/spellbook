import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Code2,
  GitBranch,
  GitPullRequest,
  Layers3,
  UserRound,
  CircleDot,
  Route,
} from "lucide-react";
import { Footer } from "@/components/footer";

const documents = [
  {
    href: "/docs/platform",
    icon: Layers3,
    eyebrow: "Platform guide",
    title: "How Spellbook is built",
    description:
      "Explore the application structure, technologies, design choices, and features that make up the platform.",
  },
  {
    href: "/docs/about-spellbook",
    icon: BookOpen,
    eyebrow: "Getting started",
    title: "About Spellbook",
    description:
      "Learn what Spellbook is for, why it exists, and how the project is intended to grow over time.",
  },
  {
    href: "/docs/how-to-use",
    icon: BookOpenCheck,
    eyebrow: "Getting started",
    title: "How to use the library",
    description:
      "A practical guide to choosing a topic, working through lessons, and making your learning stick.",
  },
  {
    href: "/docs/about-the-author",
    icon: UserRound,
    eyebrow: "Getting started",
    title: "About the author",
    description:
      "The background, interests, and personal motivation behind building Spellbook.",
  },
];

export default function DocsPage() {
  return (
    <>
      <main className="relative mx-auto w-full max-w-7xl pt-5 pb-10">
        <article className="max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-sm font-medium">
            <BookOpen className="size-4 text-primary" aria-hidden="true" />
            Spellbook documentation
          </div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Documentation overview
          </h1>
          <p className="mt-5 text-muted-foreground">
            This is the guide to Spellbook as a platform and as a learning
            project. It covers how the site is put together, what the project is
            trying to make possible, how to get value from its library, and the
            person and experience behind it. Each topic has its own guide so you
            can read the part that is useful to you and return to the others
            later.
          </p>

          <section
            aria-labelledby="docs-index-title"
            className="mt-10 py-10 border-t"
          >
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Route className="size-4 text-primary" aria-hidden="true" />
                  Documentation map
                </div>
                <h2
                  id="docs-index-title"
                  className="mt-1 font-heading text-2xl font-semibold tracking-tight"
                >
                  Choose a guide
                </h2>
              </div>
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {documents.map(
                ({ href, icon: Icon, eyebrow, title, description }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-white">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            {eyebrow}
                          </p>
                          <h3 className="font-heading text-lg font-semibold">
                            {title}
                          </h3>
                        </div>
                      </div>
                      <ArrowRight
                        className="mt-1 size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {description}
                    </p>
                  </Link>
                ),
              )}
            </div>
          </section>

          <section
            aria-labelledby="reading-order-title"
            className="border bg-muted/20 p-5"
          >
            <div className="flex items-start gap-3">
              <Code2
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <h2
                  id="reading-order-title"
                  className="font-heading text-lg font-semibold"
                >
                  Where should I begin?
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  If you are new to Spellbook, start with About Spellbook, then
                  read How to use the library. Visit the platform guide if you
                  are curious about the implementation, or About the author for
                  the story behind the project.
                </p>
                <Link
                  href="/docs/about-spellbook"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                >
                  Start with About Spellbook
                  <ArrowRight
                    className="size-4 text-primary"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="open-source-title"
            className="mt-10 py-10 border-t"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <GitBranch className="size-4 text-primary" aria-hidden="true" />
              Open source
            </div>
            <h2
              id="open-source-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight"
            >
              Built in the open
            </h2>
            <p className="mt-3 text-muted-foreground">
              Spellbook is an open-source project. You can explore the source,
              follow its development, and contribute through the GitHub
              repository. The project is released under the MIT License.
            </p>
            <div className="mt-5 p-5 border bg-card">
              <h3 className="font-heading text-base font-semibold">
                MIT License
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Copyright © 2026 Frans Jesky
              </p>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <p>
                  Permission is hereby granted, free of charge, to any person
                  obtaining a copy of this software and associated documentation
                  files (the “Software”), to deal in the Software without
                  restriction, including without limitation the rights to use,
                  copy, modify, merge, publish, distribute, sublicense, and/or
                  sell copies of the Software, and to permit persons to whom the
                  Software is furnished to do so, subject to the following
                  conditions:
                </p>
                <p>
                  The above copyright notice and this permission notice shall be
                  included in all copies or substantial portions of the
                  Software.
                </p>
                <p className="text-xs">
                  THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY
                  KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
                  WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
                  PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
                  COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
                  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
                  OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
                  SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                </p>
              </div>
            </div>
            <div className="mt-5">
              <a
                href="https://github.com/fransjesky/spellbook"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <GitBranch className="size-4" aria-hidden="true" /> View
                repository
              </a>
            </div>
          </section>

          <section
            aria-labelledby="contributing-title"
            className="py-10 border-t"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <GitPullRequest
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Contributing
            </div>
            <h2
              id="contributing-title"
              className="mt-3 font-heading text-2xl font-semibold tracking-tight"
            >
              Help make the library better
            </h2>
            <p className="mt-3 text-muted-foreground">
              Corrections, clearer explanations, missing context, and useful new
              material are welcome. Before opening a pull request, read the
              contribution and commit guidance in the{" "}
              <a
                href="https://github.com/fransjesky/spellbook#commit-conventions"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                repository README
              </a>
              . Spellbook uses these commit prefixes:
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {[
                ["spell:", "New lessons or documentation"],
                ["enchant:", "Improvements and refinements"],
                ["arcane:", "Deep technical concepts"],
                ["mend:", "Fixes and factual corrections"],
              ].map(([prefix, meaning]) => (
                <li
                  key={prefix}
                  className="flex items-center gap-3 rounded-lg border bg-card px-4 py-3 text-sm"
                >
                  <code className="font-mono font-semibold text-primary">
                    {prefix}
                  </code>
                  <span className="text-muted-foreground">{meaning}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-7 text-sm font-semibold">
              Make each change reviewable
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-primary">
              <li>
                Keep a pull request focused, explain the reason for the change,
                and link a related issue when there is one.
              </li>
              <li>
                For lesson edits, check technical claims and include trustworthy
                references when they help readers verify the material.
              </li>
              <li>
                For larger changes, open an issue or discussion first so the
                direction can be agreed before substantial work begins.
              </li>
              <li>
                Run the relevant project checks and describe what you verified
                in the pull request.
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="reading-order-title"
            className="border bg-muted/20"
          >
            <div className="border border-primary/20 bg-primary/5 p-5">
              <h3 className="font-heading text-base font-semibold">
                Human understanding matters here
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Spellbook is built with minimal AI assistance. AI tools may help
                with a task, but contributors are responsible for understanding,
                checking, and standing behind every change they submit.
                Vibe-coded pull requests—generated changes submitted without
                careful review, validation, or a clear explanation—will be
                rejected. Keep the work intentional, technically sound, and
                useful to learners.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="accuracy-title"
            className="mt-10 pt-10 border-t"
          >
            <h2
              id="accuracy-title"
              className="font-heading text-2xl font-semibold tracking-tight"
            >
              Accuracy, scope, and feedback
            </h2>
            <p className="mt-3 text-muted-foreground">
              Lessons reflect personal study and research. They may be
              incomplete, simplified, or occasionally incorrect, and they are
              not a substitute for official documentation or professional
              advice. When a topic is version-sensitive, check the current
              primary source and note which version or date your explanation
              applies to.
            </p>
            <p className="mt-3 text-muted-foreground">
              If you find an issue, share the page or file, what seems wrong,
              and a reliable reference or suggested correction when possible.
              Use the repository’s GitHub issues for discussion and pull
              requests for a concrete change. Please do not include passwords,
              private keys, or other secrets in public issues.
            </p>
          </section>

          <section className="mt-5 w-full flex justify-between items-center text-sm font-medium">
            <Link
              href="https://github.com/fransjesky/spellbook/issues"
              className="inline-flex items-center gap-1.5 text-right hover:underline"
            >
              <CircleDot className="size-4 text-primary" aria-hidden="true" />
              Open a GitHub issue
            </Link>

            <Link
              href="/docs/platform"
              className="inline-flex items-center gap-1.5 text-right hover:underline"
            >
              Platform guide
              <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
