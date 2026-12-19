"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, Flag, MessageCircle, User } from "lucide-react";
import { Prisma } from "@/lib/generated/prisma/client";
import { TaskPriority, TaskStatus } from "@/lib/generated/prisma/enums";
import AddCommentForm from "./addComment-form";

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

interface TaskDialogProps {
  open: boolean;
  onClose: () => void;
  task: TaskWithRelations | null;
}

export default function TaskDialog({
  open,
  onClose,
  task,
}: TaskDialogProps) {
  if (!task) return null;

  const details = [
    {
      label: "Project",
      icon: Flag,
      value: task.project?.name ?? "No project",
    },
    {
      label: "Due date",
      icon: CalendarDays,
      value: task.dueDate
        ? task.dueDate.toLocaleDateString()
        : "No due date",
    },
    {
      label: "Comments",
      icon: MessageCircle,
      value: String(task._count.comments),
    },
  ];

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{task.title}</DialogTitle>
          <DialogDescription>Task information and details.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge className={statusStyles[task.status]}>
              {task.status.replaceAll("_", " ")}
            </Badge>

            <Badge className={priorityStyles[task.priority]}>
              {task.priority}
            </Badge>
          </div>

          <Separator />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground">
                <User className="size-4" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Assigned to</p>
                <div className="mt-1 flex items-center gap-2">
                  <Avatar className="size-6">
                    <AvatarImage src={task.assignee?.image ?? ""} />
                    <AvatarFallback className="text-[10px]">
                      {task.assignee?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate text-sm font-medium">
                    {task.assignee?.name ?? "Unassigned"}
                  </span>
                </div>
              </div>
            </div>

            {details.map((detail) => {
              const Icon = detail.icon;
              return (
                <div key={detail.label} className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground">
                    <Icon className="size-4" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {detail.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium">
                      {detail.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Description
            </h3>

            <p className="mt-2 text-sm leading-6 whitespace-pre-wrap text-muted-foreground">
              {task.description || "No description provided."}
            </p>
          </div>

          <Separator />

          <AddCommentForm taskId={task.id} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
