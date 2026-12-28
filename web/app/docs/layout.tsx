import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { DocsBreadcrumb } from "@/components/docs-breadcrumb";
import { ModeToggle } from "@/components/theme-toggle";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="container">
          <header className="sticky top-0 z-20 flex h-16 w-full shrink-0 items-center justify-center bg-background">
            <div className="h-full w-full max-w-7xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="cursor-pointer" />
                <DocsBreadcrumb />
              </div>
              <ModeToggle />
            </div>
          </header>
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
