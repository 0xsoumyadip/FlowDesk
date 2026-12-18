"use server";

import { generateInvitationOtp, hashInvitationOtp } from "@/lib/employee/generateInvitationToken";
import { sendEmail } from "@/lib/employee/sendEmail";
import { getEmailErrorMessage } from "@/lib/employee/email";
import prisma from "@/lib/prisma";
import { GetSessionAction } from "./getSession.action";

export default async function SendEmailAction(userId: string) {
  const { error, session } = await GetSessionAction();
  if (error || !session || session.user.role !== "ADMIN") {
    return { error: "Only administrators can resend invitations." };
  }

  if (!userId || !/^[0-9a-f-]{36}$/i.test(userId)) {
    return { error: "Invalid user." };
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      employeeId: true,
      designation: true,
      department: true,
      emailVerified: true,
      invitationToken: true,
      invitationExpires: true,
    },
  });

  if (!user || user.emailVerified) {
    return { error: "This user cannot receive an invitation." };
  }

  if (!user.employeeId || !user.designation || !user.department) {
    return { error: "The user profile is missing invitation details." };
  }

  const otp = generateInvitationOtp();
  const invitationToken = hashInvitationOtp(user.email, otp);
  const invitationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

  try {
    const updated = await prisma.user.updateMany({
      where: {
        id: user.id,
        emailVerified: false,
        invitationToken: user.invitationToken,
        invitationExpires: user.invitationExpires,
      },
      data: { invitationToken, invitationExpires },
    });

    if (updated.count !== 1) {
      return {
        error: "This invitation changed while resending. Refresh the page and try again.",
      };
    }
  } catch (updateError) {
    console.error("Unable to renew invitation code:", updateError);

    let restored = false;
    try {
      const result = await prisma.user.updateMany({
        where: {
          id: user.id,
          emailVerified: false,
          invitationToken,
        },
        data: {
          invitationToken: user.invitationToken,
          invitationExpires: user.invitationExpires,
        },
      });
      restored = result.count === 1;
    } catch (restoreError) {
      console.error("Unable to restore the previous invitation code:", restoreError);
    }

    return {
      error: restored
        ? "Unable to renew the verification code. The previous code is still in place; please try again."
        : "Unable to renew the verification code, and its status could not be confirmed. Please contact an administrator.",
    };
  }

  try {
    const appUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
    await sendEmail({
      email: user.email,
      employeeName: user.name,
      employeeId: user.employeeId,
      designation: user.designation,
      department: user.department,
      otp,
      activationUrl: `${appUrl.replace(/\/$/, "")}/activate`,
    });
  } catch (sendError) {
    console.error("Invitation email delivery failed:", sendError);

    try {
      const restored = await prisma.user.updateMany({
        where: {
          id: user.id,
          emailVerified: false,
          invitationToken,
        },
        data: {
          invitationToken: user.invitationToken,
          invitationExpires: user.invitationExpires,
        },
      });

      if (restored.count !== 1) {
        console.error("Unable to restore the previous invitation code.");
        return {
          error:
            "The email could not be sent, and the previous verification code could not be restored. Please contact an administrator.",
        };
      }
    } catch (restoreError) {
      console.error("Unable to restore the previous invitation code:", restoreError);
      return {
        error:
          "The email could not be sent, and the previous verification code could not be restored. Please contact an administrator.",
      };
    }

    return {
      error: `The email could not be sent. ${getEmailErrorMessage(sendError)} The existing verification code has not been changed.`,
    };
  }

  return { error: null, success: true };
}
