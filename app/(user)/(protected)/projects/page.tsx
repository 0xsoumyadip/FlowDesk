import ProjectCard from "@/components/project-card";
import PageHeader from "@/components/page-header";

export default function UserProjectsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Workspace"
        title="Projects"
        description="Browse the projects you own or collaborate on."
      />

      <ProjectCard />
    </div>
  );
}
