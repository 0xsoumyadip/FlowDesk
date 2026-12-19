import Link from "next/link";
import {
  ArrowRight,
  FolderPlus,
  ListPlus,
  UserPlus,
} from "lucide-react";

import RecentProjectCard from "@/components/dashboard/recent-project-card";
import RecentTasksCard from "@/components/dashboard/tasks-card";
import PageHeader from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const quickActions = [
  {
    title: "Create project",
    description: "Start a new project",
    href: "/admin/projects/create",
    icon: FolderPlus,
  },
  {
    title: "Create task",
    description: "Add a new task",
    href: "/admin/tasks/create",
    icon: ListPlus,
  },
  {
    title: "Add user",
    description: "Add a team member",
    href: "/admin/users/create-user",
    icon: UserPlus,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Workspace overview"
        title="Dashboard"
        description="Stay on top of the work your team is moving forward."
        actions={
          <Link
            href="/admin/projects/create"
            className={buttonVariants({ size: "sm" })}
          >
            <FolderPlus className="size-4" />
            New project
          </Link>
        }
      />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          <RecentProjectCard />
          <RecentTasksCard />
        </div>

        <aside className="xl:sticky xl:top-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
              <CardDescription>
                Create and manage workspace essentials.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-1.5">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="group flex items-center gap-3 rounded-lg border border-transparent px-2 py-2.5 transition-colors hover:border-border hover:bg-muted/50"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                      <Icon className="size-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {action.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {action.description}
                      </p>
                    </div>

                    <ArrowRight className="size-4 shrink-0 text-muted-foreground/70 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
