import { Activity } from "lucide-react";

import EmptyState from "@/components/empty-state";
import PageHeader from "@/components/page-header";

export default function PerformancePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Workspace"
        title="Performance"
        description="Review individual goals and team performance over time."
      />

      <EmptyState
        icon={Activity}
        title="No performance data yet"
        description="Performance insights will appear here as work is completed."
      />
    </div>
  );
}
