import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  UserRound,
  ArrowUpRight,
  Briefcase,
  BookOpen,
  Code2,
  GraduationCap,
  Heart,
  Lens,
  Mail,
} from "lucide-react";
import { Footer } from "@/components/footer";

const contactLinks = [
  {
    label: "LinkedIn",
    detail: "Connect professionally",
    href: "https://www.linkedin.com/in/fransjesky",
    icon: Briefcase,
    primary: true,
  },
  {
    label: "GitHub",
    detail: "Explore my projects",
    href: "https://github.com/fransjesky",
    icon: Code2,
  },
  {
    label: "Email",
    detail: "email@jesky.dev",
    href: "mailto:email@jesky.dev",
    icon: Mail,
  },
];

export default function AboutTheAuthorPage() {
  return (
    <>
      <main className="relative z-10 mx-auto w-full max-w-7xl pt-5 pb-10">
        <article>
          <header className="grid gap-8 border-b pb-9 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-12">
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <UserRound className="size-4 text-primary" aria-hidden="true" />
                The person behind the project
              </div>

              <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                About <span className="text-primary">The Author</span>
              </h1>
              <p className="mt-5 text-muted-foreground">
                I’m Frans Jesky, a software engineer and computer science
                student. Spellbook grew from the way I like to learn: follow a
                question, connect ideas, and make a place to return to them.
              </p>
            </div>

            <aside
              className="border bg-card p-5"
              aria-label="About Frans Jesky"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                A little context
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center bg-primary/10 text-primary">
                    <Code2 className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Software engineer</p>
                    <p className="text-xs text-muted-foreground">
                      5+ years of experience
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center bg-primary/10 text-primary">
                    <GraduationCap className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">
                      Computer science student
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Still learning, still building
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </header>

          <section
            aria-labelledby="journey-title"
            className="grid gap-6 border-b py-9 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <Code2 className="size-4 text-primary" aria-hidden="true" />
                My technical journey
              </div>

              <h2
                id="journey-title"
                className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                From building interfaces to exploring what’s beneath them
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Working as a software engineer for mora than five years has
                taught me to think about how software feels to use as well as
                how it is put together. I enjoy shaping an interface into
                something clear, useful, and considered.
              </p>
              <p>
                Studying computer science gives me room to revisit fundamentals
                and look beyond the interface: how programming languages express
                ideas, how systems behave, and how the pieces of computing fit
                together. I’m interested in the field broadly, and I expect my
                understanding to keep changing as I learn.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="origin-title"
            className="grid overflow-hidden border md:grid-cols-[minmax(0,1fr)_18rem]"
          >
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <BookOpen className="size-4 text-primary" aria-hidden="true" />
                Why Spellbook began
              </div>

              <h2
                id="origin-title"
                className="mt-3 max-w-2xl font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                A study space, and a way back into the craft
              </h2>
              <div className="mt-4 max-w-3xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                <p>
                  I have always wanted a firmer grasp of technical fundamentals,
                  which keeps me learning. I also know how difficult it can be
                  to stay focused when useful material is scattered across
                  tutorials, articles, and documentation. Spellbook grew from
                  the idea of bringing that learning together in one place, with
                  a calmer environment that helps me stay with a subject longer.
                </p>
                <p>
                  After years away from coding, I wanted a meaningful project to
                  help me find my rhythm again while learning. I value the craft
                  of building things carefully, so I try to write and understand
                  the code myself, using AI sparingly. I believe steady,
                  attentive work leads to better results, and I hope Spellbook
                  can be useful to others as well as a source of inspiration to
                  keep learning.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 border-t bg-primary p-6 text-primary-foreground md:border-l md:border-t-0 sm:p-8">
              <Heart className="size-6" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
                  What keeps it growing
                </p>
                <p className="mt-3 font-heading text-xl font-semibold leading-snug sm:text-2xl">
                  Stay curious. Start with the basics. Share what helps.
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="approach-title"
            className="grid gap-6 border-b py-9 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12"
          >
            <div>
              <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                <Lens className="size-4 text-primary" aria-hidden="true" />
                How I approach the project
              </div>

              <h2
                id="approach-title"
                className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Built as a learning practice
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              <p>
                Spellbook is a work in progress, shaped by the subjects I’m
                studying and the explanations I find useful. I want it to make
                learning feel more connected while staying honest about what I
                know and what I’m still figuring out.
              </p>
              <p>
                I believe education should be accessible, and I care about
                respecting people’s privacy. That is why Spellbook is free and
                open source, with no account needed to use the library. I hope
                it can be useful to others while continuing to help me learn.
              </p>
            </div>
          </section>

          <section aria-labelledby="contact-title" className="py-9">
            <div className="grid gap-5 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:items-end">
              <div>
                <p className="text-sm font-medium text-primary">Get in touch</p>
                <h2
                  id="contact-title"
                  className="mt-2 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Find me around the web
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                Connect with me on LinkedIn, explore my work on GitHub, or send
                a direct email.
              </p>
            </div>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {contactLinks.map(
                ({ label, detail, href, icon: Icon, primary }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("https://")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`group flex min-h-20 items-center gap-3 border p-4 transition-colors ${primary ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90" : "bg-card hover:bg-muted/50"}`}
                    >
                      <span
                        className={`grid size-9 shrink-0 place-items-center ${primary ? "bg-primary-foreground/15" : "bg-primary/10 text-primary"}`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">
                          {label}
                        </span>
                        <span
                          className={`mt-0.5 block truncate text-xs ${primary ? "text-primary-foreground/75" : "text-muted-foreground"}`}
                        >
                          {detail}
                        </span>
                      </span>
                      {href.startsWith("https://") && (
                        <ArrowUpRight
                          className="size-4 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </section>

          <nav
            aria-label="Documentation pages"
            className="flex items-center justify-between gap-4 border-t pt-5 text-sm font-medium"
          >
            <Link
              href="/docs/about-spellbook"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <ArrowLeft className="size-4 text-primary" aria-hidden="true" />
              About Spellbook
            </Link>
            <Link
              href="/docs/how-to-use"
              className="inline-flex items-center gap-1.5 text-right hover:underline"
            >
              How to use the library
              <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
