"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  FolderKanban,
  UserRound,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ProjectStatus, TaskStatus } from "@/lib/generated/prisma/enums";
import { useEffect, useState } from "react";
import Loading from "./loading";
import EmptyState from "./empty-state";
import { GetManyProjectsAction } from "@/action/getPorject.action";
import { toast } from "sonner";
import Image from "next/image";
import RemoveProjectAction from "@/action/removeProject.action";

interface ProjectCardProps {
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

export default function ProjectCard() {
  const [loading, setLoading] = useState(false);
  const [projectList, setProjectList] = useState<ProjectCardProps[]>([]);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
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

  async function handleDelete(id: string) {
    setLoading(true);
    try {
      const { error } = await RemoveProjectAction(id);

      if (error) {
        toast.error(error);
        return;
      }

      const newProjectList = projectList.filter((project) => project.id !== id);
      setProjectList(newProjectList);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loading />;
  }

  if (projectList.length === 0) {
    return (
      <EmptyState
        icon={FolderKanban}
        title="No projects yet"
        description="Create a project to start tracking tasks, members, and progress."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {projectList.map((project) => {
        const completed =
          project.tasks.filter((task) => task.status === TaskStatus.DONE)
            .length;
        const progress =
          project.tasks.length === 0
            ? 0
            : Math.round((completed / project.tasks.length) * 100);

        return (
          <Card
            key={project.id}
            className="transition-colors hover:border-muted-foreground/25"
          >
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <FolderKanban className="size-4" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="truncate text-sm font-semibold tracking-tight text-foreground">
                      {project.name}
                    </h2>
                    <Badge variant="secondary" className="shrink-0">
                      {project.status.replaceAll("_", " ")}
                    </Badge>
                  </div>

                  <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
                    {project.description ?? "No description provided."}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="grid gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium tabular-nums text-foreground">
                    {progress}%
                  </span>
                </div>
                <Progress value={progress} />
              </div>

              <div className="grid gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <UserRound className="size-3.5 shrink-0" />
                  <span className="truncate text-foreground">
                    {project.leader.name}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="size-3.5 shrink-0" />
                  <span>{project.members.length} members</span>
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 shrink-0" />
                  <span>
                    {completed}/{project.tasks.length} tasks completed
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CalendarDays className="size-3.5 shrink-0" />
                  <span>
                    {project.startDate.toLocaleDateString()} –{" "}
                    {project.endDate.toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock3 className="size-3.5 shrink-0" />
                  <span>
                    Deadline: {project.endDate.toLocaleDateString()}
                  </span>
                </div>
              </div>
            </CardContent>

            <CardFooter className="justify-end gap-2">
              <Button variant="outline" size="sm">
                Edit
              </Button>

              <Button
                onClick={() => handleDelete(project.id)}
                variant="destructive"
                size="sm"
              >
                Delete
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
