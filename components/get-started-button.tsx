"use client";

import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

interface GetStartedButtonProps {
  className?: string;
  size?: "sm" | "default" | "lg";
}

export default function GetStartedButton({
  className,
  size = "sm",
}: GetStartedButtonProps) {
  const { session } = useAuth();

  const normalizedRole = session?.role?.toUpperCase();
  const dashboard =
    normalizedRole === "ADMIN" ? "/admin/dashboard" : "/dashboard";
  const destination = session ? dashboard : "/register";

  return (
    <Link
      href={destination}
      className={cn(
        buttonVariants({ size, className: "font-medium" }),
        className,
      )}
    >
      {session ? "Open workspace" : "Get started"}
    </Link>
  );
}
