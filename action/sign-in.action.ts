"use server";

import { auth } from "@/lib/auth";
import { APIError } from "better-auth";
import { headers } from "next/headers";
import {
  checkRateLimit,
  clearRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

export default async function SignInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email) return { error: "Enter your email." };

  const password = String(formData.get("password") ?? "");
  if (!password) return { error: "Enter your password." };

  const requestHeaders = await headers();
  const rateLimitKey = `signin:${email}:${getClientIp(requestHeaders)}`;
  const rateLimit = checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000);

  if (!rateLimit.allowed) {
    return {
      error: `Too many login attempts. Please try again in ${Math.ceil(
        rateLimit.retryAfterSeconds / 60,
      )} minutes.`,
    };
  }

  try {
    const data = await auth.api.signInEmail({
      headers: requestHeaders,
      body: {
        email,
        password,
      },
    });

    clearRateLimit(rateLimitKey);
    return { error: null, data };
  } catch (err) {
    if (err instanceof APIError) {
      return { error: err.message };
    }
    return { error: "Internal server error" };
  }
}
