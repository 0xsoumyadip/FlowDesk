"use server";

import { auth } from "@/lib/auth";
import { UserRole } from "@/lib/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { APIError } from "better-auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function RegisterAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) return { error: "Enter your name." };

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!EMAIL_PATTERN.test(email)) return { error: "Enter a valid email." };

  const password = String(formData.get("password") ?? "");
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  try {
    const userCount = await prisma.user.count();

    if (userCount > 0) {
      return {
        error: "Registration has been disabled. Contact your administrator.",
      };
    }

    const result = await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });

    try {
      const promoted = await prisma.$transaction(async (tx) => {
        // Cast the void result so Prisma's driver adapter can deserialize it.
        await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext('flowdesk_bootstrap_admin'))::text`;

        const earliestUser = await tx.user.findFirst({
          orderBy: [{ createdAt: "asc" }, { id: "asc" }],
          select: { id: true },
        });

        if (!earliestUser || earliestUser.id !== result.user.id) {
          return false;
        }

        await tx.user.update({
          where: { id: result.user.id },
          data: {
            role: UserRole.ADMIN,
            emailVerified: true,
          },
        });

        return true;
      });

      if (!promoted) {
        await prisma.user
          .delete({ where: { id: result.user.id } })
          .catch(() => undefined);

        return {
          error: "Registration has been disabled. Contact your administrator.",
        };
      }
    } catch (promotionError) {
      // Never leave a half-registered non-admin account behind.
      await prisma.user
        .delete({ where: { id: result.user.id } })
        .catch(() => undefined);
      throw promotionError;
    }

    return { error: null };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    console.error(err);
    return { error: "Internal server error" };
  }
}
