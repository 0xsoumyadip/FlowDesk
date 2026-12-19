"use server";

import { GenerateEmployeeId } from "@/lib/employee/generateEmployeeId";
import {
  generateInvitationOtp,
  hashInvitationOtp,
} from "@/lib/employee/generateInvitationToken";
import { sendEmail } from "@/lib/employee/sendEmail";
import { getEmailErrorMessage } from "@/lib/employee/email";
import prisma from "@/lib/prisma";
import { CreateUserSchema } from "@/lib/validations/createUserSchema";
import { Prisma } from "@/lib/generated/prisma/client";
import { APIError } from "better-auth";
import { GetSessionAction } from "./getSession.action";

interface CreateUserActionProps {
  name: string;
  email: string;
  joiningDate: Date;
  phone?: string;
  designation: string;
  department: string;
}

export default async function CreateUserAction(data: CreateUserActionProps) {
  try {
    const { error, session } = await GetSessionAction();
    if (error) {
      return { error };
    }

    if (!session) {
      return { error: "Unable to fetch user details." };
    }

    if (!session?.user || session.user.role !== "ADMIN") {
      return { error: "Only administrators can create users." };
    }

    const validation = CreateUserSchema.safeParse(data);
    if (!validation.success) {
      return {
        error: validation.error.issues[0].message,
      };
    }

    const { name, joiningDate, phone, designation, department } =
      validation.data;
    const email = validation.data.email.trim().toLowerCase();

    const existingUser = await prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
      select: { id: true },
    });

    if (existingUser) {
      return {
        error: "A user already exists with this email.",
      };
    }

    const invitationOtp = generateInvitationOtp();
    const invitationToken = hashInvitationOtp(email, invitationOtp);
    const invitationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    let employeeId = "";
    for (let attempt = 0; attempt < 5; attempt++) {
      employeeId = await GenerateEmployeeId();
      try {
        await prisma.user.create({
          data: {
            name,
            email,
            employeeId,
            phone,
            designation,
            department,
            joiningDate,
            invitationToken,
            invitationExpires,
            role: "USER",
            emailVerified: false,
          },
        });
        break;
      } catch (createError) {
        const isEmployeeIdCollision =
          createError instanceof Prisma.PrismaClientKnownRequestError &&
          createError.code === "P2002" &&
          JSON.stringify(createError.meta ?? {})
            .toLowerCase()
            .includes("employeeid");

        if (isEmployeeIdCollision && attempt < 4) {
          continue;
        }

        throw createError;
      }
    }

    const appUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
    const activationUrl = `${appUrl.replace(/\/$/, "")}/activate`;

    try {
      await sendEmail({
        email,
        employeeName: name,
        employeeId,
        designation,
        department,
        otp: invitationOtp,
        activationUrl,
      });
    } catch (error) {
      console.error("Invitation email delivery failed:", error);
      return {
        error: null,
        warning: `User was created, but the invitation email could not be sent. ${getEmailErrorMessage(error)}`,
      };
    }

    return { error: null };
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      return { error: "A user already exists with this email or employee ID." };
    }
    if (err instanceof APIError) {
      return { error: err.message };
    }
    console.error("Unable to create user:", err);
    return { error: "Internal server error" };
  }
}
