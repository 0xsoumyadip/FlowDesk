"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface BackButtonProps {
  className?: string;
}

export default function BackButton({ className }: BackButtonProps) {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => router.back()}
      aria-label="Go back"
      className={cn(
        "-ml-1.5 shrink-0 text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <ArrowLeft className="size-4" />
    </Button>
  );
}
