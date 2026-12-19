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
import { Textarea } from "@/components/ui/textarea";
import { TerminalIcon, BookOpenText, CircleArrowRight } from "lucide-react";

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
        <div className="mx-auto h-[calc(100dvh-4rem)] w-full max-w-5xl flex flex-col justify-center items-center @md:flex-row">
          <div className="w-full grid grid-cols-1 gap-10">
            <section>
              <div className="flex gap-2 text-4xl font-bold font-heading">
                <h1>Learn.</h1>
                <h1>Practice.</h1>
                <h1 className="text-violet-400">Build.</h1>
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
                            Finished `dev` profile target(s) in 0.42s
                          </CodeBlockLine>
                          <CodeBlockLine></CodeBlockLine>
                          <CodeBlockLine>
                            <span className="text-orange-400">$ </span>
                            {CommandLines(1)[0]}
                          </CodeBlockLine>
                          <CodeBlockLine className="text-muted-foreground">
                            Finished `dev` profile target(s) in 0.02s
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
                    <Button variant="outline">
                      Start Lesson
                      <CircleArrowRight data-icon="inline-end" />
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
