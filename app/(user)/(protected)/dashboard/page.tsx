import RecentProjectCard from "@/components/dashboard/recent-project-card";
import RecentTasksCard from "@/components/dashboard/tasks-card";
import PageHeader from "@/components/page-header";

export default function UserDashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="My workspace"
        title="Welcome back"
        description="See your latest projects and tasks at a glance, and keep your work moving forward."
      />

      <div className="grid items-start gap-6">
        <RecentProjectCard />
        <RecentTasksCard />
      </div>
    </div>
  );
}
