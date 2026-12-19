import { z } from "zod";

export const CommentSchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, "Comment cannot be empty.")
    .max(1000, "Comment cannot exceed 1000 characters."),
  taskId: z.string().min(1, "Invalid task id."),
  parentId: z.string().min(1, "Invalid parent comment id.").nullable(),
});

export type CommentInput = z.infer<typeof CommentSchema>;
