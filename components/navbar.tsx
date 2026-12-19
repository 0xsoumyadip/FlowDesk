"use client";

import Link from "next/link";
import { Palette } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import GetStartedButton from "@/components/get-started-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { session } = useAuth();

  const normalizedRole = session?.role?.toUpperCase();
  const profileHref = normalizedRole === "ADMIN" ? "/admin/profile" : "/profile";
  const userName = session?.name ?? "User";
  const initials =
    userName
      .split(" ")
      .filter(Boolean)
      .map((word: string) => word[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(16,24,40,0.12)]">
            <Palette className="size-[18px]" strokeWidth={2.2} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            FlowDesk
          </span>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2">
          {session ? (
            <>
              <Link
                href={profileHref}
                className="hidden items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted sm:flex"
              >
                <span className="hidden text-sm font-medium text-foreground lg:inline">
                  {userName}
                </span>
                <Avatar className="size-8">
                  {session.image ? (
                    <AvatarImage src={session.image} alt={userName} />
                  ) : (
                    <AvatarFallback className="text-xs font-semibold">
                      {initials}
                    </AvatarFallback>
                  )}
                </Avatar>
              </Link>
              <GetStartedButton />
            </>
          ) : (
            <>
              <Link
                href="/signin"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "hidden sm:inline-flex",
                )}
              >
                Sign in
              </Link>
              <GetStartedButton />
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
