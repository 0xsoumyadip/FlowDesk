import nodemailer from "nodemailer";

export class EmailConfigurationError extends Error {
  constructor(message = "Email is not configured. Set EMAIL_USER and EMAIL_PASS.") {
    super(message);
    this.name = "EmailConfigurationError";
  }
}

export function getTransporter() {
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, "");

  if (!emailUser || !emailPass) {
    throw new EmailConfigurationError();
  }

  if (emailPass.length !== 16) {
    throw new EmailConfigurationError(
      "EMAIL_PASS must be a 16-character Google App Password. Spaces are removed automatically; do not use your normal Gmail password.",
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });
}

export function getEmailErrorMessage(error: unknown) {
  if (error instanceof EmailConfigurationError) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    const smtpError = error as {
      code?: unknown;
      responseCode?: unknown;
    };

    if (
      smtpError.code === "EAUTH" ||
      smtpError.responseCode === 534 ||
      smtpError.responseCode === 535 ||
      smtpError.responseCode === "534" ||
      smtpError.responseCode === "535"
    ) {
      return "Gmail rejected EMAIL_USER or EMAIL_PASS. Confirm EMAIL_USER is the full Gmail address and EMAIL_PASS is the active 16-character Google App Password, not your normal Gmail password.";
    }
  }

  return "The invitation email could not be sent. Check the email settings and try again.";
}

export async function verifyTransporter() {
  try {
    await getTransporter().verify();
    console.log("✅ Gmail transporter is ready.");
  } catch (error) {
    console.error("❌ Gmail transporter error:", error);
  }
}
