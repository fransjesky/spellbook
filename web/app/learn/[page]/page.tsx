import { Suspense } from "react";
import { Construction } from "lucide-react";

interface LearnPageProps {
  params: Promise<{ page: string }>;
}

const Content = async ({ params }: LearnPageProps) => {
  const { page } = await params;

  return (
    <div>
      <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl flex gap-4">
        Learn
        <span className="text-primary capitalize">{page}</span>
      </h1>
      <p className="mt-5 flex gap-2 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
        <Construction />
        This page is currently under development.
      </p>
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
