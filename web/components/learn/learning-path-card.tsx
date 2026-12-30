import Link from "next/link";
import {
  Archive,
  Bookmark,
  Check,
  CheckCircle2,
  Clock3,
  Code2,
  RefreshCw,
} from "lucide-react";

import { toast } from "@/components/ui/toast";
import {
  difficultyLabels,
  unavailableReasonLabels,
  type LearningPath,
} from "./library-data";
import { toggleSavedPath } from "./saved-path-store";

interface LearningPathCardProps {
  path: LearningPath;
  isSaved: boolean;
}

export function LearningPathCard({ path, isSaved }: LearningPathCardProps) {
  const handleSave = () => {
    const saved = toggleSavedPath(path.id);
    toast.add({
      type: "success",
      title: saved ? "Lesson saved" : "Lesson unsaved",
      description: saved
        ? `${path.title} has been added to your saved lessons.`
        : `${path.title} has been removed from your saved lessons.`,
    });
  };

  const unavailableDetails = {
    planned: {
      icon: Clock3,
      text: "Planned for a future library update.",
    },
    updating: {
      icon: RefreshCw,
      text: "Temporarily unavailable while the material is being reviewed.",
    },
    retired: {
      icon: Archive,
      text: "This path has been retired and is no longer available.",
    },
  } as const;
  const reason = path.unavailableReason ?? "planned";
  const availability = path.available
    ? {
        icon: CheckCircle2,
        label: "Available",
        text: "Ready to start learning.",
      }
    : {
        icon: unavailableDetails[reason].icon,
        label: unavailableReasonLabels[reason],
        text: unavailableDetails[reason].text,
      };
  const AvailabilityIcon = availability.icon;

  const content = (
    <>
      {path.available ? (
        <Link href={`/learn/${path.id}`} className="group hover:cursor-pointer">
          <span
            className={`relative flex h-36 items-center justify-between overflow-hidden bg-linear-to-br ${path.cover} px-5 py-4 text-white ${path.available ? "" : "saturate-75"}`}
          >
            <span className="absolute inset-0 opacity-20" aria-hidden="true">
              <span className="absolute -right-8 -top-12 size-44 rounded-full border border-current" />
              <span className="absolute -right-2 -top-6 size-32 rounded-full border border-current" />
              <span className="absolute bottom-3 left-5 right-5 h-px bg-current" />
            </span>
            <span className="relative flex h-full flex-col justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Learning path
              </span>
              <span className="font-mono text-5xl font-semibold tracking-tight text-white/95">
                {path.mark}
              </span>
            </span>
            <span className="relative self-end pb-1 text-right">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-white/60">
                Spellbook
              </span>
              <Code2
                className="ml-auto mt-2 size-5 text-white/80"
                aria-hidden="true"
              />
            </span>
            <span
              className={`absolute bottom-3 right-3 inline-flex items-center gap-1.5 border px-2 py-1 text-[10px] font-semibold backdrop-blur-sm ${path.available ? "border-emerald-200/30 bg-emerald-950/55 text-emerald-100" : "border-white/20 bg-black/35 text-white"}`}
            >
              <AvailabilityIcon className="size-3" aria-hidden="true" />
              {availability.label}
            </span>
          </span>
          <span className="block p-4">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.13em] text-primary">
              {path.category}
            </span>
            <span className="mt-1 block h-14 line-clamp-2 font-heading text-xl font-semibold leading-7 tracking-tight">
              {path.title}
            </span>
            <span className="mt-2 block h-18 overflow-hidden text-ellipsis text-sm leading-6 text-muted-foreground line-clamp-3">
              {path.description}
            </span>
            <span
              className={`mt-3 flex min-h-9 items-start gap-2 border-l-2 px-2.5 py-2 text-xs leading-5 ${path.available ? "whitespace-nowrap border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200" : "border-muted-foreground/25 bg-muted/30 text-muted-foreground"}`}
            >
              <AvailabilityIcon
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              {availability.text}
            </span>
            <span className="mt-4 flex items-center justify-between gap-3 border-t pt-3 text-xs">
              <span className="inline-flex min-w-0 items-center gap-2 text-muted-foreground">
                <span className="inline-flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className={`h-1 w-3 ${index < path.difficulty ? "bg-primary" : "bg-muted"}`}
                    />
                  ))}
                </span>
                <span className="truncate">
                  Level {path.difficulty}: {difficultyLabels[path.difficulty]}
                </span>
              </span>
              {path.chapters && (
                <span className="shrink-0 text-muted-foreground">
                  {path.chapters} chapters
                </span>
              )}
            </span>
          </span>
        </Link>
      ) : (
        <div className="group hover:cursor-default">
          <span
            className={`relative flex h-36 items-center justify-between overflow-hidden bg-linear-to-br ${path.cover} px-5 py-4 text-white ${path.available ? "" : "saturate-75"}`}
          >
            <span className="absolute inset-0 opacity-20" aria-hidden="true">
              <span className="absolute -right-8 -top-12 size-44 rounded-full border border-current" />
              <span className="absolute -right-2 -top-6 size-32 rounded-full border border-current" />
              <span className="absolute bottom-3 left-5 right-5 h-px bg-current" />
            </span>
            <span className="relative flex h-full flex-col justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Learning path
              </span>
              <span className="font-mono text-5xl font-semibold tracking-tight text-white/95">
                {path.mark}
              </span>
            </span>
            <span className="relative self-end pb-1 text-right">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-white/60">
                Spellbook
              </span>
              <Code2
                className="ml-auto mt-2 size-5 text-white/80"
                aria-hidden="true"
              />
            </span>
            <span
              className={`absolute bottom-3 right-3 inline-flex items-center gap-1.5 border px-2 py-1 text-[10px] font-semibold backdrop-blur-sm ${path.available ? "border-emerald-200/30 bg-emerald-950/55 text-emerald-100" : "border-white/20 bg-black/35 text-white"}`}
            >
              <AvailabilityIcon className="size-3" aria-hidden="true" />
              {availability.label}
            </span>
          </span>
          <span className="block p-4">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.13em] text-primary">
              {path.category}
            </span>
            <span className="mt-1 block h-14 line-clamp-2 font-heading text-xl font-semibold leading-7 tracking-tight">
              {path.title}
            </span>
            <span className="mt-2 block h-18 overflow-hidden text-ellipsis text-sm leading-6 text-muted-foreground line-clamp-3">
              {path.description}
            </span>
            <span
              className={`mt-3 flex min-h-9 items-start gap-2 border-l-2 px-2.5 py-2 text-xs leading-5 ${path.available ? "whitespace-nowrap border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200" : "border-muted-foreground/25 bg-muted/30 text-muted-foreground"}`}
            >
              <AvailabilityIcon
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              {availability.text}
            </span>
            <span className="mt-4 flex items-center justify-between gap-3 border-t pt-3 text-xs">
              <span className="inline-flex min-w-0 items-center gap-2 text-muted-foreground">
                <span className="inline-flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className={`h-1 w-3 ${index < path.difficulty ? "bg-primary" : "bg-muted"}`}
                    />
                  ))}
                </span>
                <span className="truncate">
                  Level {path.difficulty}: {difficultyLabels[path.difficulty]}
                </span>
              </span>
              {path.chapters && (
                <span className="shrink-0 text-muted-foreground">
                  {path.chapters} chapters
                </span>
              )}
            </span>
          </span>
        </div>
      )}
    </>
  );

  return (
    <li>
      <article
        data-availability={path.available ? "available" : reason}
        className={`group relative h-full overflow-hidden border bg-card duration-200 hover:shadow-lg hover:-translate-y-0.5 transition ease-in-out duration-300"`}
      >
        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={`${isSaved ? "Remove" : "Save"} ${path.title} ${isSaved ? "from" : "to"} saved paths`}
          onClick={handleSave}
          className={`absolute right-3 top-3 z-10 grid size-9 place-items-center border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isSaved ? "text-amber-200" : ""} hover:cursor-pointer`}
        >
          {isSaved ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Bookmark className="size-4" aria-hidden="true" />
          )}
        </button>
        <div className="h-full">{content}</div>
      </article>
    </li>
  );
}
