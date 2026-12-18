import { getTransporter } from "@/lib/employee/email";

interface sendEmailActionProps {
  email: string;
  employeeName: string;
  employeeId: string;
  designation: string;
  department: string;
  otp: string;
  activationUrl: string;
}

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  };

  return value.replace(/[&<>"]/g, (character) => entities[character]);
}

export async function sendEmail({
  email,
  employeeName,
  employeeId,
  designation,
  department,
  otp,
  activationUrl,
}: sendEmailActionProps) {
  const safeEmail = escapeHtml(email);
  const safeName = escapeHtml(employeeName);
  const safeEmployeeId = escapeHtml(employeeId);
  const safeDesignation = escapeHtml(designation);
  const safeDepartment = escapeHtml(department);
  const safeActivationUrl = escapeHtml(activationUrl);

  await getTransporter().sendMail({
    from: `"FlowDesk" <${process.env.EMAIL_USER?.trim()}>`,
    to: email,
    subject: "Welcome to Flowdesk",
    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; background:#f5f7fb; padding:40px;">
        <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:12px; padding:40px;">

          <h1 style="color:#036EFF; margin-bottom:20px;">
            Welcome to ${safeDepartment}
          </h1>

          <p>Hello <strong>${safeName}</strong>,</p>

          <p>
            Your employee account has been successfully created by the administrator.
            We are excited to have you on board.
          </p>

          <hr style="margin:30px 0;" />

          <h3>Your Account Details</h3>

          <table style="border-collapse:collapse;">
            <tr>
              <td style="padding:8px 0;"><strong>Employee ID</strong></td>
              <td style="padding:8px 20px;">${safeEmployeeId}</td>
            </tr>

            <tr>
              <td style="padding:8px 0;"><strong>Name</strong></td>
              <td style="padding:8px 20px;">${safeName}</td>
            </tr>

            <tr>
              <td style="padding:8px 0;"><strong>Designation</strong></td>
              <td style="padding:8px 20px;">${safeDesignation}</td>
            </tr>

            <tr>
              <td style="padding:8px 0;"><strong>Email</strong></td>
              <td style="padding:8px 20px;">${safeEmail}</td>
            </tr>
          </table>

          <p style="margin-top:35px;">
            To activate your account, enter this one-time code on the activation page.
          </p>

          <div style="text-align:center; margin:35px 0;">
            <strong style="display:inline-block; letter-spacing:6px; font-size:28px; color:#036EFF;">
              ${otp}
            </strong>
          </div>

          <p>
            Open FlowDesk, choose <strong>Activate account</strong>, and enter your email address and this code.
          </p>

          <p style="text-align:center; margin:24px 0;">
            <a href="${safeActivationUrl}" style="color:#036EFF; font-weight:bold;">Activate your account</a>
          </p>

          <hr style="margin:30px 0;" />

          <p style="color:#666;">
            <strong>Note:</strong> This verification code will expire in <strong>24 hours</strong>.
          </p>

          <p style="color:#666;">
            If you were not expecting this invitation, please contact your administrator.
          </p>

          <br />

          <p>
            Best Regards,<br/>
            <strong>${safeDepartment} Team</strong>
          </p>

        </div>
      </div>
    `,
  });
};
