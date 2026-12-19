"use client";

import { useState } from "react";
import { Loader2, SendHorizonal } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AddCommentAction } from "@/action/addComment.action";

interface AddCommentFormProps {
  taskId: string;
}

export default function AddCommentForm({ taskId }: AddCommentFormProps) {
  const [comment, setComment] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);
    try {
      const { error } = await AddCommentAction({
        comment,
        taskId,
        parentId: null,
      });
      if (error) {
        toast.error(error);
        return;
      }
      toast.success("Comment added.");
      setComment("");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold tracking-tight text-foreground">
          Add comment
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Share an update or leave feedback for this task.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Textarea
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          disabled={isPending}
          className="min-h-20"
        />

        <div className="flex justify-end">
          <Button type="submit" size="sm" disabled={isPending || !comment.trim()}>
            {isPending ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <SendHorizonal className="size-3.5" />
            )}
            {isPending ? "Posting..." : "Post comment"}
          </Button>
        </div>
      </form>
    </div>
  );
}
