"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth-context";
import { UserRound, Phone, Mail, MapPin, BadgeCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import GetUser from "@/action/getUser.action";

interface ProfileUser {
  name: string;
  email: string;
  image: string | null;
  address: string | null;
  phone: string | null;
  designation: string | null;
}

export default function UserProfileCard() {
  const { session } = useAuth();
  const [user, setUser] = useState<ProfileUser | null>(null);
  const userName = session?.name ?? "User";
  const initials =
    userName
      .split(" ")
      .filter(Boolean)
      .map((word: string) => word[0])
      .join("")
      .toUpperCase() || "U";

  const isAdmin = session?.role === "ADMIN";
  const sessionUserId = session?.id;

  useEffect(() => {
    async function FetchUser() {
      try {
        if (!sessionUserId) {
          toast.error("Unauthorized access");
          return;
        }

        const { error, result } = await GetUser(sessionUserId);

        if (error) {
          toast.error(error);
          return;
        }
        if (!result) {
          toast.error("Failed to get user information.");
          setUser(null);
          return;
        }
        setUser(result);
      } catch (err) {
        if (err instanceof Error) {
          toast.error(err.message);
        }
      }
    }
    FetchUser();
  }, [sessionUserId]);

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col items-center text-center">
        <Avatar className="size-16 border border-border">
          {user?.image ? (
            <AvatarImage src={user.image} />
          ) : (
            <AvatarFallback className="text-lg font-semibold">
              {initials}
            </AvatarFallback>
          )}
        </Avatar>

        {user ? (
          <div className="mt-3 w-full">
            <div className="flex items-center justify-center gap-2">
              <h2 className="truncate text-base font-semibold tracking-tight text-foreground">
                {user.name}
              </h2>
              {isAdmin && <Badge variant="secondary">Admin</Badge>}
            </div>

            {user.designation && (
              <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                <UserRound className="size-3.5 shrink-0" />
                {user.designation}
              </p>
            )}

            {user.address && (
              <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" />
                <span className="truncate">{user.address}</span>
              </p>
            )}

            <Separator className="my-5" />

            <div className="space-y-3 text-left">
              {user.phone && (
                <div className="flex items-center gap-2.5 text-sm">
                  <Phone className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{user.phone}</span>
                </div>
              )}

              <div className="flex items-center gap-2.5 text-sm">
                <Mail className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate">{user.email}</span>
              </div>

              <div className="flex items-center gap-2.5 text-sm">
                <BadgeCheck className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate">
                  {isAdmin ? "Administrator account" : "Verified workspace member"}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <UserRound className="size-4" />
            {userName}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
