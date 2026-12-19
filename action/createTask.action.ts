"use server";

import prisma from "@/lib/prisma";
import { TaskSchema } from "@/lib/validations/taskSchema";
import { APIError } from "better-auth";
import { revalidatePath } from "next/cache";
import { GetSessionAction } from "./getSession.action";

interface CreateTaskActionProps {
  projectId: string;
  assigneeId: string | null;
  dueDate: Date | null;
  title: string;
  description: string;
  status: string;
  priority: string;
}

export default async function CreateTaskAction(data: CreateTaskActionProps) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (session.user.role !== "ADMIN") {
      return { error: "Only administrators can create tasks." };
    }

    const validation = TaskSchema.safeParse(data);
    if (!validation.success) {
      return {
        error: validation.error.issues[0].message,
      };
    }

    const {
      projectId,
      assigneeId,
      dueDate,
      title,
      description,
      status,
      priority,
    } = validation.data;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });

    if (!project) {
      return { error: "Project not found." };
    }

    if (assigneeId) {
      const assignee = await prisma.user.findUnique({
        where: { id: assigneeId },
        select: { id: true },
      });

      if (!assignee) {
        return { error: "Assignee not found." };
      }
    }

    await prisma.task.create({
      data: {
        projectId,
        assigneeId: assigneeId || null,
        dueDate,
        title,
        description,
        status,
        priority,
      },
    });

    revalidatePath("/admin/tasks");
    revalidatePath("/tasks");
    revalidatePath("/admin/dashboard");
    revalidatePath("/dashboard");

    return { error: null };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error" };
  }
}
