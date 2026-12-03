import { z } from "zod";

export const ActivateUserSchema = z
  .object({
    email: z.string().trim().email("Enter a valid email address."),
    otp: z.string().regex(/^\d{8}$/, "Enter the 8-digit code from your email."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
