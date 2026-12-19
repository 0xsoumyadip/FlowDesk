"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { GetSessionAction } from "./getSession.action";

const searchUserSelect = {
  id: true,
  name: true,
  email: true,
  image: true,
  employeeId: true,
  designation: true,
  department: true,
  role: true,
} as const;

export default async function SearchUserAction(id: string) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (session.user.role !== "ADMIN") {
      return { error: "Only administrators can search users." };
    }

    const employeeId = typeof id === "string" ? id.trim() : "";
    if (!employeeId) {
      return { error: "Enter a valid employee id." };
    }

    const result = await prisma.user.findUnique({
      where: { employeeId },
      select: searchUserSelect,
    });

    if (!result) {
      return { error: "No User found with this name." };
    }

    return { error: null, result };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error." };
  }
}
