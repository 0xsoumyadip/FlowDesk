import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full field-sizing-content rounded-lg border border-input bg-card px-3 py-2 text-base text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.03)] transition-[border-color,box-shadow,background-color] outline-none placeholder:text-muted-foreground/75 hover:border-muted-foreground/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:bg-muted/60 disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15 md:text-sm dark:bg-card/60 dark:disabled:bg-muted/40",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
