"use client";

import { useState } from "react";
import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "./ui/button";
import {
  Menu,
  ChevronsUpDown,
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

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { Separator } from "./ui/separator";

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

export const Navbar = ({ sticky = false }: { sticky?: boolean }) => {
  const [open, setOpen] = useState(false);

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
      description:
        "Understand connected devices, sensors, and embedded systems.",
    },
  ];

  return (
    <header
      className={`top-0 z-40 w-full ${sticky ? "sticky bg-background" : "fixed"}`}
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

        <div className="flex item gap-2">
          {/* Desktop */}
          <NavigationMenu className="hidden lg:flex">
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

          <div className="block lg:hidden">
            <ModeToggle />
          </div>

          {/* Mobile */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" className="lg:hidden" />
              }
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 px-5 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Spellbook</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-2">
                <Collapsible defaultOpen={true}>
                  <CollapsibleTrigger
                    className="flex w-full items-center justify-between py-2 text-sm font-medium"
                    render={
                      <Button variant="ghost" size="icon">
                        <span>Getting started</span>
                        <ChevronsUpDown />
                      </Button>
                    }
                  />
                  <CollapsibleContent className="flex flex-col gap-1 pl-4">
                    <div className="py-2 flex flex-col gap-2">
                      <Link href="/docs/about-spellbook">
                        <span className="flex w-full items-center gap-4">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                            <NotebookTabs className="size-4" />
                          </span>
                          <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                            About Spellbook
                          </span>
                        </span>
                      </Link>

                      <Link href="/docs/about-the-author">
                        <span className="flex w-full items-center gap-4">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                            <UserRound className="size-4" />
                          </span>
                          <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                            About The Author
                          </span>
                        </span>
                      </Link>

                      <Link href="/docs/how-to-use">
                        <span className="flex w-full items-center gap-4">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                            <Compass className="size-4" />
                          </span>
                          <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                            How to use the library
                          </span>
                        </span>
                      </Link>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <Separator />

                <Collapsible defaultOpen={true}>
                  <CollapsibleTrigger
                    className="flex w-full items-center justify-between py-2 text-sm font-medium"
                    render={
                      <Button variant="ghost" size="icon">
                        <span>Learning paths</span>
                        <ChevronsUpDown />
                      </Button>
                    }
                  />
                  <CollapsibleContent className="flex flex-col gap-1 pl-4">
                    <p className="col-span-2 mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Programming path
                    </p>
                    <div className="py-2 flex flex-col gap-2">
                      {featuredLearningPaths.map((item) => {
                        const Icon = item.icon;

                        return (
                          <Link href={item.href} key={item.title}>
                            <span className="flex w-full items-center gap-4">
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                                <Icon className="size-4" />
                              </span>
                              <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                                {item.title}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>

                    <p className="col-span-2 mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      More subjects
                    </p>
                    <div className="py-2 flex flex-col gap-2">
                      {learningSubjects.map((item) => {
                        const Icon = item.icon;

                        return (
                          <Link href={item.href} key={item.title}>
                            <span className="flex w-full items-center gap-4">
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover/item:bg-primary group-hover/item:text-primary-foreground">
                                <Icon className="size-4" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                                  {item.title}
                                  <ArrowUpRight
                                    className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover/item:opacity-100"
                                    aria-hidden="true"
                                  />
                                </span>
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>

                    <Link href="/learn">
                      <span className="flex py-2 justify-between items-center gap-2">
                        <LayoutGridPlus size={16} />
                        Browse all learning paths
                        <ArrowUpRight
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </CollapsibleContent>
                </Collapsible>

                <Separator />

                <Link href="/docs">
                  <span className="flex py-2 justify-between items-center gap-2">
                    Docs
                    <ArrowUpRight
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
        <div className="hidden lg:block">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
};
