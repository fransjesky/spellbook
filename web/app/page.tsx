"use client";

import { ModeToggle } from "@/components/theme-toggle";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";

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
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { Button } from "@/components/ui/button";

import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import { Kbd, KbdGroup } from "@/components/ui/kbd";

import { Separator } from "@/components/ui/separator";

import {
  TerminalIcon,
  BookOpenText,
  ArrowRight,
  Search,
  LayoutGrid,
} from "lucide-react";

export default function Home() {
  const codes = `fn main() {
    let language: &str = "Rust";
    let mut lessons_completed: u8 = 0;

    lessons_completed += 1;

    println!("Learn {language}. Practice. Build. 🦀");
    println!("Lessons completed: {lessons_completed}");
  }`;
  const codeLines = useHighlightedCode(codes, "rust");

  const commands = ["cargo build", "cargo run"];
  const CommandLines = (index: number) => {
    return useHighlightedCode(commands[index], "bash");
  };

  return (
    <>
      <div className="h-16 flex mx-8 justify-between items-center">
        <span className="font-heading font-medium">Spellbook</span>
        <ModeToggle />
      </div>
      <main className="container">
        <div className="mx-auto h-[calc(100dvh-4rem)] w-full max-w-6xl flex flex-col justify-center items-center @md:flex-row">
          <div className="w-full flex gap-10">
            <section>
              <div className="flex gap-2 text-4xl font-bold font-heading">
                <h1>Learn.</h1>
                <h1>Practice.</h1>
                <h1 className="text-primary">Build.</h1>
              </div>
              <p className="mt-2 text-gray-400">
                A personal library of technical knowledge. Explore programming
                languages, computer science, and the technologies that shapes
                our world.
              </p>
              <div className="mt-8">
                <Card>
                  <CardHeader>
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
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h1 className="text-xl font-heading font-bold">
                        Variables and Mutability
                      </h1>
                      <p className="my-4 text-gray-400">
                        Learn how Rust handles variables, mutability, and
                        variable shadowing.
                      </p>
                    </div>
                    <div>
                      <CodeBlock className="text-xs">
                        <CodeBlockHeader className="flex justify-between">
                          <CodeBlockTitle className="text-muted-foreground font-heading">
                            src/main.rs
                          </CodeBlockTitle>
                          <span
                            className="flex items-center gap-1.5"
                            aria-hidden="true"
                          >
                            <span className="size-2.5 rounded-full bg-green-500" />
                            <span className="size-2.5 rounded-full bg-yellow-500" />
                            <span className="size-2.5 rounded-full bg-red-500" />
                          </span>
                        </CodeBlockHeader>
                        <CodeBlockContent lineNumbers>
                          {codeLines.map((line, index) => (
                            <CodeBlockLine key={index}>{line}</CodeBlockLine>
                          ))}
                        </CodeBlockContent>
                      </CodeBlock>
                    </div>
                    <div className="mt-4">
                      <CodeBlock className="text-xs">
                        <CodeBlockHeader className="flex justify-between">
                          <CodeBlockTitle className="font-heading">
                            <TerminalIcon />
                            Terminal
                          </CodeBlockTitle>
                          <span
                            className="flex items-center gap-1.5"
                            aria-hidden="true"
                          >
                            <span className="size-2.5 rounded-full bg-green-500" />
                            <span className="size-2.5 rounded-full bg-yellow-500" />
                            <span className="size-2.5 rounded-full bg-red-500" />
                          </span>
                        </CodeBlockHeader>
                        <CodeBlockContent>
                          <CodeBlockLine>
                            <span className="text-orange-400">$ </span>
                            {CommandLines(0)[0]}
                          </CodeBlockLine>
                          <CodeBlockLine className="text-emerald-400">
                            Compiling rust_fundamentals v0.1.0
                          </CodeBlockLine>
                          <CodeBlockLine className="text-muted-foreground">
                            Finished `dev` profile [unoptimized + debuginfo]
                            target(s) in 0.42s
                          </CodeBlockLine>
                          <CodeBlockLine></CodeBlockLine>
                          <CodeBlockLine>
                            <span className="text-orange-400">$ </span>
                            {CommandLines(1)[0]}
                          </CodeBlockLine>
                          <CodeBlockLine className="text-muted-foreground">
                            Finished `dev` profile [unoptimized + debuginfo]
                            target(s) in 0.02s
                          </CodeBlockLine>
                          <CodeBlockLine className="text-muted-foreground">
                            Running `target/debug/rust_fundamentals`
                          </CodeBlockLine>
                          <CodeBlockLine></CodeBlockLine>
                          <CodeBlockLine>
                            Learn Rust. Practice. Build. 🦀
                          </CodeBlockLine>
                          <CodeBlockLine>Lessons completed: 1</CodeBlockLine>
                        </CodeBlockContent>
                      </CodeBlock>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <div className="flex items-center">
                      <BookOpenText />
                      <div className="mx-4">
                        <h3 className="font-heading">Rust</h3>
                        <p className="text-xs text-muted-foreground">
                          19 chapters
                        </p>
                      </div>
                    </div>
                    <Button variant="default">
                      Start Lesson
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </section>
            <Separator orientation="vertical" className="h-full" />
            <section>
              <div className="h-full flex items-center">
                <div className="w-full">
                  <Field>
                    <FieldLabel
                      htmlFor="explore-library"
                      className="font-heading font-medium text-lg"
                    >
                      Explore the library
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupAddon align="inline-start">
                        <Search />
                      </InputGroupAddon>
                      <InputGroupInput
                        id="explore-library"
                        placeholder="Search lessons, topics, or concepts..."
                      />
                      <InputGroupAddon align="inline-end">
                        <KbdGroup>
                          <Kbd>⌘</Kbd>
                          <span>+</span>
                          <Kbd>K</Kbd>
                        </KbdGroup>
                      </InputGroupAddon>
                    </InputGroup>
                    <Button variant="default">
                      <LayoutGrid data-icon="inline-start" />
                      Browse all topics
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                  </Field>
                  <div className="my-6">
                    <h1 className="font-heading font-medium text-lg">
                      Explore by Category
                    </h1>
                    <div className="mt-2 grid grid-cols-2 gap-8">
                      <Card className="relative mx-auto w-full max-w-sm pt-0">
                        <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                        <img
                          src="01.jpg"
                          alt="Event cover"
                          className="relative z-20 aspect-video w-full object-cover grayscale brightness-150 dark:brightness-40"
                        />
                        <CardHeader>
                          <CardTitle>Programming Languages</CardTitle>
                          <CardDescription>
                            Learn languages through their syntax, core concepts,
                            idioms, and practical examples.
                          </CardDescription>
                        </CardHeader>
                      </Card>
                      <Card className="relative mx-auto w-full max-w-sm pt-0">
                        <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                        <img
                          src="02.jpg"
                          alt="Event cover"
                          className="relative z-20 aspect-video w-full object-cover grayscale brightness-150 dark:brightness-40"
                        />
                        <CardHeader>
                          <CardTitle>Computer Science</CardTitle>
                          <CardDescription>
                            Understand the ideas behind computing, from
                            algorithms and data structures to operating systems.
                          </CardDescription>
                        </CardHeader>
                      </Card>
                      <Card className="relative mx-auto w-full max-w-sm pt-0">
                        <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                        <img
                          src="03.jpg"
                          alt="Event cover"
                          className="relative z-20 aspect-video w-full object-cover grayscale brightness-150 dark:brightness-40"
                        />
                        <CardHeader>
                          <CardTitle>Networking and Systems</CardTitle>
                          <CardDescription>
                            Explore how computers communicate and how the
                            systems behind software work.
                          </CardDescription>
                        </CardHeader>
                      </Card>
                      <Card className="relative mx-auto w-full max-w-sm pt-0">
                        <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
                        <img
                          src="04.jpg"
                          alt="Event cover"
                          className="relative z-20 aspect-video w-full object-cover grayscale brightness-150 dark:brightness-40"
                        />
                        <CardHeader>
                          <CardTitle>Cloud and Cybersecurity</CardTitle>
                          <CardDescription>
                            Learn how to build, deploy, and protect applications
                            and infrastructure in the cloud.
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
