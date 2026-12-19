import FetchCommentsAction from "@/action/fetchComments.action";
import { GetSessionAction } from "@/action/getSession.action";
import CommentsCard from "@/components/comment-card";
import EmptyState from "@/components/empty-state";
import ErrorCard from "@/components/error-card";
import PageHeader from "@/components/page-header";
import { MessageSquare } from "lucide-react";

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
  const { taskId } = await params;
  const { error, result } = await FetchCommentsAction(taskId);
  const data = await GetSessionAction();

  const user = {
    id: data?.session?.user.id,
    name: data?.session?.user.name,
    role: data?.session?.user.role,
  };

  if (error) {
    return (
      <ErrorCard
        title="Unable to load comments"
        message={error}
        retryHref="/admin/tasks"
      />
    );
  }

  const commentCount = result?.reduce(
    (count, comment) => count + 1 + comment.replies.length,
    0,
  ) ?? 0;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <PageHeader
        showBack
        eyebrow="Admin workspace"
        title="Task comments"
        description="View and participate in discussions related to this task."
      />

      <section className="space-y-4" aria-label="Comments">
        <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
          <MessageSquare className="size-4 text-muted-foreground" />
          Comments ({commentCount})
        </h2>

        {!result || result.length === 0 ? (
          <EmptyState
            icon={MessageSquare}
            title="No comments yet"
            description="Start the discussion below this task to share updates and feedback."
          />
        ) : (
          <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            {result.map((comment) => (
              <div key={comment.id}>
                <CommentsCard comment={comment} currentUser={user} />

                {comment.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="ml-6 border-l border-border pl-4 sm:ml-12"
                  >
                    <CommentsCard comment={reply} currentUser={user} isReply />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
