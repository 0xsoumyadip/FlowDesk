import EditProfileForm from "@/components/edit-profile";
import PageHeader from "@/components/page-header";
import UserProfileCard from "@/components/profile-card";
import ProjectsCard from "@/components/profile-project-card";
import SignOutButton from "@/components/sign-out-button";
import { BadgeCheck } from "lucide-react";

export default function AdminProfile() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Admin workspace"
        title="Profile"
        description="Review your account details and keep your information up to date."
        actions={
          <>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent px-2.5 text-xs font-medium text-accent-foreground">
              <BadgeCheck className="size-3.5" />
              Secure account
            </span>
            <SignOutButton />
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <UserProfileCard />
          <ProjectsCard />
        </div>

        <EditProfileForm />
      </div>
    </div>
  );
}
