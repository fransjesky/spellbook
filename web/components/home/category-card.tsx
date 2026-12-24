import Image from "next/image";
import Link from "next/link";

import type { Category } from "./data";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard = ({ category }: CategoryCardProps) => {
  const Icon = category.icon;

  return (
    <Link
      href={category.href}
      className="group relative isolate block min-w-0 overflow-hidden border border-b-2 border-border/80 bg-card transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={`Browse ${category.title} learning paths`}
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
    </Link>
  );
};
