"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { GetSessionAction } from "./getSession.action";

export default async function FetchCommentsAction(taskId: string) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (!taskId || typeof taskId !== "string") {
      return { error: "Invalid task id." };
    }

    const isAdmin = session.user.role === "ADMIN";

    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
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

    const result = await prisma.comment.findMany({
      where: {
        taskId,
        parentId: null,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
            role: true,
          },
        },
        replies: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                image: true,
                role: true,
              },
            },
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return { error: null, result };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error" };
  }
}
