import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import {
  ArrowUpRight,
  BookOpenText,
  Code2,
  Compass,
  Cpu,
  NotebookTabs,
  Network,
  ShieldCheck,
  UserRound,
  LayoutGridPlus,
  type LucideIcon,
} from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import { Separator } from "../ui/separator";

function ListItem({
  title,
  children,
  href,
  icon: Icon = BookOpenText,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & {
  href: string;
  icon?: LucideIcon;
}) {
  return (
    <li {...props} className="list-none">
      <NavigationMenuLink
        className="group/item items-center rounded-xl p-3 transition-colors focus-visible:bg-primary/5"
        render={
          <Link href={href}>
            <span className="flex w-full items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                  {title}
                  <ArrowUpRight
                    className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover/item:opacity-100"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block min-h-9 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {children}
                </span>
              </span>
            </span>
          </Link>
        }
      />
    </li>
  );
}

interface LearningPathItem {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
}

export const HomeHeader = () => {
  const featuredLearningPaths: LearningPathItem[] = [
    {
      title: "Rust",
      href: "/learn/rust",
      icon: Code2,
      description:
        "Learn Rust fundamentals, ownership, and practical development.",
    },
  ];

  const computerScience: LearningPathItem[] = [
    {
      title: "Computer Science",
      href: "/learn/computer-science",
      icon: Cpu,
      description:
        "Explore algorithms, data structures, and computing concepts.",
    },
  ];

  const networking: LearningPathItem[] = [
    {
      title: "Networking & Systems",
      href: "/learn/networking-systems",
      icon: Network,
      description: "Learn how networks and software systems work.",
    },
    {
      title: "Cloud & Cybersecurity",
      href: "/learn/cloud-cybersecurity",
      icon: ShieldCheck,
      description: "Explore cloud infrastructure and practical security.",
    },
  ];

  return (
    <header className="w-full fixed top-0 z-40">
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

        <NavigationMenu>
          <NavigationMenuList className="gap-2">
            <NavigationMenuItem>
              <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="w-[min(23rem,calc(100vw-2rem))] space-y-1 p-2">
                  <ListItem
                    href="/about"
                    title="About Spellbook"
                    icon={NotebookTabs}
                  >
                    The purpose of Spellbook and how lessons are organized.
                  </ListItem>
                  <ListItem
                    href="/guide"
                    title="How to use the library"
                    icon={Compass}
                  >
                    Choose a topic, study a lesson, and check your
                    understanding.
                  </ListItem>
                  <ListItem
                    href="/author"
                    title="About the author"
                    icon={UserRound}
                  >
                    Meet and get to know the person behind this growing study
                    library.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem className="hidden md:flex">
              <NavigationMenuTrigger>Learning paths</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[min(42rem,calc(100vw-2rem))] grid-cols-2 gap-2 p-2">
                  <p className="col-span-2 flex items-center gap-2 px-2 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Featured programming path
                  </p>
                  {featuredLearningPaths.map((component) => (
                    <ListItem
                      key={component.title}
                      title={component.title}
                      href={component.href}
                      icon={component.icon}
                    >
                      {component.description}
                    </ListItem>
                  ))}
                </div>
                <Separator />
                <div className="grid w-[min(42rem,calc(100vw-2rem))] grid-cols-2 gap-2 p-2">
                  <p className="col-span-2 mt-1 flex items-center gap-2 px-2 pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    More subjects
                  </p>
                  {[...computerScience, ...networking].map((component) => (
                    <ListItem
                      key={component.title}
                      title={component.title}
                      href={component.href}
                      icon={component.icon}
                    >
                      {component.description}
                    </ListItem>
                  ))}
                </div>
                <Separator />
                <div className="flex justify-center items-center w-[min(42rem,calc(100vw-2rem))] p-2">
                  <NavigationMenuLink
                    className="group/browse flex h-12 w-full items-center justify-between px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground dark:hover:text-white focus-visible:text-primary"
                    render={
                      <Link href="/learn">
                        <span className="flex justify-center items-center gap-2">
                          <LayoutGridPlus />
                          Browse all learning paths
                        </span>
                        <ArrowUpRight
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    }
                  />
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                className={`${navigationMenuTriggerStyle()}`}
                render={<Link href="/docs">Platform docs</Link>}
              />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <ModeToggle />
      </div>
    </header>
  );
};
