import Link from "next/link";
import { CalendarDays, FolderKanban, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface Project {
  id: string;
  name: string;
  client: string;
  status: "PLANNING" | "ACTIVE" | "ON_HOLD" | "COMPLETED";
  progress: number;
  totalTasks: number;
  completedTasks: number;
  membersCount: number;
  endDate: Date;
  leader: {
    id: string;
    name: string;
  };
}

interface ProjectOverviewProps {
  projects: Project[];
}

const badgeVariant = {
  PLANNING: "secondary",
  ACTIVE: "default",
  ON_HOLD: "outline",
  COMPLETED: "secondary",
} as const;

export default function ProjectOverview({
  projects,
}: ProjectOverviewProps) {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-2xl font-bold">
            Recent Projects
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor project progress and team activity.
          </p>
        </div>

        <Button
          variant="outline"
          render={<Link href="/admin/projects" />}
        >
          View All
        </Button>
      </CardHeader>

      <CardContent>
        {projects.length === 0 ? (
          <div className="flex h-52 flex-col items-center justify-center rounded-xl border border-dashed">
            <FolderKanban className="mb-4 h-12 w-12 text-muted-foreground" />

            <h3 className="text-lg font-semibold">
              No Projects
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Create your first project to start tracking progress.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="space-y-5 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {project.name}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {project.client}
                      </p>
                    </div>

                    <Badge variant={badgeVariant[project.status]}>
                      {project.status.replace("_", " ")}
                    </Badge>
                  </div>

                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Progress</span>

                      <span>{project.progress}%</span>
                    </div>

                    <Progress value={project.progress} />
                  </div>

                  {/* Task */}
                  <div className="flex items-center gap-3 text-sm">
                    <FolderKanban className="h-4 w-4 text-blue-600" />

                    <span>
                      {project.completedTasks}/{project.totalTasks} Tasks
                      Completed
                    </span>
                  </div>

                  {/* Members */}
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="h-4 w-4 text-emerald-600" />

                    <span>
                      {project.membersCount} Members
                    </span>
                  </div>

                  {/* Leader */}
                  <div className="rounded-lg bg-muted p-3">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">
                      Team Leader
                    </p>

                    <p className="mt-1 font-medium">
                      {project.leader.name}
                    </p>
                  </div>

                  {/* Due Date */}
                  <div className="flex items-center gap-3 text-sm">
                    <CalendarDays className="h-4 w-4 text-orange-500" />

                    <span>
                      Due{" "}
                      {project.endDate.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Footer */}
                  <Button
                    className="w-full"
                    render={<Link href={`/admin/project/${project.id}`} />}
                  >
                    View Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}