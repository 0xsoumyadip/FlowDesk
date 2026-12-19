import CreateProjectForm from "@/components/createProject-form";
import PageHeader from "@/components/page-header";

export default function AdminCreateProjectPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Projects"
        title="Create project"
        description="Set up a project, define its timeline, and bring your team together."
      />

      <CreateProjectForm />
    </div>
  );
}
