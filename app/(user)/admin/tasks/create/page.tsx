import Link from "next/link";
import { Plus } from "lucide-react";

import CreateTaskForm from "@/components/createTask-form";
import PageHeader from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";

export default function CreateTaskPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Tasks"
        title="Create task"
        description="Assign work with a clear owner, priority, and due date."
        actions={
          <Link
            href="/admin/tasks/subtask"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Plus className="size-4" />
            Add subtask
          </Link>
        }
      />

      <CreateTaskForm />
    </div>
  );
}
