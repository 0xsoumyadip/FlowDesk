import CreateUserForm from "@/components/createUser-form";
import PageHeader from "@/components/page-header";

export default function CreateUserPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <PageHeader
        showBack
        eyebrow="Team management"
        title="Create new user"
        description="Add a teammate and capture their essential work details."
      />

      <CreateUserForm />
    </div>
  );
}
