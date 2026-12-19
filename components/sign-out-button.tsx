"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import { toast } from "sonner";
import { Loader2, LogOut } from "lucide-react";

import { Button } from "./ui/button";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

interface SignOutButtonProps {
  className?: string;
  compact?: boolean;
}

export default function SignOutButton({
  className,
  compact = false,
}: SignOutButtonProps) {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();
  const { setSession } = useAuth();

  async function handleClick() {
    await signOut({
      fetchOptions: {
        onRequest: () => {
          setIsPending(true);
        },
        onResponse: () => {
          setIsPending(false);
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
        onSuccess: () => {
          setSession(null);
          router.push("/");
          toast.success("Signed out successfully.");
        },
      },
    });
  }

  if (compact) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={handleClick}
        disabled={isPending}
        aria-label="Sign out"
        title="Sign out"
        className={cn("text-muted-foreground hover:text-foreground", className)}
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <LogOut className="size-4" />
        )}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleClick}
      disabled={isPending}
      className={cn("text-muted-foreground hover:text-foreground", className)}
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <LogOut className="size-4" />
      )}
      Sign out
    </Button>
  );
}
