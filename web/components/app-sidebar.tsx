"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  BookOpenCheck,
  Compass,
  Layers3,
  NotebookTabs,
  UserRound,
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
                  render={<Link href="/docs/about-spellbook" />}
                  isActive={
                    pathname.startsWith("/docs/about-") ||
                    pathname === "/docs/how-to-use"
                  }
                  tooltip="Getting started"
                >
                  <Compass />
                  <span>Getting started</span>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="/docs/about-spellbook" />}
                      isActive={pathname === "/docs/about-spellbook"}
                    >
                      <BookOpen />
                      <span>About Spellbook</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="/docs/how-to-use" />}
                      isActive={pathname === "/docs/how-to-use"}
                    >
                      <BookOpenCheck />
                      <span>How to use the library</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="/docs/about-the-author" />}
                      isActive={pathname === "/docs/about-the-author"}
                    >
                      <UserRound />
                      <span>About the author</span>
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
