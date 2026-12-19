"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Palette } from "lucide-react";

import { cn } from "@/lib/utils";
import { sidebarLinks } from "./sidebar-links";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import SignOutButton from "@/components/sign-out-button";

export default function SidebarNav() {
  const pathname = usePathname();
  const { session } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdmin = session?.role === "ADMIN";

  const workspaceLinks = sidebarLinks.filter((link) => !link.adminOnly);
  const adminLinks = sidebarLinks.filter((link) => link.adminOnly && isAdmin);

  const userName = session?.name ?? "User";
  const initials =
    userName
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "U";

  function renderLinks(onNavigate?: () => void) {
    const renderGroup = (
      label: string,
      items: typeof sidebarLinks,
    ) => (
      <div className="space-y-1">
        <p className="px-3 pb-1.5 text-[11px] font-medium tracking-[0.12em] text-muted-foreground/80 uppercase">
          {label}
        </p>
        {items.map((item) => {
          const Icon = item.icon;
          const resolvedHref =
            isAdmin && item.adminHref ? item.adminHref : item.href;

          const active =
            pathname === resolvedHref ||
            pathname.startsWith(`${resolvedHref}/`);

          return (
            <Link
              key={resolvedHref}
              href={resolvedHref}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                active
                  ? "bg-accent font-medium text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    );

    return (
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {renderGroup("Workspace", workspaceLinks)}
        {adminLinks.length > 0 && renderGroup("Administration", adminLinks)}
      </nav>
    );
  }

  function renderAccount() {
    return (
      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <Avatar className="size-9">
            {session?.image ? (
              <AvatarImage src={session.image} alt={userName} />
            ) : (
              <AvatarFallback className="text-xs font-semibold">
                {initials}
              </AvatarFallback>
            )}
          </Avatar>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {userName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {isAdmin ? "Administrator" : "Team member"}
            </p>
          </div>

          <SignOutButton compact />
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b border-border px-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(16,24,40,0.12)]">
              <Palette className="size-[18px]" strokeWidth={2.2} />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-sidebar-foreground">
              FlowDesk
            </span>
          </Link>
        </div>

        {renderLinks()}
        {renderAccount()}
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl lg:hidden">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Palette className="size-[17px]" strokeWidth={2.2} />
          </span>
          <span className="text-sm font-semibold tracking-tight">FlowDesk</span>
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" />
        </Button>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-72 gap-0 p-0">
            <div className="flex h-16 items-center border-b border-border px-4 pr-12">
              <SheetTitle className="text-[15px] font-semibold tracking-tight">
                Navigation
              </SheetTitle>
            </div>
            {renderLinks(() => setMobileOpen(false))}
            {renderAccount()}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
