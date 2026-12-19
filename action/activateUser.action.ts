"use server";

import prisma from "@/lib/prisma";
import { hashedPassword } from "@/lib/bcrypt";
import { hashInvitationOtp } from "@/lib/employee/generateInvitationToken";
import { ActivateUserSchema } from "@/lib/validations/activateUserSchema";
import { randomUUID } from "crypto";
import { headers } from "next/headers";
import {
  checkRateLimit,
  clearRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

interface ActivateUserActionProps {
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
}

const INVALID_CODE_MESSAGE = "The verification code is invalid or expired.";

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

    const normalizedEmail = validation.data.email.trim().toLowerCase();
    const requestHeaders = await headers();
    const rateLimitKey = `activate:${normalizedEmail}:${getClientIp(requestHeaders)}`;
    const rateLimit = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);

    if (!rateLimit.allowed) {
      return {
        error: `Too many activation attempts. Please try again in ${Math.ceil(
          rateLimit.retryAfterSeconds / 60,
        )} minutes.`,
      };
    }

    const user = await prisma.user.findFirst({
      where: {
        email: {
          equals: normalizedEmail,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        emailVerified: true,
        invitationToken: true,
        invitationExpires: true,
      },
    });

    if (!user) {
      return { error: INVALID_CODE_MESSAGE };
    }

    const otpHash = hashInvitationOtp(normalizedEmail, validation.data.otp);

    if (
      user.emailVerified ||
      !user.invitationToken ||
      user.invitationToken !== otpHash ||
      !user.invitationExpires ||
      user.invitationExpires.getTime() <= Date.now()
    ) {
      return { error: INVALID_CODE_MESSAGE };
    }

    const passwordHash = await hashedPassword(validation.data.password);
    const activated = await prisma.$transaction(async (tx) => {
      const consumedInvitation = await tx.user.updateMany({
        where: {
          email: {
            equals: normalizedEmail,
            mode: "insensitive",
          },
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
      return { error: INVALID_CODE_MESSAGE };
    }

    clearRateLimit(rateLimitKey);

    return { error: null };
  } catch (err) {
    console.error("Unable to activate user:", err);
    return { error: "Internal server error" };
  }
}
