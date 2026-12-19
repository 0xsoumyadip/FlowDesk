import Link from "next/link";
import { Plus } from "lucide-react";

import { FetchTasksAction } from "@/action/fetchTasks.action";
import ErrorCard from "@/components/error-card";
import PageHeader from "@/components/page-header";
import TaskCard from "@/components/task-card";
import { buttonVariants } from "@/components/ui/button";

export default async function AdminTaskPage() {
  const { error, result } = await FetchTasksAction();

  if (error) {
    return (
      <ErrorCard
        title="Unable to load tasks"
        message={error}
        retryHref="/admin/tasks"
      />
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Admin workspace"
        title="Task management"
        description="Create, manage and monitor every task assigned to your team."
        actions={
          <Link
            href="/admin/tasks/create"
            className={buttonVariants({ size: "sm" })}
          >
            <Plus className="size-4" />
            Add task
          </Link>
        }
      />

      <TaskCard taskList={result ?? []} />
    </div>
  );
}
