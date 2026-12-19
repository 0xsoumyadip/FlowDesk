"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Project } from "@/lib/generated/prisma/client";
import { GetManyProjectsAction } from "@/action/getPorject.action";
import { toast } from "sonner";
import Loading from "@/components/loading";
import EmptyState from "@/components/empty-state";
import Image from "next/image";
import { FolderKanban } from "lucide-react";

export default function ProjectsCard() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [projectList, setProjectList] = useState<Project[]>([]);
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

  return (
    <Card className="w-full">
      <CardContent>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Projects
          </h2>

          <Link
            href={isAdmin ? "/admin/projects" : "/projects"}
            className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <Loading />
        ) : projectList.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No projects"
            description="Projects you work on will appear here."
            className="border-0 bg-transparent py-6"
          />
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {projectList.slice(0, 6).map((project) => (
              <div
                key={project.id}
                className="flex min-w-0 flex-col items-center text-center"
              >
                <div className="relative size-14 overflow-hidden rounded-lg border border-border bg-muted">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <FolderKanban className="size-4" />
                    </div>
                  )}
                </div>

                <p className="mt-2 w-full truncate text-xs leading-4 text-muted-foreground">
                  {project.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
