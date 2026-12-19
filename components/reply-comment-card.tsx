"use client";

import { useState } from "react";
import { Loader2, Send, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AddCommentAction } from "@/action/addComment.action";
import { toast } from "sonner";

interface ReplyFormProps {
  parentId: string;
  taskId: string;
  onCancel: () => void;
}

export default function ReplyForm({
  parentId,
  taskId,
  onCancel,
}: ReplyFormProps) {
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    try {
      const { error } = await AddCommentAction({
        comment: reply,
        parentId,
        taskId,
      });
      if (error) {
        toast.error(error);
        return;
      }

      toast.success("Reply posted.");
      setReply("");
      onCancel();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-3 rounded-lg border border-border bg-muted/20 p-3">
      <Textarea
        placeholder="Write your reply..."
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        rows={3}
        className="min-h-20 bg-card"
      />

      <div className="mt-3 flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onCancel} disabled={loading}>
          <X className="size-3.5" />
          Cancel
        </Button>

        <Button
          size="sm"
          onClick={handleSubmit}
          disabled={loading || !reply.trim()}
        >
          {loading ? (
            <>
              <Loader2 className="size-3.5 animate-spin" />
              Replying...
            </>
          ) : (
            <>
              <Send className="size-3.5" />
              Reply
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
