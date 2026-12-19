"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner";

interface SignInOAuthProps {
  provider: "google" | "github";
  signUp?: boolean;
}

export default function SignInOAuth({ provider, signUp }: SignInOAuthProps) {
  const [isPending, setIsPending] = useState(false);

  const errorDestination = signUp ? "/register" : "/signin";

  async function handleClick() {
    await signIn.social({
      provider,
      callbackURL: "/callback",
      errorCallbackURL: errorDestination,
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
      },
    });
  }

  const action = signUp ? "Sign up" : "Sign in";
  const providerName = provider === "google" ? "Google" : "GitHub";

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleClick}
      disabled={isPending}
      className="h-10 w-full justify-center gap-2"
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <span
          aria-hidden
          className="flex size-5 items-center justify-center rounded text-xs font-semibold text-muted-foreground"
        >
          {provider === "google" ? "G" : "GH"}
        </span>
      )}
      <span className="truncate">
        {action} with {providerName}
      </span>
    </Button>
  );
}
