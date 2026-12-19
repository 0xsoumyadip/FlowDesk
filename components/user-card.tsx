"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Building2,
  Calendar,
  IdCard,
  Mail,
  Phone,
  Users,
} from "lucide-react";
import { UserRole } from "@/lib/generated/prisma/enums";
import { useEffect, useState } from "react";
import { GetAllUser } from "@/action/getUser.action";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import ConfirmDialog from "@/components/confirm-dialog";
import EmptyState from "@/components/empty-state";
import UpdateUserAction from "@/action/updateUser.action";
import RemoveUserAction from "@/action/removeUser.action";
import SendEmailAction from "@/action/sendEmail.action";

interface UserListItem {
  id: string;
  name: string;
  email: string;
  image: string | null;
  employeeId: string | null;
  phone: string | null;
  designation: string | null;
  department: string | null;
  joiningDate: Date | null;
  role: UserRole;
  emailVerified: boolean;
}

export default function UserCard() {
  const [userList, setUserList] = useState<UserListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserListItem | null>(null);
  const [dialog, setDialog] = useState<"upgrade" | "delete" | null>(null);
  const [resendingUserId, setResendingUserId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      setLoading(true);
      try {
        const { error, result } = await GetAllUser();
        if (error) {
          toast.error(error);
          return;
        }
        if (!result) {
          toast.error("No user found.");
          return;
        }

        setUserList(result);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  async function handlUserUpgrade() {
    if (!selectedUser) return;

    const { error } = await UpdateUserAction(selectedUser.id);

    if (error) {
      toast.error(error);
      return;
    }

    toast.success(`${selectedUser.name} is an administrator now.`);

    const newUserList = userList.filter((user) => user.id !== selectedUser.id);
    setUserList(newUserList);

    setDialog(null);
  }

  async function handleDelete() {
    if (!selectedUser) return;

    const { error } = await RemoveUserAction(selectedUser.id);
    if (error) {
      toast.error(error);
      return;
    }

    toast.success(`${selectedUser.name} was deleted.`);
    const newUserList = userList.filter((user) => user.id !== selectedUser.id);

    setUserList(newUserList);
    setDialog(null);
  }

  async function handleResendInvitation(user: UserListItem) {
    setResendingUserId(user.id);
    try {
      const { error } = await SendEmailAction(user.id);
      if (error) {
        toast.error(error);
        return;
      }

      toast.success(`A new verification code was sent to ${user.email}.`);
    } catch (error) {
      console.error("Unable to resend invitation:", error);
      toast.error("Unable to resend the invitation. Please try again.");
    } finally {
      setResendingUserId(null);
    }
  }

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index}>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-3">
                <Skeleton className="size-11 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
              <Skeleton className="h-px w-full" />
              <div className="space-y-3">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-10/12" />
                <Skeleton className="h-3.5 w-8/12" />
              </div>
              <div className="flex justify-end gap-2">
                <Skeleton className="h-8 w-20 rounded-lg" />
                <Skeleton className="h-8 w-16 rounded-lg" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (userList.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="No users yet"
        description="Invite teammates to give them access to your workspace."
      />
    );
  }

  const details = (user: UserListItem) => [
    { icon: Mail, value: user.email },
    { icon: IdCard, value: user.employeeId || "No employee ID" },
    { icon: Phone, value: user.phone || "No phone" },
    { icon: Briefcase, value: user.designation || "No designation" },
    { icon: Building2, value: user.department || "No department" },
    {
      icon: Calendar,
      value: user.joiningDate
        ? user.joiningDate.toLocaleDateString("en-GB")
        : "No joining date",
    },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {userList.map((user) => (
          <Card
            key={user.id}
            className="transition-colors hover:border-muted-foreground/25"
          >
            <CardContent className="flex h-full flex-col">
              <div className="flex items-start gap-3">
                <Avatar className="size-11">
                  <AvatarImage src={user.image ?? ""} />
                  <AvatarFallback className="text-sm font-semibold">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="truncate text-sm font-semibold tracking-tight text-foreground">
                      {user.name}
                    </h2>

                    <Badge
                      variant={
                        user.role === UserRole.ADMIN ? "default" : "secondary"
                      }
                    >
                      {user.role === UserRole.ADMIN ? "Admin" : "Member"}
                    </Badge>
                  </div>

                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="my-4 border-t border-border" />

              <div className="grid flex-1 gap-2.5 text-sm">
                {details(user).map((detail, index) => {
                  const Icon = detail.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2.5 text-muted-foreground"
                    >
                      <Icon className="size-3.5 shrink-0" />
                      <span className="truncate text-foreground">
                        {detail.value}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-border pt-4">
                {!user.emailVerified && (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={resendingUserId === user.id}
                    onClick={() => handleResendInvitation(user)}
                  >
                    {resendingUserId === user.id ? "Sending..." : "Resend code"}
                  </Button>
                )}

                {user.role !== UserRole.ADMIN && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setDialog("upgrade");
                      setSelectedUser(user);
                    }}
                  >
                    Make admin
                  </Button>
                )}

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    setDialog("delete");
                    setSelectedUser(user);
                  }}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        open={dialog === "upgrade"}
        onOpenChange={(open) => {
          if (!open) setDialog(null);
        }}
        title="Promote user"
        description={`Promote ${selectedUser?.name} to Administrator? They will receive full administrative privileges.`}
        confirmText="Promote"
        onConfirm={handlUserUpgrade}
      />

      <ConfirmDialog
        open={dialog === "delete"}
        onOpenChange={(open) => {
          if (!open) setDialog(null);
        }}
        title="Delete user"
        description={`Delete ${selectedUser?.name}? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}
