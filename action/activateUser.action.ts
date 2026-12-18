"use server";

import prisma from "@/lib/prisma";
import { hashedPassword } from "@/lib/bcrypt";
import { hashInvitationOtp } from "@/lib/employee/generateInvitationToken";
import { ActivateUserSchema } from "@/lib/validations/activateUserSchema";
import { randomUUID } from "crypto";

interface ActivateUserActionProps {
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
}

export default async function ActivateUserAction({
  email,
  otp,
  password,
  confirmPassword,
}: ActivateUserActionProps) {
  try {
    const validation = ActivateUserSchema.safeParse({
      email,
      otp,
      password,
      confirmPassword,
    });

    if (!validation.success) {
      return { error: validation.error.issues[0].message };
    }

    const user = await prisma.user.findUnique({
      where: { email: validation.data.email },
      select: { id: true },
    });

    if (!user) {
      return { error: "The verification code is invalid or expired." };
    }

    const passwordHash = await hashedPassword(validation.data.password);
    const otpHash = hashInvitationOtp(validation.data.email, validation.data.otp);
    const activated = await prisma.$transaction(async (tx) => {
      const consumedInvitation = await tx.user.updateMany({
        where: {
          email: validation.data.email,
          invitationToken: otpHash,
          invitationExpires: { gt: new Date() },
        },
        data: {
          emailVerified: true,
          invitationToken: null,
          invitationExpires: null,
        },
      });

      if (consumedInvitation.count !== 1) {
        return false;
      }

      await tx.account.create({
        data: {
          id: randomUUID(),
          accountId: user.id,
          providerId: "credential",
          password: passwordHash,
          userId: user.id,
        },
      });

      return true;
    });

    if (!activated) {
      return { error: "The verification code is invalid or expired." };
    }

    return { error: null };
  } catch (err) {
    console.error("Unable to activate user:", err);
    return { error: "Internal server error" };
  }
}
