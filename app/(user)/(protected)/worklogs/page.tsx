import { Clock3 } from "lucide-react";

import EmptyState from "@/components/empty-state";
import PageHeader from "@/components/page-header";

export default function WorklogsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Workspace"
        title="Worklogs"
        description="Track time and effort spent across your assigned work."
      />

      <EmptyState
        icon={Clock3}
        title="No worklogs yet"
        description="Worklog tracking will appear here once time entries are recorded."
      />
    </div>
  );
}
