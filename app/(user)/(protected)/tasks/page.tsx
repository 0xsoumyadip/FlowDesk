import { FetchTasksAction } from "@/action/fetchTasks.action";
import ErrorCard from "@/components/error-card";
import PageHeader from "@/components/page-header";
import TaskCard from "@/components/task-card";

export default async function UserTasksPage() {
  const { error, result } = await FetchTasksAction();

  if (error) {
    return (
      <ErrorCard
        title="Unable to load tasks"
        message={error}
        retryHref="/tasks"
      />
    );
  }

  const taskCount = result?.length ?? 0;

  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="My tasks"
        title="Tasks"
        description="View, track, and manage all tasks assigned to you."
        actions={
          <div className="rounded-lg border border-border bg-card px-3.5 py-2 text-right shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Total tasks
            </p>
            <p className="text-lg leading-tight font-semibold tabular-nums">
              {taskCount}
            </p>
          </div>
        }
      />

      <section className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Assigned tasks
          </h2>
          <span className="text-xs text-muted-foreground">
            Sorted by due date
          </span>
        </div>

        <TaskCard taskList={result ?? []} />
      </section>
    </div>
  );
}
