"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { refresh } from "next/cache";
import { GetSessionAction } from "./getSession.action";
import { CommentSchema } from "@/lib/validations/commentSchema";

interface AddCommentActionProps {
  comment: string;
  taskId: string;
  parentId: string | null;
}

export async function AddCommentAction({
  comment,
  taskId,
  parentId,
}: AddCommentActionProps) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    const validation = CommentSchema.safeParse({
      body: comment,
      taskId,
      parentId,
    });

    if (!validation.success) {
      return { error: validation.error.issues[0].message };
    }

    const { body, taskId: validTaskId, parentId: validParentId } =
      validation.data;

    const isAdmin = session.user.role === "ADMIN";

    const task = await prisma.task.findFirst({
      where: {
        id: validTaskId,
        ...(isAdmin
          ? {}
          : {
              project: {
                OR: [
                  { ownerId: session.user.id },
                  {
                    members: {
                      some: { userId: session.user.id },
                    },
                  },
                ],
              },
            }),
      },
      select: { id: true },
    });

    if (!task) {
      return { error: "Task not found or you do not have access to it." };
    }

    if (validParentId) {
      const parent = await prisma.comment.findFirst({
        where: { id: validParentId, taskId: validTaskId },
        select: { id: true, parentId: true },
      });

      if (!parent) {
        return { error: "Parent comment not found." };
      }

      if (parent.parentId) {
        return { error: "Replies can only be one level deep." };
      }
    }

    await prisma.comment.create({
      data: {
        body,
        task: {
          connect: {
            id: validTaskId,
          },
        },
        author: {
          connect: {
            id: session.user.id,
          },
        },
        parent: validParentId
          ? {
              connect: {
                id: validParentId,
              },
            }
          : undefined,
      },
    });

    refresh();

    return { error: null };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error" };
  }
}
