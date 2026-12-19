"use client";

import { Clock3, Lightbulb, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaskPriority, TaskStatus } from "@/lib/generated/prisma/enums";
import { Prisma } from "@/lib/generated/prisma/client";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import Link from "next/link";
import { usePathname } from "next/navigation";
import TaskDialog from "@/components/task-dialog";
import EmptyState from "@/components/empty-state";
import { ClipboardList } from "lucide-react";

const statusStyles: Record<TaskStatus, string> = {
  PLANNING:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  IN_PROGRESS:
    "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  DONE: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  DELAYED:
    "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
};

const priorityStyles: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  MEDIUM:
    "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  HIGH: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
};

type TaskWithRelations = Prisma.TaskGetPayload<{
  include: {
    assignee: {
      select: {
        name: true;
        image: true;
      };
    };
    project: {
      select: {
        name: true;
      };
    };
    _count: {
      select: {
        comments: true;
      };
    };
  };
}>;

interface TaskCardProps {
  taskList: TaskWithRelations[];
  onTaskClick?: (task: TaskWithRelations) => void;
}

export default function TaskCard({ taskList }: TaskCardProps) {
  const pathname = usePathname();
  const [selectedTask, setSelectedTask] = useState<TaskWithRelations | null>(
    null,
  );

  const commentsBasePath = pathname.startsWith("/admin")
    ? "/admin/tasks"
    : "/tasks";

  if (taskList.length === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="No tasks yet"
        description="New tasks assigned to you or your team will appear here."
      />
    );
  }

  return (
    <div className="space-y-3">
      {taskList.map((task) => (
        <Card
          key={task.id}
          className="transition-colors hover:border-muted-foreground/25"
        >
          <CardContent className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <button
              type="button"
              onClick={() => setSelectedTask(task)}
              className="flex min-w-0 flex-1 items-start gap-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground">
                <Lightbulb className="size-4" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {task.title}
                  </h3>
                  <Badge className={priorityStyles[task.priority]}>
                    {task.priority}
                  </Badge>
                  <Badge className={statusStyles[task.status]}>
                    {task.status.replaceAll("_", " ")}
                  </Badge>
                </div>

                {task.description && (
                  <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
                    {task.description}
                  </p>
                )}
              </div>
            </button>

            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border pt-4 lg:border-0 lg:pt-0">
              <div className="flex items-center gap-2.5">
                <Avatar className="size-8">
                  <AvatarImage src={task.assignee?.image ?? ""} />
                  <AvatarFallback className="text-xs font-medium">
                    {task.assignee?.name?.charAt(0) ?? "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground">
                    Assigned to
                  </p>
                  <p className="max-w-32 truncate text-xs font-medium text-foreground">
                    {task.assignee?.name ?? "Unassigned"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Link
                  href={`${commentsBasePath}/${task.id}/comments`}
                  className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={`${task._count.comments} comments`}
                >
                  <MessageCircle className="size-4" />
                  {task._count.comments}
                </Link>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <span className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                        <Clock3 className="size-4" />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      {task.dueDate
                        ? task.dueDate.toLocaleDateString()
                        : "No due date"}
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      <TaskDialog
        task={selectedTask}
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
}
