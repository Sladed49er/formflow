import { db } from "@/lib/db";
import { sendSubmissionNotification } from "@/lib/email";
import { syncProspectToAgencyMail } from "@/lib/integrations/agencymail";
import { syncSubmissionToBookScan } from "@/lib/integrations/bookscan";
import { z } from "zod/v4";

const submissionSchema = z.object({
  formId: z.string(),
  data: z.record(z.string(), z.unknown()),
  prospectName: z.string().optional(),
  prospectEmail: z.string().optional(),
  prospectPhone: z.string().optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Validation failed", details: parsed.error.issues }, { status: 400 });
  }

  // Get the form
  const form = await db.intakeForm.findUnique({
    where: { id: parsed.data.formId },
    include: { org: true },
  });

  if (!form) {
    return Response.json({ error: "Form not found" }, { status: 404 });
  }

  if (form.status !== "ACTIVE") {
    return Response.json({ error: "Form is not accepting submissions" }, { status: 400 });
  }

  // Create submission
  const submission = await db.intakeSubmission.create({
    data: {
      formId: form.id,
      orgId: form.orgId,
      data: parsed.data.data as Record<string, string>,
      prospectName: parsed.data.prospectName ?? extractName(parsed.data.data),
      prospectEmail: parsed.data.prospectEmail ?? extractField(parsed.data.data, "email"),
      prospectPhone: parsed.data.prospectPhone ?? extractField(parsed.data.data, "phone"),
    },
  });

  // Increment response count
  await db.intakeForm.update({
    where: { id: form.id },
    data: { responseCount: { increment: 1 } },
  });

  // Send email notification
  if (form.org.agencyEmail) {
    await sendSubmissionNotification({
      to: form.org.agencyEmail,
      formName: form.name,
      prospectName: submission.prospectName ?? "Unknown",
      prospectEmail: submission.prospectEmail ?? "",
      submissionId: submission.id,
    });
  }

  // Async integration syncs (fire-and-forget, never block the submission response)
  const submissionData = parsed.data.data as Record<string, unknown>;
  const firstName = (submissionData.first_name as string) ?? (submissionData.contact_name as string) ?? "";
  const lastName = (submissionData.last_name as string) ?? "";

  const formWithTemplate = await db.intakeForm.findUnique({
    where: { id: form.id },
    include: { template: { select: { type: true } } },
  });

  // Sync to AgencyMail
  syncProspectToAgencyMail({
    submissionId: submission.id,
    firstName: firstName || submission.prospectName || "Unknown",
    lastName,
    email: submission.prospectEmail,
    phone: submission.prospectPhone,
    address: (submissionData.address as string) ?? null,
    city: (submissionData.city as string) ?? null,
    state: (submissionData.state as string) ?? null,
    zip: (submissionData.zip as string) ?? null,
    formName: form.name,
    templateType: formWithTemplate?.template?.type ?? null,
  }).catch((err) => console.error("[Integration] AgencyMail async error:", err));

  // Sync to BookScan
  syncSubmissionToBookScan({
    submissionId: submission.id,
    firstName: firstName || submission.prospectName || "Unknown",
    lastName,
    email: submission.prospectEmail,
    phone: submission.prospectPhone,
    address: (submissionData.address as string) ?? null,
    city: (submissionData.city as string) ?? null,
    state: (submissionData.state as string) ?? null,
    zip: (submissionData.zip as string) ?? null,
    templateType: formWithTemplate?.template?.type ?? null,
    submissionData,
  }).catch((err) => console.error("[Integration] BookScan async error:", err));

  return Response.json({
    success: true,
    submissionId: submission.id,
  });
}

function extractName(data: Record<string, unknown>): string {
  const firstName = (data.first_name as string) ?? "";
  const lastName = (data.last_name as string) ?? "";
  if (firstName || lastName) return `${firstName} ${lastName}`.trim();

  const contactName = (data.contact_name as string) ?? "";
  if (contactName) return contactName;

  const businessName = (data.business_name as string) ?? "";
  return businessName || "Unknown";
}

function extractField(data: Record<string, unknown>, field: string): string | undefined {
  return (data[field] as string) ?? undefined;
}
