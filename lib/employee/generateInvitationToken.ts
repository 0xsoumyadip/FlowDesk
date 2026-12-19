import crypto from "crypto";

export function generateInvitationOtp() {
  return crypto.randomInt(10_000_000, 100_000_000).toString();
}

function getInvitationPepper() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) {
    throw new Error("BETTER_AUTH_SECRET is required to hash invitation codes.");
  }
  return secret;
}

export function hashInvitationOtp(email: string, otp: string) {
  return crypto
    .createHmac("sha256", getInvitationPepper())
    .update(`${email.trim().toLowerCase()}:${otp.trim()}`)
    .digest("hex");
}
