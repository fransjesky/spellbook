import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import {
  ArrowUpRight,
  BrainCircuit,
  BookOpenText,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  NotebookTabs,
  Network,
  Radio,
  Server,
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

export const HomeHeader = ({ sticky = false }: { sticky?: boolean }) => {
  const featuredLearningPaths: LearningPathItem[] = [
    {
      title: "Rust",
      href: "/learn?category=Programming%20Languages",
      icon: Code2,
      description:
        "Learn Rust fundamentals, ownership, and practical development.",
    },
  ];

  const learningSubjects: LearningPathItem[] = [
    {
      title: "Computer Science",
      href: "/learn?category=Computer%20Science",
      icon: Cpu,
      description:
        "Explore algorithms, data structures, and computing concepts.",
    },
    {
      title: "Networking",
      href: "/learn?category=Networking",
      icon: Network,
      description: "Learn how devices communicate and how networks work.",
    },
    {
      title: "Systems",
      href: "/learn?category=Systems",
      icon: Server,
      description: "Understand operating systems and computing infrastructure.",
    },
    {
      title: "Cloud",
      href: "/learn?category=Cloud",
      icon: Cloud,
      description: "Explore cloud platforms, services, and deployment.",
    },
    {
      title: "Cybersecurity",
      href: "/learn?category=Cybersecurity",
      icon: ShieldCheck,
      description: "Study security principles and ways to reduce risk.",
    },
    {
      title: "AI & Machine Learning",
      href: "/learn?category=AI%20%26%20Machine%20Learning",
      icon: BrainCircuit,
      description: "Explore the foundations of systems that learn from data.",
    },
    {
      title: "Databases",
      href: "/learn?category=Databases",
      icon: Database,
      description: "Learn to model, query, and manage data reliably.",
    },
    {
      title: "Internet of Things",
      href: "/learn?category=Internet%20of%20Things",
      icon: Radio,
      description: "Understand connected devices, sensors, and embedded systems.",
    },
  ];

  return (
    <header
      className={`top-0 z-40 w-full ${sticky ? "sticky border-b bg-background" : "fixed"}`}
    >
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5"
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
                    href="/docs/about-spellbook"
                    title="About Spellbook"
                    icon={NotebookTabs}
                  >
                    The purpose of Spellbook and how lessons are organized.
                  </ListItem>
                  <ListItem
                    href="/docs/about-the-author"
                    title="About The Author"
                    icon={UserRound}
                  >
                    Meet and get to know the person behind this growing study
                    library.
                  </ListItem>
                  <ListItem
                    href="/docs/how-to-use"
                    title="How to use the library"
                    icon={Compass}
                  >
                    Choose a topic, study a lesson, and check your
                    understanding.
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
                  {learningSubjects.map((component) => (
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
                render={<Link href="/docs">Docs</Link>}
              />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <ModeToggle />
      </div>
    </header>
  );
};
