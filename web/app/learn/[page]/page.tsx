import { Suspense } from "react";
import { Code2 } from "lucide-react";

import {
  learningPaths,
  type LearningPath,
} from "@/components/learn/library-data";

interface LearnPageProps {
  params: Promise<{ page: string }>;
}

const Content = async ({ params }: LearnPageProps) => {
  const { page } = await params;
  const pathData: LearningPath = learningPaths.filter(
    (data) => data.id == page,
  )[0];
  const { category, chapters, description, difficulty, title } = pathData;

  const getDifficulty = (difficulty: number) => {
    switch (difficulty) {
      case 1:
        return "Beginner";
      case 2:
        return "Intermediate";
      case 3:
        return "Advanced";
      case 4:
        return "Expert";
      case 5:
        return "Master";
      default:
        return "Unknown";
    }
  };

  const level = getDifficulty(difficulty);

  return (
    <div>
      <header>
        <div className="flex justify-between items-end gap-4">
          <div>
            <div className="mb-5 flex items-center gap-2 text-sm font-medium capitalize">
              <Code2 className="size-4 text-primary" aria-hidden="true" />
              {category}
            </div>

            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Learn <span className="text-primary">{title}</span>
            </h1>
            <p className="mt-5 max-w-3xl text-muted-foreground">
              {description}
            </p>
          </div>
          <aside className="relative border bg-card/80 backdrop-blur-sm p-4">
            <dl className="grid grid-cols-2 divide-x text-center gap-4">
              <div className="px-2">
                <dt className="text-[11px] text-muted-foreground">Chapters</dt>
                <dd className="mt-1 font-heading font-semibold">{chapters}</dd>
              </div>
              <div className="px-2">
                <dt className="text-[11px] text-muted-foreground">
                  Difficulty
                </dt>
                <dd className="mt-1 font-heading font-semibold">{level}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </header>
    </div>
  );
};

export default async function LearnPage({ params }: LearnPageProps) {
  return (
    <Suspense fallback={<>loading</>}>
      <Content params={params} />
    </Suspense>
  );
}
