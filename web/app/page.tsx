"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Code2,
  Cpu,
  Network,
  NotebookTabs,
  Search,
  ShieldCheck,
  Sparkles,
  TerminalIcon,
} from "lucide-react";

import { ModeToggle } from "@/components/theme-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";

const categories = [
  {
    title: "Programming Languages",
    description:
      "Learn languages through their syntax, core concepts, idioms, and practical examples.",
    image: "/01.jpg",
    imageAlt: "A code editor open on a desktop monitor",
    icon: Code2,
  },
  {
    title: "Computer Science",
    description:
      "Explore the ideas behind computing, from algorithms and data structures to operating systems.",
    image: "/02.jpg",
    imageAlt: "A close-up of a computer processor",
    icon: Cpu,
  },
  {
    title: "Networking & Systems",
    description:
      "See how computers communicate and how the systems behind software work.",
    image: "/03.jpg",
    imageAlt: "Network cables connected to a router",
    icon: Network,
  },
  {
    title: "Cloud & Cybersecurity",
    description:
      "Understand cloud infrastructure, secure practices, and the principles of protecting software.",
    image: "/04.jpg",
    imageAlt: "Rows of servers in a data center",
    icon: ShieldCheck,
  },
];

interface SourceCodeProps {
  codes: ReturnType<typeof useHighlightedCode>;
}

const SourceCode = ({ codes }: SourceCodeProps) => (
  <CodeBlock className="text-xs bg-gray-100">
    <CodeBlockHeader className="justify-between border-b dark:border-white/5 pb-3">
      <CodeBlockTitle className="font-heading">src/main.rs</CodeBlockTitle>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-rose-400" />
      </span>
    </CodeBlockHeader>
    <CodeBlockContent lineNumbers className="leading-relaxed">
      {codes.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  </CodeBlock>
);

const TerminalPreview = () => (
  <CodeBlock className="text-xs bg-gray-100">
    <CodeBlockHeader className="justify-between border-b dark:border-white/5 pb-3">
      <CodeBlockTitle className="font-heading">
        <TerminalIcon aria-hidden="true" /> Terminal
      </CodeBlockTitle>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-rose-400" />
      </span>
    </CodeBlockHeader>
    <CodeBlockContent className="space-y-1 leading-relaxed">
      <CodeBlockLine>
        <span className="text-orange-500 mr-2">$</span>
        {useHighlightedCode("cargo run", "bash")}
      </CodeBlockLine>
      <CodeBlockLine className="text-emerald-400">
        Compiling rust_fundamentals...
      </CodeBlockLine>
      <CodeBlockLine className="text-muted-foreground">
        Finished in 0.42s
      </CodeBlockLine>
      <CodeBlockLine className="mt-2 text-foreground">
        Learn Rust. Practice. Build. 🦀
      </CodeBlockLine>
      <CodeBlockLine className="text-foreground">
        Lessons completed: 1
      </CodeBlockLine>
    </CodeBlockContent>
  </CodeBlock>
);

export default function Home() {
  const code = `fn main() {
  let language = "Rust";
  let mut lessons_completed = 0;

  lessons_completed += 1;

  println!("Learn {language}. Practice. Build. 🦀");
  println!("Lessons completed: {lessons_completed}");
}`;
  const codeLines = useHighlightedCode(code, "rust");

  return (
    <div className="min-h-svh bg-background">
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

      <main
        id="home"
        className="container h-[calc(100svh-4rem)] max-w-7xl py-18 flex flex-col justify-center"
      >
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
              Build lasting technical knowledge, one clear lesson at a time.
              Explore programming, computer science, and the systems that shape
              our world.
            </p>
          </div>
          <a
            href="#library"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Explore library <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </section>

        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
          <section aria-labelledby="featured-title" className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Featured learning path
            </div>
            <Card className="border-border/80 bg-card shadow-xl shadow-black/5 dark:shadow-black/20">
              <CardHeader className="gap-4 border-b border-border/70 pb-5">
                <CardTitle>
                  <Breadcrumb>
                    <BreadcrumbList className="text-xs">
                      <BreadcrumbItem>
                        <BreadcrumbLink>Rust</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Fundamentals</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </CardTitle>
                <CardAction className="text-xs">Chapter 01 / 19</CardAction>
                <div>
                  <h2
                    id="featured-title"
                    className="font-heading text-xl font-semibold sm:text-2xl"
                  >
                    Variables and Mutability
                  </h2>
                  <CardDescription className="mt-2 max-w-lg leading-6">
                    Learn how Rust handles variables, mutability, and variable
                    shadowing.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <SourceCode codes={codeLines} />
                <TerminalPreview />
              </CardContent>
              <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-10 place-items-center rounded-lg bg-primary text-white">
                    <BookOpenText className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading font-semibold">Rust</p>
                    <p className="text-xs text-muted-foreground">19 chapters</p>
                  </div>
                </div>
                <Button variant="default">
                  Start Lesson
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          </section>

          <section
            id="library"
            aria-labelledby="library-title"
            className="min-w-0 scroll-mt-24"
          >
            <div className="mb-5 flex flex-col gap-1">
              <h2
                id="library-title"
                className="font-heading text-2xl font-semibold tracking-tight"
              >
                Explore the library
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                Find a subject and follow your curiosity.
              </p>
            </div>

            <label htmlFor="library-search" className="sr-only">
              Search library categories
            </label>
            <InputGroup className="mb-6 h-11 rounded-xl bg-card shadow-sm focus-within:ring-2 focus-within:ring-ring/50">
              <InputGroupAddon align="inline-start">
                <Search
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </InputGroupAddon>
              <InputGroupInput
                id="library-search"
                type="search"
                placeholder="Search lessons..."
                autoComplete="off"
              />
            </InputGroup>

            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-heading text-base font-semibold">
                Browse by category
              </h3>
              <span className="text-xs text-muted-foreground">
                {categories.length} subjects
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <article
                    key={category.title}
                    className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm"
                  >
                    <div className="relative aspect-[2.15/1] overflow-hidden bg-muted">
                      <Image
                        src={category.image}
                        alt={category.imageAlt}
                        fill
                        sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 42vw, (min-width: 640px) 44vw, 100vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/10" />
                      <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-xl border border-white/20 bg-black/35 text-white shadow-sm backdrop-blur-md">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-heading text-base font-semibold leading-snug">
                        {category.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-5 text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
