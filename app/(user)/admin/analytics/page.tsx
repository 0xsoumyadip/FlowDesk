import { BarChart3 } from "lucide-react";

import ProjectPerformanceChart from "@/components/analytics/project-performance-chart";
import TaskStatusChart from "@/components/analytics/task-status-card";
import PageHeader from "@/components/page-header";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Workspace insights"
        title="Analytics"
        description="Track task distribution and project progress across your workspace."
      />

      <section aria-labelledby="analytics-overview" className="space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="size-4 text-muted-foreground" />
          <h2
            id="analytics-overview"
            className="text-sm font-semibold tracking-tight text-foreground"
          >
            Performance overview
          </h2>
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">
          <ProjectPerformanceChart />
          <TaskStatusChart />
        </div>
      </section>
    </div>
  );
}
