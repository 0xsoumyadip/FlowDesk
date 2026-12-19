"use client";

import { formatDistanceToNow } from "date-fns";
import { MoreHorizontal, Reply, Pencil, Trash2 } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserRole } from "@/lib/generated/prisma/enums";
import { useEffect, useState } from "react";
import ReplyForm from "./reply-comment-card";

interface CommentWithRelations {
  id: string;
  body: string;
  createdAt: Date;
  author: {
    id: string;
    name: string;
    image: string | null;
    role: string;
  };
  taskId: string;
}

interface User {
  id?: string;
  name?: string | null;
  role?: UserRole | string | null;
}

interface CommentCardProps {
  comment: CommentWithRelations;
  currentUser: User;
  isReply?: boolean;
}

export default function CommentsCard({
  comment,
  currentUser,
  isReply = false,
}: CommentCardProps) {
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [relativeTime, setRelativeTime] = useState("");

  useEffect(() => {
    const updateRelativeTime = () => {
      setRelativeTime(formatDistanceToNow(comment.createdAt, { addSuffix: true }));
    };

    updateRelativeTime();
    const intervalId = window.setInterval(updateRelativeTime, 60_000);

    return () => window.clearInterval(intervalId);
  }, [comment.createdAt]);

  const isAuthor = currentUser?.id === comment.author.id;

  const permissions = {
    canReply: Boolean(currentUser?.id) && currentUser?.id !== comment.author.id,
    canEdit: isAuthor,
    canDelete: isAuthor,
  };

  const showMenu = permissions.canEdit || permissions.canDelete;

  return (
    <div className={isReply ? "bg-muted/15 px-4 py-4 sm:px-5" : "px-4 py-4 sm:px-5"}>
      <div className="flex gap-3">
        <Avatar className="size-8 shrink-0">
          <AvatarImage src={comment.author.image ?? ""} />

          <AvatarFallback className="text-xs font-medium">
            {(comment.author.name ?? "")
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((word) => word[0])
              .join("")
              .toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4 className="truncate text-sm font-medium text-foreground">
                  {comment.author.name}
                </h4>
                <Badge variant="secondary">
                  {comment.author.role === "ADMIN" ? "Admin" : "Member"}
                </Badge>
              </div>

              <p className="mt-0.5 text-xs text-muted-foreground">
                <span suppressHydrationWarning>{relativeTime}</span>
              </p>
            </div>

            {showMenu && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon-sm" aria-label="Comment actions">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  }
                />

                <DropdownMenuContent align="end">
                  {permissions.canEdit && (
                    <DropdownMenuItem>
                      <Pencil className="size-4" />
                      Edit
                    </DropdownMenuItem>
                  )}

                  {permissions.canDelete && (
                    <DropdownMenuItem variant="destructive">
                      <Trash2 className="size-4" />
                      Delete
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <p className="mt-2.5 text-sm leading-6 whitespace-pre-wrap text-foreground">
            {comment.body}
          </p>

          {permissions.canReply && (
            <div className="mt-2">
              {replyingTo !== comment.id && (
                <Button
                  variant="ghost"
                  size="xs"
                  className="-ml-2 text-muted-foreground"
                  onClick={() => setReplyingTo(comment.id)}
                >
                  <Reply className="size-3.5" />
                  Reply
                </Button>
              )}

              {replyingTo === comment.id && (
                <ReplyForm
                  taskId={comment.taskId}
                  parentId={comment.id}
                  onCancel={() => setReplyingTo(null)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
