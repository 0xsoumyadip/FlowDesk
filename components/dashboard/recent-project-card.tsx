"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, CheckCircle2, FolderKanban, Users } from "lucide-react";
import Image from "next/image";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import EmptyState from "@/components/empty-state";
import Loading from "../loading";

import { ProjectStatus, TaskStatus } from "@/lib/generated/prisma/enums";
import { useEffect, useState } from "react";
import { GetManyProjectsAction } from "@/action/getPorject.action";
import { toast } from "sonner";

interface RecentProjectCardProps {
  id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  image?: string | null;

  leader: {
    name: string;
  };

  startDate: Date;
  endDate: Date;

  members: { id: string }[];
  tasks: { status: TaskStatus }[];
}

export default function RecentProjectCard() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [projectList, setProjectList] = useState<RecentProjectCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);

      try {
        const { error, result } = await GetManyProjectsAction();

        if (error) {
          toast.error(error);
          return;
        }

        if (!result) {
          toast.error("No projects found.");
          return;
        }

        setProjectList(result);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Recent projects
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            A quick view of your team&apos;s active work.
          </p>
        </div>

        <Link
          href={isAdmin ? "/admin/projects" : "/projects"}
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          View all
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {projectList.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects yet"
          description="Create a project to start tracking tasks and progress."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projectList.slice(0, 3).map((project) => {
            const completedTasks = project.tasks.filter(
              (task) => task.status === TaskStatus.DONE,
            ).length;
            const progress = project.tasks.length
              ? Math.round((completedTasks / project.tasks.length) * 100)
              : 0;

            return (
              <Card
                key={project.id}
                className="transition-colors hover:border-muted-foreground/25"
              >
                <CardContent className="grid gap-4">
                  <div className="flex items-start gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                          <FolderKanban className="size-4" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-semibold tracking-tight text-foreground">
                          {project.name}
                        </h3>
                        <Badge variant="secondary" className="shrink-0">
                          {project.status.replaceAll("_", " ")}
                        </Badge>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                        {project.description ?? "No description provided."}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium tabular-nums text-foreground">
                        {progress}%
                      </span>
                    </div>
                    <Progress value={progress} />
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-border pt-3.5 text-xs">
                    <div className="col-span-2 min-w-0">
                      <p className="text-muted-foreground">Leader</p>
                      <p className="mt-0.5 truncate font-medium text-foreground">
                        {project.leader.name}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Users className="size-3.5 shrink-0" />
                      <span>{project.members.length} members</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <CheckCircle2 className="size-3.5 shrink-0" />
                      <span>
                        {completedTasks}/{project.tasks.length} done
                      </span>
                    </div>

                    <div className="col-span-2 flex items-center gap-1.5 text-muted-foreground">
                      <CalendarDays className="size-3.5 shrink-0" />
                      <span>{project.endDate.toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
