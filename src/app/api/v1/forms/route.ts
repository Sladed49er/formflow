import { validateApiKey } from "@/lib/api-auth";
import { db } from "@/lib/db";
import { generateShareToken } from "@/lib/utils";
import { z } from "zod/v4";

const createFormSchema = z.object({
  name: z.string().min(1),
  templateId: z.string(),
  welcomeMessage: z.string().optional(),
  thankYouMessage: z.string().optional(),
});

export async function POST(request: Request) {
  const auth = await validateApiKey(request);
  if (!auth) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createFormSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 }
    );
  }

  // Verify template exists
  const template = await db.intakeTemplate.findUnique({
    where: { id: parsed.data.templateId },
  });

  if (!template) {
    return Response.json({ error: "Template not found" }, { status: 404 });
  }

  // Find a user for this org (use first admin)
  const user = await db.user.findFirst({
    where: { orgId: auth.org.id, role: "admin" },
  });

  if (!user) {
    return Response.json({ error: "No admin user found for organization" }, { status: 400 });
  }

  const shareToken = generateShareToken();

  const form = await db.intakeForm.create({
    data: {
      orgId: auth.org.id,
      templateId: parsed.data.templateId,
      name: parsed.data.name,
      shareToken,
      createdById: user.id,
    },
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return Response.json({
    success: true,
    form: {
      id: form.id,
      name: form.name,
      shareToken: form.shareToken,
      shareUrl: `${appUrl}/f/${form.shareToken}`,
      status: form.status,
    },
  });
}

export async function GET(request: Request) {
  const auth = await validateApiKey(request);
  if (!auth) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const forms = await db.intakeForm.findMany({
    where: { orgId: auth.org.id },
    orderBy: { createdAt: "desc" },
    include: {
      template: { select: { name: true, type: true } },
    },
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return Response.json({
    data: forms.map((form) => ({
      id: form.id,
      name: form.name,
      templateType: form.template.type,
      templateName: form.template.name,
      shareUrl: `${appUrl}/f/${form.shareToken}`,
      status: form.status,
      responseCount: form.responseCount,
      createdAt: form.createdAt.toISOString(),
    })),
  });
}
