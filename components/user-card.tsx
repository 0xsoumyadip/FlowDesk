"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Building2, Briefcase, Calendar } from "lucide-react";
import { UserRole } from "@/lib/generated/prisma/enums";
import { useEffect, useState } from "react";
import { GetAllUser } from "@/action/getUser.action";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import ConfirmDialog from "@/components/confirm-dialog";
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

    toast.success(`${selectedUser.name} is an Administration now.`);

    const newUserList = userList.filter((user) => user.id !== selectedUser.id);
    setUserList(newUserList);

    setDialog(null);
  }

  async function handleDelete() {
    if(!selectedUser) return;

    const { error} = await RemoveUserAction(selectedUser.id);
    if(error) {
      toast.error(error);
      return;
    }

    toast.success(`${selectedUser.name} is deleted successfully.`);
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

  return (
    <div>
      {loading ? (
        <Card className="max-w-md rounded-2xl border shadow-sm">
          <CardContent className="space-y-5 p-5">
            {/* Header */}
            <div className="grid grid-cols-[auto_1fr] items-center gap-3">
              <Skeleton className="h-14 w-14 rounded-full" />

              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
            </div>

            {/* Divider */}
            <Skeleton className="h-px w-full" />

            {/* User Details */}
            <div className="grid gap-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-10/12" />
              <Skeleton className="h-4 w-9/12" />
              <Skeleton className="h-4 w-8/12" />
            </div>

            {/* Buttons */}
            <div className="grid grid-flow-col justify-end gap-2">
              <Skeleton className="h-10 w-20 rounded-lg" />
              <Skeleton className="h-10 w-20 rounded-lg" />
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {userList.map((user) => (
            <div
              key={user.id}
              className="rounded-2xl border bg-white p-5 shadow-sm transition-all hover:shadow-lg"
            >
              {/* Header */}
              <div className="grid grid-cols-[auto_1fr_auto] items-start gap-3">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={user.image ?? ""} />
                  <AvatarFallback className="text-lg font-semibold">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <h2 className="truncate text-lg font-semibold">
                    {user.name}
                  </h2>

                  <p className="truncate text-sm text-muted-foreground">
                    {user.employeeId}
                  </p>

                  <Badge
                    className={`mt-2 ${
                      user.role === UserRole.ADMIN
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {user.role}
                  </Badge>
                </div>
              </div>

              {/* Divider */}
              <div className="my-4 border-t" />

              {/* Details */}
              <div className="grid gap-3">
                <div className="grid grid-cols-[auto_1fr] items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{user.email}</span>
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{user.employeeId}</span>
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{user.phone || "Not Added"}</span>
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3 text-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{user.designation}</span>
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3 text-sm">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{user.department}</span>
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {user.joiningDate
                      ? user.joiningDate.toLocaleDateString("en-GB")
                      : "Not Added"}
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 grid grid-flow-col justify-end gap-2">
                {!user.emailVerified && (
                  <Button
                    variant="outline"
                    disabled={resendingUserId === user.id}
                    onClick={() => handleResendInvitation(user)}
                  >
                    {resendingUserId === user.id ? "Sending..." : "Resend code"}
                  </Button>
                )}

                <Button
                  className="bg-blue-300 text-blue-900 hover:bg-blue-400"
                  onClick={() => {
                    setDialog("upgrade");
                    setSelectedUser(user);
                  }}
                >
                  Upgrade
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => {
                    setDialog("delete");
                    setSelectedUser(user);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}

          <ConfirmDialog
            open={dialog === "upgrade"}
            onOpenChange={(open) => {
              if (!open) setDialog(null);
            }}
            title="Promote User"
            description={`Are you sure you want to promote ${selectedUser?.name} to Administrator? This user will receive full administrative privileges.`}
            confirmText="Promote"
            onConfirm={handlUserUpgrade}
          />

          <ConfirmDialog
            open={dialog === "delete"}
            onOpenChange={(open) => {
              if (!open) setDialog(null);
            }}
            title="Delete User"
            description={`Delete ${selectedUser?.name}? This action cannot be undone.`}
            confirmText="Delete"
            variant="destructive"
            onConfirm={handleDelete}
          />
        </div>
      )}
    </div>
  );
}
