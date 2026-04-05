import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendSubmissionNotification({
  to,
  formName,
  prospectName,
  prospectEmail,
  submissionId,
}: {
  to: string;
  formName: string;
  prospectName: string;
  prospectEmail: string;
  submissionId: string;
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  try {
    await resend.emails.send({
      from: "FormFlow <notifications@formflow.app>",
      to,
      subject: `New Submission: ${prospectName} - ${formName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #f59e0b;">New Form Submission</h2>
          <p>You have a new submission on <strong>${formName}</strong>.</p>
          <table style="border-collapse: collapse; width: 100%; margin: 16px 0;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Name</td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${prospectName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${prospectEmail}</td>
            </tr>
          </table>
          <a href="${appUrl}/submissions/${submissionId}"
             style="display: inline-block; padding: 12px 24px; background: #f59e0b; color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
            View Submission
          </a>
        </div>
      `,
    });
  } catch (error) {
    console.error("Failed to send submission notification:", error);
  }
}
