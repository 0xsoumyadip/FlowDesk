"use server";

import prisma from "@/lib/prisma";
import { ProjectSchema } from "@/lib/validations/projectSchema";
import { APIError } from "better-auth";
import { revalidatePath } from "next/cache";
import { GetSessionAction } from "./getSession.action";

interface CreateProjectActionProps {
  projectName: string;
  description: string;
  startDate: Date;
  endDate: Date;
  leaderId: string;
  memberIds: string[];
  image?: string;
}

export default async function CreateProjectAction(
  data: CreateProjectActionProps,
) {
  const { error, session } = await GetSessionAction();

  if (error) {
    return { error };
  }
  if (!session) {
    return { error: "Unable to fetch user details." };
  }
  if (session.user.role !== "ADMIN") {
    return { error: "Only administrators can create projects." };
  }

  const validation = ProjectSchema.safeParse(data);

  if (!validation.success) {
    return {
      error: validation.error.issues[0].message,
    };
  }

  const {
    projectName,
    description,
    startDate,
    endDate,
    leaderId,
    memberIds,
    image,
  } = validation.data;

  try {
    await prisma.project.create({
      data: {
        name: projectName,
        description: description ?? "",
        startDate,
        endDate,
        leaderId,
        ownerId: session.user.id,
        image,
        members: {
          create: memberIds.map((userId) => {
            return {
              userId,
            };
          }),
        },
      },
      include: {
        members: {
          include: {
            user: true,
          },
        },
      },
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
    return { error: "Project creation error" };
  }
}
