"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { GetSessionAction } from "./getSession.action";

export async function GetOneProjectAction(name: string) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    const projectName = typeof name === "string" ? name.trim() : "";
    if (!projectName) {
      return { error: "Enter a valid name." };
    }

    const isAdmin = session.user.role === "ADMIN";

    const result = await prisma.project.findFirst({
      where: {
        name: projectName,
        ...(isAdmin
          ? {}
          : {
              OR: [
                { ownerId: session.user.id },
                {
                  members: {
                    some: { userId: session.user.id },
                  },
                },
              ],
            }),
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

export async function GetManyProjectsAction() {
  try {
    const { error, session } = await GetSessionAction();
    if (error) {
      return { error };
    }

    if (!session) {
      return { error: "Unable to fetch user details" };
    }
    const projects = await prisma.project.findMany({
      where:
        session.user.role === "ADMIN"
          ? undefined
          : {
              OR: [
                {
                  ownerId: session.user.id,
                },
                {
                  members: {
                    some: {
                      userId: session.user.id,
                    },
                  },
                },
              ],
            },
      include: {
        leader: {
          select: {
            name: true,
          },
        },
        members: {
          select: {
            id: true,
          },
        },
        tasks: {
          select: {
            status: true,
          },
        },
      },
    });

    return { error: null, result: projects };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error." };
  }
}
