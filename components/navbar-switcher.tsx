"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";
import AuthNavbar from "@/components/auth-navbar";

const APP_ROUTE_PREFIXES = [
  "/dashboard",
  "/projects",
  "/tasks",
  "/profile",
  "/worklogs",
  "/performance",
  "/admin",
];

export default function NavbarSwitcher() {
  const pathname = usePathname();

  const isAppRoute = APP_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (isAppRoute) {
    return null;
  }

  const isAuthRoute =
    pathname === "/signin" ||
    pathname === "/register" ||
    pathname === "/activate" ||
    pathname.startsWith("/signin/") ||
    pathname.startsWith("/register/");

  return isAuthRoute ? <AuthNavbar /> : <Navbar />;
}
