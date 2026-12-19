import Link from "next/link";
import { Plus } from "lucide-react";

import ProjectCard from "@/components/project-card";
import PageHeader from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";

export default function AdminProjectsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Admin workspace"
        title="Projects"
        description="Create, browse, and keep your team's work organized in one place."
        actions={
          <Link
            href="/admin/projects/create"
            className={buttonVariants({ size: "sm" })}
          >
            <Plus className="size-4" />
            Add project
          </Link>
        }
      />

      <ProjectCard />
    </div>
  );
}
