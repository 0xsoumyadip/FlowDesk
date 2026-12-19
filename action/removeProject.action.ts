"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { revalidatePath } from "next/cache";
import { GetSessionAction } from "./getSession.action";

export default async function RemoveProjectAction(id: string) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (!id || typeof id !== "string") {
      return { error: "Id is required" };
    }

    const project = await prisma.project.findUnique({
      where: { id },
      select: { id: true, ownerId: true },
    });

    if (!project) {
      return {
        error: "No project found",
      };
    }

    if (session.user.role !== "ADMIN" && project.ownerId !== session.user.id) {
      return { error: "You do not have permission to delete this project." };
    }

    await prisma.project.delete({
      where: { id },
    });

    revalidatePath("/admin/projects");
    revalidatePath("/projects");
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
