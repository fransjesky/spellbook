import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";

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

import { SourceCodePreview } from "./source-code-preview";
import { TerminalPreview } from "./terminal-preview";

const source = `fn main() {
  let language = "Rust";
  let mut lessons_completed = 0;

  lessons_completed += 1;

  println!("Learn {language}. Practice. Build. 🦀");
  println!("Lessons completed: {lessons_completed}");
}`;

export const FeaturedLessonSection = () => (
  <section
    id="featured-path"
    aria-labelledby="featured-title"
    className="min-w-0 scroll-mt-24"
  >
    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
      <span className="size-1.5  rounded-full bg-primary" />
      Rust learning path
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
            className="font-heading text-lg lg:text-xl font-semibold sm:text-2xl"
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
        <SourceCodePreview source={source} />
        <TerminalPreview />
      </CardContent>
      <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="grid size-10 place-items-center bg-primary text-white">
            <BookOpenText className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-heading font-semibold">Rust</p>
            <p className="text-xs text-muted-foreground">19 chapters</p>
          </div>
        </div>
        <Link href="/learn/rust">
          <Button variant="default" className="cursor-pointer">
            Start Lesson
            <ArrowRight data-icon="inline-end" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  </section>
);
