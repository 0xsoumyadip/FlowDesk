"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, ClipboardList } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaskPriority, TaskStatus } from "@/lib/generated/prisma/enums";
import { useEffect, useState } from "react";
import Loading from "@/components/loading";
import EmptyState from "@/components/empty-state";
import { FetchTasksAction } from "@/action/fetchTasks.action";
import { toast } from "sonner";

interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date | null;

  assignee: {
    name: string;
  } | null;
}

export default function RecentTasksCard() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [tasksList, setTasksList] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const recentTasks = tasksList.slice(0, 3);

  useEffect(() => {
    async function GetTasks() {
      setLoading(true);
      try {
        const { error, result } = await FetchTasksAction();
        if (error) {
          toast.error(error);
        }
        if (!result) {
          toast.error("No tasks found");
        }
        setTasksList(result ?? []);
      } finally {
        setLoading(false);
      }
    }
    GetTasks();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Recent tasks
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Latest tasks in your workspace
          </p>
        </div>

        <Link
          href={isAdmin ? "/admin/tasks" : "/tasks"}
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          View all
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <Card>
        <CardContent>
          {recentTasks.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="No tasks yet"
              description="New tasks in your workspace will appear here."
              className="border-0 bg-transparent py-10"
            />
          ) : (
            <div className="divide-y divide-border">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {task.title}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span>{task.assignee?.name ?? "Unassigned"}</span>

                      {task.dueDate && (
                        <span className="flex items-center gap-1">
                          <CalendarDays className="size-3.5" />
                          {task.dueDate.toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <Badge variant="secondary">
                      {task.status.replaceAll("_", " ")}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {task.priority} priority
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
