"use server";

import prisma from "@/lib/prisma";
import { APIError } from "better-auth";
import { GetSessionAction } from "./getSession.action";

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  image: true,
  employeeId: true,
  phone: true,
  designation: true,
  department: true,
  joiningDate: true,
  role: true,
  emailVerified: true,
  address: true,
} as const;

export default async function GetUser(id: string) {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (!id || typeof id !== "string") {
      return { error: "Invalid user id." };
    }

    if (session.user.role !== "ADMIN" && session.user.id !== id) {
      return { error: "You can only view your own profile." };
    }

    const result = await prisma.user.findUnique({
      where: { id },
      select: publicUserSelect,
    });

    if (!result) {
      return { error: "User not found." };
    }

    return { error: null, result };
  } catch (error) {
    if (error instanceof APIError) {
      return { error: error.message };
    }
    return { error: "Internal server error" };
  }
}

export async function GetAllUser() {
  try {
    const { error, session } = await GetSessionAction();

    if (error || !session) {
      return { error: error ?? "Unauthorized access" };
    }

    if (session.user.role !== "ADMIN") {
      return { error: "Only administrators can view users." };
    }

    const result = await prisma.user.findMany({
      where: { role: "USER" },
      select: publicUserSelect,
    });

    return { error: null, result };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error" };
  }
}
