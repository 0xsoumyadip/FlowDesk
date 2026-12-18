import crypto from "crypto";

export function generateInvitationOtp() {
  return crypto.randomInt(10_000_000, 100_000_000).toString();
}

export function hashInvitationOtp(email: string, otp: string) {
  return crypto
    .createHash("sha256")
    .update(`${email.toLowerCase()}:${otp}`)
    .digest("hex");
}
