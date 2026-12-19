import {
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

export type SidebarLinksProps = {
  label: string;
  href: string;
  adminHref?: string;
  icon: LucideIcon;
  adminOnly?: boolean;
};

export const sidebarLinks: SidebarLinksProps[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    adminHref: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Projects",
    href: "/projects",
    adminHref: "/admin/projects",
    icon: FolderKanban,
  },
  {
    label: "Tasks",
    href: "/tasks",
    adminHref: "/admin/tasks",
    icon: ListTodo,
  },
  {
    label: "Profile",
    href: "/profile",
    adminHref: "/admin/profile",
    icon: UserRound,
  },
  {
    label: "Users",
    href: "/admin/users",
    icon: Users,
    adminOnly: true,
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
    adminOnly: true,
  },
];
