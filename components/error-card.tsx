import { AlertCircle, RefreshCw } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorCardProps {
  title?: string;
  message: string;
  retryHref?: string;
}

export default function ErrorCard({
  title = "Something went wrong",
  message,
  retryHref,
}: ErrorCardProps) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-8">
        <div className="mx-auto mb-4 flex size-10 items-center justify-center rounded-lg border border-destructive/20 bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>

        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {title}
        </h2>

        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
          {message}
        </p>

        {retryHref && (
          <Link
            href={retryHref}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-5")}
          >
            <RefreshCw className="size-3.5" />
            Try again
          </Link>
        )}
      </div>
    </div>
  );
}
