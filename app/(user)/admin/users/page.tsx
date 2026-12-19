import Link from "next/link";
import { UserPlus } from "lucide-react";

import PageHeader from "@/components/page-header";
import UserCard from "@/components/user-card";
import { buttonVariants } from "@/components/ui/button";

export default function UsersPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        showBack
        eyebrow="Admin workspace"
        title="Users"
        description="Manage your team members and their workspace access."
        actions={
          <Link
            href="/admin/users/create-user"
            className={buttonVariants({ size: "sm" })}
          >
            <UserPlus className="size-4" />
            Create user
          </Link>
        }
      />

      <UserCard />
    </div>
  );
}
