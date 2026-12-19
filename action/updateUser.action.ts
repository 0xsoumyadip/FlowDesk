"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { GetSessionAction } from "./getSession.action";

export default async function UpdateUserAction(id: string) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (session.user.role !== "ADMIN") {
      return { error: "Only administrators can promote users." };
    }

    if (!id || typeof id !== "string") {
      return { error: "User id is required." };
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, role: true },
    });

    if (!user) {
      return { error: "User not found." };
    }

    if (user.role === "ADMIN") {
      return { error: "User is already an administrator." };
    }

    await prisma.user.update({
      where: { id },
      data: {
        role: "ADMIN",
      },
    });

    return { error: null };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error" };
  }
}
