"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Compass,
  Layers3,
  NotebookTabs,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();
  const isGettingStartedPage =
    pathname.startsWith("/docs/about-") || pathname === "/docs/how-to-use";
  const [gettingStartedState, setGettingStartedState] = useState(() => ({
    pathname,
    open: isGettingStartedPage,
  }));
  const gettingStartedOpen =
    gettingStartedState.pathname === pathname
      ? gettingStartedState.open
      : isGettingStartedPage;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" />}
              size="lg"
              tooltip="Spellbook"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-white">
                <NotebookTabs className="size-4" />
              </span>
              <span className="font-heading text-base font-semibold tracking-tight">
                Spellbook
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Explore</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/docs" />}
                  isActive={pathname === "/docs"}
                  tooltip="Overview"
                >
                  <BookOpen />
                  <span>Overview</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/docs/platform" />}
                  isActive={pathname === "/docs/platform"}
                  tooltip="Platform guide"
                >
                  <Layers3 />
                  <span>Platform guide</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  type="button"
                  aria-expanded={gettingStartedOpen}
                  aria-controls="getting-started-navigation"
                  onClick={() =>
                    setGettingStartedState({
                      pathname,
                      open: !gettingStartedOpen,
                    })
                  }
                  isActive={isGettingStartedPage}
                  tooltip="Getting started"
                >
                  <Compass />
                  <span>Getting started</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`ml-auto size-4 transition-transform ${gettingStartedOpen ? "rotate-180" : ""}`}
                  />
                </SidebarMenuButton>
                <SidebarMenuSub
                  id="getting-started-navigation"
                  style={{ display: gettingStartedOpen ? undefined : "none" }}
                >
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="/docs/about-spellbook" />}
                    >
                      <span>About spellbook</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="/docs/about-the-author" />}
                    >
                      <span>About the author</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="/docs/how-to-use" />}
                    >
                      <span>How to use the library</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
